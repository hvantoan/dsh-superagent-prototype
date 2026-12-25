/**
 * Runnable self-check for vt-wireframe v2:
 * - Pure Scene Graph core engine (tokens, variants, nested instances, slots, swapInstance, cycle guard, compiler, seed)
 * - Global atomic store ($DSH_HOME/state/vt-wireframe), permissions, path-traversal protection, mutation serialization
 * - Owner-only HTTP API, SSE live push, offline HTML export, preview CSP sandbox headers
 * - All 8 Cordis/DSH agent tools full Design-System-first lifecycle
 * - Built client.js bundle contract & security invariants
 * - Legacy v0.1 cleanup & root wireframes/ preservation
 */
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { existsSync } from 'node:fs'
import { mkdtemp, readFile, rm, stat, symlink } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

import {
  SCHEMA_VERSION,
  DEVICE_PRESETS,
  isValidId,
  validateProject,
  validateTokenMap,
  findNodeById,
  updateNodeById,
  appendChildById,
  removeNodeById,
  summarizeProject,
  isSafeCssValue,
  resolveTokenValue,
  getIconSvg,
  ICON_NAMES,
  selectVariant,
  resolveTree,
  MAX_RESOLVE_DEPTH,
  compileScreenHtml,
  compileProjectHtml,
  autoArrangeProject,
  createSeedProject,
  STARTER_THEME_NAMES,
  STARTER_COMPONENT_IDS,
  applyStarterKit,
  isSafeSvgPath,
  contrastRatio,
  lintProject,
} from './src/core/index.js'

import {
  apply,
  inject,
  TOOL_NAMES,
  SKILL_NAME,
  createWireframeStore,
  createEventBus,
  defaultStateDir,
} from './index.js'

const pluginDir = dirname(fileURLToPath(import.meta.url))
const repoRoot = resolve(pluginDir, '..', '..')
const require = createRequire(import.meta.url)

