// Owner-only HTTP REST API, offline HTML export/preview, static assets, and SSE stream.
import { lstat, readFile, realpath } from 'node:fs/promises'
import { resolve, sep } from 'node:path'
import {
  autoArrangeProject,
  compileProjectHtml,
  compileScreenHtml,
  isValidId,
} from '../core/index.js'
import { HttpError, InputError } from './store.js'

const ROUTE_PREFIX = '/wireframe'
const API_PREFIX = '/wireframe/api'
const MAX_BODY_BYTES = 2 * 1024 * 1024 // 2 MB
const SSE_HEARTBEAT_MS = 20_000
const SAFE_NONCE_RE = /^[a-zA-Z0-9_-]{0,128}$/

const ALLOWED_STATIC_FILES = new Map([
  ['icon.svg', 'image/svg+xml'],
  ['skill/SKILL.md', 'text/markdown; charset=utf-8'],
  ['skill/references/schema.md', 'text/markdown; charset=utf-8'],
])

const BASE_SECURITY_HEADERS = {
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff',
}

function sendJson(res, status, value, extraHeaders = {}) {
  if (res.headersSent || res.writableEnded) return
  const body = JSON.stringify(value)
  res.writeHead(status, {
    ...BASE_SECURITY_HEADERS,
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(body),
    ...extraHeaders,
  })
  res.end(body)
}

function sendText(res, status, text, contentType = 'text/plain; charset=utf-8', extraHeaders = {}) {
  if (res.headersSent || res.writableEnded) return
  const body = Buffer.from(text, 'utf8')
  res.writeHead(status, {
    ...BASE_SECURITY_HEADERS,
    'content-type': contentType,
    'content-length': body.length,
    ...extraHeaders,
  })
  res.end(body)
}

function sendMethodNotAllowed(res, allow) {
  sendJson(res, 405, { error: 'Method not allowed' }, { allow })
}

function requireOwner(peer) {
  if (peer?.principal?.kind !== 'owner') {
    throw new HttpError(403, 'Only the local owner may access wireframe')
  }
}

async function readJsonBody(req) {
  const chunks = []
  let totalBytes = 0
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
    totalBytes += buf.length
    if (totalBytes > MAX_BODY_BYTES) {
      throw new HttpError(413, 'Request body exceeds 2 MB limit')
    }
    chunks.push(buf)
  }
  const raw = Buffer.concat(chunks).toString('utf8')
  if (!raw.trim()) {
    throw new HttpError(400, 'JSON request body is required')
  }
  let parsed
  try {
    parsed = JSON.parse(raw)
  } catch {
    throw new HttpError(400, 'Invalid JSON body')
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new HttpError(400, 'Request body must be a JSON object')
  }
  return parsed
}

function errorStatus(error) {
  if (error instanceof HttpError) return error.status
  if (error instanceof InputError) return 400
  return 500
}

function findScreen(project, screenId) {
  if (!Array.isArray(project?.screens)) return null
  return project.screens.find((s) => s && s.id === screenId) || null
}

