/** Runnable self-check: unit checks plus a real agent-browser open/stream/input round trip. */
import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { createServer } from 'node:http'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { promisify } from 'node:util'
import { apply, identityOf, normalizeUrl, parseViewportSize, TOOL_NAME } from './index.js'
import { insertTextMessage, keyboardMessages, modifierMask, mouseMessage, pointerPosition, virtualKey } from './src/client/input.js'

const exec = promisify(execFile)
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// --- Pure helper checks.
assert.equal(normalizeUrl('localhost:3000'), 'http://localhost:3000/')
assert.equal(normalizeUrl('https://example.com/a'), 'https://example.com/a')
assert.throws(() => normalizeUrl('file:///etc/passwd'), /Only http and https/)
assert.throws(() => normalizeUrl('javascript:alert(1)'))
assert.throws(() => normalizeUrl('http://user:secret@localhost:3000'), /username or password/)
assert.notEqual(identityOf('s', 'tab-1', '/tmp/p').name, identityOf('s', 'tab-2', '/tmp/p').name)
assert.equal(identityOf('s', 'tab-1', '/tmp/p').name, identityOf('s', 'tab-1', '/tmp/p').name)
assert.match(identityOf('s', 'tab-1', '/tmp/p').name, /^abs-[0-9a-f]{20}$/)
assert.equal(identityOf('s', 'tab-1', '/tmp/p').profileDir, '/tmp/p/' + identityOf('s', 'tab-1', '/tmp/p').name)

const baseEvent = { altKey: false, ctrlKey: false, metaKey: false, shiftKey: false }
const metadata = { deviceWidth: 1280, deviceHeight: 720, pageScaleFactor: 1 }
assert.deepEqual(pointerPosition({ left: 10, top: 20, width: 640, height: 360 }, metadata, 330, 200), { x: 640, y: 360 })
assert.deepEqual(pointerPosition({ left: 0, top: 0, width: 640, height: 360 }, { ...metadata, pageScaleFactor: 2 }, 320, 180), { x: 320, y: 180 })
assert.equal(pointerPosition({ left: 0, top: 0, width: 0, height: 360 }, metadata, 1, 1), undefined)
const typedA = keyboardMessages({ ...baseEvent, key: 'a', code: 'KeyA' })
assert.deepEqual(typedA.down, { type: 'input_keyboard', key: 'a', code: 'KeyA', windowsVirtualKeyCode: 65, modifiers: 0, eventType: 'keyDown', text: 'a' })
assert.equal(typedA.up.eventType, 'keyUp')
assert.equal(keyboardMessages({ ...baseEvent, key: 'ArrowLeft', code: 'ArrowLeft' }).down.eventType, 'rawKeyDown')
assert.equal(virtualKey('ArrowLeft', 'ArrowLeft'), 37)
assert.equal(virtualKey('F1', 'F1'), 112)
assert.equal(modifierMask({ altKey: true, ctrlKey: false, metaKey: false, shiftKey: true }), 9)
assert.deepEqual(insertTextMessage('xin chào'), { type: 'input_insert_text', text: 'xin chào' })
const pressed = mouseMessage('mousePressed', { x: 10, y: 20 }, { ...baseEvent, button: 0, buttons: 1, detail: 1 }, 1)
assert.deepEqual(pressed, { type: 'input_mouse', eventType: 'mousePressed', x: 10, y: 20, button: 'left', buttons: 1, clickCount: 1, modifiers: 0 })

// --- Real integration: fake DSH webserver hosting the plugin's routes in front of agent-browser.
const temp = await mkdtemp(join(tmpdir(), 'dsh-abs-check-'))
const profileRoot = join(temp, 'profiles')
const sessionId = `check-session-${Date.now()}`
const tabId = 'tab-1'
const site = createServer((req, res) => {
  if (req.url === '/two.html') {
    res.writeHead(200, { 'content-type': 'text/html' })
    res.end('<!doctype html><title>Two</title><h1>Two</h1>')
    return
  }
  res.writeHead(200, { 'content-type': 'text/html' })
  res.end(`<!doctype html><html><body style="margin:0">
    <input id="q" style="position:absolute;left:0;top:0;width:320px;height:48px;font-size:20px;box-sizing:border-box">
    <button id="go" style="position:absolute;left:340px;top:0;width:100px;height:48px">Go</button>
    <pre id="out" style="position:absolute;left:0;top:60px;margin:8px">empty</pre>
    <script>document.getElementById('go').onclick=()=>{document.getElementById('out').textContent='clicked'}</script>
  </body></html>`)
})
await new Promise((resolve) => site.listen(0, '127.0.0.1', resolve))
const siteUrl = `http://127.0.0.1:${site.address().port}/`

