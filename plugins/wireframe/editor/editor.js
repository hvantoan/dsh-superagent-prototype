import { DEVICES, renderWireframe, renderElementHtml } from '../skill/scripts/core.mjs'

const STORAGE_KEY = 'dsh-wireframe-editor'
const DEFAULT_SPEC = {"device": "mobile", "title": "TaskFlow", "screens": [{"name": "Login", "elements": [{"type": "box", "x": 0, "y": 0, "w": 390, "h": 844, "fill": "#ffffff", "strokeWidth": 0, "radius": 0}, {"type": "text", "x": 24, "y": 110, "w": 342, "h": 40, "text": "TaskFlow", "size": 32, "weight": 700, "align": "center"}, {"type": "text", "x": 24, "y": 158, "w": 342, "h": 24, "text": "Organize your day, one task at a time.", "size": 14, "color": "#6b7280", "align": "center"}, {"type": "text", "x": 24, "y": 240, "w": 100, "h": 18, "text": "Email", "size": 13, "weight": 600}, {"type": "input", "x": 24, "y": 264, "w": 342, "h": 48, "placeholder": "you@example.com"}, {"type": "text", "x": 24, "y": 328, "w": 100, "h": 18, "text": "Password", "size": 13, "weight": 600}, {"type": "input", "x": 24, "y": 352, "w": 342, "h": 48, "placeholder": "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"}, {"type": "text", "x": 24, "y": 416, "w": 342, "h": 20, "text": "Forgot password?", "size": 13, "color": "#6b7280", "align": "right"}, {"type": "button", "x": 24, "y": 456, "w": 342, "h": 48, "text": "Sign in"}, {"type": "divider", "x": 24, "y": 540, "w": 342, "h": 1}, {"type": "text", "x": 24, "y": 556, "w": 342, "h": 18, "text": "or continue with", "size": 12, "color": "#6b7280", "align": "center"}, {"type": "button", "x": 24, "y": 588, "w": 342, "h": 48, "text": "Continue with Google", "variant": "secondary"}, {"type": "text", "x": 24, "y": 672, "w": 342, "h": 20, "text": "Don't have an account? Sign up", "size": 13, "align": "center"}]}, {"name": "Home", "elements": [{"type": "box", "x": 0, "y": 0, "w": 390, "h": 844, "fill": "#ffffff", "strokeWidth": 0, "radius": 0}, {"type": "box", "x": 0, "y": 0, "w": 390, "h": 64, "fill": "#ffffff", "stroke": "#e5e7eb", "radius": 0}, {"type": "text", "x": 24, "y": 18, "w": 180, "h": 28, "text": "TaskFlow", "size": 20, "weight": 700}, {"type": "image", "x": 334, "y": 16, "w": 32, "h": 32, "radius": 16}, {"type": "text", "x": 24, "y": 88, "w": 342, "h": 24, "text": "Good morning, Alex", "size": 16, "weight": 600}, {"type": "text", "x": 24, "y": 116, "w": 342, "h": 20, "text": "3 tasks due today", "size": 13, "color": "#6b7280"}, {"type": "box", "x": 24, "y": 160, "w": 342, "h": 96, "fill": "#ffffff", "stroke": "#d1d5db", "radius": 10}, {"type": "text", "x": 40, "y": 176, "w": 220, "h": 22, "text": "Design review", "size": 15, "weight": 600}, {"type": "text", "x": 40, "y": 200, "w": 200, "h": 18, "text": "10:00 \u2013 11:00", "size": 12, "color": "#6b7280"}, {"type": "box", "x": 280, "y": 180, "w": 70, "h": 24, "fill": "#f3f4f6", "stroke": "#d1d5db", "radius": 12}, {"type": "text", "x": 280, "y": 183, "w": 70, "h": 18, "text": "Today", "size": 11, "align": "center"}, {"type": "box", "x": 40, "y": 228, "w": 16, "h": 16, "fill": "#ffffff", "stroke": "#9ca3af", "radius": 4}, {"type": "box", "x": 24, "y": 272, "w": 342, "h": 96, "fill": "#ffffff", "stroke": "#d1d5db", "radius": 10}, {"type": "text", "x": 40, "y": 288, "w": 220, "h": 22, "text": "Write sprint notes", "size": 15, "weight": 600}, {"type": "text", "x": 40, "y": 312, "w": 200, "h": 18, "text": "14:00 \u2013 14:30", "size": 12, "color": "#6b7280"}, {"type": "box", "x": 280, "y": 292, "w": 70, "h": 24, "fill": "#f3f4f6", "stroke": "#d1d5db", "radius": 12}, {"type": "text", "x": 280, "y": 295, "w": 70, "h": 18, "text": "Today", "size": 11, "align": "center"}, {"type": "box", "x": 40, "y": 340, "w": 16, "h": 16, "fill": "#ffffff", "stroke": "#9ca3af", "radius": 4}, {"type": "box", "x": 24, "y": 384, "w": 342, "h": 96, "fill": "#ffffff", "stroke": "#d1d5db", "radius": 10}, {"type": "text", "x": 40, "y": 400, "w": 220, "h": 22, "text": "Reply to client", "size": 15, "weight": 600}, {"type": "text", "x": 40, "y": 424, "w": 200, "h": 18, "text": "16:00 \u2013 16:30", "size": 12, "color": "#6b7280"}, {"type": "box", "x": 280, "y": 404, "w": 70, "h": 24, "fill": "#f3f4f6", "stroke": "#d1d5db", "radius": 12}, {"type": "text", "x": 280, "y": 407, "w": 70, "h": 18, "text": "Today", "size": 11, "align": "center"}, {"type": "box", "x": 40, "y": 452, "w": 16, "h": 16, "fill": "#ffffff", "stroke": "#9ca3af", "radius": 4}, {"type": "box", "x": 310, "y": 696, "w": 56, "h": 56, "fill": "#111827", "strokeWidth": 0, "radius": 28}, {"type": "text", "x": 310, "y": 704, "w": 56, "h": 40, "text": "+", "size": 28, "color": "#ffffff", "align": "center", "valign": "middle"}, {"type": "box", "x": 0, "y": 772, "w": 390, "h": 72, "fill": "#ffffff", "stroke": "#e5e7eb", "radius": 0}, {"type": "text", "x": 24, "y": 796, "w": 100, "h": 20, "text": "Home", "size": 13, "weight": 600, "align": "center"}, {"type": "text", "x": 145, "y": 796, "w": 100, "h": 20, "text": "Tasks", "size": 13, "color": "#6b7280", "align": "center"}, {"type": "text", "x": 266, "y": 796, "w": 100, "h": 20, "text": "Profile", "size": 13, "color": "#6b7280", "align": "center"}]}]}

