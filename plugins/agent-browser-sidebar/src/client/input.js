/** Translate DOM events into agent-browser stream input messages. */

export function modifierMask(event) {
  return (event.altKey ? 1 : 0) | (event.ctrlKey ? 2 : 0) | (event.metaKey ? 4 : 0) | (event.shiftKey ? 8 : 0)
}

/** Canvas-relative pointer position -> page CSS pixels for the streamed frame. */
export function pointerPosition(rect, metadata, clientX, clientY) {
  if (!metadata || !(rect.width > 0) || !(rect.height > 0)) return undefined
  if (!(metadata.deviceWidth > 0) || !(metadata.deviceHeight > 0)) return undefined
  const scale = metadata.pageScaleFactor > 0 ? metadata.pageScaleFactor : 1
  return {
    x: Math.round(((clientX - rect.left) * metadata.deviceWidth / rect.width) / scale),
    y: Math.round(((clientY - rect.top) * metadata.deviceHeight / rect.height) / scale),
  }
}

const MOUSE_BUTTONS = ['left', 'middle', 'right', 'back', 'forward']

export function mouseMessage(eventType, point, event, clickCount = 0) {
  return {
    type: 'input_mouse',
    eventType,
    x: point.x,
    y: point.y,
    button: MOUSE_BUTTONS[event.button] || 'none',
    buttons: event.buttons || 0,
    clickCount,
    modifiers: modifierMask(event),
  }
}

export function wheelMessage(point, event) {
  return {
    type: 'input_mouse',
    eventType: 'mouseWheel',
    x: point.x,
    y: point.y,
    button: 'none',
    buttons: 0,
    clickCount: 0,
    deltaX: event.deltaX,
    deltaY: event.deltaY,
    modifiers: modifierMask(event),
  }
}

const SPECIAL_KEYS = {
  Enter: 13,
  Tab: 9,
  Escape: 27,
  Backspace: 8,
  Delete: 46,
  Insert: 45,
  ArrowLeft: 37,
  ArrowUp: 38,
  ArrowRight: 39,
  ArrowDown: 40,
  Home: 36,
  End: 35,
  PageUp: 33,
  PageDown: 34,
  ' ': 32,
  Shift: 16,
  Control: 17,
  Alt: 18,
  Meta: 91,
  CapsLock: 20,
  ContextMenu: 93,
}

const PUNCTUATION_KEYS = {
  ';': 186, ':': 186, '=': 187, '+': 187, ',': 188, '<': 188,
  '-': 189, '_': 189, '.': 190, '>': 190, '/': 191, '?': 191,
  '`': 192, '~': 192, '[': 219, '{': 219, '\\': 220, '|': 220,
  ']': 221, '}': 221, "'": 222, '"': 222,
}

export function virtualKey(key, code) {
  if (SPECIAL_KEYS[key] !== undefined) return SPECIAL_KEYS[key]
  if (/^Key[A-Z]$/.test(code)) return code.charCodeAt(3)
  if (/^Digit[0-9]$/.test(code)) return 48 + Number(code[5])
  if (/^Numpad[0-9]$/.test(code)) return 96 + Number(code[6])
  if (/^F([1-9]|1[0-2])$/.test(code)) return 111 + Number(code.slice(1))
  if (PUNCTUATION_KEYS[key] !== undefined) return PUNCTUATION_KEYS[key]
  return 0
}

export function keyboardMessages(event) {
  const text = event.key.length === 1 ? event.key : undefined
  const base = {
    type: 'input_keyboard',
    key: event.key,
    code: event.code,
    windowsVirtualKeyCode: virtualKey(event.key, event.code),
    modifiers: modifierMask(event),
  }
  return {
    down: text === undefined
      ? { ...base, eventType: 'rawKeyDown' }
      : { ...base, eventType: 'keyDown', text },
    up: { ...base, eventType: 'keyUp' },
  }
}

export function insertTextMessage(text) {
  return { type: 'input_insert_text', text }
}
