/**
 * Host side of the sidebar local-browser viewer.
 *
 * The browser itself is agent-browser (one isolated Chromium profile per
 * sidebar tab); this plugin owns the DSH-authenticated control and streaming
 * routes and proxies agent-browser's existing WebSocket stream.
 */
import { execFile } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'
import http from 'node:http'
import { promisify } from 'node:util'

export const inject = ['webServer', 'tools']

const ROUTE = '/agent-browser-sidebar'
const SIDEBAR_CONTENT_ID = 'sidebar://agent-browser'
export const TOOL_NAME = 'local_browser_open'
const SESSION_PREFIX = 'abs-'
const ACTIONS = new Set(['open', 'back', 'forward', 'reload', 'close', 'viewport'])
const MAX_BODY_BYTES = 64 * 1024
const CLI_TIMEOUT_MS = 30_000
const STREAM_TIMEOUT_MS = 10_000
const STREAM_MAX_FPS = 12
const MIN_VIEWPORT = { width: 240, height: 240 }
const MAX_VIEWPORT = { width: 3840, height: 2400 }

const exec = promisify(execFile)

export class InputError extends Error {}
export class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}
class CliError extends Error {}

function defaultProfileRoot() {
  return join(process.env.DSH_HOME || join(homedir(), '.dsh'), 'agent-browser-sidebar', 'profiles')
}

/** Accept bare local addresses such as `localhost:3000`; allow only HTTP(S). */
export function normalizeUrl(input) {
  if (typeof input !== 'string') throw new InputError('URL is required')
  const text = input.trim()
  if (!text) throw new InputError('URL is required')
  const candidate = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(text) ? text : `http://${text}`
  let url
  try {
    url = new URL(candidate)
  } catch {
    throw new InputError('Invalid URL')
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new InputError('Only http and https URLs are supported')
  }
  if (url.username || url.password) {
    throw new InputError('URLs cannot include a username or password')
  }
  return url.href
}

/** Deterministic agent-browser session name and profile for one sidebar tab. */
export function identityOf(sessionId, tabId, profileRoot) {
  if (typeof sessionId !== 'string' || !sessionId || sessionId.length > 256) throw new InputError('Invalid session id')
  if (typeof tabId !== 'string' || !tabId || tabId.length > 256) throw new InputError('Invalid tab id')
  const digest = createHash('sha256').update(sessionId).update('\0').update(tabId).digest('hex').slice(0, 20)
  const name = `${SESSION_PREFIX}${digest}`
  return { name, profileDir: join(profileRoot, name) }
}

/** Validate a responsive preview viewport before it reaches the CLI. */
export function parseViewportSize(width, height) {
  const w = Number(width)
  const h = Number(height)
  if (!Number.isInteger(w) || !Number.isInteger(h)) throw new InputError('Viewport width and height must be whole numbers')
  if (w < MIN_VIEWPORT.width || w > MAX_VIEWPORT.width || h < MIN_VIEWPORT.height || h > MAX_VIEWPORT.height) {
    throw new InputError(`Viewport width must be ${MIN_VIEWPORT.width}–${MAX_VIEWPORT.width} and height ${MIN_VIEWPORT.height}–${MAX_VIEWPORT.height}`)
  }
  return { width: w, height: h }
}

function parseCliError(error) {
  const raw = [error?.stdout, error?.stderr].filter(Boolean).join('\n').trim()
  for (const line of raw.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed.startsWith('{')) continue
    try {
      const parsed = JSON.parse(trimmed)
      if (typeof parsed.error === 'string' && parsed.error) return parsed.error
    } catch {
      // Not JSON; keep looking at the plain stderr below.
    }
  }
  return raw.split('\n').filter(Boolean).pop() || (error instanceof Error ? error.message : String(error))
}