const $ = (id) => document.getElementById(id)
const clone = (v) => JSON.parse(JSON.stringify(v))
const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : undefined)

let spec = load()
let activeScreen = 0
let selected = -1
let source = 'init'
let scale = 1
let drag = null
let jsonTimer = null
let fileHandle = null

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      renderWireframe(parsed)
      return parsed
    }
  } catch {
    // Ignore storage or validation failures and start from the demo.
  }
  return clone(DEFAULT_SPEC)
}

function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(spec)) } catch { /* storage may be unavailable */ }
}

function h(tag, attrs = {}, ...kids) {
  const node = document.createElement(tag)
  for (const [key, value] of Object.entries(attrs)) {
    if (key === 'class') node.className = value
    else if (key.startsWith('on')) node.addEventListener(key.slice(2).toLowerCase(), value)
    else if (value === true) node.setAttribute(key, '')
    else if (value !== false && value != null) node.setAttribute(key, value)
  }
  for (const kid of kids.flat()) {
    if (kid == null) continue
    node.append(kid.nodeType ? kid : document.createTextNode(String(kid)))
  }
  return node
}

function field(label, input) {
  return h('label', { class: 'field' }, h('span', {}, label), input)
}

function textInput(value, onInput, attrs = {}) {
  const input = h('input', { type: 'text', ...attrs })
  input.value = value ?? ''
  input.addEventListener('input', () => onInput(input.value))
  return input
}

