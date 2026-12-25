/**
 * Design token utilities: reference detection, resolution, CSS custom property
 * generation, and CSS injection sanitization.
 *
 * Pure ESM, zero dependencies, browser & Node safe.
 */

const TOKEN_REF_RE = /^\$[a-zA-Z][a-zA-Z0-9._-]*$/;
const SAFE_DATA_IMAGE_URL_RE = /^url\(\s*(['"]?)data:image\/(?:png|jpeg|jpg|gif|webp|avif);base64,[A-Za-z0-9+/=]+\1\s*\)$/i;
const CSS_URL_RE = /url\s*\(/i;
const DANGEROUS_CSS_RE = /(?:[{}<>\r\n]|<\/\s*style|<!--|-->|@import|expression\s*\(|-webkit-image-set\s*\(|image-set\s*\(|cross-fade\s*\(|\bsrc\s*\(|behavior\s*:|-moz-binding|javascript\s*:|vbscript\s*:|[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f])/i;

/**
 * Check whether a CSS property value is safe against CSS injection.
 * Rejects `;`, `{`, `}`, `<`, `>`, line breaks (`\r`, `\n`), `</style`,
 * `@import`, `expression(`, `image-set(`, `-webkit-image-set(`, `src(`,
 * `cross-fade(`, `javascript:`, `vbscript:`, control characters, and `url(`
 * unless it is a strictly valid base64 raster data URI.
 *
 * @param {unknown} value
 * @returns {boolean}
 */
export function isSafeCssValue(value) {
  if (typeof value === 'number') {
    return Number.isFinite(value);
  }
  if (typeof value !== 'string') {
    return false;
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return false;
  }
  if (DANGEROUS_CSS_RE.test(value)) {
    return false;
  }
  if (CSS_URL_RE.test(trimmed)) {
    // Only allow a standalone base64 raster image url(...) with no trailing rules.
    return SAFE_DATA_IMAGE_URL_RE.test(trimmed);
  }
  // Reject semicolons and backslashes for all non-data-URI values.
  if (trimmed.includes(';') || trimmed.includes('\\')) {
    return false;
  }
  return true;
}

/**
 * Convert a token key (with or without leading `$`) into a sanitized CSS
 * custom property name (`--wf-token-<sanitized>`).
 *
 * @param {string} key
 * @returns {string}
 */
export function tokenVarName(key) {
  const raw = typeof key === 'string' ? key.replace(/^\$/, '') : '';
  const sanitized = raw
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return `--wf-token-${sanitized || 'unknown'}`;
}

/**
 * Check whether a value is a token reference string starting with `$`.
 *
 * @param {unknown} val
 * @returns {val is string}
 */
export function isTokenRef(val) {
  return typeof val === 'string' && TOKEN_REF_RE.test(val);
}

/**
 * Get the active theme's token map from a project `tokens` object.
 *
 * @param {{ activeTheme?: string, themes?: Record<string, Record<string, string>> } | undefined} tokens
 * @returns {Record<string, string>}
 */
export function getActiveTokenMap(tokens) {
  if (!tokens || typeof tokens !== 'object' || !tokens.themes || typeof tokens.themes !== 'object') {
    return {};
  }
  const active = tokens.activeTheme;
  if (typeof active === 'string' && Object.prototype.hasOwnProperty.call(tokens.themes, active)) {
    const map = tokens.themes[active];
    return map && typeof map === 'object' ? map : {};
  }
  return {};
}

/**
 * Resolve a token reference (or plain value) to its raw JS value.
 * Follows chained token references with cycle protection.
 *
 * @param {unknown} val
 * @param {Record<string, string>} [tokenMap={}]
 * @returns {unknown}
 */
export function resolveTokenValue(val, tokenMap = {}) {
  if (!isTokenRef(val)) {
    return val;
  }
  const visited = new Set();
  let current = val;
  while (isTokenRef(current)) {
    const key = current.slice(1);
    if (visited.has(key)) {
      return val;
    }
    visited.add(key);
    if (!tokenMap || !Object.prototype.hasOwnProperty.call(tokenMap, key)) {
      return val;
    }
    current = tokenMap[key];
  }
  return current;
}

/**
 * Resolve a token reference (or plain value) into a safe CSS value string.
 * Token references emit `var(--wf-token-<sanitized>, <fallback>)` when the
 * resolved fallback is present and safe.
 *
 * @param {unknown} val
 * @param {Record<string, string>} [tokenMap={}]
 * @returns {string}
 */
export function resolveTokenCss(val, tokenMap = {}) {
  if (typeof val === 'number') {
    return Number.isFinite(val) ? String(val) : '';
  }
  if (typeof val !== 'string') {
    return '';
  }
  if (isTokenRef(val)) {
    const key = val.slice(1);
    const varName = tokenVarName(key);
    const resolved = resolveTokenValue(val, tokenMap);
    if (resolved !== val && typeof resolved === 'string' && isSafeCssValue(resolved)) {
      return `var(${varName}, ${resolved.trim()})`;
    }
    if (typeof resolved === 'number' && Number.isFinite(resolved)) {
      return `var(${varName}, ${resolved})`;
    }
    return `var(${varName})`;
  }
  return isSafeCssValue(val) ? val.trim() : '';
}

/**
 * Resolve every entry in a style object against `tokenMap`.
 * When `css: true`, values are compiled to safe CSS strings (with `var(...)`
 * for tokens) and unsafe values are omitted.
 *
 * @param {Record<string, unknown> | undefined} style
 * @param {Record<string, string>} [tokenMap={}]
 * @param {{ css?: boolean }} [options={}]
 * @returns {Record<string, string | number>}
 */
export function resolveStyleTokens(style, tokenMap = {}, options = {}) {
  const { css = false } = options;
  /** @type {Record<string, string | number>} */
  const out = {};
  if (!style || typeof style !== 'object') {
    return out;
  }
  for (const [key, rawVal] of Object.entries(style)) {
    if (rawVal === undefined || rawVal === null) {
      continue;
    }
    if (css) {
      const resolved = resolveTokenCss(rawVal, tokenMap);
      if (resolved !== '') {
        out[key] = resolved;
      }
    } else {
      const resolved = resolveTokenValue(rawVal, tokenMap);
      if (typeof resolved === 'string' || typeof resolved === 'number') {
        out[key] = resolved;
      }
    }
  }
  return out;
}

/**
 * Sanitize a CSS selector used for scoping generated token custom properties.
 *
 * @param {string} scopeSelector
 * @returns {string}
 */
function sanitizeScopeSelector(scopeSelector) {
  if (typeof scopeSelector !== 'string') {
    return ':root';
  }
  const trimmed = scopeSelector.trim();
  if (!trimmed || /[{};<>]|<\/\s*style/i.test(trimmed)) {
    return ':root';
  }
  return trimmed;
}

/**
 * Generate a CSS custom property block for the active theme tokens.
 * Unsafe token values are rejected and omitted.
 *
 * @param {{ activeTheme?: string, themes?: Record<string, Record<string, string>> }} tokens
 * @param {string} [scopeSelector=':root']
 * @returns {string}
 */
export function buildTokensCss(tokens, scopeSelector = ':root') {
  const selector = sanitizeScopeSelector(scopeSelector);
  const map = getActiveTokenMap(tokens);
  const lines = [];
  for (const [key, rawVal] of Object.entries(map)) {
    const resolved = resolveTokenValue(rawVal, map);
    const strVal = typeof resolved === 'number' && Number.isFinite(resolved)
      ? String(resolved)
      : (typeof resolved === 'string' ? resolved.trim() : '');
    if (!strVal || !isSafeCssValue(strVal)) {
      continue;
    }
    lines.push(`  ${tokenVarName(key)}: ${strVal};`);
  }
  if (lines.length === 0) {
    return `${selector} {}`;
  }
  return `${selector} {\n${lines.join('\n')}\n}`;
}