export function createAgentBrowser({ command = 'agent-browser', profileRoot = defaultProfileRoot() } = {}) {
  const root = resolve(profileRoot)

  async function run(name, args, timeout = CLI_TIMEOUT_MS) {
    const profileDir = join(root, name)
    mkdirSync(profileDir, { recursive: true, mode: 0o700 })
    let stdout
    try {
      ({ stdout } = await exec(
        command,
        ['--session', name, '--profile', profileDir, '--no-auto-connect', ...args, '--json'],
        { timeout, maxBuffer: 4 * 1024 * 1024, windowsHide: true, env: process.env },
      ))
    } catch (error) {
      if (error?.code === 'ENOENT') throw new CliError(`agent-browser was not found (${command})`)
      throw new CliError(parseCliError(error))
    }
    let result
    try {
      result = JSON.parse(stdout)
    } catch {
      throw new CliError(stdout.trim() || 'agent-browser returned no JSON')
    }
    if (result?.success !== true) throw new CliError(typeof result?.error === 'string' && result.error ? result.error : 'agent-browser failed')
    return result.data
  }

  function identity(sessionId, tabId) {
    return identityOf(sessionId, tabId, root)
  }

  async function status(sessionId, tabId) {
    const { name } = identity(sessionId, tabId)
    const data = await run(name, ['stream', 'status'], STREAM_TIMEOUT_MS)
    return { opened: data?.connected === true }
  }

  async function streamPort(sessionId, tabId) {
    const { name } = identity(sessionId, tabId)
    const data = await run(name, ['stream', 'status'], STREAM_TIMEOUT_MS)
    if (data?.connected !== true || typeof data.port !== 'number') {
      throw new HttpError(503, 'Open a URL in this tab before connecting to the stream')
    }
    return data.port
  }

  async function open(sessionId, tabId, inputUrl) {
    const url = normalizeUrl(inputUrl)
    const { name } = identity(sessionId, tabId)
    const data = await run(name, ['open', url])
    return { url: typeof data?.url === 'string' && data.url ? data.url : url }
  }

  async function navigate(sessionId, tabId, action) {
    const { name } = identity(sessionId, tabId)
    try {
      await run(name, [action])
    } catch (error) {
      // `close` on a tab whose browser already exited must stay idempotent.
      if (action === 'close') return
      throw error
    }
  }

  async function viewport(sessionId, tabId, width, height) {
    const size = parseViewportSize(width, height)
    const { name } = identity(sessionId, tabId)
    const data = await run(name, ['set', 'viewport', String(size.width), String(size.height)])
    return {
      width: Number.isInteger(data?.width) ? data.width : size.width,
      height: Number.isInteger(data?.height) ? data.height : size.height,
    }
  }

  async function closeName(name) {
    try {
      await run(name, ['close'])
    } catch {
      // The session may already be gone; cleanup is best effort.
    }
  }

  /** Pipe one authenticated DSH WebSocket into agent-browser's stream server. */
  async function proxy(req, socket, head, sessionId, tabId) {
    const port = await streamPort(sessionId, tabId)
    await new Promise((resolveProxy, rejectProxy) => {
      const handshakeTimer = setTimeout(
        () => upstreamReq.destroy(new Error('agent-browser stream timed out')),
        STREAM_TIMEOUT_MS,
      )
      const upstreamReq = http.request({
        host: '127.0.0.1',
        port,
        path: `/?pacing=ack&maxFps=${STREAM_MAX_FPS}`,
        method: 'GET',
        headers: {
          Connection: 'Upgrade',
          Upgrade: 'websocket',
          'Sec-WebSocket-Key': req.headers['sec-websocket-key'],
          'Sec-WebSocket-Version': req.headers['sec-websocket-version'] || '13',
          // agent-browser only accepts a browser Origin matching its own loopback authority.
          Host: `127.0.0.1:${port}`,
          Origin: `http://127.0.0.1:${port}`,
        },
      })
      upstreamReq.once('response', (response) => {
        clearTimeout(handshakeTimer)
        response.resume()
        rejectProxy(new HttpError(502, `agent-browser stream answered HTTP ${response.statusCode}`))
      })
      upstreamReq.once('error', (error) => {
        clearTimeout(handshakeTimer)
        rejectProxy(new HttpError(502, error.message || 'Cannot reach agent-browser stream'))
      })
      upstreamReq.once('upgrade', (response, upstream, upstreamHead) => {
        clearTimeout(handshakeTimer)
        if (response.statusCode !== 101) {
          upstream.destroy()
          rejectProxy(new HttpError(502, `agent-browser stream answered HTTP ${response.statusCode}`))
          return
        }
        const lines = ['HTTP/1.1 101 Switching Protocols']
        for (let i = 0; i + 1 < response.rawHeaders.length; i += 2) {
          lines.push(`${response.rawHeaders[i]}: ${response.rawHeaders[i + 1]}`)
        }
        socket.write(`${lines.join('\r\n')}\r\n\r\n`)
        if (upstreamHead.length) socket.write(upstreamHead)
        if (head.length) upstream.write(head)
        socket.pipe(upstream)
        upstream.pipe(socket)
        const closeUpstream = () => upstream.destroy()
        socket.once('close', closeUpstream)
        upstream.once('close', () => socket.destroy())
        upstream.on('error', () => socket.destroy())
        socket.on('error', () => upstream.destroy())
        resolveProxy()
      })
      upstreamReq.end()
    })
  }

  return { root, command, open, navigate, viewport, status, proxy, closeName }
}

