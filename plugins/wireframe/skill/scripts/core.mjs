export const DEVICES = {
  mobile: { width: 390, height: 844, frame: 'phone' },
  web: { width: 1280, height: 800, frame: 'browser' },
  desktop: { width: 1440, height: 900, frame: 'browser' },
}

const TYPES = new Set(['box', 'text', 'button', 'input', 'image', 'divider'])
const ALIGNS = new Set(['left', 'center', 'right'])
const VALIGNS = new Set(['top', 'middle', 'bottom'])
const VARIANTS = new Set(['primary', 'secondary'])
const COLOR_RE = /^(#[0-9a-fA-F]{3,8}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%/+-]+\)|[a-zA-Z]+)$/

export class SpecError extends Error {
  constructor(errors) {
    super(`Invalid wireframe spec:\n${errors.map((e) => `  - ${e}`).join('\n')}`)
    this.name = 'SpecError'
  }
}

const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]))

const isNum = (v) => typeof v === 'number' && Number.isFinite(v)

function color(value, fallback, path, errors) {
  if (value === undefined) return fallback
  if (typeof value === 'string' && COLOR_RE.test(value.trim())) return value.trim()
  errors.push(`${path} must be a CSS color (hex, rgb(), hsl(), or a keyword)`)
  return fallback
}

function weight(value, fallback) {
  if (value === undefined) return fallback
  if (typeof value === 'number' && value >= 100 && value <= 900) return value
  if (value === 'bold') return 700
  if (value === 'normal') return 400
  return fallback
}

export function renderElementHtml(el, { path = "element", errors = [], local = false } = {}) {
  if (!el || typeof el !== 'object' || Array.isArray(el)) {
    errors.push(`${path} must be an object`)
    return ''
  }
  if (!TYPES.has(el.type)) {
    errors.push(`${path}.type must be one of: ${[...TYPES].join(', ')}`)
    return ''
  }
  for (const key of ['x', 'y', 'w', 'h']) {
    if (!isNum(el[key])) errors.push(`${path}.${key} must be a number`)
  }
  if (isNum(el.w) && el.w <= 0) errors.push(`${path}.w must be > 0`)
  if (isNum(el.h) && el.h <= 0) errors.push(`${path}.h must be > 0`)

  const x = isNum(el.x) ? el.x : 0
  const y = isNum(el.y) ? el.y : 0
  const w = isNum(el.w) ? el.w : 0
  const h = isNum(el.h) ? el.h : 0
  const base = `position:absolute;left:${local ? 0 : x}px;top:${local ? 0 : y}px;width:${w}px;height:${h}px;box-sizing:border-box;`

  switch (el.type) {
    case 'box': {
      const fill = color(el.fill, '#f3f4f6', `${path}.fill`, errors)
      const stroke = color(el.stroke, '#9ca3af', `${path}.stroke`, errors)
      const strokeWidth = isNum(el.strokeWidth) ? Math.max(0, el.strokeWidth) : 1
      const radius = isNum(el.radius) ? Math.max(0, el.radius) : 4
      const border = strokeWidth > 0
        ? `border:${strokeWidth}px ${el.dashed ? 'dashed' : 'solid'} ${stroke};`
        : ''
      return `<div style="${base}background:${fill};${border}border-radius:${radius}px"></div>`
    }
    case 'text': {
      const text = typeof el.text === 'string' ? el.text : ''
      const size = isNum(el.size) ? el.size : 14
      const fw = weight(el.weight, 400)
      const col = color(el.color, '#111827', `${path}.color`, errors)
      const align = ALIGNS.has(el.align) ? el.align : 'left'
      const valign = VALIGNS.has(el.valign) ? el.valign : 'top'
      const ai = valign === 'middle' ? 'center' : valign === 'bottom' ? 'flex-end' : 'flex-start'
      return `<div style="${base}display:flex;align-items:${ai}"><div style="width:100%;text-align:${align};font-size:${size}px;font-weight:${fw};color:${col};line-height:1.4;white-space:pre-wrap;overflow-wrap:anywhere">${esc(text)}</div></div>`
    }
    case 'button': {
      const text = typeof el.text === 'string' ? el.text : 'Button'
      const variant = VARIANTS.has(el.variant) ? el.variant : 'primary'
      const primary = variant === 'primary'
      const radius = isNum(el.radius) ? Math.max(0, el.radius) : 6
      const size = isNum(el.size) ? el.size : 14
      const bg = primary ? '#111827' : '#ffffff'
      const fg = primary ? '#ffffff' : '#111827'
      const border = primary ? '' : 'border:1px solid #9ca3af;'
      return `<div style="${base}display:flex;align-items:center;justify-content:center;padding:0 12px;border-radius:${radius}px;background:${bg};${border}color:${fg};font-size:${size}px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(text)}</div>`
    }
    case 'input': {
      const text = typeof el.placeholder === 'string'
        ? el.placeholder
        : typeof el.text === 'string' ? el.text : 'Placeholder'
      const radius = isNum(el.radius) ? Math.max(0, el.radius) : 6
      const size = isNum(el.size) ? el.size : 14
      return `<div style="${base}display:flex;align-items:center;padding:0 12px;border:1px solid #9ca3af;border-radius:${radius}px;background:#ffffff;color:#6b7280;font-size:${size}px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(text)}</div>`
    }
    case 'image': {
      const radius = isNum(el.radius) ? Math.max(0, el.radius) : 4
      const label = typeof el.label === 'string' ? el.label : ''
      const badge = label
        ? `<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:4px;font-size:12px;color:#6b7280;text-align:center">${esc(label)}</span>`
        : ''
      return `<div style="${base}background:#f3f4f6;border:1px solid #9ca3af;border-radius:${radius}px;overflow:hidden"><svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><line x1="0" y1="0" x2="100" y2="100" stroke="#9ca3af" stroke-width="1" vector-effect="non-scaling-stroke"/><line x1="100" y1="0" x2="0" y2="100" stroke="#9ca3af" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>${badge}</div>`
    }
    case 'divider': {
      const stroke = color(el.stroke, '#9ca3af', `${path}.stroke`, errors)
      return `<div style="position:absolute;left:${local ? 0 : x}px;top:${local ? 0 : y}px;width:${w}px;height:0;border-top:1px solid ${stroke}"></div>`
    }
  }
}

