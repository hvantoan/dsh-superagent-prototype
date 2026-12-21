/** Runnable self-check for @local/dsh-single-user-auth. */
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { apply } from './index.js'
import { AccountStore } from './src/host/account.js'

const tmp = await mkdtemp(join(tmpdir(), 'dsh-single-user-auth-'))
try {
  // --- Account store ---
  {
    const store = new AccountStore(join(tmp, 'unit.json'))
    assert.equal(await store.load(), null)
    assert.throws(() => store.create('bad name', 'password123'), /Tên đăng nhập/)
    assert.throws(() => store.create('admin', 'short'), /8 ký tự/)
    assert.equal(await store.create('admin', 'password123'), true)
    assert.equal(await store.create('other', 'password123'), false)
    assert.equal(await store.verify('admin', 'password123'), true)
    assert.equal(await store.verify('admin', 'wrongpass'), false)
    assert.equal(await store.verify('other', 'password123'), false)
    assert.equal(await store.changePassword('wrongpass', 'newpassword123'), false)
    assert.equal(await store.changePassword('password123', 'newpassword123'), true)
    assert.equal(await store.verify('admin', 'password123'), false)
    assert.equal(await store.verify('admin', 'newpassword123'), true)
    const reloaded = new AccountStore(join(tmp, 'unit.json'))
    assert.equal(await reloaded.verify('admin', 'newpassword123'), true)
  }

  // --- Plugin HTTP integration ---
  const routes = new Map()
  const providers = []
  const listeners = new Map()
  const peers = []
  const prompts = []
  let createdSessions = 0
  let disposePlugin
  const ctx = {
    logger: { warn() {} },
    webServer: {
      protocol: 'http:',
      register(spec) { routes.set(spec.path, spec); return () => routes.delete(spec.path) },
    },
    connection: {
      createPeer(options) {
        const peer = { principal: options.principal, interactions: options.interactions, disposed: false, async dispose() { peer.disposed = true } }
        peers.push(peer)
        return peer
      },
      authentication: {
        register(provider) { providers.push(provider); return async () => {} },
        authenticate(request) {
          for (const provider of providers) {
            const peer = provider.authenticate(request)
            if (peer !== undefined) return { peer }
          }
          return { rejection: 401 }
        },
      },
    },
    sessionController: {
      async create() { createdSessions += 1; return { sessionId: `session-${createdSessions}` } },
      async prompt(request) { prompts.push(request); return { accepted: true } },
    },
    on(event, handler) { listeners.set(event, handler) },
    effect(fn) { disposePlugin = fn() },
  }
  apply(ctx, { stateFile: join(tmp, 'account.json') })
  assert.equal(providers.length, 1)
  assert.equal(listeners.has('webserver/request'), true)
  routes.set('/', { handler: (req, res) => { res.writeHead(200); res.end('app') } })

  const server = createServer(async (req, res) => {
    const middleware = listeners.get('webserver/request')
    try {
      await middleware(req, res, async () => {
        const route = routes.get(new URL(req.url ?? '/', 'http://x').pathname)
        if (route === undefined) { res.writeHead(404); res.end('not found'); return }
        await route.handler(req, res)
      })
    } catch (error) {
      res.writeHead(500); res.end(String(error))
    }
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const base = `http://127.0.0.1:${server.address().port}`
  const call = (path, options = {}) => fetch(base + path, { redirect: 'manual', ...options })
  const form = fields => ({ method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(fields) })
  const cookieOf = response => (response.headers.getSetCookie?.() ?? [response.headers.get('set-cookie') ?? ''])[0].split(';')[0]

  try {
    // Unauthenticated root goes to the login page; the page offers account creation first.
    const root = await call('/')
    assert.equal(root.status, 303)
    assert.equal(root.headers.get('location'), 'login')
    const loginPage = await call('/login')
    assert.equal(loginPage.status, 200)
    assert.match(await loginPage.text(), /Tạo tài khoản/)

    // First POST creates the account and signs in.
    const created = await call('/login', form({ username: 'admin', password: 'password123', confirm: 'password123' }))
    assert.equal(created.status, 303)
    const cookie = cookieOf(created)
    assert.match(cookie, /^dsh_account=/)
    const peer = providers[0].authenticate({ headers: { cookie }, method: 'GET', url: new URL('http://x/') })
    assert.equal(peer.principal.kind, 'owner')
    assert.equal(peer.interactions, 'answer')

    const authedRoot = await call('/', { headers: { cookie } })
    assert.equal(authedRoot.status, 200)
    assert.equal(await authedRoot.text(), 'app')
    const loginAgain = await call('/login', { headers: { cookie } })
    assert.equal(loginAgain.status, 303)

    // MCP requires Basic auth or the session cookie.
    const mcp = (body, headers = {}) => call('/mcp', { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body) })
    const basic = `Basic ${Buffer.from('admin:password123').toString('base64')}`
    assert.equal((await call('/mcp', { method: 'POST', body: '{}' })).status, 401)
    assert.equal((await mcp({ jsonrpc: '2.0', id: 1, method: 'ping' }, { authorization: `Basic ${Buffer.from('admin:wrongpass').toString('base64')}` })).status, 401)
    assert.equal((await call('/mcp')).status, 405)

    const init = await mcp({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'check', version: '1' } } }, { authorization: basic })
    assert.equal(init.status, 200)
    const initJson = await init.json()
    assert.equal(initJson.result.protocolVersion, '2025-06-18')
    assert.equal(initJson.result.serverInfo.name, 'dsh-single-user-auth')

    const list = await mcp({ jsonrpc: '2.0', id: 2, method: 'tools/list' }, { authorization: basic })
    const listJson = await list.json()
    assert.equal(listJson.result.tools[0].name, 'send_task')
    assert.deepEqual(listJson.result.tools[0].inputSchema.required, ['prompt'])

    const sent = await mcp({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'send_task', arguments: { prompt: 'Summarize the repository' } } }, { authorization: basic })
    const sentJson = await sent.json()
    assert.equal(sentJson.result.isError, undefined)
    assert.equal(sentJson.result.structuredContent.session_id, 'session-1')
    assert.equal(sentJson.result.structuredContent.created, true)
    assert.equal(prompts.length, 1)
    assert.equal(prompts[0].sessionId, 'session-1')
    assert.equal(prompts[0].content[0].text, 'Summarize the repository')
    assert.equal(prompts[0].mode, 'queue')
    assert.equal(typeof prompts[0].requestId, 'string')

    const continuedCookie = await mcp({ jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'send_task', arguments: { prompt: 'Continue', session_id: 'existing-id' } } }, { cookie })
    const continuedJson = await continuedCookie.json()
    assert.equal(continuedJson.result.structuredContent.created, false)
    assert.equal(continuedJson.result.structuredContent.session_id, 'existing-id')
    assert.equal(prompts[1].sessionId, 'existing-id')

    const empty = await mcp({ jsonrpc: '2.0', id: 5, method: 'tools/call', params: { name: 'send_task', arguments: { prompt: '   ' } } }, { authorization: basic })
    assert.equal((await empty.json()).result.isError, true)
    const unknownTool = await mcp({ jsonrpc: '2.0', id: 6, method: 'tools/call', params: { name: 'nope', arguments: {} } }, { authorization: basic })
    assert.equal((await unknownTool.json()).error.code, -32602)
    const notification = await mcp({ jsonrpc: '2.0', method: 'notifications/initialized' }, { authorization: basic })
    assert.equal(notification.status, 202)
    const ping = await mcp({ jsonrpc: '2.0', id: 7, method: 'ping' }, { cookie })
    assert.deepEqual((await ping.json()).result, {})

    // Password change signs out every session and requires the new password.
    const accountPage = await call('/account', { headers: { cookie } })
    assert.equal(accountPage.status, 200)
    assert.match(await accountPage.text(), /Đổi mật khẩu/)
    const changed = await call('/account', {
      method: 'POST',
      headers: { cookie, 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ action: 'password', current: 'password123', next: 'newpassword123', confirm: 'newpassword123' }),
    })
    assert.equal(changed.status, 303)
    assert.equal(changed.headers.get('location'), './login?changed=1')
    assert.equal(providers[0].authenticate({ headers: { cookie }, method: 'GET', url: new URL('http://x/') }), undefined)
    assert.equal((await call('/account', { headers: { cookie } })).status, 303)

    const oldLogin = await call('/login', form({ username: 'admin', password: 'password123' }))
    assert.equal(oldLogin.status, 401)
    const newLogin = await call('/login', form({ username: 'admin', password: 'newpassword123' }))
    assert.equal(newLogin.status, 303)
    const newCookie = cookieOf(newLogin)
    assert.match(newCookie, /^dsh_account=/)

    // Five failed attempts in the window lock the source temporarily.
    for (let i = 0; i < 5; i += 1) {
      const failed = await call('/login', form({ username: 'admin', password: 'wrongpass' }))
      assert.equal(failed.status, 401)
    }
    const locked = await call('/login', form({ username: 'admin', password: 'newpassword123' }))
    assert.equal(locked.status, 429)
    assert.equal((await call('/account', { headers: { cookie: newCookie } })).status, 200)
  } finally {
    await new Promise(resolve => server.close(resolve))
    disposePlugin?.()
  }
  console.log('single-user-auth check: PASS')
} finally {
  await rm(tmp, { recursive: true, force: true }).catch(() => {})
}