async function readJson(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_BODY_BYTES) throw new HttpError(413, 'Request body is too large')
    chunks.push(Buffer.from(chunk))
  }
  let body
  try {
    body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
  } catch {
    throw new HttpError(400, 'Invalid JSON body')
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new HttpError(400, 'Invalid request body')
  return body
}

function sendJson(res, status, value) {
  const body = JSON.stringify(value)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(body),
    'cache-control': 'no-store',
  })
  res.end(body)
}

const REASONS = { 400: 'Bad Request', 401: 'Unauthorized', 403: 'Forbidden', 404: 'Not Found', 405: 'Method Not Allowed', 413: 'Payload Too Large', 500: 'Internal Server Error', 502: 'Bad Gateway', 503: 'Service Unavailable', 504: 'Gateway Timeout' }

function rejectSocket(socket, error) {
  if (socket.destroyed) return
  const status = error instanceof HttpError ? error.status : 500
  const body = error instanceof Error ? error.message : 'Unexpected error'
  socket.end(
    `HTTP/1.1 ${status} ${REASONS[status] || 'Error'}\r\n`
    + 'Connection: close\r\nCache-Control: no-store\r\nContent-Type: text/plain; charset=utf-8\r\n'
    + `Content-Length: ${Buffer.byteLength(body)}\r\n\r\n${body}`,
  )
}

function errorStatus(error) {
  if (error instanceof HttpError) return error.status
  if (error instanceof InputError) return 400
  if (error instanceof CliError) return 500
  return 500
}

/** Model-facing tool: open a URL in the current Session's sidebar Local web tab. */
export function createLocalBrowserTool({ browser, pending, opened }) {
  return {
    name: TOOL_NAME,
    host: 'independent',
    description: 'Open a website in the user\'s right-sidebar Local web tab for the current session. The browser runs in agent-browser with the session\'s dedicated profile and streams the live page into the sidebar. Use this to show the user a local site. Returns the normalized URL only, not page content.',
    parameters: {
      type: 'object',
      properties: {
        url: {
          type: 'string',
          description: 'HTTP or HTTPS address to open. localhost:3000 is accepted; http:// is assumed when the scheme is omitted.',
        },
      },
      required: ['url'],
      additionalProperties: false,
    },
    output: {
      schema: {
        type: 'object',
        properties: {
          url: { type: 'string' },
          opened: { type: 'boolean' },
        },
        required: ['url', 'opened'],
        additionalProperties: false,
      },
      render(_args, value) {
        const url = value && typeof value === 'object' && typeof value.url === 'string' ? value.url : 'the page'
        return [{ type: 'text', text: `Opened ${url} in the user's right-sidebar Local web tab. The page is shown to the user; this tool returns no page content.` }]
      },
    },
    async execute(args, exec) {
      const sessionId = exec?.agent?.session?.id
      if (typeof sessionId !== 'string' || !sessionId) throw new Error(`${TOOL_NAME} requires an active session`)
      if (!args || typeof args !== 'object' || typeof args.url !== 'string') throw new Error('url is required')
      const result = await browser.open(sessionId, SIDEBAR_CONTENT_ID, args.url)
      opened.add(identityOf(sessionId, SIDEBAR_CONTENT_ID, browser.root).name)
      pending.set(sessionId, result.url)
      return { url: result.url, opened: true }
    },
  }
}

