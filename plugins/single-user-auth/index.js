/** Single-account login for DSH Web plus a remote MCP endpoint that sends tasks to a Session. */
import { randomBytes, randomUUID } from 'node:crypto'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { AccountStore, normalizeUsername, passwordProblem } from './src/host/account.js'

export const name = 'single-user-auth'
export const inject = ['webServer', 'connection', 'connection.authentication', 'sessionController']

const COOKIE = 'dsh_account'
const SESSION_MS = 30 * 24 * 60 * 60 * 1000
const LOGIN_PATH = '/login'
const ACCOUNT_PATH = '/account'
const MCP_PATH = '/mcp'
const MAX_FAILURES = 5
const LOCK_MS = 5 * 60 * 1000
const WINDOW_MS = 10 * 60 * 1000

function header(headers, name) {
  if (headers === null || headers === undefined) return undefined
  if (typeof headers.get === 'function') return headers.get(name) ?? undefined
  const value = headers[name.toLowerCase()] ?? headers[name]
  return Array.isArray(value) ? value.join(', ') : typeof value === 'string' ? value : undefined
}

function cookies(headers) {
  const out = new Map()
  const raw = header(headers, 'cookie') ?? ''
  for (const part of raw.split(';')) {
    const index = part.indexOf('=')
    if (index < 0) continue
    const key = part.slice(0, index).trim()
    if (key && !out.has(key)) out.set(key, part.slice(index + 1).trim())
  }
  return out
}

const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

function page(title, body) {
  return `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${escapeHtml(title)}</title><style>body{font:15px system-ui,sans-serif;background:#111;color:#eee;display:flex;min-height:100vh;align-items:center;justify-content:center;margin:0}main{width:min(360px,90vw);background:#1b1b1b;border:1px solid #333;border-radius:10px;padding:24px}label{display:block;margin:12px 0 4px}input{width:100%;box-sizing:border-box;padding:8px;background:#0d0d0d;border:1px solid #444;border-radius:6px;color:#eee}button{margin-top:16px;width:100%;padding:9px;background:#3b82f6;color:#fff;border:0;border-radius:6px;font-weight:600}button.secondary{background:#333}.msg{padding:8px;border-radius:6px;margin-bottom:10px;background:#3a1d1d}.notice{background:#1d3a24}a{color:#8ab4f8}p{line-height:1.45}</style></head><body><main>${body}</main></body></html>`
}

function html(res, status, title, body) {
  res.writeHead(status, {
    'content-type': 'text/html; charset=utf-8',
    'cache-control': 'no-store',
    'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'",
    'x-frame-options': 'DENY',
    'referrer-policy': 'no-referrer',
  })
  res.end(page(title, body))
}

function redirect(res, location) {
  res.writeHead(303, { location, 'cache-control': 'no-store' })
  res.end()
}

function json(res, status, value) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
  res.end(JSON.stringify(value))
}

function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let size = 0
    req.on('data', chunk => {
      size += chunk.length
      if (size > limit) { reject(new Error('body-too-large')); req.destroy(); return }
      chunks.push(chunk)
    })
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

function isSecure(req, webServer) {
  if (req.socket?.encrypted === true) return true
  const proto = header(req.headers, 'x-forwarded-proto')
  if (proto !== undefined) return proto.split(',')[0].trim().toLowerCase() === 'https'
  return webServer?.protocol === 'https:'
}

function sessionCookie(req, webServer, token, maxAgeSeconds) {
  return `${COOKIE}=${token}; Max-Age=${maxAgeSeconds}; Path=/; HttpOnly; SameSite=Lax${isSecure(req, webServer) ? '; Secure' : ''}`
}

function loginBody({ account, error, notice, username = '' }) {
  const create = account === null
  const messages = `${error ? `<div class="msg">${escapeHtml(error)}</div>` : ''}${notice ? `<div class="msg notice">${escapeHtml(notice)}</div>` : ''}`
  return `<h1>${create ? 'Tạo tài khoản' : 'Đăng nhập'}</h1>${messages}`
    + `<form method="post">`
    + `<label for="u">Tên đăng nhập</label><input id="u" name="username" autocomplete="username" required value="${escapeHtml(username)}">`
    + `<label for="p">Mật khẩu</label><input id="p" name="password" type="password" autocomplete="${create ? 'new-password' : 'current-password'}" required minlength="8">`
    + (create ? `<label for="c">Nhập lại mật khẩu</label><input id="c" name="confirm" type="password" autocomplete="new-password" required minlength="8">` : '')
    + `<button type="submit">${create ? 'Tạo tài khoản' : 'Đăng nhập'}</button></form>`
    + (create ? '<p>Lần đầu sử dụng: tài khoản được tạo sau khi gửi biểu mẫu này.</p>' : '')
}

