/** Host entry: authenticated Settings routes and scheduled-turn result delivery. */
import { createTelegramApp } from './src/host/app.js'
import { AppError } from './src/host/bots.js'

const ROUTE_PREFIX = '/__dsh/schedule-telegram'
const MAX_BODY_BYTES = 64 * 1024

export const inject = ['schedule', 'webServer', 'credentials', 'sessions', 'sessionPersistence']

function warn(logger, message) {
  if (typeof logger?.warn !== 'function') return
  try {
    logger.warn(new Error(`[schedule-telegram] ${message}`))
  } catch {
    // Logging must never break a request.
  }
}

function sendJson(res, status, value) {
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  })
  res.end(JSON.stringify(value))
}

async function readJson(req) {
  const contentType = req.headers['content-type']
  const mediaType = typeof contentType === 'string' ? contentType.split(';', 1)[0].trim().toLowerCase() : ''
  if (mediaType !== 'application/json') throw new AppError('unsupported-media-type', 415)
  const declared = Number(req.headers['content-length'] ?? '')
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) throw new AppError('body-too-large', 413)
  const chunks = []
  let total = 0
  for await (const chunk of req) {
    const buffer = Buffer.from(chunk)
    total += buffer.length
    if (total > MAX_BODY_BYTES) throw new AppError('body-too-large', 413)
    chunks.push(buffer)
  }
  let value
  try {
    value = JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    throw new AppError('invalid-body', 400)
  }
  if (value === null || typeof value !== 'object' || Array.isArray(value)) throw new AppError('invalid-body', 400)
  return value
}

/**
 * Build the authenticated request handler for the Settings API.
 * @param {ReturnType<typeof createTelegramApp>} app - Host operations.
 * @param {object} logger - Host logger.
 * @returns {(req: import('node:http').IncomingMessage, res: import('node:http').ServerResponse) => Promise<void>}
 */
export function createHttpHandler(app, logger) {
  return async (req, res) => {
    try {
      const url = new URL(req.url ?? '/', 'http://localhost')
      if (!url.pathname.startsWith(ROUTE_PREFIX)) throw new AppError('not-found', 404)
      const tail = url.pathname.slice(ROUTE_PREFIX.length).replace(/^\/+|\/+$/g, '')
      let parts
      try {
        parts = tail === '' ? [] : tail.split('/').map(decodeURIComponent)
      } catch {
        throw new AppError('not-found', 404)
      }
      const method = (req.method ?? 'GET').toUpperCase()

      if (method === 'GET' && parts.length === 1 && parts[0] === 'bots') {
        sendJson(res, 200, { bots: await app.listBots() })
        return
      }
      if (method === 'POST' && parts.length === 1 && parts[0] === 'bots') {
        sendJson(res, 200, { bots: await app.saveBot(await readJson(req)) })
        return
      }
      if (method === 'POST' && parts.length === 3 && parts[0] === 'bots' && parts[2] === 'test') {
        await readJson(req)
        sendJson(res, 200, await app.testBot(parts[1]))
        return
      }
      if (method === 'DELETE' && parts.length === 2 && parts[0] === 'bots') {
        sendJson(res, 200, { bots: await app.deleteBot(parts[1]) })
        return
      }
      if (method === 'GET' && parts.length === 1 && parts[0] === 'tasks') {
        sendJson(res, 200, { tasks: await app.listTasks() })
        return
      }
      if (method === 'POST' && parts.length === 3 && parts[0] === 'tasks' && parts[2] === 'send') {
        await readJson(req)
        sendJson(res, 200, await app.sendLatestResult(parts[1]))
        return
      }
      throw new AppError('not-found', 404)
    } catch (error) {
      if (error instanceof AppError) {
        sendJson(res, error.status, {
          error: error.code,
          ...(error.detail === undefined ? {} : { detail: error.detail }),
        })
        return
      }
      warn(logger, `request failed (${error instanceof Error ? error.name : 'unknown'})`)
      sendJson(res, 500, { error: 'internal' })
    }
  }
}

/**
 * @param {object} ctx - Host plugin context.
 */
export function apply(ctx) {
  const app = createTelegramApp({
    credentials: ctx.credentials,
    schedule: ctx.schedule,
    sessions: ctx.sessions,
    sessionPersistence: ctx.sessionPersistence,
    fetchImpl: globalThis.fetch,
    logger: ctx.logger,
  })
  ctx.effect(
    () => ctx.webServer.register({
      kind: 'prefix',
      path: ROUTE_PREFIX,
      handler: createHttpHandler(app, ctx.logger),
    }),
    'schedule-telegram: routes',
  )
  ctx.on('session/event', (session, event) => {
    app.observe(session, event)
  })
}