const routes = new Map()
const stream = { handler: undefined }
let registeredTool
const cleanups = []
const ctx = {
  effect(fn) {
    const dispose = fn()
    if (typeof dispose === 'function') cleanups.push(dispose)
    return dispose
  },
  logger: { warn: (...args) => console.warn(...args) },
  tools: {
    register(tool) {
      registeredTool = tool
      return () => { if (registeredTool === tool) registeredTool = undefined }
    },
  },
  webServer: {
    register(route) {
      routes.set(route.path, route.handler)
      return () => { if (routes.get(route.path) === route.handler) routes.delete(route.path) }
    },
    registerUpgrade(route) { stream.handler = route.handler; return () => { stream.handler = undefined } },
  },
}
apply(ctx, { profileRoot })

const OWNER = { principal: { kind: 'owner' } }
const USER = { principal: { kind: 'user' } }
const host = createServer((req, res) => {
  const peer = req.headers['x-test-peer'] === 'user' ? USER : OWNER
  const pathname = new URL(req.url || '/', 'http://localhost').pathname
  const handler = routes.get(pathname)
  if (handler) return void handler(req, res, peer)
  res.writeHead(404, { 'content-type': 'text/plain' })
  res.end('not found')
})
host.on('upgrade', (req, socket, head) => {
  if (req.url?.startsWith('/agent-browser-sidebar/stream') && stream.handler) stream.handler(req, socket, head, OWNER)
  else socket.destroy()
})
await new Promise((resolve) => host.listen(0, '127.0.0.1', resolve))
const origin = `http://127.0.0.1:${host.address().port}`

