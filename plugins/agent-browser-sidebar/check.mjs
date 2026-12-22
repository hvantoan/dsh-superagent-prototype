/** Runnable self-check: unit checks plus a real agent-browser open/stream/input round trip. */
import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { createServer } from 'node:http'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { promisify } from 'node:util'
import { apply, identityOf, normalizeUrl, parseViewportSize, SHARED_PROFILE_SUBDIR, SHARED_SESSION_NAME, SKILL_NAME, TOOL_NAME, TOOL_NAMES } from './index.js'
import { createTabRegistry } from './src/host/tab-registry.js'
import { insertTextMessage, keyboardMessages, modifierMask, mouseMessage, pointerPosition, virtualKey } from './src/client/input.js'

const exec = promisify(execFile)
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// --- Pure helper checks.
assert.equal(normalizeUrl('localhost:3000'), 'http://localhost:3000/')
assert.equal(normalizeUrl('https://example.com/a'), 'https://example.com/a')
assert.throws(() => normalizeUrl('file:///etc/passwd'), /Only http and https/)
assert.throws(() => normalizeUrl('javascript:alert(1)'))
assert.throws(() => normalizeUrl('http://user:secret@localhost:3000'), /username or password/)
assert.equal(identityOf('s1', 'tab-1', '/tmp/p').name, SHARED_SESSION_NAME)
assert.equal(identityOf('s2', 'tab-2', '/tmp/p').name, SHARED_SESSION_NAME)
assert.equal(identityOf('s1', 'tab-1', '/tmp/p').profileDir, `/tmp/p/${SHARED_PROFILE_SUBDIR}`)
assert.equal(identityOf('s2', 'tab-2', '/tmp/p').profileDir, `/tmp/p/${SHARED_PROFILE_SUBDIR}`)
assert.notEqual(identityOf('s1', 'tab-1', '/tmp/p').key, identityOf('s1', 'tab-2', '/tmp/p').key)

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
const registeredTools = new Map()
const registeredSkills = new Map()
const savedImages = []
const cleanups = []
const ctx = {
  effect(fn) {
    const dispose = fn()
    if (typeof dispose === 'function') cleanups.push(dispose)
    return dispose
  },
  logger: { warn: (...args) => console.warn(...args) },
  attachments: {
    async saveImage(input) {
      savedImages.push(input)
      return {
        attachmentId: `att-${savedImages.length}`,
        mediaType: input.mediaType,
        bytes: input.data.length,
        width: 1280,
        height: 800,
        name: input.name,
      }
    },
  },
  skills: {
    register(skill) {
      registeredSkills.set(skill.name, skill)
      return () => { if (registeredSkills.get(skill.name) === skill) registeredSkills.delete(skill.name) }
    },
  },
  tools: {
    register(tool) {
      registeredTools.set(tool.name, tool)
      return () => { if (registeredTools.get(tool.name) === tool) registeredTools.delete(tool.name) }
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
const prefsPath = join(temp, 'prefs.json')
const tabStatePath = join(temp, 'tab-sessions.json')
const testSessionName = `abs-check-${process.pid}-${Date.now()}`

// --- Tab-registry persistence & reconciliation unit test.
{
  const regPath = join(temp, 'unit-tab-sessions.json')
  const reg = createTabRegistry({ statePath: regPath })
  await reg.bindTab({ tabId: 't1', targetId: 'TARGET-A', url: 'http://a.test/', title: 'A', active: true }, 'sess-a')
  await reg.bindTab({ tabId: 't2', targetId: 'TARGET-B', url: 'http://b.test/', title: 'B', active: true }, 'sess-b')
  await reg.flush()

  // Simulate daemon restart: targetIds survive even when tabIds are renumbered.
  const reloaded = createTabRegistry({ statePath: regPath })
  const enriched = await reloaded.enrichTabs([
    { tabId: 't9', targetId: 'TARGET-A', url: 'http://a.test/', title: 'A', active: false },
    { tabId: 't10', targetId: 'TARGET-B', url: 'http://b.test/', title: 'B', active: true },
  ], 'sess-a')
  assert.equal(enriched[0].sessionId, 'sess-a')
  assert.equal(enriched[0].isCurrentSession, true)
  assert.equal(enriched[1].sessionId, 'sess-b')
  assert.equal(enriched[1].isCurrentSession, false)
  const activeA = await reloaded.getActiveForSession('sess-a', [
    { tabId: 't9', targetId: 'TARGET-A', url: 'http://a.test/', title: 'A', active: false },
    { tabId: 't10', targetId: 'TARGET-B', url: 'http://b.test/', title: 'B', active: true },
  ])
  assert.equal(activeA?.tabId, 't9')
}

apply(ctx, { profileRoot, prefsPath, tabStatePath, sharedSessionName: testSessionName })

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

const identity = identityOf(sessionId, tabId, profileRoot, testSessionName)
const cli = async (...args) => {
  const { stdout } = await exec('agent-browser', ['--session', identity.name, '--profile', identity.profileDir, '--no-auto-connect', ...args, '--json'], { timeout: 20_000 })
  const parsed = JSON.parse(stdout)
  if (parsed.success !== true) throw new Error(parsed.error || 'CLI failed')
  return parsed.data
}

let ws
try {
  // Status before any open, auth rejection, and URL validation.
  assert.equal((await status()).json.opened, false)
  assert.equal((await status()).json.sharedOpened, false)
  assert.equal((await request('GET', `/agent-browser-sidebar/api?session=${encodeURIComponent(sessionId)}&tab=${encodeURIComponent(tabId)}`, undefined, { 'x-test-peer': 'user' })).status, 403)
  assert.equal((await action('open', { url: 'file:///etc/passwd' })).status, 400)
  assert.deepEqual(parseViewportSize('390', 844), { width: 390, height: 844 })
  assert.throws(() => parseViewportSize(100, 800), /Viewport width/)
  assert.throws(() => parseViewportSize(390, 3000), /Viewport width/)
  assert.throws(() => parseViewportSize(390.5, 844), /whole numbers/)

  const opened = await action('open', { url: siteUrl })
  assert.equal(opened.status, 200, opened.text)
  assert.equal(opened.json.url, siteUrl)
  assert.equal((await status()).json.opened, true)
  assert.equal((await status()).json.sharedOpened, true)
  assert.equal((await status()).json.profileDir, join(profileRoot, SHARED_PROFILE_SUBDIR))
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

  // Shared backend multi-session test: Session B opens a second tab in the SAME browser & profile.
  const sessionB = `check-session-b-${Date.now()}`
  const openedB = await request('POST', '/agent-browser-sidebar/api', { sessionId: sessionB, tabId, action: 'open', url: `${siteUrl}two.html` })
  assert.equal(openedB.status, 200, openedB.text)
  const statusA = await status()
  assert.equal(statusA.json.opened, true)
  assert.equal(statusA.json.tabs.length, 2)
  assert.equal(statusA.json.tabs.filter((t) => t.sessionId === sessionId).length, 1)
  assert.equal(statusA.json.tabs.filter((t) => t.sessionId === sessionB).length, 1)
  assert.equal(statusA.json.tabs.find((t) => t.sessionId === sessionId)?.isCurrentSession, true)
  assert.equal(statusA.json.tabs.find((t) => t.sessionId === sessionB)?.isCurrentSession, false)

  // Activate Session A switches shared browser back to Session A's tab.
  const activatedA = await request('POST', '/agent-browser-sidebar/api', { sessionId, tabId, action: 'activate' })
  assert.equal(activatedA.status, 200)
  assert.match((await cli('get', 'url')).url, /\/two\.html$/)

  // Closing Session B removes ONLY Session B's tab while keeping Session A alive.
  const closedB = await request('POST', '/agent-browser-sidebar/api', { sessionId: sessionB, tabId, action: 'close' })
  assert.equal(closedB.status, 200)
  assert.equal(closedB.json.closedShared, false)
  assert.equal((await status()).json.opened, true)
  assert.equal((await status()).json.tabs.length, 1)

  ws.close()
  ws = undefined
  assert.equal((await action('close')).status, 200)
  assert.equal((await status()).json.opened, false)
  assert.equal((await status()).json.sharedOpened, false)

  // All 4 agent-facing tools and the embedded skill are registered.
  for (const name of TOOL_NAMES) assert.ok(registeredTools.has(name), `missing tool ${name}`)
  assert.ok(registeredSkills.has(SKILL_NAME), `missing skill ${SKILL_NAME}`)
  const openTool = registeredTools.get(TOOL_NAME)
  const snapshotTool = registeredTools.get('local_browser_snapshot')
  const actTool = registeredTools.get('local_browser_act')
  const inspectTool = registeredTools.get('local_browser_inspect')

  // ToolGuidance auto-routing metadata on local_browser_open.
  assert.equal(openTool.guidance?.order, 'TOOL_COMPUTER_USE')
  assert.equal(openTool.guidance?.section, 'tool:local_browser_open')
  assert.match(openTool.guidance?.text || '', /local_browser_/)
  assert.match(openTool.guidance?.text || '', /Take over/)

  const toolSession = `tool-session-${Date.now()}`
  const toolExec = { agent: { session: { id: toolSession } }, signal: new AbortController().signal }
  const toolResult = await openTool.execute({ url: siteUrl.replace(/^http:\/\//, '') }, toolExec)
  assert.deepEqual(toolResult, { url: siteUrl, opened: true })
  assert.match(openTool.output.render({}, toolResult)[0].text, /Local web/)
  await assert.rejects(() => openTool.execute({ url: siteUrl }, { signal: toolExec.signal }), /active session/)
  await assert.rejects(() => openTool.execute({ url: 'file:///etc/passwd' }, toolExec), /Only http and https/)
  const toolPending = `/agent-browser-sidebar/pending?session=${encodeURIComponent(toolSession)}`
  assert.equal((await request('GET', toolPending)).json.url, siteUrl)
  assert.equal((await request('GET', toolPending, undefined, { 'x-test-peer': 'user' })).status, 403)
  assert.equal((await request('POST', '/agent-browser-sidebar/pending', { sessionId: toolSession })).status, 200)
  assert.deepEqual((await request('GET', toolPending)).json, { url: null })

  // Reopening after the sidebar tab was closed restores the session tab and queues the URL again.
  assert.equal((await request('POST', '/agent-browser-sidebar/api', { sessionId: toolSession, tabId: 'sidebar://agent-browser', action: 'close' })).status, 200)
  const reopened = await openTool.execute({ url: siteUrl }, toolExec)
  assert.equal(reopened.opened, true)
  assert.equal((await request('GET', toolPending)).json.url, siteUrl)
  const toolStatus = await request('GET', `/agent-browser-sidebar/api?session=${encodeURIComponent(toolSession)}&tab=${encodeURIComponent(tabId)}`)
  assert.equal(toolStatus.json.opened, true)
  assert.equal((await request('POST', '/agent-browser-sidebar/pending', { sessionId: toolSession })).status, 200)

  // Snapshot -> Act -> Inspect (text, url, console, errors, screenshot) round-trip.
  const snap = await snapshotTool.execute({ interactive: true, compact: true }, toolExec)
  assert.match(snap.text, /\[UNTRUSTED PAGE DATA: snapshot/)
  assert.match(snap.text, /\[ref=e\d+\]/)
  const inputMatch = snap.text.match(/textbox.*?\[ref=(e\d+)\]|\[ref=(e\d+)\].*?textbox/i)
  const inputRef = inputMatch?.[1] || inputMatch?.[2]
  const buttonMatch = snap.text.match(/button.*?Go.*?\[ref=(e\d+)\]|\[ref=(e\d+)\].*?button/i)
  const buttonRef = buttonMatch?.[1] || buttonMatch?.[2]
  const actResult = await actTool.execute({
    steps: [
      { op: 'fill', target: inputRef ? `@${inputRef}` : '#q', text: 'xyz' },
      { op: 'click', target: buttonRef ? `@${buttonRef}` : '#go' },
    ],
  }, toolExec)
  assert.equal(actResult.stepsCompleted, 2)
  await sleep(250)
  const textOut = await inspectTool.execute({ kind: 'text', selector: '#out' }, toolExec)
  assert.match(textOut.text, /clicked/)
  const urlOut = await inspectTool.execute({ kind: 'url' }, toolExec)
  assert.match(urlOut.text, new RegExp(siteUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
  assert.match((await inspectTool.execute({ kind: 'console' }, toolExec)).text, /\[UNTRUSTED PAGE DATA: console/)
  assert.match((await inspectTool.execute({ kind: 'errors' }, toolExec)).text, /\[UNTRUSTED PAGE DATA: errors/)
  const shot = await inspectTool.execute({ kind: 'screenshot' }, toolExec)
  assert.equal(shot.kind, 'screenshot')
  assert.ok(shot.attachment?.attachmentId)
  const renderedShot = inspectTool.output.render({ kind: 'screenshot' }, shot)
  assert.equal(renderedShot[1]?.type, 'image')
  assert.equal(renderedShot[1]?.attachment?.attachmentId, shot.attachment.attachmentId)
  assert.equal(savedImages.length, 1)

  // Multi-tab flow: open t2, inspect tabs, verify Active tab header in snapshot, switch to t1, validate API, close t2.
  const tabNewResult = await actTool.execute({ steps: [{ op: 'tab_new', url: `${siteUrl}two.html` }] }, toolExec)
  assert.equal(tabNewResult.stepsCompleted, 1)
  await sleep(250)
  const tabsOut = await inspectTool.execute({ kind: 'tabs' }, toolExec)
  assert.match(tabsOut.text, /"tabId": "t1"/)
  assert.match(tabsOut.text, /"tabId": "t2"/)
  assert.match(tabsOut.text, /two\.html/)
  const snapT2 = await snapshotTool.execute({}, toolExec)
  assert.match(snapT2.text, /^Active tab: t2 — .*two\.html \(2 tabs open\)/)
  await actTool.execute({ steps: [{ op: 'tab_switch', tabId: 't1' }] }, toolExec)
  await sleep(200)
  assert.match((await inspectTool.execute({ kind: 'url' }, toolExec)).text, new RegExp(siteUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
  assert.equal((await request('POST', '/agent-browser-sidebar/api', {
    sessionId: toolSession, tabId: 'sidebar://agent-browser', action: 'tab_switch', targetTabId: '2',
  })).status, 400)
  assert.equal((await request('POST', '/agent-browser-sidebar/api', {
    sessionId: toolSession, tabId: 'sidebar://agent-browser', action: 'tab_close', targetTabId: 't2',
  })).status, 200)
  await sleep(200)
  const tabsAfterClose = await inspectTool.execute({ kind: 'tabs' }, toolExec)
  assert.doesNotMatch(tabsAfterClose.text, /"tabId": "t2"/)

  // Single-writer takeover lock via /agent-browser-sidebar/control.
  const controlUrl = `/agent-browser-sidebar/control?session=${encodeURIComponent(toolSession)}`
  assert.deepEqual((await request('GET', controlUrl)).json, { mode: 'idle', action: null })
  assert.equal((await request('GET', controlUrl, undefined, { 'x-test-peer': 'user' })).status, 403)
  assert.equal((await request('POST', '/agent-browser-sidebar/control', { sessionId: toolSession, mode: 'user' })).status, 200)
  assert.deepEqual((await request('GET', controlUrl)).json, { mode: 'user', action: null })
  await assert.rejects(() => actTool.execute({ steps: [{ op: 'reload' }] }, toolExec), /manual control/)
  await assert.rejects(() => actTool.execute({ steps: [{ op: 'tab_switch', tabId: 't1' }] }, toolExec), /manual control/)
  await assert.rejects(() => snapshotTool.execute({}, toolExec), /manual control/)
  await assert.rejects(() => inspectTool.execute({ kind: 'url' }, toolExec), /manual control/)
  await assert.rejects(() => openTool.execute({ url: siteUrl }, toolExec), /manual control/)
  assert.equal((await request('POST', '/agent-browser-sidebar/control', { sessionId: toolSession, mode: 'idle' })).status, 200)
  assert.deepEqual((await request('GET', controlUrl)).json, { mode: 'idle', action: null })
  assert.equal((await actTool.execute({ steps: [{ op: 'reload' }] }, toolExec)).stepsCompleted, 1)

  // Closing the user's last browser tab releases the takeover lock so the agent can open again.
  assert.equal((await request('POST', '/agent-browser-sidebar/control', { sessionId: toolSession, mode: 'user' })).status, 200)
  assert.equal((await request('POST', '/agent-browser-sidebar/api', { sessionId: toolSession, tabId: 'sidebar://agent-browser', action: 'tab_close', targetTabId: 't1' })).status, 200)
  assert.deepEqual((await request('GET', controlUrl)).json, { mode: 'idle', action: null })
  assert.equal((await openTool.execute({ url: siteUrl }, toolExec)).opened, true)
  assert.equal((await request('POST', '/agent-browser-sidebar/pending', { sessionId: toolSession })).status, 200)

  // Host config API: owner-only, validation, persistence, and dynamic maxActSteps enforcement.
  assert.equal((await request('GET', '/agent-browser-sidebar/config', undefined, { 'x-test-peer': 'user' })).status, 403)
  assert.equal((await request('POST', '/agent-browser-sidebar/config', { theme: 'paper' }, { 'x-test-peer': 'user' })).status, 403)
  const defaultCfg = await request('GET', '/agent-browser-sidebar/config')
  assert.equal(defaultCfg.status, 200)
  assert.equal(defaultCfg.json.theme, 'auto')
  assert.equal(defaultCfg.json.streamMaxFps, 12)
  assert.equal(defaultCfg.json.maxActSteps, 15)
  assert.equal(defaultCfg.json.profileRoot, join(profileRoot, SHARED_PROFILE_SUBDIR))
  assert.equal(defaultCfg.json.sharedProfileDir, join(profileRoot, SHARED_PROFILE_SUBDIR))
  assert.equal(defaultCfg.json.sharedSessionName, testSessionName)

  assert.equal((await request('POST', '/agent-browser-sidebar/config', { streamMaxFps: 99 })).status, 400)
  assert.equal((await request('POST', '/agent-browser-sidebar/config', { quickUrls: ['file:///etc/passwd'] })).status, 400)
  assert.equal((await request('POST', '/agent-browser-sidebar/config', { theme: 'neon' })).status, 400)

  const updatedCfg = await request('POST', '/agent-browser-sidebar/config', {
    theme: 'graphite',
    defaultViewport: { preset: 'tablet', width: 768, height: 1024 },
    quickUrls: 'localhost:3000\nlocalhost:4173',
    streamMaxFps: 20,
    maxActSteps: 2,
  })
  assert.equal(updatedCfg.status, 200)
  assert.equal(updatedCfg.json.theme, 'graphite')
  assert.deepEqual(updatedCfg.json.defaultViewport, { preset: 'tablet', width: 768, height: 1024 })
  assert.deepEqual(updatedCfg.json.quickUrls, ['localhost:3000', 'localhost:4173'])
  assert.equal(updatedCfg.json.streamMaxFps, 20)
  assert.equal(updatedCfg.json.maxActSteps, 2)
  await assert.rejects(
    () => actTool.execute({ steps: [{ op: 'reload' }, { op: 'reload' }, { op: 'reload' }] }, toolExec),
    /1–2 actions/,
  )
  // Restore default maxActSteps for cleanliness.
  assert.equal((await request('POST', '/agent-browser-sidebar/config', { maxActSteps: 15 })).status, 200)

  // Closing the last tab via tab_close shuts down the shared daemon automatically.
  const openedSingle = await request('POST', '/agent-browser-sidebar/api', {
    sessionId: toolSession, tabId: 'sidebar://agent-browser', action: 'open', url: siteUrl,
  })
  assert.equal(openedSingle.status, 200)
  const lastTabClose = await request('POST', '/agent-browser-sidebar/api', {
    sessionId: toolSession, tabId: 'sidebar://agent-browser', action: 'tab_close',
  })
  assert.equal(lastTabClose.status, 200)
  assert.equal(lastTabClose.json.closedShared, true)
  assert.equal((await request('GET', `/agent-browser-sidebar/api?session=${encodeURIComponent(toolSession)}&tab=sidebar%3A%2F%2Fagent-browser`)).json.sharedOpened, false)

  console.log('agent-browser-sidebar check: PASS')
} catch (error) {
  console.error('agent-browser-sidebar check FAILED:', error)
  throw error
} finally {
  if (ws) ws.close()
  await action('close').catch(() => {})
  for (const dispose of cleanups.reverse()) await dispose()
  await new Promise((resolve) => host.close(resolve))
  await new Promise((resolve) => site.close(resolve))
  await rm(temp, { recursive: true, force: true, maxRetries: 5, retryDelay: 250 }).catch((err) => {
    console.warn('cleanup warning:', err?.message || err)
  })
}