function safeDownloadFilename(base) {
  const cleaned = String(base || 'wireframe')
    .replace(/[^a-zA-Z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return `${cleaned || 'wireframe'}.html`
}

function safeDecodeSegment(segment) {
  let decoded
  try {
    decoded = decodeURIComponent(segment)
  } catch {
    throw new HttpError(400, 'Malformed URL path encoding')
  }
  if (!decoded || decoded.includes('\0') || decoded.includes('/') || decoded.includes('\\') || decoded === '.' || decoded === '..') {
    throw new HttpError(400, 'Invalid path segment')
  }
  return decoded
}

function extractRelativePath(pathname, prefix) {
  if (pathname === prefix) return ''
  if (!pathname.startsWith(prefix + '/')) return null
  return pathname.slice(prefix.length + 1)
}

/**
 * Register all owner-authenticated `/wireframe` HTTP routes and SSE event stream.
 */
export function registerWireframeRoutes(ctx, { store, bus, pluginRoot }) {
  const rootDir = resolve(pluginRoot)
  const activeSse = new Set()

  function closeAllSse() {
    for (const close of [...activeSse]) {
      close()
    }
    activeSse.clear()
  }

  function handleSse(req, res) {
    if (req.method !== 'GET') {
      sendMethodNotAllowed(res, 'GET')
      return
    }

    res.writeHead(200, {
      ...BASE_SECURITY_HEADERS,
      'content-type': 'text/event-stream; charset=utf-8',
      'connection': 'keep-alive',
      'x-accel-buffering': 'no',
    })
    if (typeof res.flushHeaders === 'function') res.flushHeaders()
    res.write(': connected\n\n')

    let closed = false
    const writeEvent = (event) => {
      if (closed || res.writableEnded || res.destroyed) return
      try {
        res.write(`event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`)
      } catch {
        cleanup()
      }
    }

    const unsubscribe = bus.subscribe(writeEvent)
    const heartbeat = setInterval(() => {
      if (closed || res.writableEnded || res.destroyed) {
        cleanup()
        return
      }
      try {
        res.write(': ping\n\n')
      } catch {
        cleanup()
      }
    }, SSE_HEARTBEAT_MS)
    if (typeof heartbeat.unref === 'function') heartbeat.unref()

    const cleanup = () => {
      if (closed) return
      closed = true
      clearInterval(heartbeat)
      unsubscribe()
      activeSse.delete(cleanup)
      if (!res.writableEnded && !res.destroyed) {
        try {
          res.end()
        } catch {
          // Ignore write errors on closing stream.
        }
      }
    }

    activeSse.add(cleanup)
    req.once('close', cleanup)
    req.once('aborted', cleanup)
    res.once('error', cleanup)
  }

  async function handleStatic(req, res, relRaw) {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      sendMethodNotAllowed(res, 'GET, HEAD')
      return
    }
    let rel
    try {
      rel = decodeURIComponent(relRaw)
    } catch {
      throw new HttpError(400, 'Malformed URL path encoding')
    }
    if (rel.includes('\0') || rel.includes('\\') || rel.split('/').some((seg) => seg === '..' || seg === '.')) {
      throw new HttpError(400, 'Invalid path')
    }
    const contentType = ALLOWED_STATIC_FILES.get(rel)
    if (!contentType) {
      throw new HttpError(404, 'Not found')
    }
    const file = resolve(rootDir, rel)
    if (!file.startsWith(rootDir + sep)) {
      throw new HttpError(400, 'Invalid path')
    }
    let realRoot
    let stat
    let realFile
    try {
      realRoot = await realpath(rootDir)
      stat = await lstat(file)
      if (stat.isSymbolicLink() || !stat.isFile()) {
        throw new HttpError(400, 'Invalid path')
      }
      realFile = await realpath(file)
    } catch (error) {
      if (error instanceof HttpError) throw error
      if (error?.code === 'ENOENT' || error?.code === 'ENOTDIR' || error?.code === 'EISDIR') {
        throw new HttpError(404, 'Not found')
      }
      throw error
    }
    if (!realFile.startsWith(realRoot + sep)) {
      throw new HttpError(400, 'Invalid path')
    }
    let data
    try {
      data = await readFile(realFile)
    } catch (error) {
      if (error?.code === 'ENOENT' || error?.code === 'EISDIR') {
        throw new HttpError(404, 'Not found')
      }
      throw error
    }
    res.writeHead(200, {
      ...BASE_SECURITY_HEADERS,
      'content-type': contentType,
      'content-length': data.length,
    })
    res.end(req.method === 'HEAD' ? undefined : data)
  }

  async function handleApi(req, res, url, relPath) {
    const method = (req.method || 'GET').toUpperCase()
    if (method === 'OPTIONS') {
      sendMethodNotAllowed(res, 'GET, POST, PUT, DELETE')
      return
    }

    // SSE stream: GET /wireframe/api/events
    if (relPath === 'events') {
      handleSse(req, res)
      return
    }

    const segments = relPath ? relPath.split('/') : []

    // Collection: /wireframe/api/projects
    if (segments.length === 1 && segments[0] === 'projects') {
      if (method === 'GET') {
        const projects = await store.listProjects()
        sendJson(res, 200, { projects })
        return
      }
      if (method === 'POST') {
        const body = await readJsonBody(req)
        const project = await store.createProject({
          id: body.id,
          name: body.name,
        })
        bus.publish({
          type: 'project_updated',
          projectId: project.id,
          updatedAt: project.updatedAt,
        })
        sendJson(res, 201, { project })
        return
      }
      sendMethodNotAllowed(res, 'GET, POST')
      return
    }

    // Item or sub-resource: /wireframe/api/projects/:id[/action]
    if ((segments.length === 2 || segments.length === 3) && segments[0] === 'projects') {
      const projectId = safeDecodeSegment(segments[1])
      if (!isValidId(projectId)) {
        throw new HttpError(400, `Invalid project id: ${projectId}`)
      }
      const action = segments.length === 3 ? safeDecodeSegment(segments[2]) : null

      // /wireframe/api/projects/:id
      if (action === null) {
        if (method === 'GET') {
          const project = await store.getProject(projectId)
          if (!project) throw new HttpError(404, `Project "${projectId}" not found`)
          sendJson(res, 200, { project })
          return
        }
        if (method === 'PUT') {
          const body = await readJsonBody(req)
          const payload = body.project && typeof body.project === 'object' && !Array.isArray(body.project)
            ? body.project
            : body
          if (payload.id !== undefined && payload.id !== projectId) {
            throw new HttpError(400, `Project id mismatch: body has "${payload.id}", URL has "${projectId}"`)
          }
          const saved = await store.applyProjectMutation(projectId, () =>
            store.saveProject({ ...payload, id: projectId }),
          )
          bus.publish({
            type: 'project_updated',
            projectId: saved.id,
            updatedAt: saved.updatedAt,
          })
          sendJson(res, 200, { project: saved })
          return
        }
        if (method === 'DELETE') {
          const deleted = await store.applyProjectMutation(projectId, () =>
            store.deleteProject(projectId),
          )
          if (!deleted) throw new HttpError(404, `Project "${projectId}" not found`)
          bus.publish({
            type: 'project_deleted',
            projectId,
            updatedAt: new Date().toISOString(),
          })
          sendJson(res, 200, { ok: true })
          return
        }
        sendMethodNotAllowed(res, 'GET, PUT, DELETE')
        return
      }

      // POST /wireframe/api/projects/:id/auto-arrange
      if (action === 'auto-arrange') {
        if (method !== 'POST') {
          sendMethodNotAllowed(res, 'POST')
          return
        }
        const saved = await store.applyProjectMutation(projectId, async () => {
          const project = await store.getProject(projectId)
          if (!project) throw new HttpError(404, `Project "${projectId}" not found`)
          const arranged = autoArrangeProject(project)
          return store.saveProject(arranged)
        })
        bus.publish({
          type: 'project_updated',
          projectId: saved.id,
          updatedAt: saved.updatedAt,
        })
        sendJson(res, 200, { project: saved })
        return
      }

      // GET /wireframe/api/projects/:id/export?screen=<screenId>&download=1
      if (action === 'export') {
        if (method !== 'GET') {
          sendMethodNotAllowed(res, 'GET')
          return
        }
        const project = await store.getProject(projectId)
        if (!project) throw new HttpError(404, `Project "${projectId}" not found`)
        const screenParam = url.searchParams.get('screen')
        const isDownload = url.searchParams.get('download') === '1'

        let html
        let filenameBase = project.id
        if (screenParam !== null && screenParam !== '') {
          if (!isValidId(screenParam)) {
            throw new HttpError(400, `Invalid screen id: ${screenParam}`)
          }
          const screen = findScreen(project, screenParam)
          if (!screen) {
            throw new HttpError(404, `Screen "${screenParam}" not found in project "${projectId}"`)
          }
          html = compileScreenHtml(project, screen.id, { previewBridge: false })
          filenameBase = `${project.id}-${screenParam}`
        } else {
          html = compileProjectHtml(project, { previewBridge: false })
        }

        const headers = isDownload
          ? { 'content-disposition': `attachment; filename="${safeDownloadFilename(filenameBase)}"` }
          : { 'content-security-policy': 'sandbox' }

        sendText(res, 200, html, 'text/html; charset=utf-8', headers)
        return
      }

      // GET /wireframe/api/projects/:id/preview?screen=<screenId>&nonce=<nonce>
      if (action === 'preview') {
        if (method !== 'GET') {
          sendMethodNotAllowed(res, 'GET')
          return
        }
        const project = await store.getProject(projectId)
        if (!project) throw new HttpError(404, `Project "${projectId}" not found`)
        const screenParam = url.searchParams.get('screen')
        const rawNonce = url.searchParams.get('nonce')
        if (rawNonce !== null && !SAFE_NONCE_RE.test(rawNonce)) {
          throw new HttpError(400, 'Invalid nonce')
        }
        const nonce = rawNonce || undefined

        let html
        if (screenParam !== null && screenParam !== '') {
          if (!isValidId(screenParam)) {
            throw new HttpError(400, `Invalid screen id: ${screenParam}`)
          }
          const screen = findScreen(project, screenParam)
          if (!screen) {
            throw new HttpError(404, `Screen "${screenParam}" not found in project "${projectId}"`)
          }
          html = compileScreenHtml(project, screen.id, { previewBridge: true, nonce })
        } else {
          html = compileProjectHtml(project, { previewBridge: true, nonce })
        }

        sendText(res, 200, html, 'text/html; charset=utf-8', {
          'content-security-policy': 'sandbox allow-scripts',
        })
        return
      }
    }

    throw new HttpError(404, 'Not found')
  }

  const handler = async (req, res, peer) => {
    try {
      requireOwner(peer)
      const url = new URL(req.url || ROUTE_PREFIX, 'http://localhost')
      const pathname = url.pathname

      const apiRel = extractRelativePath(pathname, API_PREFIX)
      if (apiRel !== null) {
        await handleApi(req, res, url, apiRel)
        return
      }

      const staticRel = extractRelativePath(pathname, ROUTE_PREFIX)
      if (staticRel !== null && staticRel !== '') {
        await handleStatic(req, res, staticRel)
        return
      }

      throw new HttpError(404, 'Not found')
    } catch (error) {
      const status = errorStatus(error)
      if (status >= 500 && !(error instanceof HttpError)) {
        ctx.logger?.warn?.(`wireframe: ${error?.message || error}`)
      }
      sendJson(res, status, { error: error instanceof Error ? error.message : 'Unexpected error' })
    }
  }

  const disposeRoute = ctx.webServer.register({
    kind: 'prefix',
    path: ROUTE_PREFIX,
    auth: 'required',
    handler,
  })

  return () => {
    closeAllSse()
    disposeRoute?.()
  }
}