const request = async (method, path, body, headers = {}) => {
  const response = await fetch(origin + path, {
    method,
    headers: { ...(body === undefined ? {} : { 'content-type': 'application/json' }), ...headers },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  const text = await response.text()
  let json
  try { json = JSON.parse(text) } catch { json = undefined }
  return { status: response.status, json, text }
}
const action = (value, extra = {}) => request('POST', '/agent-browser-sidebar/api', { sessionId, tabId, action: value, ...extra })
const status = () => request('GET', `/agent-browser-sidebar/api?session=${encodeURIComponent(sessionId)}&tab=${encodeURIComponent(tabId)}`)

const identity = identityOf(sessionId, tabId, profileRoot)
const cli = async (...args) => {
  const { stdout } = await exec('agent-browser', ['--session', identity.name, '--profile', identity.profileDir, '--no-auto-connect', ...args, '--json'], { timeout: 20_000 })
  const parsed = JSON.parse(stdout)
  if (parsed.success !== true) throw new Error(parsed.error || 'CLI failed')
  return parsed.data
}

let ws
try {
  // Status before any open, auth rejection, and URL validation.
  assert.deepEqual((await status()).json, { opened: false })
  assert.equal((await request('GET', `/agent-browser-sidebar/api?session=${encodeURIComponent(sessionId)}&tab=${encodeURIComponent(tabId)}`, undefined, { 'x-test-peer': 'user' })).status, 403)
  assert.equal((await action('open', { url: 'file:///etc/passwd' })).status, 400)
  assert.deepEqual(parseViewportSize('390', 844), { width: 390, height: 844 })
  assert.throws(() => parseViewportSize(100, 800), /Viewport width/)
  assert.throws(() => parseViewportSize(390, 3000), /Viewport width/)
  assert.throws(() => parseViewportSize(390.5, 844), /whole numbers/)

  const opened = await action('open', { url: siteUrl })
  assert.equal(opened.status, 200, opened.text)
  assert.equal(opened.json.url, siteUrl)
  assert.deepEqual((await status()).json, { opened: true })
  assert.equal((await action('reload')).status, 200)

  // Responsive viewport changes reach the real browser before the stream is opened.
  assert.equal((await action('viewport', { width: 100, height: 800 })).status, 400)
  const mobile = await action('viewport', { width: 390, height: 844 })
  assert.equal(mobile.status, 200, mobile.text)
  assert.deepEqual(mobile.json, { width: 390, height: 844 })
  assert.deepEqual((await cli('eval', '({ width: innerWidth, height: innerHeight })')).result, { width: 390, height: 844 })
  const desktop = await action('viewport', { width: 1280, height: 800 })
  assert.equal(desktop.status, 200, desktop.text)
  assert.deepEqual(desktop.json, { width: 1280, height: 800 })

  // Connect through the DSH-authenticated proxy and require a real JPEG frame.
  ws = new WebSocket(`ws://127.0.0.1:${host.address().port}/agent-browser-sidebar/stream?session=${encodeURIComponent(sessionId)}&tab=${encodeURIComponent(tabId)}`)
  const firstFrame = new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('no stream frame within 15s')), 15_000)
    ws.addEventListener('message', (event) => {
      let message
      try { message = JSON.parse(event.data) } catch { return }
      if (message.type !== 'frame') return
      try { ws.send(JSON.stringify({ type: 'ack', seq: message.seq })) } catch { /* socket closing */ }
      clearTimeout(timer)
      resolve(message)
    })
    ws.addEventListener('error', () => { clearTimeout(timer); reject(new Error('WebSocket failed')) })
  })
  const frame = await firstFrame
  assert.equal(typeof frame.seq, 'number')
  assert.ok(frame.data.length > 500, 'frame payload should be a JPEG')
  assert.equal(frame.metadata.deviceWidth, 1280)
  await sleep(400)

  // Drive the page through the proxied stream: click the input, type, click the button.
  const send = (message) => ws.send(JSON.stringify(message))
  const pointer = (eventType, x, y, buttons, clickCount) => send(mouseMessage(eventType, { x, y }, { ...baseEvent, button: 0, buttons, detail: clickCount }, clickCount))
  pointer('mousePressed', 60, 24, 1, 1)
  pointer('mouseReleased', 60, 24, 0, 0)
  await sleep(150)
  for (const char of 'abc') {
    const { down, up } = keyboardMessages({ ...baseEvent, key: char, code: `Key${char.toUpperCase()}` })
    send(down)
    send(up)
    await sleep(40)
  }
  await sleep(100)
  pointer('mousePressed', 390, 24, 1, 1)
  pointer('mouseReleased', 390, 24, 0, 0)
  await sleep(400)
  assert.equal((await cli('get', 'value', '#q')).value, 'abc')
  assert.equal((await cli('get', 'text', '#out')).text, 'clicked')

  // Navigation actions round-trip through the same host session.
  assert.equal((await action('open', { url: `${siteUrl}two.html` })).status, 200)
  await sleep(300)
  assert.match((await cli('get', 'url')).url, /\/two\.html$/)
  assert.equal((await action('back')).status, 200)
  await sleep(300)
  assert.equal((await cli('get', 'url')).url, siteUrl)
  assert.equal((await action('forward')).status, 200)
  await sleep(300)
  assert.match((await cli('get', 'url')).url, /\/two\.html$/)

  ws.close()
  ws = undefined
  assert.equal((await action('close')).status, 200)
  assert.deepEqual((await status()).json, { opened: false })

  // The agent-facing tool opens the same one-per-session browser and queues a sidebar reveal.
  assert.equal(registeredTool?.name, TOOL_NAME)
  const toolSession = `tool-session-${Date.now()}`
  const toolExec = { agent: { session: { id: toolSession } }, signal: new AbortController().signal }
  const toolResult = await registeredTool.execute({ url: siteUrl.replace(/^http:\/\//, '') }, toolExec)
  assert.deepEqual(toolResult, { url: siteUrl, opened: true })
  assert.match(registeredTool.output.render({}, toolResult)[0].text, /Local web/)
  await assert.rejects(() => registeredTool.execute({ url: siteUrl }, { signal: toolExec.signal }), /active session/)
  await assert.rejects(() => registeredTool.execute({ url: 'file:///etc/passwd' }, toolExec), /Only http and https/)
  const toolPending = `/agent-browser-sidebar/pending?session=${encodeURIComponent(toolSession)}`
  assert.equal((await request('GET', toolPending)).json.url, siteUrl)
  assert.equal((await request('GET', toolPending, undefined, { 'x-test-peer': 'user' })).status, 403)
  assert.equal((await request('POST', '/agent-browser-sidebar/pending', { sessionId: toolSession })).status, 200)
  assert.deepEqual((await request('GET', toolPending)).json, { url: null })
  assert.equal((await request('POST', '/agent-browser-sidebar/api', {
    sessionId: toolSession, tabId: 'sidebar://agent-browser', action: 'close',
  })).status, 200)
  console.log('agent-browser-sidebar check: PASS')
} finally {
  if (ws) ws.close()
  await action('close').catch(() => {})
  for (const dispose of cleanups.reverse()) await dispose()
  await new Promise((resolve) => host.close(resolve))
  await new Promise((resolve) => site.close(resolve))
  await rm(temp, { recursive: true, force: true })
}
