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
  'text',
  'rect',
  'image',
  'icon',
  'slot',
  'instance',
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
  if (node.hidden) item.hidden = true;
  if (node.goto) item.goto = node.goto;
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
 * Produce a compact summary of a project for AI `canvas_get_state` calls:
 * tokens keys, componentSets axes/slots/variants, pages, screens + outline node IDs.
 *
 * @param {object} project
 * @returns {object}
 */
export function summarizeProject(project) {
  const tokens = project?.tokens || {};
  const themes = tokens.themes && typeof tokens.themes === 'object' ? tokens.themes : {};
  const activeTheme = tokens.activeTheme || '';
  const activeMap = themes[activeTheme] && typeof themes[activeTheme] === 'object' ? themes[activeTheme] : {};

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

  const screens = Array.isArray(project?.screens)
    ? project.screens.map((s) => ({
      id: s.id,
      name: s.name,
      pageId: s.pageId,
      device: s.device,
      x: s.x,
      y: s.y,
      width: s.width,
      height: s.height,
      status: s.status,
      hasScript: Boolean(s.script),
      outline: buildNodeOutline(s.root),
    }))
    : [];

  return {
    schemaVersion: project?.schemaVersion ?? SCHEMA_VERSION,
    id: project?.id ?? '',
    name: project?.name ?? '',
    updatedAt: project?.updatedAt ?? '',
    tokens: {
      activeTheme,
      themes: Object.keys(themes),
      keys: Object.keys(activeMap),
    },
    pages,
    components,
    screens,
  };
}