export function apply(ctx, config = {}) {
  if (typeof config.command === 'string' && !config.command) throw new Error('agent-browser-sidebar: command must not be empty')
  if (config.profileRoot !== undefined && (typeof config.profileRoot !== 'string' || !config.profileRoot)) {
    throw new Error('agent-browser-sidebar: profileRoot must be a non-empty path')
  }
  const browser = createAgentBrowser({
    command: typeof config.command === 'string' ? config.command : 'agent-browser',
    profileRoot: config.profileRoot || defaultProfileRoot(),
  })
  const opened = new Set()
  const sockets = new Set()
  const pending = new Map()

  const requireOwner = (peer) => {
    if (peer?.principal?.kind !== 'owner') throw new HttpError(403, 'Only the local owner may use this browser')
  }

  ctx.effect(() => {
    const disposeRoute = ctx.webServer.register({
      kind: 'exact',
      path: `${ROUTE}/api`,
      auth: 'required',
      handler: async (req, res, peer) => {
        try {
          requireOwner(peer)
          const url = new URL(req.url || ROUTE, 'http://localhost')
          if (req.method === 'GET') {
            const sessionId = url.searchParams.get('session') || ''
            const tabId = url.searchParams.get('tab') || ''
            const result = await browser.status(sessionId, tabId)
            if (result.opened) opened.add(identityOf(sessionId, tabId, browser.root).name)
            sendJson(res, 200, result)
            return
          }
          if (req.method !== 'POST') {
            res.setHeader('allow', 'GET, POST')
            throw new HttpError(405, 'Method not allowed')
          }
          const body = await readJson(req)
          const { sessionId, tabId, action } = body
          if (typeof action !== 'string' || !ACTIONS.has(action)) throw new HttpError(400, 'Unknown action')
          if (action === 'open') {
            const result = await browser.open(sessionId, tabId, body.url)
            opened.add(identityOf(sessionId, tabId, browser.root).name)
            sendJson(res, 200, result)
            return
          }
          if (action === 'viewport') {
            sendJson(res, 200, await browser.viewport(sessionId, tabId, body.width, body.height))
            return
          }
          await browser.navigate(sessionId, tabId, action)
          if (action === 'close') {
            opened.delete(identityOf(sessionId, tabId, browser.root).name)
            pending.delete(sessionId)
          }
          sendJson(res, 200, { ok: true })
        } catch (error) {
          if (errorStatus(error) >= 500 && !(error instanceof HttpError)) ctx.logger?.warn?.(`agent-browser-sidebar: ${error?.message || error}`)
          sendJson(res, errorStatus(error), { error: error instanceof Error ? error.message : 'Unexpected error' })
        }
      },
    })
    return () => disposeRoute?.()
  }, 'agent-browser-sidebar: api')

  ctx.effect(() => {
    const disposeUpgrade = ctx.webServer.registerUpgrade({
      path: `${ROUTE}/stream`,
      auth: 'required',
      handler: (req, socket, head, peer) => {
        sockets.add(socket)
        socket.once('close', () => sockets.delete(socket))
        void (async () => {
          try {
            requireOwner(peer)
            const url = new URL(req.url || `${ROUTE}/stream`, 'http://localhost')
            const sessionId = url.searchParams.get('session') || ''
            const tabId = url.searchParams.get('tab') || ''
            await browser.proxy(req, socket, head, sessionId, tabId)
          } catch (error) {
            if (errorStatus(error) >= 500 && !(error instanceof HttpError)) ctx.logger?.warn?.(`agent-browser-sidebar: ${error?.message || error}`)
            rejectSocket(socket, error)
          }
        })()
      },
    })
    return () => {
      disposeUpgrade?.()
      for (const socket of sockets) socket.destroy()
      sockets.clear()
    }
  }, 'agent-browser-sidebar: stream')

  ctx.effect(() => {
    const disposePending = ctx.webServer.register({
      kind: 'exact',
      path: `${ROUTE}/pending`,
      auth: 'required',
      handler: async (req, res, peer) => {
        try {
          requireOwner(peer)
          const url = new URL(req.url || `${ROUTE}/pending`, 'http://localhost')
          if (req.method === 'GET') {
            const sessionId = url.searchParams.get('session') || ''
            identityOf(sessionId, SIDEBAR_CONTENT_ID, browser.root)
            sendJson(res, 200, { url: pending.get(sessionId) ?? null })
            return
          }
          if (req.method !== 'POST') {
            res.setHeader('allow', 'GET, POST')
            throw new HttpError(405, 'Method not allowed')
          }
          const body = await readJson(req)
          identityOf(body.sessionId, SIDEBAR_CONTENT_ID, browser.root)
          pending.delete(body.sessionId)
          sendJson(res, 200, { ok: true })
        } catch (error) {
          if (errorStatus(error) >= 500 && !(error instanceof HttpError)) ctx.logger?.warn?.(`agent-browser-sidebar: ${error?.message || error}`)
          sendJson(res, errorStatus(error), { error: error instanceof Error ? error.message : 'Unexpected error' })
        }
      },
    })
    return () => disposePending?.()
  }, 'agent-browser-sidebar: pending')

  ctx.effect(() => ctx.tools.register(createLocalBrowserTool({ browser, pending, opened })), 'agent-browser-sidebar: tool')

  ctx.effect(() => () => {
    for (const name of opened) {
      void browser.closeName(name)
    }
    opened.clear()
  }, 'agent-browser-sidebar: sessions')
}
