import test from 'node:test'
import assert from 'node:assert/strict'
import { renderWireframe } from './render.mjs'

const spec = (elements, device = 'mobile') => ({
  device,
  title: 'Demo',
  screens: [{ name: 'Login', elements }],
})

test('renders device frame, elements, and escaped text', () => {
  const html = renderWireframe(spec([
    { type: 'box', x: 0, y: 0, w: 390, h: 844, fill: '#ffffff', strokeWidth: 0 },
    { type: 'text', x: 16, y: 24, w: 200, h: 30, text: '<Login & "go">' },
    { type: 'button', x: 16, y: 100, w: 200, h: 44, text: 'Sign in' },
  ]))
  assert.match(html, /class="device phone"/)
  assert.match(html, /width:390px;height:844px/)
  assert.match(html, /&lt;Login &amp; &quot;go&quot;&gt;/)
  assert.match(html, /Sign in/)
})

test('uses web preset and browser chrome', () => {
  const html = renderWireframe(spec([
    { type: 'box', x: 0, y: 0, w: 1280, h: 800 },
  ], 'web'))
  assert.match(html, /class="device browser"/)
  assert.match(html, /class="chrome"/)
  assert.match(html, /width:1280px;height:800px/)
})

test('rejects unknown element type and bad coordinates', () => {
  assert.throws(
    () => renderWireframe(spec([{ type: 'chart', x: 0, y: 0, w: 10, h: 10 }])),
    /Invalid wireframe spec[\s\S]*type/,
  )
  assert.throws(
    () => renderWireframe(spec([{ type: 'box', x: 'a', y: 0, w: 10, h: 10 }])),
    /\.x must be a number/,
  )
})
