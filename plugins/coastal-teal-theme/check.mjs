import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'
import { BOOT_BACKGROUNDS, FONT_STACKS, GOOGLE_FONTS_URL, THEME_SOURCE, TOKENS } from './src/shared/tokens.js'

const root = dirname(fileURLToPath(import.meta.url))
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))

// 1. Manifest & build artifacts
assert.equal(pkg.name, THEME_SOURCE)
assert.equal(pkg.dsh?.client?.platform, 'web')
assert.ok(pkg.dsh?.client?.inject?.includes('@deepseek-ai/dsh-client-ui-theme'))
for (const file of ['index.js', 'client.js', 'cordis.patch.yml', 'icon.svg', 'README.md']) {
  assert.ok(existsSync(join(root, file)), `missing ${file}`)
}

// 2. Every token has valid { light, dark } string values
const tokenEntries = Object.entries(TOKENS)
assert.ok(tokenEntries.length >= 30, 'expected full semantic token set')
for (const [name, modes] of tokenEntries) {
  assert.ok(name.startsWith('--dsw-'), `unexpected token prefix: ${name}`)
  assert.equal(typeof modes?.light, 'string', `${name}.light must be a string`)
  assert.equal(typeof modes?.dark, 'string', `${name}.dark must be a string`)
  assert.ok(modes.light.trim().length > 0, `${name}.light is empty`)
  assert.ok(modes.dark.trim().length > 0, `${name}.dark is empty`)
}

// 3. WCAG contrast verification
function lum(hex) {
  const clean = hex.replace('#', '')
  const rgb = [0, 2, 4].map((i) => parseInt(clean.slice(i, i + 2), 16) / 255)
  const lin = rgb.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]
}
function contrast(a, b) {
  const [l1, l2] = [lum(a), lum(b)]
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
}
for (const mode of ['light', 'dark']) {
  const card = TOKENS['--dsw-alias-card-fill'][mode]
  const fg = TOKENS['--dsw-alias-label-primary'][mode]
  const sub = TOKENS['--dsw-alias-label-secondary'][mode]
  const btn = TOKENS['--dsw-alias-button-primary-fill'][mode]
  const onBtn = TOKENS['--dsw-alias-label-primary-foreground'][mode]
  assert.ok(contrast(fg, card) >= 7.0, `${mode} primary text contrast < 7.0`)
  assert.ok(contrast(sub, card) >= 4.5, `${mode} secondary text contrast < 4.5`)
  assert.ok(contrast(onBtn, btn) >= 4.5, `${mode} primary button contrast < 4.5`)
}

// 4. Verify dark base is soft (not pitch black)
assert.ok(lum(BOOT_BACKGROUNDS.dark) > 0.015, 'dark background is too dark')

// 5. Verify built host index.js registers webserver/index-inject
const hostMod = await import(join(root, 'index.js'))
assert.equal(typeof hostMod.apply, 'function')
const hostHandlers = new Map()
hostMod.apply({
  on(event, fn) { hostHandlers.set(event, fn) },
})
assert.ok(hostHandlers.has('webserver/index-inject'), 'host must hook webserver/index-inject')
const injected = []
hostHandlers.get('webserver/index-inject')(injected)
assert.equal(injected.length, 2)
assert.equal(injected[0].kind, 'html')
assert.equal(injected[0].placement, 'head')
assert.ok(injected[0].html.includes(GOOGLE_FONTS_URL))
assert.equal(injected[1].kind, 'style')
assert.ok(injected[1].text.includes(BOOT_BACKGROUNDS.light))
assert.ok(injected[1].text.includes(BOOT_BACKGROUNDS.dark))
assert.ok(injected[1].text.includes('--dsh-font-family-text-default:'))
assert.ok(injected[1].text.includes('--dsh-font-family-code-default:'))
assert.ok(FONT_STACKS.text.includes('Inter') && FONT_STACKS.text.includes('Be Vietnam Pro'))
assert.ok(FONT_STACKS.code.includes('Fira Code'))

// 6. Verify built client.js uses __ModuleLoader__.load and ctx.theme.overrideTokens with disposer
let registered = null
const clientCode = readFileSync(join(root, 'client.js'), 'utf8')
vm.runInNewContext(clientCode, {
  window: {
    __ModuleLoader__: {
      load(entry) { registered = entry },
    },
  },
})
assert.ok(registered, 'client.js did not call window.__ModuleLoader__.load')
assert.equal(registered.id, THEME_SOURCE)
const clientExports = registered.factory(() => { throw new Error('unexpected require()') })
assert.deepEqual([...clientExports.inject], ['theme'])

let overrideCall = null
let disposed = false
let cleanups = []
clientExports.apply({
  effect(fn) {
    const cleanup = fn()
    if (typeof cleanup === 'function') cleanups.push(cleanup)
  },
  theme: {
    overrideTokens(source, tokens) {
      overrideCall = { source, tokens }
      return () => { disposed = true }
    },
  },
})
assert.equal(overrideCall?.source, THEME_SOURCE)
assert.equal(Object.keys(overrideCall?.tokens ?? {}).length, tokenEntries.length)
cleanups.forEach((fn) => fn())
assert.equal(disposed, true, 'effect cleanup must dispose theme override layer')

console.log(`OK: ${THEME_SOURCE} (${tokenEntries.length} tokens, host + client verified)`)