function numberInput(value, onChange, { allowEmpty = false, ...attrs } = {}) {
  const input = h('input', { type: 'number', step: '1', ...attrs })
  if (value != null) input.value = value
  input.addEventListener('input', () => {
    if (input.value.trim() === '') {
      if (allowEmpty) onChange(undefined)
      return
    }
    const n = Number(input.value)
    if (Number.isFinite(n)) onChange(n)
  })
  return input
}

function selectInput(value, options, onChange) {
  const select = h('select')
  for (const [optionValue, label] of options) {
    const option = h('option', { value: optionValue }, label)
    if (String(value) === optionValue) option.selected = true
    select.append(option)
  }
  select.addEventListener('change', () => onChange(select.value))
  return select
}

function checkInput(checked, onChange) {
  const input = h('input', { type: 'checkbox' })
  input.checked = !!checked
  input.addEventListener('change', () => onChange(input.checked))
  return input
}

function saveSoon() { save() }

function renderDeviceSeg() {
  const seg = $('deviceSeg')
  seg.replaceChildren()
  for (const device of Object.keys(DEVICES)) {
    seg.append(h('button', {
      type: 'button',
      class: 'seg-btn' + (spec.device === device ? ' active' : ''),
      onClick: () => { spec.device = device; renderAll() },
    }, device[0].toUpperCase() + device.slice(1)))
  }
}

function renderScreens() {
  const bar = $('screensBar')
  bar.replaceChildren()
  spec.screens.forEach((screen, index) => {
    bar.append(h('button', {
      type: 'button',
      class: 'screen-tab' + (index === activeScreen ? ' active' : ''),
      title: 'Double-click to rename',
      onClick: () => { if (index !== activeScreen) { activeScreen = index; selected = -1; renderAll() } },
      onDblclick: () => {
        const name = prompt('Screen name', screen.name || '')
        if (name != null) { screen.name = name; renderAll() }
      },
    }, screen.name || `Screen ${index + 1}`))
  })
  bar.append(h('button', {
    type: 'button',
    class: 'screen-tab add',
    onClick: () => {
      spec.screens.push({ name: `Screen ${spec.screens.length + 1}`, elements: [] })
      activeScreen = spec.screens.length - 1
      selected = -1
      renderAll()
    },
  }, '+ Screen'))
}

function elementLabel(element) {
  if (element.type === 'text') return element.text || 'Text'
  if (element.type === 'button') return element.text || 'Button'
  if (element.type === 'input') return element.placeholder || element.text || 'Input'
  if (element.type === 'image') return element.label || 'Image'
  return element.type
}

function renderLayers() {
  const layers = $('layers')
  layers.replaceChildren()
  const screen = spec.screens[activeScreen]
  for (let index = screen.elements.length - 1; index >= 0; index--) {
    const element = screen.elements[index]
    layers.append(h('button', {
      type: 'button',
      class: 'layer' + (index === selected ? ' active' : ''),
      onClick: () => selectElement(index),
    }, h('span', { class: 'layer-type' }, element.type), h('span', { class: 'layer-text' }, elementLabel(element))))
  }
}

const HANDLES = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w']
  .map((dir) => `<span class="handle h-${dir}" data-dir="${dir}"></span>`).join('')