function renderScreen(screen, index, device, errors) {
  const path = `screens[${index}]`
  if (!screen || typeof screen !== 'object' || Array.isArray(screen)) {
    errors.push(`${path} must be an object`)
    return ''
  }
  const preset = DEVICES[device]
  const width = isNum(screen.width) ? screen.width : preset.width
  const height = isNum(screen.height) ? screen.height : preset.height
  if (!(width > 0) || !(height > 0)) errors.push(`${path}.width/height must be > 0`)
  if (!Array.isArray(screen.elements)) errors.push(`${path}.elements must be an array`)
  const name = typeof screen.name === 'string' ? screen.name : `Screen ${index + 1}`
  const background = color(screen.background, '#ffffff', `${path}.background`, errors)
  const elements = Array.isArray(screen.elements) ? screen.elements : []
  const body = elements
    .map((el, i) => renderElementHtml(el, { path: `${path}.elements[${i}]`, errors }))
    .join('')
  const chrome = preset.frame === 'browser'
    ? '<div class="chrome"><i></i><i></i><i></i><div class="addr"></div></div>'
    : ''
  const naturalWidth = preset.frame === 'phone' ? width + 20 : width + 2
  return `<section class="screen">
    <div class="screen-label"><b>${esc(name)}</b><span>${width}×${height}</span></div>
    <div class="device ${preset.frame}" data-natural-width="${naturalWidth}">
      ${chrome}
      <div class="canvas" style="width:${width}px;height:${height}px;background:${background}">${body}</div>
    </div>
  </section>`
}

function pageHtml({ title, device, screensHtml, screenCount }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<style>
  * { box-sizing: border-box; }
  html, body { margin: 0; }
  body { padding: 24px; background: #eceef2; color: #111827; font: 14px/1.4 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
  .board { max-width: 1600px; margin: 0 auto; }
  .board-title { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; margin: 0 0 18px; }
  .board-title h1 { margin: 0; font-size: 16px; font-weight: 600; }
  .board-title span { color: #6b7280; font-size: 12px; }
  .screens { display: grid; gap: 28px; }
  .screens.mobile { grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); }
  .screens.web, .screens.desktop { grid-template-columns: 1fr; }
  .screen { display: flex; flex-direction: column; align-items: center; gap: 10px; min-width: 0; }
  .screen-label { display: flex; gap: 8px; align-items: baseline; font-size: 12px; color: #374151; }
  .screen-label b { font-weight: 600; }
  .screen-label span { color: #9ca3af; font-variant-numeric: tabular-nums; }
  .device { background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.12), 0 8px 24px rgba(0,0,0,.08); }
  .device.browser { border: 1px solid #d1d5db; border-radius: 10px; overflow: hidden; }
  .chrome { display: flex; align-items: center; gap: 6px; height: 32px; padding: 0 12px; background: #f3f4f6; border-bottom: 1px solid #e5e7eb; }
  .chrome i { display: block; width: 9px; height: 9px; border-radius: 50%; background: #d1d5db; }
  .chrome .addr { flex: 1; height: 18px; margin-left: 8px; border-radius: 999px; background: #e5e7eb; }
  .device.phone { padding: 10px; border-radius: 38px; background: #111827; }
  .device.phone .canvas { border-radius: 28px; }
  .canvas { position: relative; overflow: hidden; }
</style>
</head>
<body>
<div class="board">
  <div class="board-title"><h1>${esc(title)}</h1><span>${device} · ${screenCount} screen(s)</span></div>
  <div class="screens ${device}">
    ${screensHtml}
  </div>
</div>
<script>
(function () {
  function fit() {
    document.querySelectorAll('.device').forEach(function (el) {
      var column = el.parentElement;
      var natural = Number(el.dataset.naturalWidth) || 1;
      el.style.zoom = Math.min(1, column.clientWidth / natural);
    });
  }
  window.addEventListener('resize', fit);
  fit();
})();
</script>
</body>
</html>
`
}

export function renderWireframe(spec) {
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) {
    throw new SpecError(['spec must be an object'])
  }
  const errors = []
  if (!DEVICES[spec.device]) {
    errors.push(`device must be one of: ${Object.keys(DEVICES).join(', ')}`)
  }
  const screens = Array.isArray(spec.screens) ? spec.screens : []
  if (!screens.length) errors.push('screens must be a non-empty array')
  const title = typeof spec.title === 'string' && spec.title.trim() ? spec.title : 'Wireframe'
  const device = DEVICES[spec.device] ? spec.device : 'web'
  const screensHtml = screens.map((screen, i) => renderScreen(screen, i, device, errors)).join('\n')
  if (errors.length) throw new SpecError(errors)
  return pageHtml({ title, device, screensHtml, screenCount: screens.length })
}

