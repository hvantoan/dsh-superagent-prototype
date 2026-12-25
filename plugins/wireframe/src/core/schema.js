/**
 * Scene Graph v2 schema constants, strict validators, immutable tree helpers,
 * and AI-facing compact project summarizer.
 *
 * Pure ESM, zero dependencies, browser & Node safe.
 */

import { isSafeCssValue } from './tokens.js';

export const SCHEMA_VERSION = 2;

export const DEVICE_PRESETS = Object.freeze({
  mobile: Object.freeze({ width: 390, height: 844, label: 'Mobile' }),
  tablet: Object.freeze({ width: 768, height: 1024, label: 'Tablet' }),
  web: Object.freeze({ width: 1280, height: 800, label: 'Web' }),
  desktop: Object.freeze({ width: 1440, height: 900, label: 'Desktop' }),
});

export const NODE_TYPES = Object.freeze([
  'frame',
  'stack',
  'grid',
  'text',
  'rect',
  'image',
  'icon',
  'control',
  'table',
  'vector',
  'slot',
  'instance',
]);

export const CONTROL_KINDS = Object.freeze(['input', 'textarea', 'select', 'checkbox', 'toggle']);
export const VARIABLE_TYPES = Object.freeze(['boolean', 'number', 'string', 'color']);
export const INTERACTION_TRIGGERS = Object.freeze(['click', 'change', 'submit', 'hover', 'delay']);
export const INTERACTION_ACTION_TYPES = Object.freeze([
  'goto',
  'openOverlay',
  'closeOverlay',
  'setVar',
  'toggleVar',
  'swapVariant',
  'setTheme',
]);
export const TRANSITION_KINDS = Object.freeze(['instant', 'dissolve', 'slide', 'smart']);
export const SEMANTIC_ROLES = Object.freeze([
  'button',
  'link',
  'heading',
  'tab',
  'tabpanel',
  'nav',
  'header',
  'main',
  'footer',
  'dialog',
  'card',
  'badge',
]);

export const PAGE_MODES = Object.freeze(['wireframe', 'architecture']);
export const DEVICE_TYPES = Object.freeze(['mobile', 'tablet', 'web', 'desktop', 'custom']);
export const SCREEN_STATUSES = Object.freeze(['generating', 'ready', 'error']);
export const SIZING_MODES = Object.freeze(['fixed', 'hug', 'fill']);
export const STACK_DIRECTIONS = Object.freeze(['row', 'column']);