function renderCanvas() {
  const screen = spec.screens[activeScreen]
  const preset = DEVICES[spec.device] || DEVICES.mobile
  const width = num(screen.width) || preset.width
  const height = num(screen.height) || preset.height
  const device = $('device')
  device.className = 'device ' + preset.frame
  device.dataset.naturalWidth = String(preset.frame === 'phone' ? width + 20 : width + 2)
  const canvas = $('canvas')
  canvas.style.width = width + 'px'
  canvas.style.height = height + 'px'
  canvas.style.background = typeof screen.background === 'string' && screen.background ? screen.background : '#ffffff'
  canvas.innerHTML = screen.elements.map((element, index) => {
    const inner = renderElementHtml(element, { local: true, errors: [] })
    const wrapper = `position:absolute;left:${num(element.x) ?? 0}px;top:${num(element.y) ?? 0}px;width:${num(element.w) ?? 0}px;height:${num(element.h) ?? 0}px`
    return `<div class="el${index === selected ? ' sel' : ''}" data-index="${index}" data-type="${element.type}" style="${wrapper}">${inner}${index === selected ? HANDLES : ''}</div>`
  }).join('')
  fit()
}

function fit() {
  const device = $('device')
  const scroller = $('stageScroll')
  if (!device || !scroller) return
  const natural = Number(device.dataset.naturalWidth) || 1
  const available = Math.max(80, scroller.clientWidth - 40)
  scale = Math.min(1, available / natural)
  device.style.zoom = String(scale)
}

function syncJson() {
  if (source === 'json') return
  const area = $('jsonArea')
  if (!area) return
  const text = JSON.stringify(spec, null, 2)
  if (area.value !== text) area.value = text
  $('jsonError').textContent = ''
}