function accountBody({ username, error, notice }) {
  return `<h1>Tài khoản</h1><p>Đang đăng nhập: <strong>${escapeHtml(username)}</strong></p>`
    + `${error ? `<div class="msg">${escapeHtml(error)}</div>` : ''}${notice ? `<div class="msg notice">${escapeHtml(notice)}</div>` : ''}`
    + `<form method="post"><input type="hidden" name="action" value="password">`
    + `<label for="cur">Mật khẩu hiện tại</label><input id="cur" name="current" type="password" autocomplete="current-password" required>`
    + `<label for="next">Mật khẩu mới</label><input id="next" name="next" type="password" autocomplete="new-password" required minlength="8">`
    + `<label for="cf">Nhập lại mật khẩu mới</label><input id="cf" name="confirm" type="password" autocomplete="new-password" required minlength="8">`
    + `<button type="submit">Đổi mật khẩu</button></form>`
    + `<form method="post"><input type="hidden" name="action" value="logout"><button class="secondary" type="submit">Đăng xuất</button></form>`
    + '<p><a href="./">Mở ứng dụng</a></p>'
}

export function apply(ctx, config = {}) {
  const stateFile = config?.stateFile ?? join(process.env.DSH_HOME ?? join(homedir(), '.dsh'), 'state', 'single-user-auth', 'account.json')
  const store = new AccountStore(stateFile)
  /** @type {Map<string, { peer: any, expiresAt: number }>} */
  const sessions = new Map()
  const attempts = new Map()

  const disposePeer = peer => { try { void peer?.dispose?.().catch?.(() => {}) } catch {} }
  const pruneSessions = () => {
    const now = Date.now()
    for (const [token, session] of sessions) {
      if (session.expiresAt <= now) { sessions.delete(token); disposePeer(session.peer) }
    }
  }
  const sessionFor = token => {
    if (!token) return undefined
    pruneSessions()
    return sessions.get(token)
  }
  const sessionToken = headers => cookies(headers).get(COOKIE)
  const createSession = req => {
    const token = randomBytes(32).toString('base64url')
    const peer = ctx.connection.createPeer({ principal: { kind: 'owner' }, interactions: 'answer' })
    sessions.set(token, { peer, expiresAt: Date.now() + SESSION_MS })
    return token
  }
  const urlOf = req => new URL(req.url ?? '/', 'http://dsh.invalid')
  const failureOf = ip => {
    const now = Date.now()
    const entry = attempts.get(ip)
    if (entry === undefined) return false
    if (entry.resetAt <= now) { attempts.delete(ip); return false }
    return entry.lockedUntil > now
  }
  const recordFailure = ip => {
    const now = Date.now()
    let entry = attempts.get(ip)
    if (entry === undefined || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + WINDOW_MS, lockedUntil: 0 }
      attempts.set(ip, entry)
      if (attempts.size > 1000) attempts.delete(attempts.keys().next().value)
    }
    entry.count += 1
    if (entry.count >= MAX_FAILURES) entry.lockedUntil = now + LOCK_MS
  }
  const clearFailures = ip => { attempts.delete(ip) }
  const clientIp = req => req.socket?.remoteAddress ?? 'unknown'

  // Detect an existing signed-in browser before the SPA sign-in page claims '/'.
  ctx.on('webserver/request', async (req, res, next) => {
    if ((req.method !== 'GET' && req.method !== 'HEAD') || urlOf(req).pathname !== '/') { await next(); return }
    const admission = ctx.connection.authentication.authenticate({
      headers: req.headers, method: req.method, url: urlOf(req), socket: req.socket,
    })
    if ('peer' in admission) { await next(); return }
    redirect(res, 'login')
  })

  ctx.connection.authentication.register({
    authenticate(request) {
      if (request.signal?.aborted || request.socket?.destroyed) return undefined
      return sessionFor(sessionToken(request.headers))?.peer
    },
  })

  ctx.webServer.register({
    kind: 'exact', path: LOGIN_PATH, auth: 'anonymous',
    handler: async (req, res) => {
      if (req.method === 'GET' || req.method === 'HEAD') {
        const account = await store.load()
        if (sessionFor(sessionToken(req.headers)) !== undefined) { redirect(res, './'); return }
        const url = urlOf(req)
        html(res, 200, account === null ? 'Tạo tài khoản' : 'Đăng nhập', loginBody({
          account,
          notice: url.searchParams.get('changed') === '1' ? 'Đã đổi mật khẩu. Hãy đăng nhập lại.' : '',
        }))
        return
      }
      if (req.method !== 'POST') { res.writeHead(405, { allow: 'GET, HEAD, POST' }).end(); return }
      const ip = clientIp(req)
      if (failureOf(ip)) { html(res, 429, 'Tạm khóa', loginBody({ account: await store.load(), error: 'Thử đăng nhập quá nhiều lần. Hãy đợi 5 phút.' })); return }
      let form
      try { form = new URLSearchParams(await readBody(req, 16 * 1024)) } catch { res.writeHead(413).end(); return }
      const account = await store.load()
      const username = normalizeUsername(form.get('username')) ?? ''
      const password = form.get('password') ?? ''
      if (account === null) {
        const problem = (username === '' ? 'Tên đăng nhập 1–64 ký tự, không khoảng trắng.' : undefined) ?? passwordProblem(password)
        if (problem !== undefined || password !== (form.get('confirm') ?? '')) {
          html(res, 400, 'Tạo tài khoản', loginBody({ account, error: problem ?? 'Mật khẩu nhập lại không khớp.', username }))
          return
        }
        if (!(await store.create(username, password))) { redirect(res, './login'); return }
      } else if (!(await store.verify(username, password))) {
        recordFailure(ip)
        html(res, 401, 'Đăng nhập', loginBody({ account, error: 'Tên đăng nhập hoặc mật khẩu không đúng.', username }))
        return
      }
      clearFailures(ip)
      const token = createSession(req)
      res.writeHead(303, {
        location: './', 'cache-control': 'no-store',
        'set-cookie': sessionCookie(req, ctx.webServer, token, Math.floor(SESSION_MS / 1000)),
      })
      res.end()
    },
  })

  ctx.webServer.register({
    kind: 'exact', path: ACCOUNT_PATH, auth: 'anonymous',
    handler: async (req, res) => {
      const token = sessionToken(req.headers)
      const session = sessionFor(token)
      if (session === undefined) { redirect(res, './login'); return }
      const account = await store.load()
      if (account === null) { redirect(res, './login'); return }
      if (req.method === 'GET' || req.method === 'HEAD') {
        html(res, 200, 'Tài khoản', accountBody({ username: account.username }))
        return
      }
      if (req.method !== 'POST') { res.writeHead(405, { allow: 'GET, HEAD, POST' }).end(); return }
      let form
      try { form = new URLSearchParams(await readBody(req, 16 * 1024)) } catch { res.writeHead(413).end(); return }
      if (form.get('action') === 'logout') {
        sessions.delete(token)
        disposePeer(session.peer)
        res.writeHead(303, { location: './login', 'cache-control': 'no-store', 'set-cookie': sessionCookie(req, ctx.webServer, '', 0) })
        res.end()
        return
      }
      const current = form.get('current') ?? ''
      const next = form.get('next') ?? ''
      const problem = passwordProblem(next)
      if (problem !== undefined || next !== (form.get('confirm') ?? '')) {
        html(res, 400, 'Tài khoản', accountBody({ username: account.username, error: problem ?? 'Mật khẩu nhập lại không khớp.' }))
        return
      }
      if (!(await store.changePassword(current, next))) {
        html(res, 401, 'Tài khoản', accountBody({ username: account.username, error: 'Mật khẩu hiện tại không đúng.' }))
        return
      }
      for (const entry of sessions.values()) disposePeer(entry.peer)
      sessions.clear()
      res.writeHead(303, { location: './login?changed=1', 'cache-control': 'no-store', 'set-cookie': sessionCookie(req, ctx.webServer, '', 0) })
      res.end()
    },
  })

  const sendTask = async (args, signal) => {
    if (args === null || typeof args !== 'object' || Array.isArray(args)) return toolError('arguments phải là object.')
    const prompt = args.prompt
    if (typeof prompt !== 'string' || prompt.trim() === '') return toolError('prompt phải là chuỗi không rỗng.')
    if (args.session_id !== undefined && (typeof args.session_id !== 'string' || args.session_id.trim() === '')) {
      return toolError('session_id phải là chuỗi không rỗng.')
    }
    let sessionId = args.session_id
    let created = false
    if (sessionId === undefined) {
      const result = await ctx.sessionController.create({})
      sessionId = result.sessionId
      created = true
    }
    await ctx.sessionController.prompt({
      requestId: randomUUID(), sessionId, mode: 'queue', content: [{ type: 'text', text: prompt }],
    }, signal)
    const payload = { session_id: sessionId, accepted: true, created }
    return { content: [{ type: 'text', text: JSON.stringify(payload) }], structuredContent: payload }
  }

  const authenticateMcp = async req => {
    if (sessionFor(sessionToken(req.headers)) !== undefined) return true
    const authorization = header(req.headers, 'authorization')
    if (authorization === undefined || !/^Basic /i.test(authorization)) return false
    let decoded
    try { decoded = Buffer.from(authorization.slice(6).trim(), 'base64').toString('utf8') } catch { return false }
    const separator = decoded.indexOf(':')
    if (separator < 0) return false
    return store.verify(decoded.slice(0, separator), decoded.slice(separator + 1))
  }

  const mcp = async (req, res) => {
    if (req.method !== 'POST') { res.writeHead(405, { allow: 'POST' }).end(); return }
    if (!(await authenticateMcp(req))) {
      res.writeHead(401, { 'www-authenticate': 'Basic realm="DSH MCP"', 'cache-control': 'no-store' }).end()
      return
    }
    let body
    try { body = JSON.parse(await readBody(req, 1024 * 1024)) } catch (error) {
      json(res, error?.message === 'body-too-large' ? 413 : 400, { jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Invalid JSON' } })
      return
    }
    const batch = Array.isArray(body) ? body : [body]
    const responses = []
    for (const message of batch) {
      if (message === null || typeof message !== 'object' || message.jsonrpc !== '2.0' || typeof message.method !== 'string') {
        if (message !== null && typeof message === 'object' && !('id' in message)) continue
        responses.push({ jsonrpc: '2.0', id: message?.id ?? null, error: { code: -32600, message: 'Invalid Request' } })
        continue
      }
      if (!('id' in message)) continue
      const id = message.id
      const params = message.params ?? {}
      try {
        if (message.method === 'initialize') {
          const requested = typeof params.protocolVersion === 'string' && params.protocolVersion.length <= 64 ? params.protocolVersion : '2025-06-18'
          responses.push({ jsonrpc: '2.0', id, result: {
            protocolVersion: requested,
            capabilities: { tools: { listChanged: false } },
            serverInfo: { name: 'dsh-single-user-auth', version: '0.1.0' },
            instructions: 'Use send_task to submit a task to a DeepSeek Harness Web session.',
          } })
        } else if (message.method === 'ping') {
          responses.push({ jsonrpc: '2.0', id, result: {} })
        } else if (message.method === 'tools/list') {
          responses.push({ jsonrpc: '2.0', id, result: { tools: [{
            name: 'send_task',
            description: 'Send a task text to DeepSeek Harness Web. Starts a new Session unless session_id names an existing one. Returns the accepted session_id; the task runs asynchronously in that Session.',
            inputSchema: {
              type: 'object',
              properties: {
                prompt: { type: 'string', description: 'Task text to send.' },
                session_id: { type: 'string', description: 'Existing DSH session id to continue. Omit to create a new Session.' },
              },
              required: ['prompt'],
              additionalProperties: false,
            },
          }] } })
        } else if (message.method === 'tools/call') {
          if (params.name !== 'send_task') {
            responses.push({ jsonrpc: '2.0', id, error: { code: -32602, message: `Unknown tool: ${String(params.name)}` } })
            continue
          }
          try {
            const result = await sendTask(params.arguments ?? {}, AbortSignal.timeout(60_000))
            responses.push({ jsonrpc: '2.0', id, result })
          } catch (error) {
            ctx.logger?.warn?.(`single-user-auth: send_task failed: ${error instanceof Error ? error.message : String(error)}`)
            responses.push({ jsonrpc: '2.0', id, result: { isError: true, content: [{ type: 'text', text: `send_task failed: ${error instanceof Error ? error.message : String(error)}` }] } })
          }
        } else if (message.method.startsWith('notifications/')) {
          continue
        } else {
          responses.push({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${message.method}` } })
        }
      } catch (error) {
        responses.push({ jsonrpc: '2.0', id, error: { code: -32603, message: error instanceof Error ? error.message : String(error) } })
      }
    }
    if (responses.length === 0) { res.writeHead(202, { 'cache-control': 'no-store' }).end(); return }
    json(res, 200, Array.isArray(body) ? responses : responses[0])
  }

  ctx.webServer.register({ kind: 'exact', path: MCP_PATH, auth: 'anonymous', handler: mcp })

  ctx.effect?.(() => () => {
    for (const entry of sessions.values()) disposePeer(entry.peer)
    sessions.clear()
  })
}

function toolError(message) {
  return { isError: true, content: [{ type: 'text', text: message }] }
}