const ID_RE = /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/;
const TOKEN_KEY_RE = /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,63}$/;
const STYLE_KEY_RE = /^(?:--[a-zA-Z0-9-]+|[a-zA-Z][a-zA-Z0-9-]*)$/;
const SAFE_DATA_IMAGE_RE = /^data:image\/(?:png|jpeg|jpg|gif|webp|avif);base64,[A-Za-z0-9+/=]+$/i;
const SAFE_SVG_PATH_D_RE = /^[MmLlHhVvCcSsQqTtAaZz0-9.,+\-eE\s]+$/;
const SAFE_VIEWBOX_RE = /^\s*-?\d+(?:\.\d+)?\s+-?\d+(?:\.\d+)?\s+\d+(?:\.\d+)?\s+\d+(?:\.\d+)?\s*$/;
const SAFE_VAR_REF_RE = /^\$var\.[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/;

/**
 * Check whether a value is a plain non-null object (not an array).
 *
 * @param {unknown} value
 * @returns {value is Record<string, any>}
 */
function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

/**
 * Check whether a string is a strict valid Scene Graph ID:
 * `^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$`.
 *
 * @param {unknown} id
 * @returns {id is string}
 */
export function isValidId(id) {
  return typeof id === 'string' && ID_RE.test(id);
}

/**
 * Sanitize an arbitrary input string into a valid Scene Graph ID.
 *
 * @param {unknown} input
 * @param {string} [fallback='node']
 * @returns {string}
 */
export function sanitizeId(input, fallback = 'node') {
  const safeFallback = isValidId(fallback) ? fallback : 'node';
  if (typeof input !== 'string') {
    return safeFallback;
  }
  const cleaned = input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  if (!cleaned || !/^[a-z0-9]/.test(cleaned)) {
    const prefixed = `id-${cleaned}`.replace(/-+$/g, '').slice(0, 64);
    return isValidId(prefixed) ? prefixed : safeFallback;
  }
  return isValidId(cleaned) ? cleaned : safeFallback;
}

/**
 * Validate an `image.src` URL against dangerous schemes (`javascript:`,
 * `vbscript:`, `data:text/html`, `data:image/svg+xml`, etc.).
 * Allows `http://`, `https://`, safe relative paths, and base64 raster data URIs.
 *
 * @param {unknown} src
 * @returns {boolean}
 */
export function isSafeImageSrc(src) {
  if (typeof src !== 'string') {
    return false;
  }
  // Strip ASCII control chars & trim to defeat obfuscation like "java\nscript:".
  const normalized = src.replace(/[\u0000-\u001f\u007f]+/g, '').trim();
  if (!normalized) {
    return false;
  }
  const lower = normalized.toLowerCase();
  if (lower.startsWith('javascript:') || lower.startsWith('vbscript:') || lower.startsWith('blob:')) {
    return false;
  }
  if (lower.startsWith('data:')) {
    return SAFE_DATA_IMAGE_RE.test(normalized);
  }
  if (lower.startsWith('https://') || lower.startsWith('http://')) {
    return true;
  }
  // Reject protocol-relative URLs (//host) and any unknown scheme before first slash.
  if (normalized.startsWith('//')) {
    return false;
  }
  const firstSlash = normalized.indexOf('/');
  const firstColon = normalized.indexOf(':');
  if (firstColon !== -1 && (firstSlash === -1 || firstColon < firstSlash)) {
    return false;
  }
  return true;
}

/**
 * Validate a dimension value (finite non-negative number or safe CSS string).
 *
 * @param {unknown} val
 * @param {string} path
 * @param {string[]} errors
 */
function checkDimension(val, path, errors) {
  if (val === undefined) return;
  if (typeof val === 'number') {
    if (!Number.isFinite(val) || val < 0) {
      errors.push(`${path}: must be a finite non-negative number`);
    }
    return;
  }
  if (typeof val === 'string') {
    if (!isSafeCssValue(val)) {
      errors.push(`${path}: unsafe or empty CSS dimension value`);
    }
    return;
  }
  errors.push(`${path}: must be a number or string`);
}

/**
 * Validate a style object strictly (keys and safe CSS values).
 *
 * @param {unknown} style
 * @param {string} path
 * @param {string[]} errors
 */
function checkStyle(style, path, errors) {
  if (style === undefined) return;
  if (!isPlainObject(style)) {
    errors.push(`${path}: must be a plain object`);
    return;
  }
  for (const [k, v] of Object.entries(style)) {
    if (!STYLE_KEY_RE.test(k)) {
      errors.push(`${path}.${k}: invalid CSS property name`);
      continue;
    }
    if (v === undefined || v === null) continue;
    if (typeof v === 'number') {
      if (!Number.isFinite(v)) {
        errors.push(`${path}.${k}: must be a finite number`);
      }
      continue;
    }
    if (typeof v === 'string') {
      if (!isSafeCssValue(v)) {
        errors.push(`${path}.${k}: unsafe or empty CSS value`);
      }
      continue;
    }
    errors.push(`${path}.${k}: must be a string or finite number`);
  }
}

/**
 * Validate a string->string record (e.g., variant props).
 *
 * @param {unknown} record
 * @param {string} path
 * @param {string[]} errors
 */
function checkStringMap(record, path, errors) {
  if (record === undefined) return;
  if (!isPlainObject(record)) {
    errors.push(`${path}: must be a plain object`);
    return;
  }
  for (const [k, v] of Object.entries(record)) {
    if (typeof v !== 'string') {
      errors.push(`${path}.${k}: must be a string`);
    }
  }
}

/**
 * Validate a `slotChildren` map (`Record<string, SceneNode[]>`).
 *
 * @param {unknown} slotChildren
 * @param {string} path
 * @param {string[]} errors
 */
function checkSlotChildren(slotChildren, path, errors) {
  if (slotChildren === undefined) return;
  if (!isPlainObject(slotChildren)) {
    errors.push(`${path}: must be a plain object`);
    return;
  }
  for (const [slotName, children] of Object.entries(slotChildren)) {
    if (!isValidId(slotName)) {
      errors.push(`${path}.${slotName}: invalid slot name`);
    }
    if (!Array.isArray(children)) {
      errors.push(`${path}.${slotName}: must be an array of SceneNodes`);
      continue;
    }
    children.forEach((child, idx) => {
      const res = validateNode(child, `${path}.${slotName}[${idx}]`);
      errors.push(...res.errors);
    });
  }
}

/**
 * Validate an SVG path `d` attribute strictly (commands & numbers only).
 *
 * @param {unknown} d
 * @returns {boolean}
 */
export function isSafeSvgPath(d) {
  return typeof d === 'string' && d.trim().length > 0 && d.length <= 20000 && SAFE_SVG_PATH_D_RE.test(d);
}

/**
 * Validate an SVG `viewBox` string (`minX minY width height`).
 *
 * @param {unknown} viewBox
 * @returns {boolean}
 */
export function isSafeViewBox(viewBox) {
  return typeof viewBox === 'string' && SAFE_VIEWBOX_RE.test(viewBox);
}

/**
 * Validate a `$var.<name>` reference string.
 *
 * @param {unknown} ref
 * @returns {boolean}
 */
export function isVarRef(ref) {
  return typeof ref === 'string' && SAFE_VAR_REF_RE.test(ref);
}

/**
 * Validate a `transition` specification on a node or action.
 *
 * @param {unknown} transition
 * @param {string} path
 * @param {string[]} errors
 */
function checkTransition(transition, path, errors) {
  if (transition === undefined) return;
  if (!isPlainObject(transition)) {
    errors.push(`${path}: must be a plain object`);
    return;
  }
  if (!TRANSITION_KINDS.includes(transition.kind)) {
    errors.push(`${path}.kind: must be one of ${TRANSITION_KINDS.join(', ')}`);
  }
  if (transition.durationMs !== undefined && (typeof transition.durationMs !== 'number' || !Number.isFinite(transition.durationMs) || transition.durationMs < 0 || transition.durationMs > 5000)) {
    errors.push(`${path}.durationMs: must be a finite number between 0 and 5000`);
  }
  if (transition.easing !== undefined && (typeof transition.easing !== 'string' || !isSafeCssValue(transition.easing))) {
    errors.push(`${path}.easing: must be a safe CSS easing string`);
  }
}

/**
 * Validate a project-level `variables` map.
 *
 * @param {unknown} variables
 * @param {string} [path='project.variables']
 * @returns {{ ok: boolean, errors: string[], value: Record<string, any> | null }}
 */
export function validateVariables(variables, path = 'project.variables') {
  const errors = [];
  if (variables === undefined) {
    return { ok: true, errors, value: null };
  }
  if (!isPlainObject(variables)) {
    return { ok: false, errors: [`${path}: must be a plain object`], value: null };
  }
  for (const [name, spec] of Object.entries(variables)) {
    if (!isValidId(name)) {
      errors.push(`${path}.${name}: invalid variable name`);
    }
    if (!isPlainObject(spec)) {
      errors.push(`${path}.${name}: must be a plain object`);
      continue;
    }
    if (!VARIABLE_TYPES.includes(spec.type)) {
      errors.push(`${path}.${name}.type: must be one of ${VARIABLE_TYPES.join(', ')}`);
      continue;
    }
    if (spec.label !== undefined && typeof spec.label !== 'string') {
      errors.push(`${path}.${name}.label: must be a string`);
    }
    if (spec.type === 'boolean' && typeof spec.default !== 'boolean') {
      errors.push(`${path}.${name}.default: must be a boolean`);
    } else if (spec.type === 'number' && (typeof spec.default !== 'number' || !Number.isFinite(spec.default))) {
      errors.push(`${path}.${name}.default: must be a finite number`);
    } else if (spec.type === 'string' && typeof spec.default !== 'string') {
      errors.push(`${path}.${name}.default: must be a string`);
    } else if (spec.type === 'color' && (typeof spec.default !== 'string' || !isSafeCssValue(spec.default))) {
      errors.push(`${path}.${name}.default: must be a safe CSS color string`);
    }
  }
  return { ok: errors.length === 0, errors, value: errors.length === 0 ? variables : null };
}

/**
 * Validate a node `bind` map (safe declarative variable bindings, zero eval).
 *
 * @param {unknown} bind
 * @param {string} path
 * @param {string[]} errors
 */
function checkBind(bind, path, errors) {
  if (bind === undefined) return;
  if (!isPlainObject(bind)) {
    errors.push(`${path}: must be a plain object`);
    return;
  }
  for (const [k, v] of Object.entries(bind)) {
    if (k === 'text' || k === 'value') {
      if (typeof v !== 'string') errors.push(`${path}.${k}: must be a string`);
    } else if (k === 'hidden' || k === 'checked' || k === 'disabled') {
      if (typeof v !== 'string' || (!isVarRef(v) && !isVarRef(v.slice(1)))) {
        errors.push(`${path}.${k}: must be "$var.<name>" or "!$var.<name>"`);
      }
    } else if (k === 'variant' || k === 'style') {
      checkStringMap(v, `${path}.${k}`, errors);
    } else {
      errors.push(`${path}.${k}: unsupported bind property`);
    }
  }
}

/**
 * Validate a single declarative interaction action.
 *
 * @param {unknown} action
 * @param {string} path
 * @param {string[]} errors
 */
function checkInteractionAction(action, path, errors) {
  if (!isPlainObject(action)) {
    errors.push(`${path}: action must be a plain object`);
    return;
  }
  if (!INTERACTION_ACTION_TYPES.includes(action.type)) {
    errors.push(`${path}.type: must be one of ${INTERACTION_ACTION_TYPES.join(', ')}`);
    return;
  }
  if (action.type === 'goto' || action.type === 'openOverlay') {
    if (!isValidId(action.screenId)) {
      errors.push(`${path}.screenId: must be a valid screen ID`);
    }
    checkTransition(action.transition, `${path}.transition`, errors);
    if (action.type === 'openOverlay' && action.position !== undefined && !['center', 'bottom', 'top', 'left', 'right'].includes(action.position)) {
      errors.push(`${path}.position: must be center, bottom, top, left, or right`);
    }
  } else if (action.type === 'closeOverlay') {
    if (action.screenId !== undefined && !isValidId(action.screenId)) {
      errors.push(`${path}.screenId: must be a valid screen ID`);
    }
  } else if (action.type === 'setVar' || action.type === 'toggleVar') {
    if (!isValidId(action.name)) {
      errors.push(`${path}.name: must be a valid variable name`);
    }
    if (action.type === 'setVar') {
      const vt = typeof action.value;
      if (vt !== 'boolean' && vt !== 'number' && vt !== 'string') {
        errors.push(`${path}.value: must be boolean, number, or string`);
      } else if (vt === 'number' && !Number.isFinite(action.value)) {
        errors.push(`${path}.value: must be a finite number`);
      }
    }
  } else if (action.type === 'swapVariant') {
    if (action.targetNodeId !== undefined && !isValidId(action.targetNodeId)) {
      errors.push(`${path}.targetNodeId: must be a valid node ID`);
    }
    if (!isPlainObject(action.variant)) {
      errors.push(`${path}.variant: must be a plain object`);
    } else {
      checkStringMap(action.variant, `${path}.variant`, errors);
    }
  } else if (action.type === 'setTheme') {
    if (!isValidId(action.theme)) {
      errors.push(`${path}.theme: must be a valid theme name`);
    }
  }
}

/**
 * Validate a node `interactions` array.
 *
 * @param {unknown} interactions
 * @param {string} path
 * @param {string[]} errors
 */
function checkInteractions(interactions, path, errors) {
  if (interactions === undefined) return;
  if (!Array.isArray(interactions)) {
    errors.push(`${path}: must be an array`);
    return;
  }
  interactions.forEach((item, idx) => {
    const iPath = `${path}[${idx}]`;
    if (!isPlainObject(item)) {
      errors.push(`${iPath}: must be a plain object`);
      return;
    }
    if (item.id !== undefined && !isValidId(item.id)) {
      errors.push(`${iPath}.id: invalid interaction ID`);
    }
    if (!INTERACTION_TRIGGERS.includes(item.trigger)) {
      errors.push(`${iPath}.trigger: must be one of ${INTERACTION_TRIGGERS.join(', ')}`);
    }
    if (item.delayMs !== undefined && (typeof item.delayMs !== 'number' || !Number.isFinite(item.delayMs) || item.delayMs < 0 || item.delayMs > 60000)) {
      errors.push(`${iPath}.delayMs: must be a finite number between 0 and 60000`);
    }
    if (!Array.isArray(item.actions) || item.actions.length === 0) {
      errors.push(`${iPath}.actions: must be a non-empty array`);
    } else {
      item.actions.forEach((act, aIdx) => checkInteractionAction(act, `${iPath}.actions[${aIdx}]`, errors));
    }
  });
}

/**
 * Validate a `NodeOverride` entry.
 *
 * @param {unknown} override
 * @param {string} path
 * @param {string[]} errors
 */
function checkOverride(override, path, errors) {
  if (!isPlainObject(override)) {
    errors.push(`${path}: override must be a plain object`);
    return;
  }
  if (override.text !== undefined && typeof override.text !== 'string') {
    errors.push(`${path}.text: must be a string`);
  }
  if (override.hidden !== undefined && typeof override.hidden !== 'boolean') {
    errors.push(`${path}.hidden: must be a boolean`);
  }
  if (override.icon !== undefined && typeof override.icon !== 'string') {
    errors.push(`${path}.icon: must be a string`);
  }
  if (override.src !== undefined && override.src !== '' && !isSafeImageSrc(override.src)) {
    errors.push(`${path}.src: unsafe or invalid image URL`);
  }
  if (override.label !== undefined && typeof override.label !== 'string') {
    errors.push(`${path}.label: must be a string`);
  }
  if (override.goto !== undefined && override.goto !== '' && !isValidId(override.goto)) {
    errors.push(`${path}.goto: must be a valid screen ID`);
  }
  checkStyle(override.style, `${path}.style`, errors);
  checkStringMap(override.variant, `${path}.variant`, errors);
  if (override.componentId !== undefined && !isValidId(override.componentId)) {
    errors.push(`${path}.componentId: must be a valid component ID`);
  }
  checkSlotChildren(override.slotChildren, `${path}.slotChildren`, errors);
}

/**
 * Validate a token map (`Record<string, string>`).
 * Rejects invalid keys and unsafe CSS values instead of silently dropping them.
 *
 * @param {unknown} map
 * @param {string} [path='tokens']
 * @returns {{ ok: boolean, errors: string[], value: Record<string, string> | null }}
 */
export function validateTokenMap(map, path = 'tokens') {
  const errors = [];
  if (!isPlainObject(map)) {
    return { ok: false, errors: [`${path}: must be a plain object`], value: null };
  }
  for (const [key, val] of Object.entries(map)) {
    if (!TOKEN_KEY_RE.test(key)) {
      errors.push(`${path}.${key}: invalid token key`);
    }
    if (typeof val !== 'string') {
      errors.push(`${path}.${key}: token value must be a string`);
    } else if (!isSafeCssValue(val)) {
      errors.push(`${path}.${key}: unsafe or empty CSS token value`);
    }
  }
  return { ok: errors.length === 0, errors, value: errors.length === 0 ? map : null };
}

/**
 * Validate a single `SceneNode` (and all descendants recursively).
 * Never silently drops invalid node types.
 *
 * @param {unknown} node
 * @param {string} [path='root']
 * @returns {{ ok: boolean, errors: string[], value: object | null }}
 */
export function validateNode(node, path = 'root') {
  const errors = [];
  if (!isPlainObject(node)) {
    return { ok: false, errors: [`${path}: node must be a plain object`], value: null };
  }
  if (!isValidId(node.id)) {
    errors.push(`${path}.id: invalid ID "${String(node.id)}"`);
  }
  if (typeof node.type !== 'string' || !NODE_TYPES.includes(node.type)) {
    errors.push(`${path}.type: invalid node type "${String(node.type)}"`);
    return { ok: false, errors, value: null };
  }

  if (node.name !== undefined && typeof node.name !== 'string') {
    errors.push(`${path}.name: must be a string`);
  }
  if (node.hidden !== undefined && typeof node.hidden !== 'boolean') {
    errors.push(`${path}.hidden: must be a boolean`);
  }
  if (node.goto !== undefined && node.goto !== '' && !isValidId(node.goto)) {
    errors.push(`${path}.goto: must be a valid screen ID`);
  }
  if (node.role !== undefined && !SEMANTIC_ROLES.includes(node.role)) {
    errors.push(`${path}.role: must be one of ${SEMANTIC_ROLES.join(', ')}`);
  }
  if (node.disabled !== undefined && typeof node.disabled !== 'boolean') {
    errors.push(`${path}.disabled: must be a boolean`);
  }
  checkTransition(node.transition, `${path}.transition`, errors);
  checkBind(node.bind, `${path}.bind`, errors);
  checkInteractions(node.interactions, `${path}.interactions`, errors);
  checkStyle(node.style, `${path}.style`, errors);

  switch (node.type) {
    case 'frame': {
      checkDimension(node.width, `${path}.width`, errors);
      checkDimension(node.height, `${path}.height`, errors);
      if (!Array.isArray(node.children)) {
        errors.push(`${path}.children: frame requires a children array`);
      } else {
        node.children.forEach((child, idx) => {
          const res = validateNode(child, `${path}.children[${idx}]`);
          errors.push(...res.errors);
        });
      }
      break;
    }
    case 'stack': {
      if (!STACK_DIRECTIONS.includes(node.direction)) {
        errors.push(`${path}.direction: must be "row" or "column"`);
      }
      checkDimension(node.width, `${path}.width`, errors);
      checkDimension(node.height, `${path}.height`, errors);
      if (node.gap !== undefined && typeof node.gap !== 'number' && (typeof node.gap !== 'string' || !isSafeCssValue(node.gap))) {
        errors.push(`${path}.gap: must be a number or safe CSS value`);
      }
      if (node.padding !== undefined && typeof node.padding !== 'number' && (typeof node.padding !== 'string' || !isSafeCssValue(node.padding))) {
        errors.push(`${path}.padding: must be a number or safe CSS value`);
      }
      if (node.align !== undefined && (typeof node.align !== 'string' || !isSafeCssValue(node.align))) {
        errors.push(`${path}.align: must be a safe CSS string`);
      }
      if (node.justify !== undefined && (typeof node.justify !== 'string' || !isSafeCssValue(node.justify))) {
        errors.push(`${path}.justify: must be a safe CSS string`);
      }
      if (node.wrap !== undefined && typeof node.wrap !== 'boolean' && (typeof node.wrap !== 'string' || !isSafeCssValue(node.wrap))) {
        errors.push(`${path}.wrap: must be a boolean or safe CSS string`);
      }
      if (node.sizing !== undefined) {
        if (!isPlainObject(node.sizing)) {
          errors.push(`${path}.sizing: must be a plain object`);
        } else {
          if (node.sizing.w !== undefined && !SIZING_MODES.includes(node.sizing.w)) {
            errors.push(`${path}.sizing.w: must be one of ${SIZING_MODES.join(', ')}`);
          }
          if (node.sizing.h !== undefined && !SIZING_MODES.includes(node.sizing.h)) {
            errors.push(`${path}.sizing.h: must be one of ${SIZING_MODES.join(', ')}`);
          }
        }
      }
      if (!Array.isArray(node.children)) {
        errors.push(`${path}.children: stack requires a children array`);
      } else {
        node.children.forEach((child, idx) => {
          const res = validateNode(child, `${path}.children[${idx}]`);
          errors.push(...res.errors);
        });
      }
      break;
    }
    case 'grid': {
      checkDimension(node.width, `${path}.width`, errors);
      checkDimension(node.height, `${path}.height`, errors);
      if (node.columns !== undefined) {
        const validNum = typeof node.columns === 'number' && Number.isInteger(node.columns) && node.columns >= 1 && node.columns <= 24;
        const validStr = typeof node.columns === 'string' && isSafeCssValue(node.columns);
        if (!validNum && !validStr) {
          errors.push(`${path}.columns: must be an integer 1..24 or safe CSS grid-template-columns`);
        }
      }
      if (node.rows !== undefined) {
        const validNum = typeof node.rows === 'number' && Number.isInteger(node.rows) && node.rows >= 1 && node.rows <= 24;
        const validStr = typeof node.rows === 'string' && isSafeCssValue(node.rows);
        if (!validNum && !validStr) {
          errors.push(`${path}.rows: must be an integer 1..24 or safe CSS grid-template-rows`);
        }
      }
      if (node.gap !== undefined && typeof node.gap !== 'number' && (typeof node.gap !== 'string' || !isSafeCssValue(node.gap))) {
        errors.push(`${path}.gap: must be a number or safe CSS value`);
      }
      if (node.padding !== undefined && typeof node.padding !== 'number' && (typeof node.padding !== 'string' || !isSafeCssValue(node.padding))) {
        errors.push(`${path}.padding: must be a number or safe CSS value`);
      }
      if (node.align !== undefined && (typeof node.align !== 'string' || !isSafeCssValue(node.align))) {
        errors.push(`${path}.align: must be a safe CSS string`);
      }
      if (node.justify !== undefined && (typeof node.justify !== 'string' || !isSafeCssValue(node.justify))) {
        errors.push(`${path}.justify: must be a safe CSS string`);
      }
      if (!Array.isArray(node.children)) {
        errors.push(`${path}.children: grid requires a children array`);
      } else {
        node.children.forEach((child, idx) => {
          const res = validateNode(child, `${path}.children[${idx}]`);
          errors.push(...res.errors);
        });
      }
      break;
    }
    case 'control': {
      if (!CONTROL_KINDS.includes(node.controlKind)) {
        errors.push(`${path}.controlKind: must be one of ${CONTROL_KINDS.join(', ')}`);
      }
      if (node.label !== undefined && typeof node.label !== 'string') {
        errors.push(`${path}.label: must be a string`);
      }
      if (node.placeholder !== undefined && typeof node.placeholder !== 'string') {
        errors.push(`${path}.placeholder: must be a string`);
      }
      if (node.value !== undefined && typeof node.value !== 'string' && typeof node.value !== 'number') {
        errors.push(`${path}.value: must be a string or number`);
      }
      if (node.checked !== undefined && typeof node.checked !== 'boolean') {
        errors.push(`${path}.checked: must be a boolean`);
      }
      if (node.bindVar !== undefined && !isValidId(node.bindVar)) {
        errors.push(`${path}.bindVar: must be a valid variable name`);
      }
      if (node.options !== undefined) {
        if (!Array.isArray(node.options)) {
          errors.push(`${path}.options: must be an array`);
        } else {
          node.options.forEach((opt, idx) => {
            if (typeof opt === 'string') return;
            if (!isPlainObject(opt) || typeof opt.label !== 'string' || typeof opt.value !== 'string') {
              errors.push(`${path}.options[${idx}]: must be a string or { label, value }`);
            }
          });
        }
      }
      checkDimension(node.width, `${path}.width`, errors);
      checkDimension(node.height, `${path}.height`, errors);
      break;
    }
    case 'table': {
      if (!Array.isArray(node.columns) || node.columns.length === 0) {
        errors.push(`${path}.columns: table requires a non-empty columns array`);
      } else {
        node.columns.forEach((col, idx) => {
          if (!isPlainObject(col) || typeof col.key !== 'string' || !col.key || typeof col.label !== 'string') {
            errors.push(`${path}.columns[${idx}]: must have string key and label`);
          } else if (col.align !== undefined && !['left', 'center', 'right'].includes(col.align)) {
            errors.push(`${path}.columns[${idx}].align: must be left, center, or right`);
          }
        });
      }
      if (!Array.isArray(node.rows)) {
        errors.push(`${path}.rows: table requires a rows array`);
      } else {
        node.rows.forEach((row, rIdx) => {
          if (!isPlainObject(row)) {
            errors.push(`${path}.rows[${rIdx}]: must be a plain object`);
            return;
          }
          for (const [cellKey, cellVal] of Object.entries(row)) {
            if (cellVal === null || cellVal === undefined) continue;
            if (typeof cellVal === 'string' || typeof cellVal === 'number' || typeof cellVal === 'boolean') continue;
            if (isPlainObject(cellVal) && typeof cellVal.type === 'string') {
              const res = validateNode(cellVal, `${path}.rows[${rIdx}].${cellKey}`);
              errors.push(...res.errors);
              continue;
            }
            errors.push(`${path}.rows[${rIdx}].${cellKey}: must be a scalar or SceneNode`);
          }
        });
      }
      if (node.striped !== undefined && typeof node.striped !== 'boolean') {
        errors.push(`${path}.striped: must be a boolean`);
      }
      if (node.compact !== undefined && typeof node.compact !== 'boolean') {
        errors.push(`${path}.compact: must be a boolean`);
      }
      if (node.caption !== undefined && typeof node.caption !== 'string') {
        errors.push(`${path}.caption: must be a string`);
      }
      break;
    }
    case 'vector': {
      checkDimension(node.width, `${path}.width`, errors);
      checkDimension(node.height, `${path}.height`, errors);
      if (node.viewBox !== undefined && !isSafeViewBox(node.viewBox)) {
        errors.push(`${path}.viewBox: must be "minX minY width height"`);
      }
      if (!Array.isArray(node.paths) || node.paths.length === 0) {
        errors.push(`${path}.paths: vector requires a non-empty paths array`);
      } else {
        node.paths.forEach((p, idx) => {
          const pPath = `${path}.paths[${idx}]`;
          if (!isPlainObject(p) || !isSafeSvgPath(p.d)) {
            errors.push(`${pPath}.d: must be a safe SVG path string (commands & numbers only)`);
            return;
          }
          if (p.fill !== undefined && (typeof p.fill !== 'string' || !isSafeCssValue(p.fill))) {
            errors.push(`${pPath}.fill: must be a safe CSS color string`);
          }
          if (p.stroke !== undefined && (typeof p.stroke !== 'string' || !isSafeCssValue(p.stroke))) {
            errors.push(`${pPath}.stroke: must be a safe CSS color string`);
          }
          if (p.strokeWidth !== undefined && (typeof p.strokeWidth !== 'number' || !Number.isFinite(p.strokeWidth) || p.strokeWidth < 0 || p.strokeWidth > 64)) {
            errors.push(`${pPath}.strokeWidth: must be a finite number 0..64`);
          }
          if (p.opacity !== undefined && (typeof p.opacity !== 'number' || !Number.isFinite(p.opacity) || p.opacity < 0 || p.opacity > 1)) {
            errors.push(`${pPath}.opacity: must be a number 0..1`);
          }
          if (p.fillRule !== undefined && !['nonzero', 'evenodd'].includes(p.fillRule)) {
            errors.push(`${pPath}.fillRule: must be nonzero or evenodd`);
          }
          if (p.strokeLinecap !== undefined && !['butt', 'round', 'square'].includes(p.strokeLinecap)) {
            errors.push(`${pPath}.strokeLinecap: must be butt, round, or square`);
          }
          if (p.strokeLinejoin !== undefined && !['miter', 'round', 'bevel'].includes(p.strokeLinejoin)) {
            errors.push(`${pPath}.strokeLinejoin: must be miter, round, or bevel`);
          }
        });
      }
      break;
    }
    case 'text': {
      if (typeof node.text !== 'string') {
        errors.push(`${path}.text: text node requires a string`);
      }
      break;
    }
    case 'rect': {
      checkDimension(node.width, `${path}.width`, errors);
      checkDimension(node.height, `${path}.height`, errors);
      break;
    }
    case 'image': {
      checkDimension(node.width, `${path}.width`, errors);
      checkDimension(node.height, `${path}.height`, errors);
      if (node.label !== undefined && typeof node.label !== 'string') {
        errors.push(`${path}.label: must be a string`);
      }
      if (node.src !== undefined && node.src !== '' && !isSafeImageSrc(node.src)) {
        errors.push(`${path}.src: unsafe or invalid image URL`);
      }
      break;
    }
    case 'icon': {
      if (typeof node.icon !== 'string' || !node.icon.trim()) {
        errors.push(`${path}.icon: icon node requires a non-empty icon name`);
      }
      if (node.size !== undefined && (typeof node.size !== 'number' || !Number.isFinite(node.size) || node.size <= 0)) {
        errors.push(`${path}.size: must be a positive finite number`);
      }
      if (node.color !== undefined && (typeof node.color !== 'string' || !isSafeCssValue(node.color))) {
        errors.push(`${path}.color: must be a safe CSS color string`);
      }
      break;
    }
    case 'slot': {
      if (!isValidId(node.slotName)) {
        errors.push(`${path}.slotName: invalid slot name "${String(node.slotName)}"`);
      }
      if (node.children !== undefined) {
        if (!Array.isArray(node.children)) {
          errors.push(`${path}.children: must be an array of SceneNodes`);
        } else {
          node.children.forEach((child, idx) => {
            const res = validateNode(child, `${path}.children[${idx}]`);
            errors.push(...res.errors);
          });
        }
      }
      break;
    }
    case 'instance': {
      if (!isValidId(node.componentId)) {
        errors.push(`${path}.componentId: invalid component ID "${String(node.componentId)}"`);
      }
      checkDimension(node.width, `${path}.width`, errors);
      checkDimension(node.height, `${path}.height`, errors);
      checkStringMap(node.variant, `${path}.variant`, errors);
      if (node.overrides !== undefined) {
        if (!isPlainObject(node.overrides)) {
          errors.push(`${path}.overrides: must be a plain object`);
        } else {
          for (const [overridePath, overrideVal] of Object.entries(node.overrides)) {
            if (!overridePath || overridePath.split('/').some((seg) => !isValidId(seg))) {
              errors.push(`${path}.overrides["${overridePath}"]: invalid override path`);
            }
            checkOverride(overrideVal, `${path}.overrides["${overridePath}"]`, errors);
          }
        }
      }
      checkSlotChildren(node.slotChildren, `${path}.slotChildren`, errors);
      break;
    }
    default:
      errors.push(`${path}.type: unsupported node type "${String(node.type)}"`);
  }

  return { ok: errors.length === 0, errors, value: errors.length === 0 ? node : null };
}

/**
 * Validate a `ComponentSet` definition.
 *
 * @param {unknown} cs
 * @param {string} [path='componentSet']
 * @returns {{ ok: boolean, errors: string[], value: object | null }}
 */
export function validateComponentSet(cs, path = 'componentSet') {
  const errors = [];
  if (!isPlainObject(cs)) {
    return { ok: false, errors: [`${path}: must be a plain object`], value: null };
  }
  if (!isValidId(cs.id)) {
    errors.push(`${path}.id: invalid component ID "${String(cs.id)}"`);
  }
  if (typeof cs.name !== 'string' || !cs.name.trim()) {
    errors.push(`${path}.name: must be a non-empty string`);
  }
  if (cs.description !== undefined && typeof cs.description !== 'string') {
    errors.push(`${path}.description: must be a string`);
  }
  if (cs.pageId !== undefined && !isValidId(cs.pageId)) {
    errors.push(`${path}.pageId: invalid page ID`);
  }
  if (typeof cs.x !== 'number' || !Number.isFinite(cs.x)) {
    errors.push(`${path}.x: must be a finite number`);
  }
  if (typeof cs.y !== 'number' || !Number.isFinite(cs.y)) {
    errors.push(`${path}.y: must be a finite number`);
  }
  if (!isPlainObject(cs.variantAxes)) {
    errors.push(`${path}.variantAxes: must be a plain object`);
  } else {
    for (const [axis, values] of Object.entries(cs.variantAxes)) {
      if (!isValidId(axis)) {
        errors.push(`${path}.variantAxes.${axis}: invalid axis name`);
      }
      if (!Array.isArray(values) || values.length === 0 || values.some((v) => typeof v !== 'string' || !v)) {
        errors.push(`${path}.variantAxes.${axis}: must be a non-empty array of non-empty strings`);
      }
    }
  }
  if (!isPlainObject(cs.defaultVariant)) {
    errors.push(`${path}.defaultVariant: must be a plain object`);
  } else {
    checkStringMap(cs.defaultVariant, `${path}.defaultVariant`, errors);
  }
  if (!Array.isArray(cs.slots)) {
    errors.push(`${path}.slots: must be an array`);
  } else {
    const slotNames = new Set();
    cs.slots.forEach((slot, idx) => {
      if (!isPlainObject(slot) || !isValidId(slot.name)) {
        errors.push(`${path}.slots[${idx}]: must have a valid "name"`);
      } else if (slotNames.has(slot.name)) {
        errors.push(`${path}.slots[${idx}]: duplicate slot name "${slot.name}"`);
      } else {
        slotNames.add(slot.name);
      }
      if (isPlainObject(slot) && slot.label !== undefined && typeof slot.label !== 'string') {
        errors.push(`${path}.slots[${idx}].label: must be a string`);
      }
    });
  }
  if (!Array.isArray(cs.variants) || cs.variants.length === 0) {
    errors.push(`${path}.variants: must be a non-empty array`);
  } else {
    const variantIds = new Set();
    cs.variants.forEach((variant, idx) => {
      const vPath = `${path}.variants[${idx}]`;
      if (!isPlainObject(variant)) {
        errors.push(`${vPath}: must be a plain object`);
        return;
      }
      if (!isValidId(variant.id)) {
        errors.push(`${vPath}.id: invalid variant ID "${String(variant.id)}"`);
      } else if (variantIds.has(variant.id)) {
        errors.push(`${vPath}.id: duplicate variant ID "${variant.id}"`);
      } else {
        variantIds.add(variant.id);
      }
      if (!isPlainObject(variant.props)) {
        errors.push(`${vPath}.props: must be a plain object`);
      } else {
        checkStringMap(variant.props, `${vPath}.props`, errors);
      }
      const rootRes = validateNode(variant.root, `${vPath}.root`);
      errors.push(...rootRes.errors);
    });
  }

  return { ok: errors.length === 0, errors, value: errors.length === 0 ? cs : null };
}

/**
 * Validate a `Screen` definition.
 *
 * @param {unknown} screen
 * @param {string} [path='screen']
 * @returns {{ ok: boolean, errors: string[], value: object | null }}
 */
export function validateScreen(screen, path = 'screen') {
  const errors = [];
  if (!isPlainObject(screen)) {
    return { ok: false, errors: [`${path}: must be a plain object`], value: null };
  }
  if (!isValidId(screen.id)) {
    errors.push(`${path}.id: invalid screen ID "${String(screen.id)}"`);
  }
  if (typeof screen.name !== 'string' || !screen.name.trim()) {
    errors.push(`${path}.name: must be a non-empty string`);
  }
  if (!isValidId(screen.pageId)) {
    errors.push(`${path}.pageId: invalid page ID "${String(screen.pageId)}"`);
  }
  if (!DEVICE_TYPES.includes(screen.device)) {
    errors.push(`${path}.device: must be one of ${DEVICE_TYPES.join(', ')}`);
  }
  if (typeof screen.x !== 'number' || !Number.isFinite(screen.x)) {
    errors.push(`${path}.x: must be a finite number`);
  }
  if (typeof screen.y !== 'number' || !Number.isFinite(screen.y)) {
    errors.push(`${path}.y: must be a finite number`);
  }
  if (typeof screen.width !== 'number' || !Number.isFinite(screen.width) || screen.width <= 0) {
    errors.push(`${path}.width: must be a positive finite number`);
  }
  if (typeof screen.height !== 'number' || !Number.isFinite(screen.height) || screen.height <= 0) {
    errors.push(`${path}.height: must be a positive finite number`);
  }
  if (!SCREEN_STATUSES.includes(screen.status)) {
    errors.push(`${path}.status: must be one of ${SCREEN_STATUSES.join(', ')}`);
  }
  if (screen.isOverlay !== undefined && typeof screen.isOverlay !== 'boolean') {
    errors.push(`${path}.isOverlay: must be a boolean`);
  }
  if (screen.script !== undefined && typeof screen.script !== 'string') {
    errors.push(`${path}.script: must be a string`);
  }
  const rootRes = validateNode(screen.root, `${path}.root`);
  errors.push(...rootRes.errors);

  return { ok: errors.length === 0, errors, value: errors.length === 0 ? screen : null };
}

/**
 * Validate a complete `Project` (`schemaVersion: 2`).
 *
 * @param {unknown} project
 * @returns {{ ok: boolean, errors: string[], value: object | null }}
 */
export function validateProject(project) {
  const errors = [];
  if (!isPlainObject(project)) {
    return { ok: false, errors: ['project: must be a plain object'], value: null };
  }
  if (project.schemaVersion !== SCHEMA_VERSION) {
    errors.push(`project.schemaVersion: expected ${SCHEMA_VERSION}, got ${String(project.schemaVersion)}`);
  }
  if (!isValidId(project.id)) {
    errors.push(`project.id: invalid project ID "${String(project.id)}"`);
  }
  if (typeof project.name !== 'string' || !project.name.trim()) {
    errors.push('project.name: must be a non-empty string');
  }
  if (typeof project.updatedAt !== 'string' && (typeof project.updatedAt !== 'number' || !Number.isFinite(project.updatedAt))) {
    errors.push('project.updatedAt: must be a string or finite timestamp number');
  }
  if (project.revision !== undefined && (typeof project.revision !== 'number' || !Number.isInteger(project.revision) || project.revision < 0)) {
    errors.push('project.revision: must be a non-negative integer');
  }
  const varsRes = validateVariables(project.variables, 'project.variables');
  errors.push(...varsRes.errors);

  // Tokens
  if (!isPlainObject(project.tokens)) {
    errors.push('project.tokens: must be a plain object');
  } else {
    if (typeof project.tokens.activeTheme !== 'string' || !project.tokens.activeTheme) {
      errors.push('project.tokens.activeTheme: must be a non-empty string');
    }
    if (!isPlainObject(project.tokens.themes)) {
      errors.push('project.tokens.themes: must be a plain object');
    } else {
      for (const [themeName, themeMap] of Object.entries(project.tokens.themes)) {
        const res = validateTokenMap(themeMap, `project.tokens.themes.${themeName}`);
        errors.push(...res.errors);
      }
      if (
        typeof project.tokens.activeTheme === 'string' &&
        !Object.prototype.hasOwnProperty.call(project.tokens.themes, project.tokens.activeTheme)
      ) {
        errors.push(`project.tokens.activeTheme: "${project.tokens.activeTheme}" does not exist in themes`);
      }
    }
  }

  // Components
  if (!isPlainObject(project.components)) {
    errors.push('project.components: must be a plain object');
  } else {
    for (const [key, cs] of Object.entries(project.components)) {
      const res = validateComponentSet(cs, `project.components.${key}`);
      errors.push(...res.errors);
      if (isPlainObject(cs) && cs.id !== key) {
        errors.push(`project.components.${key}: key must match componentSet.id "${String(cs.id)}"`);
      }
    }
  }

  // Pages
  if (!Array.isArray(project.pages)) {
    errors.push('project.pages: must be an array');
  } else {
    const pageIds = new Set();
    project.pages.forEach((page, idx) => {
      const pPath = `project.pages[${idx}]`;
      if (!isPlainObject(page)) {
        errors.push(`${pPath}: must be a plain object`);
        return;
      }
      if (!isValidId(page.id)) {
        errors.push(`${pPath}.id: invalid page ID "${String(page.id)}"`);
      } else if (pageIds.has(page.id)) {
        errors.push(`${pPath}.id: duplicate page ID "${page.id}"`);
      } else {
        pageIds.add(page.id);
      }
      if (typeof page.name !== 'string' || !page.name.trim()) {
        errors.push(`${pPath}.name: must be a non-empty string`);
      }
      if (!PAGE_MODES.includes(page.mode)) {
        errors.push(`${pPath}.mode: must be one of ${PAGE_MODES.join(', ')}`);
      }
    });
  }

  // Screens
  if (!Array.isArray(project.screens)) {
    errors.push('project.screens: must be an array');
  } else {
    const screenIds = new Set();
    project.screens.forEach((screen, idx) => {
      const res = validateScreen(screen, `project.screens[${idx}]`);
      errors.push(...res.errors);
      if (isPlainObject(screen) && isValidId(screen.id)) {
        if (screenIds.has(screen.id)) {
          errors.push(`project.screens[${idx}].id: duplicate screen ID "${screen.id}"`);
        } else {
          screenIds.add(screen.id);
        }
      }
    });
  }

  return { ok: errors.length === 0, errors, value: errors.length === 0 ? project : null };
}

/**
 * Find a node by ID anywhere inside a SceneNode tree (including `slotChildren`).
 *
 * @param {object | null | undefined} root
 * @param {string} id
 * @returns {object | null}
 */
export function findNodeById(root, id) {
  if (!root || typeof root !== 'object') return null;
  if (root.id === id) return root;

  if (Array.isArray(root.children)) {
    for (const child of root.children) {
      const found = findNodeById(child, id);
      if (found) return found;
    }
  }
  if (root.slotChildren && typeof root.slotChildren === 'object') {
    for (const children of Object.values(root.slotChildren)) {
      if (!Array.isArray(children)) continue;
      for (const child of children) {
        const found = findNodeById(child, id);
        if (found) return found;
      }
    }
  }
  return null;
}

/**
 * Immutably update a node matching `id` inside a SceneNode tree.
 * `updater` may be a function `(node) => nextNode` or a plain patch object.
 *
 * @param {object} root
 * @param {string} id
 * @param {((node: object) => object) | Record<string, any>} updater
 * @returns {object}
 */
export function updateNodeById(root, id, updater) {
  if (!root || typeof root !== 'object') return root;
  if (root.id === id) {
    if (typeof updater === 'function') {
      return updater(root);
    }
    return { ...root, ...updater };
  }

  let changed = false;
  let nextChildren = root.children;
  if (Array.isArray(root.children)) {
    const mapped = root.children.map((child) => {
      const next = updateNodeById(child, id, updater);
      if (next !== child) changed = true;
      return next;
    });
    if (changed) nextChildren = mapped;
  }

  let nextSlotChildren = root.slotChildren;
  if (root.slotChildren && typeof root.slotChildren === 'object') {
    let slotChanged = false;
    const mappedSlots = {};
    for (const [slotName, children] of Object.entries(root.slotChildren)) {
      if (!Array.isArray(children)) {
        mappedSlots[slotName] = children;
        continue;
      }
      let arrChanged = false;
      const mapped = children.map((child) => {
        const next = updateNodeById(child, id, updater);
        if (next !== child) arrChanged = true;
        return next;
      });
      if (arrChanged) {
        slotChanged = true;
        mappedSlots[slotName] = mapped;
      } else {
        mappedSlots[slotName] = children;
      }
    }
    if (slotChanged) {
      changed = true;
      nextSlotChildren = mappedSlots;
    }
  }

  if (!changed) return root;
  const clone = { ...root };
  if (nextChildren !== root.children) clone.children = nextChildren;
  if (nextSlotChildren !== root.slotChildren) clone.slotChildren = nextSlotChildren;
  return clone;
}

/**
 * Immutably append a child node to the node matching `parentId`.
 * Works for container nodes (`frame`, `stack`, `slot`).
 *
 * @param {object} root
 * @param {string} parentId
 * @param {object} child
 * @returns {object}
 */
export function appendChildById(root, parentId, child) {
  return updateNodeById(root, parentId, (node) => {
    const existing = Array.isArray(node.children) ? node.children : [];
    return { ...node, children: [...existing, child] };
  });
}

/**
 * Immutably remove the node matching `id` from a SceneNode tree.
 * Returns `null` if the root node itself matches `id`.
 *
 * @param {object} root
 * @param {string} id
 * @returns {object | null}
 */
export function removeNodeById(root, id) {
  if (!root || typeof root !== 'object') return root;
  if (root.id === id) return null;

  let changed = false;
  let nextChildren = root.children;
  if (Array.isArray(root.children)) {
    const filtered = [];
    for (const child of root.children) {
      if (child && child.id === id) {
        changed = true;
        continue;
      }
      const next = removeNodeById(child, id);
      if (next !== child) changed = true;
      if (next !== null) filtered.push(next);
    }
    if (changed) nextChildren = filtered;
  }

  let nextSlotChildren = root.slotChildren;
  if (root.slotChildren && typeof root.slotChildren === 'object') {
    let slotChanged = false;
    const mappedSlots = {};
    for (const [slotName, children] of Object.entries(root.slotChildren)) {
      if (!Array.isArray(children)) {
        mappedSlots[slotName] = children;
        continue;
      }
      let arrChanged = false;
      const filtered = [];
      for (const child of children) {
        if (child && child.id === id) {
          arrChanged = true;
          continue;
        }
        const next = removeNodeById(child, id);
        if (next !== child) arrChanged = true;
        if (next !== null) filtered.push(next);
      }
      if (arrChanged) {
        slotChanged = true;
        mappedSlots[slotName] = filtered;
      } else {
        mappedSlots[slotName] = children;
      }
    }
    if (slotChanged) {
      changed = true;
      nextSlotChildren = mappedSlots;
    }
  }

  if (!changed) return root;
  const clone = { ...root };
  if (nextChildren !== root.children) clone.children = nextChildren;
  if (nextSlotChildren !== root.slotChildren) clone.slotChildren = nextSlotChildren;
  return clone;
}

/**
 * Build a compact node outline for AI inspection.
 *
 * @param {object} node
 * @returns {object}
 */
function buildNodeOutline(node) {
  if (!node || typeof node !== 'object') return null;
  /** @type {Record<string, any>} */
  const item = { id: node.id, type: node.type };
  if (node.name) item.name = node.name;
  if (node.role) item.role = node.role;
  if (node.hidden) item.hidden = true;
  if (node.goto) item.goto = node.goto;
  if (node.type === 'control' && node.controlKind) {
    item.controlKind = node.controlKind;
    if (node.bindVar) item.bindVar = node.bindVar;
  }
  if (node.type === 'table' && Array.isArray(node.columns)) {
    item.columns = node.columns.map((c) => c.key);
    item.rowCount = Array.isArray(node.rows) ? node.rows.length : 0;
  }
  if (node.type === 'vector' && Array.isArray(node.paths)) {
    item.pathCount = node.paths.length;
  }
  if (Array.isArray(node.interactions) && node.interactions.length > 0) {
    item.interactions = node.interactions.map((ix) => ({
      trigger: ix.trigger,
      actions: Array.isArray(ix.actions) ? ix.actions.map((a) => a.type) : [],
    }));
  }
  if (node.type === 'instance') {
    item.componentId = node.componentId;
    if (node.variant) item.variant = node.variant;
    if (node.slotChildren && typeof node.slotChildren === 'object') {
      item.slots = Object.keys(node.slotChildren);
    }
  }
  if (node.type === 'slot') {
    item.slotName = node.slotName;
  }
  if (Array.isArray(node.children) && node.children.length > 0) {
    item.children = node.children.map(buildNodeOutline).filter(Boolean);
  }
  return item;
}

/**
 * Collect compact interaction flow edges (`goto`, `openOverlay`, `swapVariant`, `setTheme`) from a screen tree.
 *
 * @param {object} node
 * @param {string} screenId
 * @param {Array<object>} edges
 */
function collectInteractionEdges(node, screenId, edges) {
  if (!node || typeof node !== 'object') return;
  if (typeof node.goto === 'string' && node.goto) {
    edges.push({ fromScreen: screenId, nodeId: node.id, trigger: 'click', action: 'goto', target: node.goto });
  }
  if (Array.isArray(node.interactions)) {
    for (const ix of node.interactions) {
      if (!ix || !Array.isArray(ix.actions)) continue;
      for (const act of ix.actions) {
        if (act?.type === 'goto' || act?.type === 'openOverlay') {
          edges.push({ fromScreen: screenId, nodeId: node.id, trigger: ix.trigger, action: act.type, target: act.screenId });
        } else if (act?.type === 'setVar' || act?.type === 'toggleVar' || act?.type === 'setTheme' || act?.type === 'swapVariant' || act?.type === 'closeOverlay') {
          edges.push({ fromScreen: screenId, nodeId: node.id, trigger: ix.trigger, action: act.type, target: act.name || act.theme || act.screenId || act.targetNodeId || '' });
        }
      }
    }
  }
  if (Array.isArray(node.children)) {
    for (const child of node.children) collectInteractionEdges(child, screenId, edges);
  }
  if (node.slotChildren && typeof node.slotChildren === 'object') {
    for (const list of Object.values(node.slotChildren)) {
      if (Array.isArray(list)) list.forEach((child) => collectInteractionEdges(child, screenId, edges));
    }
  }
}

/**
 * Produce a compact summary of a project for AI `canvas_get_state` calls:
 * revision, tokens keys, variables, componentSets axes/slots/variants, pages, screens, flow edges + outline node IDs.
 *
 * @param {object} project
 * @returns {object}
 */
export function summarizeProject(project) {
  const tokens = project?.tokens || {};
  const themes = tokens.themes && typeof tokens.themes === 'object' ? tokens.themes : {};
  const activeTheme = tokens.activeTheme || '';
  const activeMap = themes[activeTheme] && typeof themes[activeTheme] === 'object' ? themes[activeTheme] : {};
  const variables = project?.variables && typeof project.variables === 'object' ? project.variables : {};

  const components = project?.components && typeof project.components === 'object'
    ? Object.values(project.components).map((cs) => ({
      id: cs.id,
      name: cs.name,
      pageId: cs.pageId,
      x: cs.x,
      y: cs.y,
      variantAxes: cs.variantAxes,
      defaultVariant: cs.defaultVariant,
      slots: Array.isArray(cs.slots) ? cs.slots.map((s) => s.name) : [],
      variants: Array.isArray(cs.variants)
        ? cs.variants.map((v) => ({ id: v.id, props: v.props }))
        : [],
    }))
    : [];

  const pages = Array.isArray(project?.pages)
    ? project.pages.map((p) => ({ id: p.id, name: p.name, mode: p.mode }))
    : [];

  const edges = [];
  const screens = Array.isArray(project?.screens)
    ? project.screens.map((s) => {
      collectInteractionEdges(s.root, s.id, edges);
      return {
        id: s.id,
        name: s.name,
        pageId: s.pageId,
        device: s.device,
        x: s.x,
        y: s.y,
        width: s.width,
        height: s.height,
        status: s.status,
        isOverlay: Boolean(s.isOverlay),
        hasScript: Boolean(s.script),
        outline: buildNodeOutline(s.root),
      };
    })
    : [];

  return {
    schemaVersion: project?.schemaVersion ?? SCHEMA_VERSION,
    revision: Number.isInteger(project?.revision) ? project.revision : 0,
    id: project?.id ?? '',
    name: project?.name ?? '',
    updatedAt: project?.updatedAt ?? '',
    tokens: {
      activeTheme,
      themes: Object.keys(themes),
      keys: Object.keys(activeMap),
    },
    variables: Object.fromEntries(
      Object.entries(variables).map(([k, v]) => [k, { type: v.type, default: v.default }]),
    ),
    pages,
    components,
    screens,
    flows: {
      edges,
      overlays: screens.filter((s) => s.isOverlay).map((s) => s.id),
    },
  };
}