function renderProps() {
  const props = $('props')
  props.replaceChildren()
  const screen = spec.screens[activeScreen]
  const preset = DEVICES[spec.device] || DEVICES.mobile

  if (selected >= 0 && screen.elements[selected]) {
    const element = screen.elements[selected]
    const commit = (opts = {}) => {
      renderCanvas()
      if (opts.layers) renderLayers()
      syncJson()
      save()
    }
    const set = (key, value, opts) => { element[key] = value; commit(opts) }
    const section = h('div', { class: 'section' })
    section.append(h('div', { class: 'section-title' }, `Element · ${element.type}`))

    const coords = h('div', { class: 'grid4' })
    for (const key of ['x', 'y', 'w', 'h']) {
      coords.append(field(key.toUpperCase(), numberInput(element[key], (value) => set(key, value), { min: key === 'w' || key === 'h' ? 1 : undefined })))
    }
    section.append(coords)

    const extras = h('div')
    if (element.type === 'box') {
      extras.append(
        field('Fill', textInput(element.fill ?? '#f3f4f6', (value) => set('fill', value))),
        field('Stroke', textInput(element.stroke ?? '#9ca3af', (value) => set('stroke', value))),
      )
      const grid = h('div', { class: 'grid2' })
      grid.append(
        field('Stroke width', numberInput(element.strokeWidth, (value) => set('strokeWidth', value), { min: 0, placeholder: 1 })),
        field('Radius', numberInput(element.radius, (value) => set('radius', value), { min: 0, placeholder: 4 })),
      )
      extras.append(grid, h('label', { class: 'check' }, checkInput(element.dashed, (value) => set('dashed', value)), 'Dashed border'))
    } else if (element.type === 'text') {
      extras.append(field('Text', textInput(element.text ?? '', (value) => set('text', value, { layers: true }))))
      const grid = h('div', { class: 'grid2' })
      grid.append(
        field('Size', numberInput(element.size, (value) => set('size', value), { min: 1, placeholder: 14 })),
        field('Weight', selectInput(element.weight === 'bold' ? '700' : String(element.weight ?? 400), [['400', 'Regular'], ['500', 'Medium'], ['600', 'Semibold'], ['700', 'Bold']], (value) => set('weight', Number(value)))),
        field('Color', textInput(element.color ?? '#111827', (value) => set('color', value))),
        field('Align', selectInput(element.align ?? 'left', [['left', 'Left'], ['center', 'Center'], ['right', 'Right']], (value) => set('align', value))),
        field('V-align', selectInput(element.valign ?? 'top', [['top', 'Top'], ['middle', 'Middle'], ['bottom', 'Bottom']], (value) => set('valign', value))),
      )
      extras.append(grid)
    } else if (element.type === 'button') {
      extras.append(field('Text', textInput(element.text ?? '', (value) => set('text', value, { layers: true }))))
      const grid = h('div', { class: 'grid2' })
      grid.append(
        field('Variant', selectInput(element.variant ?? 'primary', [['primary', 'Primary'], ['secondary', 'Secondary']], (value) => set('variant', value))),
        field('Size', numberInput(element.size, (value) => set('size', value), { min: 1, placeholder: 14 })),
        field('Radius', numberInput(element.radius, (value) => set('radius', value), { min: 0, placeholder: 6 })),
      )
      extras.append(grid)
    } else if (element.type === 'input') {
      extras.append(field('Placeholder', textInput(element.placeholder ?? '', (value) => set('placeholder', value, { layers: true }))))
      const grid = h('div', { class: 'grid2' })
      grid.append(
        field('Size', numberInput(element.size, (value) => set('size', value), { min: 1, placeholder: 14 })),
        field('Radius', numberInput(element.radius, (value) => set('radius', value), { min: 0, placeholder: 6 })),
      )
      extras.append(grid)
    } else if (element.type === 'image') {
      extras.append(field('Label', textInput(element.label ?? '', (value) => set('label', value, { layers: true }))))
      extras.append(field('Radius', numberInput(element.radius, (value) => set('radius', value), { min: 0, placeholder: 4 })))
    } else if (element.type === 'divider') {
      extras.append(field('Stroke', textInput(element.stroke ?? '#9ca3af', (value) => set('stroke', value))))
    }
    section.append(extras)
    section.append(h('button', {
      type: 'button',
      class: 'btn danger',
      onClick: () => {
        screen.elements.splice(selected, 1)
        selected = -1
        renderAll()
      },
    }, 'Delete element'))
    props.append(section)
  } else {
    props.append(h('p', { class: 'hint' }, 'Select an element on the canvas or from Layers to edit its coordinates.'))
  }

  const ss = h('div', { class: 'section' })
  ss.append(h('div', { class: 'section-title' }, 'Screen'))
  ss.append(field('Name', textInput(screen.name ?? '', (value) => { screen.name = value; renderScreens(); syncJson(); save() })))
  const sizeGrid = h('div', { class: 'grid2' })
  sizeGrid.append(
    field('Width', numberInput(screen.width, (value) => { if (value == null) delete screen.width; else screen.width = value; renderCanvas(); syncJson(); save() }, { allowEmpty: true, placeholder: preset.width, min: 1 })),
    field('Height', numberInput(screen.height, (value) => { if (value == null) delete screen.height; else screen.height = value; renderCanvas(); syncJson(); save() }, { allowEmpty: true, placeholder: preset.height, min: 1 })),
  )
  ss.append(sizeGrid)
  ss.append(field('Background', textInput(screen.background ?? '#ffffff', (value) => { screen.background = value; renderCanvas(); syncJson(); save() })))
  ss.append(h('button', {
    type: 'button',
    class: 'btn danger',
    disabled: spec.screens.length <= 1,
    onClick: () => {
      spec.screens.splice(activeScreen, 1)
      activeScreen = Math.max(0, activeScreen - 1)
      selected = -1
      renderAll()
    },
  }, 'Delete screen'))
  props.append(ss)
}

function renderAll(opts = {}) {
  activeScreen = Math.min(activeScreen, spec.screens.length - 1)
  if (selected >= spec.screens[activeScreen].elements.length) selected = -1
  renderDeviceSeg()
  $('titleInput').value = spec.title ?? ''
  renderScreens()
  renderLayers()
  renderCanvas()
  if (!opts.skipProps) renderProps()
  if (!opts.skipJson) syncJson()
  save()
}