// --- 1. Core Scene Graph unit checks ---
{
  assert.equal(SCHEMA_VERSION, 2)
  assert.equal(DEVICE_PRESETS.mobile.width, 390)
  assert.equal(DEVICE_PRESETS.web.width, 1280)
  assert.equal(DEVICE_PRESETS.desktop.width, 1440)
  assert.equal(isValidId('taskflow-ds'), true)
  assert.equal(isValidId('../etc/passwd'), false)
  assert.equal(isValidId('bad/id'), false)
  assert.equal(isValidId(''), false)

  // Seed project validation
  const seed = createSeedProject()
  const seedCheck = validateProject(seed)
  assert.equal(seedCheck.ok, true, `Seed validation failed: ${seedCheck.errors.join('; ')}`)
  assert.ok(seed.components.button)
  assert.ok(seed.components.card)
  assert.ok(seed.screens.length >= 2)
  assert.ok(Object.keys(seed.tokens.themes).includes('default'))
  assert.ok(Object.keys(seed.tokens.themes).includes('dark'))

  // Icons & CSS/URL sanitization
  assert.ok(ICON_NAMES.length >= 30)
  assert.match(getIconSvg('home', { size: 20, color: '#111827' }), /<svg[\s\S]*viewBox="0 0 24 24"/)
  assert.equal(isSafeCssValue('#2563eb'), true)
  assert.equal(isSafeCssValue('red; background:url(javascript:alert(1))'), false)
  assert.equal(isSafeCssValue('red } </style><script>'), false)
  assert.equal(isSafeCssValue('image-set("http://evil.com/x.png" 1x)'), false)
  assert.equal(isSafeCssValue('-webkit-image-set("http://evil.com/x.png" 1x)'), false)
  assert.equal(isSafeCssValue('src("http://evil.com/x.png")'), false)
  assert.equal(isSafeCssValue('cross-fade(url(http://evil.com/a.png), red)'), false)
  assert.equal(isSafeCssValue('red\nbackground: blue'), false)
  assert.equal(isSafeCssValue('red\r\nbackground: blue'), false)
  assert.equal(validateTokenMap({ 'color.bad': 'red; color: blue' }).ok, false)
  assert.equal(resolveTokenValue('$color.primary', seed.tokens.themes.default), seed.tokens.themes.default['color.primary'])

  // Multi-axis variant selection (exact, partial, fallback)
  const btn = seed.components.button
  assert.deepEqual(selectVariant(btn, { variant: 'secondary', size: 'lg' }).props, { variant: 'secondary', size: 'lg' })
  assert.deepEqual(selectVariant(btn, { variant: 'ghost' }).props, { variant: 'ghost', size: 'md' })
  assert.ok(selectVariant(btn, { variant: 'nonexistent', size: 'tiny' }))

  // Immutable tree helpers
  const sampleTree = { id: 'root', type: 'stack', direction: 'column', children: [{ id: 'a', type: 'text', text: 'One' }] }
  assert.equal(findNodeById(sampleTree, 'a').text, 'One')
  const updated = updateNodeById(sampleTree, 'a', (n) => ({ ...n, text: 'Two' }))
  assert.equal(findNodeById(sampleTree, 'a').text, 'One')
  assert.equal(findNodeById(updated, 'a').text, 'Two')
  const appended = appendChildById(sampleTree, 'root', { id: 'b', type: 'rect', width: 10, height: 10 })
  assert.equal(appended.children.length, 2)
  assert.equal(removeNodeById(appended, 'b').children.length, 1)

  // Cycle detection & max depth guard
  const cyclic = createSeedProject()
  cyclic.components.loopA = {
    id: 'loopA',
    name: 'LoopA',
    pageId: 'components',
    x: 0,
    y: 0,
    variantAxes: { state: ['default'] },
    defaultVariant: { state: 'default' },
    slots: [],
    variants: [{
      id: 'loopA-default',
      props: { state: 'default' },
      root: { id: 'la-root', type: 'stack', direction: 'column', children: [{ id: 'call-b', type: 'instance', componentId: 'loopB' }] },
    }],
  }
  cyclic.components.loopB = {
    id: 'loopB',
    name: 'LoopB',
    pageId: 'components',
    x: 0,
    y: 0,
    variantAxes: { state: ['default'] },
    defaultVariant: { state: 'default' },
    slots: [],
    variants: [{
      id: 'loopB-default',
      props: { state: 'default' },
      root: { id: 'lb-root', type: 'stack', direction: 'column', children: [{ id: 'call-a', type: 'instance', componentId: 'loopA' }] },
    }],
  }
  const resolvedCycle = resolveTree({ id: 'top', type: 'instance', componentId: 'loopA' }, cyclic)
  const serializedCycle = JSON.stringify(resolvedCycle)
  assert.match(serializedCycle, /"_error":"cycle"/)
  assert.ok(MAX_RESOLVE_DEPTH >= 8)

  // Nested override + swapInstance preserving compatible slotChildren
  const altComp = {
    id: 'alt-button',
    name: 'Alt Button',
    pageId: 'components',
    x: 0,
    y: 0,
    variantAxes: { variant: ['solid'] },
    defaultVariant: { variant: 'solid' },
    slots: [{ name: 'icon', label: 'Icon' }],
    variants: [{
      id: 'alt-solid',
      props: { variant: 'solid' },
      root: {
        id: 'alt-root',
        type: 'stack',
        direction: 'row',
        children: [
          { id: 'alt-slot', type: 'slot', slotName: 'icon', children: [] },
          { id: 'alt-label', type: 'text', text: 'Alt Default' },
        ],
      },
    }],
  }
  const nestedProject = createSeedProject()
  nestedProject.components['alt-button'] = altComp
  // Nested swapInstance on card-action preserving compatible slotChildren ('icon')
  const swapped = resolveTree({
    id: 'inst-card',
    type: 'instance',
    componentId: 'card',
    overrides: {
      'card-action': {
        componentId: 'alt-button',
        variant: { variant: 'solid' },
        slotChildren: { icon: [{ id: 'slot-ic', type: 'icon', icon: 'star', size: 14 }] },
      },
      'card-action/alt-label': { text: 'Swapped Nested Label' },
    },
  }, nestedProject)
  const swappedJson = JSON.stringify(swapped)
  assert.match(swappedJson, /alt-button/)
  assert.match(swappedJson, /slot-ic/)
  assert.match(swappedJson, /Swapped Nested Label/)

  // Invalid node type rejected (never silently dropped)
  const badProject = createSeedProject()
  badProject.screens[0].root.children.push({ id: 'bad', type: 'magic-widget' })
  assert.equal(validateProject(badProject).ok, false)

  // Offline HTML compiler: zero CDN URLs, CSS custom properties, XSS + </script escape, previewBridge nonce
  const xssProject = createSeedProject()
  xssProject.screens[0].root = {
    id: 'xss-root',
    type: 'stack',
    direction: 'column',
    children: [{ id: 'xss-txt', type: 'text', text: '<img src=x onerror=alert(1)>' }],
  }
  xssProject.screens[0].script = 'console.log("safe"); const s = "</script><script>alert(1)</script>";'
  const screenHtml = compileScreenHtml(xssProject, xssProject.screens[0].id, { previewBridge: true, nonce: 'n0nc3-test' })
  assert.match(screenHtml, /--wf-token-color-primary/)
  assert.match(screenHtml, /&lt;img src=x onerror=alert\(1\)&gt;/)
  assert.doesNotMatch(screenHtml, /<img src=x onerror=alert\(1\)>/)
  assert.match(screenHtml, /vt-wireframe-preview/)
  assert.match(screenHtml, /n0nc3-test/)
  assert.match(screenHtml, /<\\\/script>/)
  // Reject any external http(s) resource URLs (SVG xmlns is allowed)
  const externalUrls = [...screenHtml.matchAll(/https?:\/\/[^\s"'<>)]+/g)]
    .map((m) => m[0])
    .filter((u) => !u.startsWith('http://www.w3.org/'))
  assert.deepEqual(externalUrls, [], `Unexpected external URLs in screen HTML: ${externalUrls.join(', ')}`)

  const projectHtml = compileProjectHtml(seed)
  assert.match(projectHtml, /data-wf-goto=/)
  assert.match(projectHtml, /login/)
  assert.match(projectHtml, /dashboard/)
  const projExternalUrls = [...projectHtml.matchAll(/https?:\/\/[^\s"'<>)]+/g)]
    .map((m) => m[0])
    .filter((u) => !u.startsWith('http://www.w3.org/'))
  assert.deepEqual(projExternalUrls, [], `Unexpected external URLs in project HTML: ${projExternalUrls.join(', ')}`)

  // Auto-arrange immutability
  const arranged = autoArrangeProject(seed)
  assert.equal(arranged.screens.length, seed.screens.length)
  assert.ok(arranged.screens[1].x > arranged.screens[0].x || arranged.screens[1].y > arranged.screens[0].y)

  // Compact summary
  const summary = summarizeProject(seed)
  assert.equal(summary.id, seed.id)
  assert.ok(Array.isArray(summary.screens) && summary.screens.length >= 2)
  assert.ok(Array.isArray(summary.components) && summary.components.length >= 4)
  assert.equal(summary.revision, 0)
  assert.ok(summary.flows && Array.isArray(summary.flows.edges))

  // Starter Kit: 3 WCAG-AA themes + 15 linked ComponentSets
  assert.equal(STARTER_THEME_NAMES.length, 3)
  assert.equal(STARTER_COMPONENT_IDS.length, 15)
  const kitProj = applyStarterKit(createSeedProject(), { theme: 'clean-light' }).project
  assert.equal(validateProject(kitProj).ok, true, `Starter kit invalid: ${validateProject(kitProj).errors.join('; ')}`)
  for (const id of STARTER_COMPONENT_IDS) assert.ok(kitProj.components[id], `missing starter component ${id}`)
  for (const tName of STARTER_THEME_NAMES) {
    assert.ok(kitProj.tokens.themes[tName], `missing starter theme ${tName}`)
    const themedLint = lintProject({ ...kitProj, tokens: { ...kitProj.tokens, activeTheme: tName } })
    const contrastErrs = themedLint.errors.filter((e) => e.code.includes('CONTRAST'))
    assert.deepEqual(contrastErrs, [], `Starter theme "${tName}" failed WCAG contrast: ${JSON.stringify(contrastErrs)}`)
  }

  // SVG vector sanitization
  assert.equal(isSafeSvgPath('M10 10 H90 V90 Z'), true)
  assert.equal(isSafeSvgPath('M0 0"><script>alert(1)</script>'), false)
  assert.equal(isSafeSvgPath('javascript:alert(1)'), false)

  // Semantic primitives + overlays + declarative runtime (zero eval, zero CDN)
  const richProj = applyStarterKit({
    schemaVersion: 2,
    id: 'rich-demo',
    name: 'Rich Demo',
    updatedAt: new Date().toISOString(),
    variables: { showHint: { type: 'boolean', default: false }, userEmail: { type: 'string', default: '' } },
    tokens: { activeTheme: 'clean-light', themes: {} },
    pages: [{ id: 'screens', name: 'Screens', mode: 'wireframe' }],
    components: {},
    screens: [
      {
        id: 'main',
        name: 'Main',
        pageId: 'screens',
        device: 'web',
        x: 0,
        y: 0,
        width: 1280,
        height: 800,
        status: 'ready',
        root: {
          id: 'main-root',
          type: 'grid',
          columns: 2,
          gap: 16,
          children: [
            { id: 'email-in', type: 'control', controlKind: 'input', placeholder: 'Email', bindVar: 'userEmail' },
            { id: 'theme-btn', type: 'stack', role: 'button', direction: 'row', interactions: [{ trigger: 'click', actions: [{ type: 'setTheme', theme: 'slate-dark' }, { type: 'openOverlay', screenId: 'confirm-modal', position: 'center' }] }], children: [{ id: 'tb-lbl', type: 'text', text: 'Open Modal' }] },
            { id: 'data-tbl', type: 'table', striped: true, columns: [{ key: 'a', label: 'Name' }], rows: [{ a: 'Alpha' }] },
            { id: 'mini-chart', type: 'vector', viewBox: '0 0 100 40', width: 100, height: 40, paths: [{ d: 'M0 30 L50 10 L100 20', stroke: '$color.primary', strokeWidth: 2 }] },
            { id: 'hint-txt', type: 'text', text: 'Saved', bind: { hidden: '!$var.showHint' } },
          ],
        },
      },
      {
        id: 'confirm-modal',
        name: 'Confirm Modal',
        pageId: 'screens',
        device: 'mobile',
        isOverlay: true,
        x: 1360,
        y: 0,
        width: 420,
        height: 240,
        status: 'ready',
        root: {
          id: 'cm-root',
          type: 'stack',
          role: 'dialog',
          direction: 'column',
          children: [{ id: 'cm-close', type: 'text', role: 'button', text: 'Close', interactions: [{ trigger: 'click', actions: [{ type: 'closeOverlay', screenId: 'confirm-modal' }] }] }],
        },
      },
    ],
  }, { theme: 'clean-light' }).project

  assert.equal(validateProject(richProj).ok, true, `richProj invalid: ${validateProject(richProj).errors.join('; ')}`)
  const richHtml = compileProjectHtml(richProj)
  assert.match(richHtml, /<button[\s\S]*Open Modal/)
  assert.match(richHtml, /<input type="text"/)
  assert.match(richHtml, /<table class="wf-el-table is-striped"/)
  assert.match(richHtml, /<svg[\s\S]*<path d="M0 30 L50 10 L100 20"/)
  assert.match(richHtml, /wf-overlay-backdrop/)
  assert.match(richHtml, /:hover/)
  assert.match(richHtml, /:focus-visible/)
  assert.match(richHtml, /--wf-token-color-surfacemuted/)
  assert.doesNotMatch(richHtml, /\beval\s*\(/)
  assert.doesNotMatch(richHtml, /new\s+Function\s*\(/)
  const richExternalUrls = [...richHtml.matchAll(/https?:\/\/[^\s"'<>)]+/g)]
    .map((m) => m[0])
    .filter((u) => !u.startsWith('http://www.w3.org/'))
  assert.deepEqual(richExternalUrls, [], `Unexpected external URLs in rich HTML: ${richExternalUrls.join(', ')}`)

  // Static linter catches broken goto, undefined token, low contrast, unreachable screen, script warning
  assert.ok(contrastRatio('#0f172a', '#ffffff') > 15)
  assert.ok(contrastRatio('#aaaaaa', '#ffffff') < 4.5)
  const badLintProj = createSeedProject()
  badLintProj.screens[0].script = 'console.log(1)'
  badLintProj.screens[0].root.children.push({ id: 'bad-link', type: 'text', text: 'Broken', goto: 'missing-screen', style: { color: '#cccccc', background: '#ffffff' } })
  badLintProj.screens[0].root.children.push({ id: 'bad-tok', type: 'text', text: 'Tok', style: { color: '$color.doesNotExist' } })
  badLintProj.screens.push({ id: 'orphan', name: 'Orphan', pageId: 'screens', device: 'mobile', x: 999, y: 0, width: 390, height: 844, status: 'ready', root: { id: 'o-root', type: 'frame', children: [] } })
  const badLint = lintProject(badLintProj)
  assert.equal(badLint.ok, false)
  assert.ok(badLint.errors.some((e) => e.code === 'BROKEN_GOTO'))
  assert.ok(badLint.errors.some((e) => e.code === 'UNDEFINED_TOKEN'))
  assert.ok(badLint.errors.some((e) => e.code === 'LOW_CONTRAST'))
  assert.ok(badLint.warnings.some((w) => w.code === 'UNREACHABLE_SCREEN'))
  assert.ok(badLint.warnings.some((w) => w.code === 'INLINE_SCRIPT_ESCAPE_HATCH'))
}

// --- 2. Host integration: isolated temp DSH_HOME, store, API, SSE, 8 tools, export & preview CSP ---
const prevDshHome = process.env.DSH_HOME
const tempHome = await mkdtemp(join(tmpdir(), 'vt-wireframe-check-'))
process.env.DSH_HOME = tempHome
const stateDir = defaultStateDir()
assert.equal(stateDir, join(tempHome, 'state', 'vt-wireframe'))

const routes = []
const registeredTools = new Map()
const registeredSkills = new Map()
const cleanups = []
const ctx = {
  effect(fn) {
    const dispose = fn()
    if (typeof dispose === 'function') cleanups.push(dispose)
    return dispose
  },
  inject(deps, fn) {
    if (deps.includes('skills')) fn(ctx)
  },
  logger: { warn: (...args) => console.warn(...args), info: () => {} },
  webServer: {
    register(route) {
      routes.push(route)
      return () => {
        const idx = routes.indexOf(route)
        if (idx >= 0) routes.splice(idx, 1)
      }
    },
  },
  tools: {
    register(tool) {
      registeredTools.set(tool.name, tool)
      return () => { if (registeredTools.get(tool.name) === tool) registeredTools.delete(tool.name) }
    },
  },
  skills: {
    register(skill) {
      registeredSkills.set(skill.name, skill)
      return () => { if (registeredSkills.get(skill.name) === skill) registeredSkills.delete(skill.name) }
    },
  },
}

assert.deepEqual(inject, ['webServer', 'tools'])
const bus = createEventBus()
const store = createWireframeStore({ stateDir })
await store.ensureSeeded()
const dirMode = (await stat(stateDir)).mode & 0o777
assert.equal(dirMode, 0o700, `Expected stateDir mode 0o700, got ${dirMode.toString(8)}`)
const seedFileMode = (await stat(join(stateDir, 'taskflow-ds', 'project.json'))).mode & 0o777
assert.equal(seedFileMode, 0o600, `Expected project.json mode 0o600, got ${seedFileMode.toString(8)}`)

// Path traversal & symlink containment blocked
await assert.rejects(() => store.getProject('../escape'))
await assert.rejects(() => store.deleteProject('../escape'))
const outsideDir = await mkdtemp(join(tmpdir(), 'vt-wf-outside-'))
const linkPath = join(stateDir, 'evil-link')
await symlink(outsideDir, linkPath)
try {
  await assert.rejects(() => store.getProject('evil-link'), /Invalid project path/)
  await assert.rejects(() => store.deleteProject('evil-link'), /Invalid project path/)
} finally {
  await rm(linkPath, { force: true })
  await rm(outsideDir, { recursive: true, force: true })
}
// Concurrent createProject returns 1 success + 1 HTTP 409
const createResults = await Promise.allSettled([
  store.createProject({ id: 'race-proj', name: 'Race 1' }),
  store.createProject({ id: 'race-proj', name: 'Race 2' }),
])
assert.equal(createResults.filter((r) => r.status === 'fulfilled').length, 1)
assert.equal(createResults.filter((r) => r.status === 'rejected' && r.reason?.status === 409).length, 1)
await store.deleteProject('race-proj')

// Mount plugin via apply(ctx)
await apply(ctx, { stateDir })

const OWNER = { principal: { kind: 'owner' } }
const USER = { principal: { kind: 'user' } }
const server = createServer((req, res) => {
  const peer = req.headers['x-test-peer'] === 'user' ? USER : OWNER
  const pathname = new URL(req.url || '/', 'http://127.0.0.1').pathname
  const route = routes.find((r) => r.kind === 'prefix' && pathname.startsWith(r.path))
  if (route?.handler) return void route.handler(req, res, peer)
  res.writeHead(404)
  res.end('not found')
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const origin = `http://127.0.0.1:${server.address().port}`

const req = async (method, path, body, headers = {}) => {
  const res = await fetch(origin + path, {
    method,
    headers: { ...(body === undefined ? {} : { 'content-type': 'application/json' }), ...headers },
    body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body),
  })
  const text = await res.text()
  let json
  try { json = JSON.parse(text) } catch { json = undefined }
  return { status: res.status, headers: res.headers, text, json }
}

try {
  // All 12 tools + skill registered
  const expectedTools = [
    'canvas_list_projects',
    'canvas_get_state',
    'canvas_get_node',
    'canvas_apply_kit',
    'canvas_set_tokens',
    'canvas_upsert_component',
    'canvas_begin_screen',
    'canvas_upsert_screen',
    'canvas_update_node',
    'canvas_apply_ops',
    'canvas_validate',
    'canvas_history',
  ]
  assert.deepEqual([...TOOL_NAMES].sort(), [...expectedTools].sort())
  for (const name of expectedTools) assert.ok(registeredTools.has(name), `missing tool ${name}`)
  assert.ok(registeredSkills.has(SKILL_NAME), `missing skill ${SKILL_NAME}`)

  // Owner-only enforcement & security headers
  assert.equal((await req('GET', '/wireframe/api/projects', undefined, { 'x-test-peer': 'user' })).status, 403)
  assert.equal((await req('OPTIONS', '/wireframe/api/projects')).status, 405)
  assert.equal((await req('GET', '/wireframe/api/projects/..%2Fetc')).status, 400)
  assert.equal((await req('PUT', '/wireframe/api/projects/taskflow-ds', 'x'.repeat(2 * 1024 * 1024 + 64))).status, 413)

  // Seed listed via API
  const listRes = await req('GET', '/wireframe/api/projects')
  assert.equal(listRes.status, 200)
  assert.equal(listRes.headers.get('cache-control'), 'no-store')
  assert.equal(listRes.headers.get('x-content-type-options'), 'nosniff')
  assert.ok(listRes.json.projects.some((p) => p.id === 'taskflow-ds'))

  // Offline Export & Preview CSP headers
  const exportInline = await req('GET', '/wireframe/api/projects/taskflow-ds/export')
  assert.equal(exportInline.status, 200)
  assert.equal(exportInline.headers.get('content-security-policy'), 'sandbox')
  assert.match(exportInline.text, /--wf-token-color-primary/)
  const exportDownload = await req('GET', '/wireframe/api/projects/taskflow-ds/export?screen=login&download=1')
  assert.equal(exportDownload.status, 200)
  assert.match(exportDownload.headers.get('content-disposition') || '', /attachment;/)
  const previewRes = await req('GET', '/wireframe/api/projects/taskflow-ds/preview?screen=login&nonce=abc123')
  assert.equal(previewRes.status, 200)
  assert.equal(previewRes.headers.get('content-security-policy'), 'sandbox allow-scripts')
  assert.doesNotMatch(previewRes.headers.get('content-security-policy') || '', /allow-same-origin/)
  assert.equal((await req('GET', '/wireframe/api/projects/taskflow-ds/preview?screen=login&nonce=bad%20nonce!')).status, 400)

  // Full 8-tool lifecycle + SSE events verification
  const sseAbort = new AbortController()
  const sseEvents = []
  const ssePromise = fetch(`${origin}/wireframe/api/events`, { signal: sseAbort.signal }).then(async (res) => {
    assert.equal(res.status, 200)
    assert.match(res.headers.get('content-type') || '', /text\/event-stream/)
    const reader = res.body.getReader()
    const dec = new TextDecoder()
    let buf = ''
    try {
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        buf += dec.decode(value, { stream: true })
        const parts = buf.split('\n\n')
        buf = parts.pop() || ''
        for (const chunk of parts) {
          const line = chunk.split('\n').find((l) => l.startsWith('data:'))
          if (line) sseEvents.push(JSON.parse(line.slice(5).trim()))
        }
      }
    } catch { /* aborted at end of check */ }
  })
  await new Promise((r) => setTimeout(r, 80))

  const runTool = (name, args) => registeredTools.get(name).execute(args, { signal: new AbortController().signal })
  const pid = 'e2e-ds'
  await runTool('canvas_set_tokens', {
    projectId: pid,
    theme: 'default',
    tokens: { 'color.primary': '#111111', 'color.text': '#0f172a', 'space.md': '16px', 'radius.md': '8px' },
  })
  await runTool('canvas_upsert_component', {
    projectId: pid,
    component: {
      id: 'cta',
      name: 'CTA',
      pageId: 'components',
      x: 0,
      y: 0,
      variantAxes: { variant: ['solid', 'outline'], size: ['sm', 'lg'] },
      defaultVariant: { variant: 'solid', size: 'lg' },
      slots: [{ name: 'prefix', label: 'Prefix' }],
      variants: [
        { id: 'cta-solid-lg', props: { variant: 'solid', size: 'lg' }, root: { id: 'r1', type: 'stack', direction: 'row', style: { fill: '$color.primary', radius: '$radius.md' }, children: [{ id: 's1', type: 'slot', slotName: 'prefix', children: [] }, { id: 'lbl', type: 'text', text: 'Go' }] } },
        { id: 'cta-outline-sm', props: { variant: 'outline', size: 'sm' }, root: { id: 'r2', type: 'stack', direction: 'row', style: { stroke: '$color.primary', strokeWidth: 1, radius: '$radius.md' }, children: [{ id: 'lbl', type: 'text', text: 'Go Small' }] } },
      ],
    },
  })
  await runTool('canvas_begin_screen', { projectId: pid, screenId: 'home', name: 'Home', device: 'mobile' })
  await runTool('canvas_upsert_screen', {
    projectId: pid,
    screen: {
      id: 'home',
      name: 'Home',
      pageId: 'screens',
      device: 'mobile',
      x: 0,
      y: 0,
      width: 390,
      height: 844,
      root: {
        id: 'home-root',
        type: 'stack',
        direction: 'column',
        gap: 16,
        children: [{ id: 'btn-1', type: 'instance', componentId: 'cta', variant: { variant: 'solid', size: 'lg' }, overrides: { lbl: { text: 'Start Now' } }, goto: 'details' }],
      },
    },
  })
  await runTool('canvas_begin_screen', { projectId: pid, screenId: 'details', name: 'Details', device: 'mobile', x: 460 })
  await runTool('canvas_upsert_screen', {
    projectId: pid,
    screen: {
      id: 'details',
      name: 'Details',
      pageId: 'screens',
      device: 'mobile',
      x: 460,
      y: 0,
      width: 390,
      height: 844,
      root: {
        id: 'det-root',
        type: 'stack',
        direction: 'column',
        children: [{ id: 'btn-2', type: 'instance', componentId: 'cta', variant: { variant: 'outline', size: 'sm' } }],
      },
    },
  })

  // Master & Token propagation check
  await runTool('canvas_set_tokens', { projectId: pid, theme: 'default', tokens: { 'color.primary': '#e11d48' } })
  await runTool('canvas_update_node', { projectId: pid, componentId: 'cta', variantId: 'cta-outline-sm', nodeId: 'lbl', patch: { text: 'Master Updated' } })
  const e2eExport = await req('GET', `/wireframe/api/projects/${pid}/export`)
  assert.equal(e2eExport.status, 200)
  assert.match(e2eExport.text, /#e11d48/)
  assert.match(e2eExport.text, /Master Updated/)
  assert.match(e2eExport.text, /Start Now/)

  const stateRes = await runTool('canvas_get_state', { projectId: pid })
  assert.equal(stateRes.id, pid)
  const nodeRes = await runTool('canvas_get_node', { projectId: pid, kind: 'node', screenId: 'home', id: 'btn-1' })
  assert.equal(nodeRes.node.id, 'btn-1')
  const projectsList = await runTool('canvas_list_projects', {})
  assert.ok(projectsList.projects.some((p) => p.id === pid))

  // Starter kit + atomic batch ops + optimistic locking + dryRun + rollback + validate + history revert
  const kitPid = 'kit-ops-ds'
  const kitRes = await runTool('canvas_apply_kit', { projectId: kitPid, theme: 'clean-light' })
  assert.equal(kitRes.addedComponents.length, 15)
  assert.equal(kitRes.activeTheme, 'clean-light')
  const revAfterKit = kitRes.revision

  // dryRun does not bump revision or persist
  const dryRes = await runTool('canvas_apply_ops', {
    projectId: kitPid,
    expectedRevision: revAfterKit,
    dryRun: true,
    ops: [{ op: 'set_variable', name: 'modalOpen', spec: { type: 'boolean', default: false } }],
  })
  assert.equal(dryRes.dryRun, true)
  assert.equal((await runTool('canvas_get_state', { projectId: kitPid })).revision, revAfterKit)

  // Atomic rollback when one op fails
  await assert.rejects(() => runTool('canvas_apply_ops', {
    projectId: kitPid,
    expectedRevision: revAfterKit,
    ops: [
      { op: 'set_variable', name: 'shouldRollback', spec: { type: 'boolean', default: true } },
      { op: 'delete_screen', screenId: 'nonexistent' },
    ],
  }))
  const afterFail = await runTool('canvas_get_state', { projectId: kitPid })
  assert.equal(afterFail.revision, revAfterKit)
  assert.equal(afterFail.variables.shouldRollback, undefined)

  // Commit valid batch op
  const commitRes = await runTool('canvas_apply_ops', {
    projectId: kitPid,
    expectedRevision: revAfterKit,
    summary: 'Add modalOpen var and dashboard screen',
    ops: [
      { op: 'set_variable', name: 'modalOpen', spec: { type: 'boolean', default: false } },
      { op: 'upsert_screen', screen: { id: 'dash', name: 'Dashboard', pageId: 'screens', device: 'web', x: 0, y: 0, width: 1280, height: 800, root: { id: 'd-root', type: 'stack', direction: 'column', children: [{ id: 'd-btn', type: 'instance', componentId: 'kit-button' }] } } },
    ],
  })
  assert.equal(commitRes.revision, revAfterKit + 1)

  // Revision conflict rejected
  await assert.rejects(() => runTool('canvas_apply_ops', {
    projectId: kitPid,
    expectedRevision: revAfterKit,
    ops: [{ op: 'auto_arrange' }],
  }), /Revision conflict/)

  // Validate passes on starter-kit project
  const valRes = await runTool('canvas_validate', { projectId: kitPid })
  assert.equal(valRes.ok, true, `Expected clean lint on kit-ops-ds: ${JSON.stringify(valRes.errors)}`)

  // History list & revert
  const histRes = await runTool('canvas_history', { projectId: kitPid, mode: 'list' })
  assert.ok(histRes.history.length >= 2)
  const revertRes = await runTool('canvas_history', { projectId: kitPid, mode: 'revert', rev: revAfterKit })
  assert.equal(revertRes.revision, commitRes.revision + 1)
  assert.equal((await runTool('canvas_get_state', { projectId: kitPid })).screens.length, 0)
  assert.equal((await req('DELETE', `/wireframe/api/projects/${kitPid}`)).status, 200)

  await new Promise((r) => setTimeout(r, 120))
  sseAbort.abort()
  await ssePromise
  assert.ok(sseEvents.some((e) => e.type === 'screen_generating' && e.projectId === pid && e.focus === true), `Missing screen_generating SSE event: ${JSON.stringify(sseEvents)}`)
  assert.ok(sseEvents.some((e) => e.type === 'screen_ready' && e.projectId === pid && e.focus === true), `Missing screen_ready SSE event: ${JSON.stringify(sseEvents)}`)

  // Delete cleanup via API
  assert.equal((await req('DELETE', `/wireframe/api/projects/${pid}`)).status, 200)
} finally {
  bus.clear()
  for (const dispose of cleanups.reverse()) await dispose()
  await new Promise((r) => server.close(r))
  await rm(tempHome, { recursive: true, force: true })
  if (prevDshHome === undefined) delete process.env.DSH_HOME
  else process.env.DSH_HOME = prevDshHome
}

// --- 3. Built client.js bundle contract & security ---
{
  const bundlePath = join(pluginDir, 'client.js')
  assert.equal(existsSync(bundlePath), true, 'plugins/wireframe/client.js must exist')
  const code = await readFile(bundlePath, 'utf8')
  assert.equal(code.includes('allow-same-origin'), false, 'client.js must NEVER contain allow-same-origin')
  assert.equal(code.includes('allow-scripts'), true, 'client.js must include sandbox allow-scripts')
  assert.equal(/\bprocess\.env\b/.test(code), false, 'client.js must not reference process.env in browser')
  // Verify regression invariants from code review round 1
  for (const evName of ['project_updated', 'project_deleted', 'screen_generating', 'screen_ready']) {
    assert.equal(code.includes(evName), true, `client.js must listen for SSE event ${evName}`)
  }
  const clientApiSrc = await readFile(join(pluginDir, 'src/client/api.js'), 'utf8')
  assert.match(clientApiSrc, /addEventListener/)
  const sceneSrc = await readFile(join(pluginDir, 'src/client/SceneRenderer.jsx'), 'utf8')
  assert.match(sceneSrc, /isSafeImageSrc/)
  assert.doesNotMatch(sceneSrc, /node\.url/)
  const paneSrc = await readFile(join(pluginDir, 'src/client/WireframePane.jsx'), 'utf8')
  assert.match(paneSrc, /mode:\s*'wireframe'/)
  assert.match(paneSrc, /changes\.applyTo/)
  assert.doesNotMatch(paneSrc, /if \(!Array\.isArray\(changes\)\) return/)
  assert.match(paneSrc, /nodeDragThreshold=\{4\}/)
  assert.match(paneSrc, /Object\.values\(getComponentsMap/)
  assert.doesNotMatch(paneSrc, /const components = Array\.isArray/)
  const inspectorSrc = await readFile(join(pluginDir, 'src/client/Inspector.jsx'), 'utf8')
  assert.match(inspectorSrc, /Object\.values/)
  assert.doesNotMatch(inspectorSrc, /const components = Array\.isArray/)
  assert.match(inspectorSrc, /ICON_NAMES/)

  const fakeStyles = []
  const fakeHead = { appendChild: (el) => fakeStyles.push(el) }
  let loaded = null
  const registeredSlots = []
  const registeredTabs = []
  const sandbox = {
    window: {
      __ModuleLoader__: {
        load(mod) {
          loaded = mod
        },
      },
      addEventListener() {},
      removeEventListener() {},
      ResizeObserver: class { observe() {} disconnect() {} },
    },
    document: {
      getElementById: () => null,
      createElement: () => ({ id: '', textContent: '' }),
      head: fakeHead,
    },
    console,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    URL,
    crypto: globalThis.crypto,
  }
  vm.runInNewContext(code, sandbox, { filename: 'client.js' })
  assert.equal(loaded?.id, 'vt-wireframe')
  const mod = loaded.factory((id) => {
    if (id === 'react') return require('react')
    if (id === 'react/jsx-runtime') return require('react/jsx-runtime')
    if (id === 'react-dom') return require('react-dom')
    if (id === 'react-dom/client') return require('react-dom/client')
    throw new Error(`Unexpected external require: ${id}`)
  })
  assert.deepEqual([...mod.inject], ['slots', 'sidebarRightTabs'])
  mod.apply({
    effect(fn) { return fn() },
    sidebarRightTabs: { register(tab) { registeredTabs.push(tab); return () => {} } },
    slots: {
      inject(_name, fn) { return fn() },
      register(slot, comp) { registeredSlots.push({ slot, comp }); return () => {} },
    },
  })
  assert.equal(registeredTabs.length, 1)
  assert.equal(registeredTabs[0].id, 'vt-wireframe')
  assert.equal(registeredTabs[0].kind, 'wireframe')
  assert.equal(registeredSlots.length, 2)
  assert.ok(fakeStyles[0]?.textContent.includes('.wf-root'))
  assert.ok(fakeStyles[0]?.textContent.includes('@layer xyflow'))
}

// --- 4. Legacy v0.1 cleanup & root wireframes/ preservation ---
for (const oldPath of [
  'editor/editor.js',
  'editor/editor.css',
  'editor/index.html',
  'skill/scripts/core.mjs',
  'skill/scripts/render.mjs',
  'skill/scripts/render.test.mjs',
]) {
  assert.equal(existsSync(join(pluginDir, oldPath)), false, `Legacy v0.1 file should be removed: ${oldPath}`)
}
assert.equal(existsSync(join(repoRoot, 'wireframes', 'demo-taskflow.json')), true, 'Root wireframes/ sample folder must stay untouched')

console.log('vt-wireframe v2 check: PASS')