function selectElement(index) {
  selected = index
  showTab('design')
  renderCanvas()
  renderLayers()
  renderProps()
}

function addElement(type) {
  const screen = spec.screens[activeScreen]
  const preset = DEVICES[spec.device] || DEVICES.mobile
  const width = num(screen.width) || preset.width
  const height = num(screen.height) || preset.height
  const sizes = {
    box: { w: 120, h: 80 },
    text: { w: 160, h: 24, text: 'Text', size: 14 },
    button: { w: 120, h: 40, text: 'Button' },
    input: { w: 220, h: 40, placeholder: 'Placeholder' },
    image: { w: 120, h: 100 },
    divider: { w: 220, h: 1 },
  }
  const size = sizes[type]
  const offset = (screen.elements.length % 6) * 12
  screen.elements.push({
    type,
    x: Math.round((width - size.w) / 2) + offset,
    y: Math.round((height - size.h) / 2) + offset,
    ...size,
  })
  selected = screen.elements.length - 1
  showTab('design')
  renderAll()
}

function renderPalette() {
  const palette = $('palette')
  for (const [type, label] of [['box', 'Box'], ['text', 'Text'], ['button', 'Button'], ['input', 'Input'], ['image', 'Image'], ['divider', 'Divider']]) {
    palette.append(h('button', { type: 'button', onClick: () => addElement(type) }, label))
  }
}

function applyJsonText(text) {
  try {
    const parsed = JSON.parse(text)
    renderWireframe(parsed)
    spec = parsed
    activeScreen = Math.min(activeScreen, spec.screens.length - 1)
    selected = -1
    source = 'json'
    $('jsonError').textContent = ''
    renderAll({ skipJson: true })
    return true
  } catch (error) {
    $('jsonError').textContent = error instanceof SyntaxError ? `Invalid JSON: ${error.message}` : error.message
    return false
  } finally {
    source = 'init'
  }
}

function showTab(tab) {
  for (const button of $('rightTabs').querySelectorAll('[data-tab]')) {
    button.classList.toggle('active', button.dataset.tab === tab)
  }
  $('designPanel').hidden = tab !== 'design'
  $('jsonPanel').hidden = tab !== 'json'
}

function slug() {
  return (spec.title || 'wireframe').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'wireframe'
}

function renderFileName() {
  const label = $('fileName')
  label.textContent = fileHandle?.name || ''
  label.hidden = !fileHandle
}

async function openJsonFile() {
  if (typeof window.showOpenFilePicker === 'function') {
    try {
      const [handle] = await window.showOpenFilePicker({
        types: [{ description: 'Wireframe JSON', accept: { 'application/json': ['.json'] } }],
        multiple: false,
      })
      if (!handle) return
      if (applyJsonText(await (await handle.getFile()).text())) {
        fileHandle = handle
        activeScreen = 0
        selected = -1
        renderAll()
        renderFileName()
      }
    } catch (error) {
      if (error?.name !== 'AbortError') alert(error.message)
    }
    return
  }
  $('fileInput').click()
}

async function saveJsonFile() {
  const text = JSON.stringify(spec, null, 2)
  if (!fileHandle) {
    download(slug() + '.json', text, 'application/json')
    return
  }
  try {
    const writable = await fileHandle.createWritable()
    await writable.write(text)
    await writable.close()
  } catch (error) {
    alert(error.message)
  }
}

function download(filename, text, mime) {
  const url = URL.createObjectURL(new Blob([text], { type: mime }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function wireCanvas() {
  const canvas = $('canvas')
  canvas.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return
    const handle = event.target.closest?.('.handle')
    const elDiv = event.target.closest?.('.el')
    if (!elDiv) {
      selected = -1
      renderCanvas()
      renderLayers()
      renderProps()
      return
    }
    const index = Number(elDiv.dataset.index)
    if (selected !== index) selectElement(index)
    const element = spec.screens[activeScreen].elements[index]
    drag = {
      index,
      dir: handle?.dataset.dir || null,
      start: { x: element.x, y: element.y, w: element.w, h: element.h, px: event.clientX, py: event.clientY },
    }
    canvas.setPointerCapture(event.pointerId)
    event.preventDefault()
  })
  canvas.addEventListener('pointermove', (event) => {
    if (!drag) return
    const { index, dir, start } = drag
    const element = spec.screens[activeScreen].elements[index]
    if (!element) return
    const dx = (event.clientX - start.px) / scale
    const dy = (event.clientY - start.py) / scale
    if (!dir) {
      element.x = Math.round(start.x + dx)
      element.y = Math.round(start.y + dy)
    } else {
      let x = start.x
      let y = start.y
      let w = start.w
      let h = start.h
      if (dir.includes('e')) w = start.w + dx
      if (dir.includes('s')) h = start.h + dy
      if (dir.includes('w')) { x = start.x + dx; w = start.w - dx }
      if (dir.includes('n')) { y = start.y + dy; h = start.h - dy }
      if (w < 4) { w = 4; if (dir.includes('w')) x = start.x + start.w - 4 }
      if (h < 4) { h = 4; if (dir.includes('n')) y = start.y + start.h - 4 }
      element.x = Math.round(x)
      element.y = Math.round(y)
      element.w = Math.round(w)
      element.h = Math.round(h)
    }
    renderCanvas()
    syncJson()
  })
  const endDrag = () => {
    if (!drag) return
    drag = null
    renderProps()
    renderLayers()
    save()
  }
  canvas.addEventListener('pointerup', endDrag)
  canvas.addEventListener('pointercancel', endDrag)
}

function wireKeyboard() {
  document.addEventListener('keydown', (event) => {
    const tag = (event.target?.tagName || '').toLowerCase()
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return
    if (event.metaKey || event.ctrlKey || event.altKey) return
    if (event.key === 'Escape') {
      selected = -1
      renderCanvas()
      renderLayers()
      renderProps()
      return
    }
    const screen = spec.screens[activeScreen]
    const element = screen?.elements[selected]
    if (!element) return
    if (event.key === 'Delete' || event.key === 'Backspace') {
      event.preventDefault()
      screen.elements.splice(selected, 1)
      selected = -1
      renderAll()
      return
    }
    const step = event.shiftKey ? 10 : 1
    const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }
    const move = moves[event.key]
    if (!move) return
    event.preventDefault()
    element.x += move[0]
    element.y += move[1]
    renderCanvas()
    renderProps()
    renderLayers()
    syncJson()
    save()
  })
}

function init() {
  renderPalette()
  wireCanvas()
  wireKeyboard()
  $('titleInput').addEventListener('input', () => { spec.title = $('titleInput').value; syncJson(); save() })
  $('rightTabs').addEventListener('click', (event) => {
    const button = event.target.closest('[data-tab]')
    if (button) showTab(button.dataset.tab)
  })
  $('jsonArea').addEventListener('input', () => {
    const text = $('jsonArea').value
    clearTimeout(jsonTimer)
    jsonTimer = setTimeout(() => applyJsonText(text), 150)
  })
  $('btnOpen').addEventListener('click', () => { void openJsonFile() })
  $('fileInput').addEventListener('change', async () => {
    const file = $('fileInput').files?.[0]
    if (!file) return
    if (applyJsonText(await file.text())) {
      fileHandle = null
      activeScreen = 0
      selected = -1
      renderAll()
      renderFileName()
    }
    $('fileInput').value = ''
  })
  $('btnSaveJson').addEventListener('click', () => { void saveJsonFile() })
  $('btnExportHtml').addEventListener('click', () => {
    try {
      download(slug() + '.html', renderWireframe(spec), 'text/html')
    } catch (error) {
      alert(error.message)
    }
  })
  showTab('design')
  renderAll()
  new ResizeObserver(() => fit()).observe($('stageScroll'))
  window.addEventListener('resize', fit)
}

init()
