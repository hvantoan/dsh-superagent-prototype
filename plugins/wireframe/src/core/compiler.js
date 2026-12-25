/**
 * Scene Graph v2 HTML/CSS compiler.
 * Compiles resolved SceneNode trees into clean, self-contained semantic HTML
 * with scoped CSS custom properties, zero external CDN URLs, XSS escaping,
 * previewBridge postMessage support, and offline multi-screen switcher export.
 *
 * Pure ESM, zero dependencies, browser & Node safe.
 */

import { getIconSvg } from './icons.js';
import { resolveTree } from './resolver.js';
import { isSafeImageSrc, isSafeSvgPath, isSafeViewBox } from './schema.js';
import {
  buildTokensCss,
  getActiveTokenMap,
  isSafeCssValue,
  resolveStyleTokens,
  resolveTokenCss,
  resolveTokenValue,
  tokenVarName,
} from './tokens.js';

const STYLE_PROP_RE = /^(?:--[a-zA-Z0-9-]+|[a-z][a-z0-9-]*)$/;
const UNITLESS_PROPS = new Set([
  'opacity',
  'z-index',
  'font-weight',
  'line-height',
  'flex',
  'flex-grow',
  'flex-shrink',
  'order',
]);

/**
 * Escape text content or attribute values for safe HTML output.
 *
 * @param {unknown} value
 * @returns {string}
 */
export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Escape closing `</script` tags inside user/AI-provided JavaScript so it
 * cannot prematurely terminate an inline `<script>` block.
 *
 * @param {unknown} script
 * @returns {string}
 */
export function escapeScriptContent(script) {
  return String(script ?? '').replace(/<\/(script)/gi, '<\\/$1');
}

/**
 * Serialize a value as JSON safe for embedding inside an inline `<script>`.
 *
 * @param {unknown} value
 * @returns {string}
 */
function safeJsonForScript(value) {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

/**
 * Convert a camelCase CSS property name to kebab-case.
 *
 * @param {string} prop
 * @returns {string}
 */
function toKebabCase(prop) {
  if (prop.startsWith('--')) return prop;
  return prop.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
}

/**
 * Format a numeric or string dimension value into a safe CSS length string.
 *
 * @param {unknown} val
 * @param {Record<string, string>} tokenMap
 * @returns {string}
 */
function formatCssLength(val, tokenMap) {
  if (typeof val === 'number' && Number.isFinite(val)) {
    return `${val}px`;
  }
  if (typeof val === 'string') {
    return resolveTokenCss(val, tokenMap);
  }
  return '';
}

/**
 * Serialize a resolved style map into a safe inline CSS declaration string.
 *
 * @param {Record<string, string | number>} styleMap
 * @param {Record<string, string>} tokenMap
 * @returns {string}
 */
function serializeStyle(styleMap, tokenMap) {
  const resolved = resolveStyleTokens(styleMap, tokenMap, { css: true });
  const parts = [];
  for (const [rawKey, rawVal] of Object.entries(resolved)) {
    const key = toKebabCase(rawKey);
    if (!STYLE_PROP_RE.test(key)) continue;
    let valStr;
    if (typeof rawVal === 'number') {
      if (!Number.isFinite(rawVal)) continue;
      valStr = UNITLESS_PROPS.has(key) ? String(rawVal) : `${rawVal}px`;
    } else if (typeof rawVal === 'string') {
      if (!isSafeCssValue(rawVal)) continue;
      valStr = rawVal.trim();
    } else {
      continue;
    }
    parts.push(`${key}: ${valStr}`);
  }
  return parts.join('; ');
}

/**
 * Build common `data-wf-*` and interaction attributes for a node element.
 *
 * @param {object} node
 * @returns {string}
 */
function buildCommonAttrs(node) {
  const attrs = [];
  if (typeof node.id === 'string' && node.id) {
    attrs.push(`data-wf-node-id="${escapeHtml(node.id)}"`);
  }
  if (typeof node.type === 'string' && node.type) {
    attrs.push(`data-wf-type="${escapeHtml(node.type)}"`);
  }
  if (typeof node.instancePath === 'string' && node.instancePath) {
    attrs.push(`data-wf-instance-path="${escapeHtml(node.instancePath)}"`);
  }
  if (typeof node.sourceComponentId === 'string' && node.sourceComponentId) {
    attrs.push(`data-wf-component-id="${escapeHtml(node.sourceComponentId)}"`);
  }
  if (typeof node.sourceVariantId === 'string' && node.sourceVariantId) {
    attrs.push(`data-wf-variant-id="${escapeHtml(node.sourceVariantId)}"`);
  }
  if (typeof node.goto === 'string' && node.goto) {
    attrs.push(`data-wf-goto="${escapeHtml(node.goto)}"`);
    if (node.role !== 'button' && node.type !== 'control') {
      attrs.push('role="button"');
      attrs.push('tabindex="0"');
    }
  }
  if (typeof node.role === 'string' && node.role) {
    attrs.push(`data-wf-role="${escapeHtml(node.role)}"`);
  }
  if (node.disabled) {
    attrs.push('data-wf-disabled="true"');
  }
  if (node.bind && typeof node.bind === 'object') {
    attrs.push(`data-wf-bind="${escapeHtml(JSON.stringify(node.bind))}"`);
  }
  if (Array.isArray(node.interactions) && node.interactions.length > 0) {
    attrs.push(`data-wf-interactions="${escapeHtml(JSON.stringify(node.interactions))}"`);
  }
  if (node.transition && typeof node.transition === 'object') {
    attrs.push(`data-wf-transition="${escapeHtml(JSON.stringify(node.transition))}"`);
  }
  if (node._error) {
    attrs.push(`data-wf-error="${escapeHtml(node._error)}"`);
  }
  return attrs.join(' ');
}

/**
 * Choose an accessible semantic HTML tag for container/text nodes.
 */
function pickSemanticTag(node, fallback = 'div') {
  if (node.role === 'button') return 'button';
  if (node.role === 'heading') return 'h2';
  if (node.role === 'nav') return 'nav';
  if (node.role === 'header') return 'header';
  if (node.role === 'main') return 'main';
  if (node.role === 'footer') return 'footer';
  if (node.role === 'dialog') return 'section';
  return fallback;
}

/**
 * Compile a single resolved SceneNode (and its descendants) into semantic HTML.
 *
 * @param {object | null | undefined} resolvedNode
 * @param {Record<string, string>} [tokenMap={}]
 * @param {{ includeHidden?: boolean }} [opts={}]
 * @returns {string}
 */
export function compileNodeHtml(resolvedNode, tokenMap = {}, opts = {}) {
  if (!resolvedNode || typeof resolvedNode !== 'object') {
    return '';
  }
  if (resolvedNode.hidden && !opts.includeHidden) {
    return '';
  }

  /** @type {Record<string, any>} */
  const baseStyle = {
    boxSizing: 'border-box',
  };
  if (resolvedNode.hidden && opts.includeHidden) {
    baseStyle.display = 'none';
  }
  if (resolvedNode.goto || (Array.isArray(resolvedNode.interactions) && resolvedNode.interactions.some((i) => i?.trigger === 'click'))) {
    baseStyle.cursor = 'pointer';
  }

  const nodeStyle = resolvedNode.style && typeof resolvedNode.style === 'object'
    ? resolvedNode.style
    : {};

  switch (resolvedNode.type) {
    case 'frame': {
      const style = {
        ...baseStyle,
        position: 'relative',
        ...nodeStyle,
      };
      if (resolvedNode.width !== undefined && style.width === undefined) {
        style.width = formatCssLength(resolvedNode.width, tokenMap);
      }
      if (resolvedNode.height !== undefined && style.height === undefined) {
        style.height = formatCssLength(resolvedNode.height, tokenMap);
      }
      const childrenHtml = Array.isArray(resolvedNode.children)
        ? resolvedNode.children.map((c) => compileNodeHtml(c, tokenMap, opts)).join('')
        : '';
      const styleAttr = serializeStyle(style, tokenMap);
      const tag = pickSemanticTag(resolvedNode, 'div');
      const extra = tag === 'button' ? ' type="button" class="wf-el-btn"' : (resolvedNode.role === 'dialog' ? ' role="dialog" aria-modal="true" class="wf-el-dialog"' : '');
      return `<${tag} ${buildCommonAttrs(resolvedNode)}${extra} style="${escapeHtml(styleAttr)}">${childrenHtml}</${tag}>`;
    }

    case 'stack': {
      const style = {
        ...baseStyle,
        display: 'flex',
        flexDirection: resolvedNode.direction === 'row' ? 'row' : 'column',
      };
      if (resolvedNode.gap !== undefined) {
        style.gap = formatCssLength(resolvedNode.gap, tokenMap);
      }
      if (resolvedNode.padding !== undefined) {
        style.padding = formatCssLength(resolvedNode.padding, tokenMap);
      }
      if (resolvedNode.align !== undefined) {
        style.alignItems = resolvedNode.align;
      }
      if (resolvedNode.justify !== undefined) {
        style.justifyContent = resolvedNode.justify;
      }
      if (resolvedNode.wrap !== undefined) {
        style.flexWrap = resolvedNode.wrap === true ? 'wrap' : (resolvedNode.wrap === false ? 'nowrap' : resolvedNode.wrap);
      }
      if (resolvedNode.sizing && typeof resolvedNode.sizing === 'object') {
        if (resolvedNode.sizing.w === 'fill') {
          style.width = '100%';
          if (style.flex === undefined) style.flex = '1 1 auto';
        } else if (resolvedNode.sizing.w === 'hug') {
          style.width = 'fit-content';
        }
        if (resolvedNode.sizing.h === 'fill') {
          style.height = '100%';
          if (style.flex === undefined) style.flex = '1 1 auto';
        } else if (resolvedNode.sizing.h === 'hug') {
          style.height = 'fit-content';
        }
      }
      Object.assign(style, nodeStyle);
      if (resolvedNode.width !== undefined && nodeStyle.width === undefined) {
        style.width = formatCssLength(resolvedNode.width, tokenMap);
      }
      if (resolvedNode.height !== undefined && nodeStyle.height === undefined) {
        style.height = formatCssLength(resolvedNode.height, tokenMap);
      }
      const childrenHtml = Array.isArray(resolvedNode.children)
        ? resolvedNode.children.map((c) => compileNodeHtml(c, tokenMap, opts)).join('')
        : '';
      const styleAttr = serializeStyle(style, tokenMap);
      const tag = pickSemanticTag(resolvedNode, 'div');
      let className = '';
      if (tag === 'button') className = 'wf-el-btn';
      else if (resolvedNode.role === 'card') className = 'wf-el-card';
      else if (resolvedNode.role === 'dialog') className = 'wf-el-dialog';
      else if (resolvedNode.role === 'badge') className = 'wf-el-badge';
      else if (resolvedNode.role === 'link') className = 'wf-el-link';
      const extra = `${tag === 'button' ? ` type="button"${resolvedNode.disabled ? ' disabled' : ''}` : ''}${resolvedNode.role === 'dialog' ? ' role="dialog" aria-modal="true"' : ''}${className ? ` class="${className}"` : ''}`;
      return `<${tag} ${buildCommonAttrs(resolvedNode)}${extra} style="${escapeHtml(styleAttr)}">${childrenHtml}</${tag}>`;
    }

    case 'grid': {
      const style = {
        ...baseStyle,
        display: 'grid',
      };
      if (typeof resolvedNode.columns === 'number' && Number.isFinite(resolvedNode.columns)) {
        style.gridTemplateColumns = `repeat(${resolvedNode.columns}, minmax(0, 1fr))`;
      } else if (typeof resolvedNode.columns === 'string') {
        style.gridTemplateColumns = resolvedNode.columns;
      } else {
        style.gridTemplateColumns = 'repeat(2, minmax(0, 1fr))';
      }
      if (typeof resolvedNode.rows === 'number' && Number.isFinite(resolvedNode.rows)) {
        style.gridTemplateRows = `repeat(${resolvedNode.rows}, auto)`;
      } else if (typeof resolvedNode.rows === 'string') {
        style.gridTemplateRows = resolvedNode.rows;
      }
      if (resolvedNode.gap !== undefined) style.gap = formatCssLength(resolvedNode.gap, tokenMap);
      if (resolvedNode.padding !== undefined) style.padding = formatCssLength(resolvedNode.padding, tokenMap);
      if (resolvedNode.align !== undefined) style.alignItems = resolvedNode.align;
      if (resolvedNode.justify !== undefined) style.justifyItems = resolvedNode.justify;
      Object.assign(style, nodeStyle);
      if (resolvedNode.width !== undefined && nodeStyle.width === undefined) {
        style.width = formatCssLength(resolvedNode.width, tokenMap);
      }
      if (resolvedNode.height !== undefined && nodeStyle.height === undefined) {
        style.height = formatCssLength(resolvedNode.height, tokenMap);
      }
      const childrenHtml = Array.isArray(resolvedNode.children)
        ? resolvedNode.children.map((c) => compileNodeHtml(c, tokenMap, opts)).join('')
        : '';
      const styleAttr = serializeStyle(style, tokenMap);
      return `<div ${buildCommonAttrs(resolvedNode)} class="wf-el-grid" style="${escapeHtml(styleAttr)}">${childrenHtml}</div>`;
    }

    case 'control': {
      const kind = resolvedNode.controlKind || 'input';
      const disabledAttr = resolvedNode.disabled ? ' disabled' : '';
      const bindVarAttr = resolvedNode.bindVar ? ` data-wf-bind-var="${escapeHtml(resolvedNode.bindVar)}"` : '';
      const style = { ...baseStyle, ...nodeStyle };
      if (resolvedNode.width !== undefined && style.width === undefined) {
        style.width = formatCssLength(resolvedNode.width, tokenMap);
      }
      if (resolvedNode.height !== undefined && style.height === undefined) {
        style.height = formatCssLength(resolvedNode.height, tokenMap);
      }
      const styleAttr = serializeStyle(style, tokenMap);

      if (kind === 'checkbox' || kind === 'toggle') {
        const checkedAttr = resolvedNode.checked ? ' checked' : '';
        const wrapClass = kind === 'toggle' ? 'wf-el-toggle' : 'wf-el-checkbox';
        const trackHtml = kind === 'toggle' ? '<span class="wf-el-toggle__track" aria-hidden="true"><span class="wf-el-toggle__thumb"></span></span>' : '';
        const labelHtml = resolvedNode.label ? `<span class="wf-el-control-label">${escapeHtml(resolvedNode.label)}</span>` : '';
        return `<label ${buildCommonAttrs(resolvedNode)} class="${wrapClass}" style="${escapeHtml(styleAttr)}"><input type="checkbox"${checkedAttr}${disabledAttr}${bindVarAttr} />${trackHtml}${labelHtml}</label>`;
      }

      if (kind === 'textarea') {
        const placeholderAttr = resolvedNode.placeholder ? ` placeholder="${escapeHtml(resolvedNode.placeholder)}"` : '';
        return `<textarea ${buildCommonAttrs(resolvedNode)} class="wf-el-control"${placeholderAttr}${disabledAttr}${bindVarAttr} style="${escapeHtml(styleAttr)}">${escapeHtml(resolvedNode.value ?? '')}</textarea>`;
      }

      if (kind === 'select') {
        const optsList = Array.isArray(resolvedNode.options) ? resolvedNode.options : [];
        const optionsHtml = optsList.map((opt) => {
          const val = typeof opt === 'string' ? opt : opt.value;
          const lbl = typeof opt === 'string' ? opt : opt.label;
          const sel = resolvedNode.value !== undefined && String(resolvedNode.value) === String(val) ? ' selected' : '';
          return `<option value="${escapeHtml(val)}"${sel}>${escapeHtml(lbl)}</option>`;
        }).join('');
        return `<select ${buildCommonAttrs(resolvedNode)} class="wf-el-control"${disabledAttr}${bindVarAttr} style="${escapeHtml(styleAttr)}">${optionsHtml}</select>`;
      }

      const placeholderAttr = resolvedNode.placeholder ? ` placeholder="${escapeHtml(resolvedNode.placeholder)}"` : '';
      const valueAttr = resolvedNode.value !== undefined ? ` value="${escapeHtml(resolvedNode.value)}"` : '';
      return `<input type="text" ${buildCommonAttrs(resolvedNode)} class="wf-el-control"${placeholderAttr}${valueAttr}${disabledAttr}${bindVarAttr} style="${escapeHtml(styleAttr)}" />`;
    }

    case 'table': {
      const cols = Array.isArray(resolvedNode.columns) ? resolvedNode.columns : [];
      const rows = Array.isArray(resolvedNode.rows) ? resolvedNode.rows : [];
      const style = { ...baseStyle, ...nodeStyle };
      const styleAttr = serializeStyle(style, tokenMap);
      const cls = ['wf-el-table'];
      if (resolvedNode.striped) cls.push('is-striped');
      if (resolvedNode.compact) cls.push('is-compact');
      const captionHtml = resolvedNode.caption ? `<caption>${escapeHtml(resolvedNode.caption)}</caption>` : '';
      const thHtml = cols.map((col) => {
        const alignStyle = col.align ? ` style="text-align: ${escapeHtml(col.align)}"` : '';
        return `<th scope="col"${alignStyle}>${escapeHtml(col.label)}</th>`;
      }).join('');
      const tbodyHtml = rows.map((row) => {
        const tds = cols.map((col) => {
          const cell = row ? row[col.key] : '';
          const alignStyle = col.align ? ` style="text-align: ${escapeHtml(col.align)}"` : '';
          if (cell && typeof cell === 'object' && typeof cell.type === 'string') {
            return `<td${alignStyle}>${compileNodeHtml(cell, tokenMap, opts)}</td>`;
          }
          return `<td${alignStyle}>${escapeHtml(cell ?? '')}</td>`;
        }).join('');
        return `<tr>${tds}</tr>`;
      }).join('');
      return `<div ${buildCommonAttrs(resolvedNode)} class="wf-el-table-wrap" style="${escapeHtml(styleAttr)}"><table class="${cls.join(' ')}">${captionHtml}<thead><tr>${thHtml}</tr></thead><tbody>${tbodyHtml}</tbody></table></div>`;
    }

    case 'vector': {
      const vb = isSafeViewBox(resolvedNode.viewBox) ? resolvedNode.viewBox.trim() : '0 0 24 24';
      const w = resolvedNode.width !== undefined ? formatCssLength(resolvedNode.width, tokenMap) : '';
      const h = resolvedNode.height !== undefined ? formatCssLength(resolvedNode.height, tokenMap) : '';
      const style = { ...baseStyle, display: 'block', overflow: 'visible', ...nodeStyle };
      if (w && style.width === undefined) style.width = w;
      if (h && style.height === undefined) style.height = h;
      const styleAttr = serializeStyle(style, tokenMap);
      const pathsHtml = (Array.isArray(resolvedNode.paths) ? resolvedNode.paths : [])
        .filter((p) => p && isSafeSvgPath(p.d))
        .map((p) => {
          const attrs = [`d="${escapeHtml(p.d.trim())}"`];
          const fill = p.fill ? resolveTokenCss(p.fill, tokenMap) : 'none';
          if (fill) attrs.push(`fill="${escapeHtml(fill)}"`);
          if (p.stroke) {
            const stroke = resolveTokenCss(p.stroke, tokenMap);
            if (stroke) attrs.push(`stroke="${escapeHtml(stroke)}"`);
          }
          if (typeof p.strokeWidth === 'number' && Number.isFinite(p.strokeWidth)) {
            attrs.push(`stroke-width="${escapeHtml(p.strokeWidth)}"`);
          }
          if (typeof p.opacity === 'number' && Number.isFinite(p.opacity)) {
            attrs.push(`opacity="${escapeHtml(p.opacity)}"`);
          }
          if (p.fillRule === 'nonzero' || p.fillRule === 'evenodd') {
            attrs.push(`fill-rule="${p.fillRule}"`);
          }
          if (p.strokeLinecap === 'butt' || p.strokeLinecap === 'round' || p.strokeLinecap === 'square') {
            attrs.push(`stroke-linecap="${p.strokeLinecap}"`);
          }
          if (p.strokeLinejoin === 'miter' || p.strokeLinejoin === 'round' || p.strokeLinejoin === 'bevel') {
            attrs.push(`stroke-linejoin="${p.strokeLinejoin}"`);
          }
          return `<path ${attrs.join(' ')} />`;
        })
        .join('');
      return `<svg xmlns="http://www.w3.org/2000/svg" ${buildCommonAttrs(resolvedNode)} viewBox="${escapeHtml(vb)}" style="${escapeHtml(styleAttr)}">${pathsHtml}</svg>`;
    }

    case 'text': {
      const style = {
        ...baseStyle,
        margin: '0',
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
        ...nodeStyle,
      };
      const styleAttr = serializeStyle(style, tokenMap);
      const tag = pickSemanticTag(resolvedNode, 'div');
      const cls = resolvedNode.role === 'tab' ? ' class="wf-el-tab"' : (resolvedNode.role === 'button' ? ' type="button" class="wf-el-btn"' : '');
      return `<${tag} ${buildCommonAttrs(resolvedNode)}${cls} style="${escapeHtml(styleAttr)}">${escapeHtml(resolvedNode.text)}</${tag}>`;
    }

    case 'rect': {
      const style = {
        ...baseStyle,
        ...nodeStyle,
      };
      if (resolvedNode.width !== undefined && style.width === undefined) {
        style.width = formatCssLength(resolvedNode.width, tokenMap);
      }
      if (resolvedNode.height !== undefined && style.height === undefined) {
        style.height = formatCssLength(resolvedNode.height, tokenMap);
      }
      const styleAttr = serializeStyle(style, tokenMap);
      const inner = resolvedNode._error ? escapeHtml(resolvedNode.name || resolvedNode._error) : '';
      return `<div ${buildCommonAttrs(resolvedNode)} style="${escapeHtml(styleAttr)}">${inner}</div>`;
    }

    case 'image': {
      const style = {
        ...baseStyle,
        ...nodeStyle,
      };
      if (resolvedNode.width !== undefined && style.width === undefined) {
        style.width = formatCssLength(resolvedNode.width, tokenMap);
      }
      if (resolvedNode.height !== undefined && style.height === undefined) {
        style.height = formatCssLength(resolvedNode.height, tokenMap);
      }
      const label = resolvedNode.label || resolvedNode.name || 'Image';
      if (typeof resolvedNode.src === 'string' && resolvedNode.src && isSafeImageSrc(resolvedNode.src)) {
        const imgStyle = {
          display: 'block',
          objectFit: 'cover',
          ...style,
        };
        const styleAttr = serializeStyle(imgStyle, tokenMap);
        return `<img ${buildCommonAttrs(resolvedNode)} src="${escapeHtml(resolvedNode.src.trim())}" alt="${escapeHtml(label)}" style="${escapeHtml(styleAttr)}" />`;
      }
      const placeholderStyle = {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        background: '#F1F5F9',
        border: '1px dashed #CBD5E1',
        color: '#64748B',
        fontSize: '12px',
        overflow: 'hidden',
        minHeight: style.height ? undefined : '80px',
        minWidth: style.width ? undefined : '80px',
        ...style,
      };
      const styleAttr = serializeStyle(placeholderStyle, tokenMap);
      const iconSvg = getIconSvg('layout', { size: 20, color: '#94A3B8' });
      return `<div ${buildCommonAttrs(resolvedNode)} style="${escapeHtml(styleAttr)}" aria-label="${escapeHtml(label)}">${iconSvg}<span>${escapeHtml(label)}</span></div>`;
    }

    case 'icon': {
      const resolvedColor = resolvedNode.color
        ? resolveTokenCss(resolvedNode.color, tokenMap)
        : (nodeStyle.color ? resolveTokenCss(nodeStyle.color, tokenMap) : 'currentColor');
      const size = typeof resolvedNode.size === 'number' && Number.isFinite(resolvedNode.size)
        ? resolvedNode.size
        : 20;
      const style = {
        ...baseStyle,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        lineHeight: 0,
        flexShrink: 0,
        ...nodeStyle,
      };
      const styleAttr = serializeStyle(style, tokenMap);
      const svg = getIconSvg(resolvedNode.icon, { size, color: resolvedColor || 'currentColor' });
      return `<span ${buildCommonAttrs(resolvedNode)} style="${escapeHtml(styleAttr)}">${svg}</span>`;
    }

    case 'slot': {
      const hasExplicitStyle = Object.keys(nodeStyle).length > 0;
      const style = hasExplicitStyle
        ? { ...baseStyle, ...nodeStyle }
        : { display: 'contents' };
      const childrenHtml = Array.isArray(resolvedNode.children)
        ? resolvedNode.children.map((c) => compileNodeHtml(c, tokenMap, opts)).join('')
        : '';
      const slotAttr = resolvedNode.slotName ? ` data-wf-slot-name="${escapeHtml(resolvedNode.slotName)}"` : '';
      const styleAttr = serializeStyle(style, tokenMap);
      return `<div ${buildCommonAttrs(resolvedNode)}${slotAttr} style="${escapeHtml(styleAttr)}">${childrenHtml}</div>`;
    }

    case 'instance': {
      // Normally instances are already expanded by `resolver.js`.
      const style = {
        ...baseStyle,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '6px 10px',
        background: '#FEF3C7',
        border: '1px dashed #F59E0B',
        borderRadius: '6px',
        color: '#92400E',
        fontSize: '12px',
        ...nodeStyle,
      };
      const styleAttr = serializeStyle(style, tokenMap);
      return `<div ${buildCommonAttrs(resolvedNode)} style="${escapeHtml(styleAttr)}">${escapeHtml(resolvedNode.componentId || 'instance')}</div>`;
    }

    default:
      return '';
  }
}

/**
 * Build a sanitized theme CSS-variable lookup map for live `setTheme` switching.
 */
function buildThemesVarMap(tokens) {
  const out = {};
  const themes = tokens?.themes && typeof tokens.themes === 'object' ? tokens.themes : {};
  for (const [themeName, map] of Object.entries(themes)) {
    if (!map || typeof map !== 'object') continue;
    const vars = {};
    for (const [k, raw] of Object.entries(map)) {
      const resolved = resolveTokenValue(raw, map);
      const str = typeof resolved === 'number' && Number.isFinite(resolved)
        ? String(resolved)
        : (typeof resolved === 'string' ? resolved.trim() : '');
      if (str && isSafeCssValue(str)) vars[tokenVarName(k)] = str;
    }
    out[themeName] = vars;
  }
  return out;
}

/**
 * Shared base reset, semantic component styles, pseudo-states, overlays,
 * and transitions for exported documents (zero external CDN URLs).
 *
 * @returns {string}
 */
function buildBaseCss() {
  return `
*, *::before, *::after { box-sizing: border-box; }
html, body {
  margin: 0;
  padding: 0;
  min-height: 100%;
  font-family: var(--wf-token-font-sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
  background: var(--wf-token-color-bg, var(--wf-token-color-bg-canvas, #F1F5F9));
  color: var(--wf-token-color-text, var(--wf-token-color-text-primary, #0F172A));
  -webkit-font-smoothing: antialiased;
  line-height: 1.45;
}
h1, h2, h3, h4, p { margin: 0; }
button, input, select, textarea { font-family: inherit; }
.wf-el-btn {
  appearance: none;
  border: 1px solid transparent;
  background: transparent;
  font: inherit;
  color: inherit;
  cursor: pointer;
  transition: transform 110ms ease, filter 120ms ease, box-shadow 120ms ease, background 120ms ease, opacity 120ms ease;
}
.wf-el-btn:hover:not(:disabled) { filter: brightness(0.95); }
.wf-el-btn:active:not(:disabled) { transform: translateY(1px); }
.wf-el-btn:focus-visible { outline: 2px solid var(--wf-token-color-primary, #2563EB); outline-offset: 2px; }
.wf-el-btn:disabled { opacity: 0.55; cursor: not-allowed; }
.wf-el-card { transition: box-shadow 140ms ease, border-color 140ms ease; }
.wf-el-link { cursor: pointer; transition: background 120ms ease, color 120ms ease; }
.wf-el-link:hover { background: var(--wf-token-color-surfacemuted, rgba(15,23,42,0.05)); }
.wf-el-tab { cursor: pointer; transition: color 120ms ease, background 120ms ease, border-color 120ms ease; }
.wf-el-tab:hover { color: var(--wf-token-color-text, #0F172A); }
.wf-el-control {
  width: 100%;
  font-size: 13px;
  color: var(--wf-token-color-text, #0F172A);
  background: var(--wf-token-color-surface, #FFFFFF);
  border: 1px solid var(--wf-token-color-borderstrong, #CBD5E1);
  border-radius: var(--wf-token-radius-sm, 6px);
  padding: 9px 12px;
  transition: border-color 120ms ease, box-shadow 120ms ease;
}
.wf-el-control:hover:not(:disabled) { border-color: var(--wf-token-color-primary, #2563EB); }
.wf-el-control:focus-visible {
  outline: none;
  border-color: var(--wf-token-color-primary, #2563EB);
  box-shadow: 0 0 0 3px var(--wf-token-color-primarysoft, rgba(37,99,235,0.16));
}
.wf-el-control:disabled { opacity: 0.6; cursor: not-allowed; background: var(--wf-token-color-surfacemuted, #F1F5F9); }
.wf-el-checkbox, .wf-el-toggle {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
  font-size: 13px;
}
.wf-el-checkbox input { width: 16px; height: 16px; accent-color: var(--wf-token-color-primary, #2563EB); cursor: pointer; }
.wf-el-toggle input { position: absolute; opacity: 0; width: 0; height: 0; }
.wf-el-toggle__track {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 36px;
  height: 20px;
  border-radius: 9999px;
  background: var(--wf-token-color-borderstrong, #CBD5E1);
  transition: background 140ms ease;
}
.wf-el-toggle__thumb {
  width: 16px;
  height: 16px;
  border-radius: 9999px;
  background: #FFFFFF;
  box-shadow: 0 1px 2px rgba(0,0,0,0.2);
  transform: translateX(2px);
  transition: transform 140ms ease;
}
.wf-el-toggle input:checked + .wf-el-toggle__track { background: var(--wf-token-color-primary, #2563EB); }
.wf-el-toggle input:checked + .wf-el-toggle__track .wf-el-toggle__thumb { transform: translateX(18px); }
.wf-el-toggle input:focus-visible + .wf-el-toggle__track { outline: 2px solid var(--wf-token-color-primary, #2563EB); outline-offset: 2px; }
.wf-el-table-wrap {
  width: 100%;
  overflow-x: auto;
  border: 1px solid var(--wf-token-color-border, #E2E8F0);
  border-radius: var(--wf-token-radius-md, 10px);
  background: var(--wf-token-color-surface, #FFFFFF);
}
.wf-el-table { width: 100%; border-collapse: collapse; font-size: 13px; text-align: left; }
.wf-el-table caption { padding: 10px 14px; font-weight: 600; text-align: left; color: var(--wf-token-color-text, #0F172A); }
.wf-el-table th {
  padding: 10px 14px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--wf-token-color-muted, #475569);
  background: var(--wf-token-color-surfacemuted, #F1F5F9);
  border-bottom: 1px solid var(--wf-token-color-border, #E2E8F0);
}
.wf-el-table td {
  padding: 12px 14px;
  border-bottom: 1px solid var(--wf-token-color-border, #E2E8F0);
  color: var(--wf-token-color-text, #0F172A);
  vertical-align: middle;
}
.wf-el-table.is-compact th, .wf-el-table.is-compact td { padding: 7px 10px; }
.wf-el-table.is-striped tbody tr:nth-child(even) { background: color-mix(in srgb, var(--wf-token-color-surfacemuted, #F1F5F9) 55%, transparent); }
.wf-el-table tbody tr:last-child td { border-bottom: none; }
.wf-el-table tbody tr:hover { background: var(--wf-token-color-primarysoft, rgba(37,99,235,0.06)); }
[data-wf-goto], [data-wf-interactions] { cursor: pointer; }
[data-wf-goto]:focus-visible, [data-wf-interactions]:focus-visible { outline: 2px solid var(--wf-token-color-primary, #2563EB); outline-offset: 2px; }
.wf-stage {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 24px;
  min-height: 100vh;
}
.wf-stage--flush {
  padding: 0;
  min-height: auto;
  justify-content: flex-start;
}
.wf-screen-frame {
  position: relative;
  overflow: auto;
  background: var(--wf-token-color-surface, var(--wf-token-color-bg-surface, #FFFFFF));
  border-radius: 12px;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.12);
}
.wf-screen-frame--flush {
  border-radius: 0;
  box-shadow: none;
}
.wf-switcher {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  background: #0F172A;
  color: #F8FAFC;
  border-bottom: 1px solid #1E293B;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  font-size: 13px;
}
.wf-switcher__brand { font-weight: 600; color: #F8FAFC; margin-right: 8px; white-space: nowrap; }
.wf-switcher__tabs { display: flex; align-items: center; gap: 6px; overflow-x: auto; flex: 1 1 auto; }
.wf-switcher__tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: 1px solid #334155;
  border-radius: 6px;
  background: #1E293B;
  color: #CBD5E1;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
}
.wf-switcher__tab:hover { background: #334155; color: #FFFFFF; }
.wf-switcher__tab[aria-selected="true"] {
  background: var(--wf-token-color-primary, #2563EB);
  border-color: var(--wf-token-color-primary, #2563EB);
  color: #FFFFFF;
}
.wf-switcher__device { font-size: 10px; opacity: 0.75; text-transform: uppercase; letter-spacing: 0.04em; }
.wf-screen-panel[hidden] { display: none !important; }
.wf-screen-panel.is-enter-dissolve { animation: wfDissolve 220ms ease; }
.wf-screen-panel.is-enter-slide { animation: wfSlide 240ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.wf-overlay-backdrop {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(15, 23, 42, 0.45);
  animation: wfDissolve 160ms ease;
}
.wf-overlay-backdrop[hidden] { display: none !important; }
.wf-overlay-backdrop.pos-bottom { align-items: flex-end; }
.wf-overlay-backdrop.pos-top { align-items: flex-start; }
.wf-overlay-backdrop.pos-left { justify-content: flex-start; }
.wf-overlay-backdrop.pos-right { justify-content: flex-end; }
.wf-overlay-surface {
  max-width: 100%;
  max-height: 90vh;
  overflow: auto;
  border-radius: var(--wf-token-radius-lg, 14px);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28);
  animation: wfPop 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
@keyframes wfDissolve { from { opacity: 0; } to { opacity: 1; } }
@keyframes wfSlide { from { opacity: 0; transform: translateX(22px); } to { opacity: 1; transform: translateX(0); } }
@keyframes wfPop { from { opacity: 0; transform: scale(0.96) translateY(8px); } to { opacity: 1; transform: scale(1) translateY(0); } }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
`.trim();
}

/**
 * Emit the zero-eval declarative prototype runtime shared by single-screen
 * and multi-screen exports (variables, bind, interactions, overlays, theme swap,
 * and previewBridge postMessage notifications).
 */
function buildRuntimeScript({ bridgeConfig, themesMap, variablesMap, userScriptsBlock }) {
  const varsJson = safeJsonForScript(variablesMap || {});
  const themesJson = safeJsonForScript(themesMap || {});
  return `(function () {
  var cfg = ${bridgeConfig};
  var varDefs = ${varsJson};
  var themes = ${themesJson};
  var state = {};
  var openOverlays = [];
  Object.keys(varDefs).forEach(function (k) { state[k] = varDefs[k] ? varDefs[k].default : undefined; });

  function notify(type, payload) {
    if (cfg.previewBridge && cfg.nonce && window.parent && window.parent !== window) {
      var msg = { source: 'vt-wireframe-preview', nonce: cfg.nonce, type: type };
      if (payload) Object.keys(payload).forEach(function (k) { msg[k] = payload[k]; });
      window.parent.postMessage(msg, '*');
    }
  }

  function applyTheme(themeName) {
    var map = themes[themeName];
    if (!map) return;
    var root = document.documentElement;
    Object.keys(map).forEach(function (cssVar) { root.style.setProperty(cssVar, map[cssVar]); });
    notify('state_change', { theme: themeName, vars: state, overlays: openOverlays.slice() });
  }

  function applyBindings() {
    var bound = document.querySelectorAll('[data-wf-bind]');
    for (var i = 0; i < bound.length; i++) {
      var el = bound[i];
      var spec;
      try { spec = JSON.parse(el.getAttribute('data-wf-bind') || '{}'); } catch (err) { continue; }
      if (typeof spec.text === 'string' && spec.text.indexOf('$var.') === 0) {
        var tk = spec.text.slice(5);
        if (tk in state) el.textContent = String(state[tk]);
      } else if (typeof spec.text === 'string' && spec.text.indexOf('{{') !== -1) {
        el.textContent = spec.text.replace(/\\{\\{\\s*([a-zA-Z0-9_-]+)\\s*\\}\\}/g, function (_, k) {
          return (k in state) ? String(state[k]) : '';
        });
      }
      if (typeof spec.value === 'string' && spec.value.indexOf('$var.') === 0) {
        var vk = spec.value.slice(5);
        if (vk in state && 'value' in el) el.value = String(state[vk]);
      }
      if (typeof spec.hidden === 'string') {
        var neg = spec.hidden.charAt(0) === '!';
        var hk = spec.hidden.slice(neg ? 6 : 5);
        if (hk in state) {
          var isHidden = neg ? !state[hk] : !!state[hk];
          if (isHidden) el.setAttribute('hidden', ''); else el.removeAttribute('hidden');
        }
      }
      if (typeof spec.checked === 'string') {
        var cneg = spec.checked.charAt(0) === '!';
        var ck = spec.checked.slice(cneg ? 6 : 5);
        if (ck in state) {
          var cb = el.tagName === 'INPUT' ? el : el.querySelector('input[type="checkbox"]');
          if (cb) cb.checked = cneg ? !state[ck] : !!state[ck];
        }
      }
      if (spec.style && typeof spec.style === 'object') {
        Object.keys(spec.style).forEach(function (sk) {
          var ref = spec.style[sk];
          if (typeof ref === 'string' && ref.indexOf('$var.') === 0) {
            var svk = ref.slice(5);
            if (svk in state) el.style[sk] = String(state[svk]);
          }
        });
      }
    }
  }

  function animateTransition(panel, kind) {
    if (!panel || !kind || kind === 'instant') return;
    panel.classList.remove('is-enter-dissolve', 'is-enter-slide');
    void panel.offsetWidth;
    if (kind === 'slide') panel.classList.add('is-enter-slide');
    else panel.classList.add('is-enter-dissolve');
  }

  function switchScreen(targetId, fromUser, transition) {
    if (!targetId) return;
    var hasScreen = cfg.screenIds && cfg.screenIds.indexOf(targetId) !== -1;
    if (hasScreen) {
      var panels = document.querySelectorAll('.wf-screen-panel[data-wf-screen-id]');
      for (var i = 0; i < panels.length; i++) {
        var panel = panels[i];
        var match = panel.getAttribute('data-wf-screen-id') === targetId;
        if (match) {
          panel.removeAttribute('hidden');
          animateTransition(panel, transition && transition.kind);
        } else {
          panel.setAttribute('hidden', '');
        }
      }
      var tabs = document.querySelectorAll('[data-wf-switch]');
      for (var j = 0; j < tabs.length; j++) {
        var tab = tabs[j];
        tab.setAttribute('aria-selected', tab.getAttribute('data-wf-switch') === targetId ? 'true' : 'false');
      }
    }
    if (fromUser) notify('goto', { screenId: targetId });
  }

  function openOverlay(screenId, position) {
    var backdrop = document.querySelector('.wf-overlay-backdrop[data-wf-overlay-id="' + screenId + '"]');
    if (!backdrop) return;
    backdrop.classList.remove('pos-center', 'pos-bottom', 'pos-top', 'pos-left', 'pos-right');
    backdrop.classList.add('pos-' + (position || 'center'));
    backdrop.removeAttribute('hidden');
    if (openOverlays.indexOf(screenId) === -1) openOverlays.push(screenId);
    notify('overlay', { openOverlays: openOverlays.slice() });
  }

  function closeOverlay(screenId) {
    if (screenId) {
      var b = document.querySelector('.wf-overlay-backdrop[data-wf-overlay-id="' + screenId + '"]');
      if (b) b.setAttribute('hidden', '');
      openOverlays = openOverlays.filter(function (id) { return id !== screenId; });
    } else {
      var all = document.querySelectorAll('.wf-overlay-backdrop');
      for (var i = 0; i < all.length; i++) all[i].setAttribute('hidden', '');
      openOverlays = [];
    }
    notify('overlay', { openOverlays: openOverlays.slice() });
  }

  function runActions(el, actions) {
    if (!Array.isArray(actions)) return;
    for (var i = 0; i < actions.length; i++) {
      var act = actions[i];
      if (!act || !act.type) continue;
      if (act.type === 'goto') switchScreen(act.screenId, true, act.transition);
      else if (act.type === 'openOverlay') openOverlay(act.screenId, act.position);
      else if (act.type === 'closeOverlay') closeOverlay(act.screenId);
      else if (act.type === 'setVar') { state[act.name] = act.value; applyBindings(); notify('state_change', { vars: state, overlays: openOverlays.slice() }); }
      else if (act.type === 'toggleVar') { state[act.name] = !state[act.name]; applyBindings(); notify('state_change', { vars: state, overlays: openOverlays.slice() }); }
      else if (act.type === 'setTheme') applyTheme(act.theme);
      else if (act.type === 'swapVariant') {
        var target = act.targetNodeId ? document.querySelector('[data-wf-node-id="' + act.targetNodeId + '"]') : el;
        if (target && act.variant) target.setAttribute('data-wf-active-variant', JSON.stringify(act.variant));
      }
    }
  }

  function handleInteractions(el, trigger) {
    if (!el || !el.getAttribute) return false;
    var raw = el.getAttribute('data-wf-interactions');
    if (!raw) return false;
    var list;
    try { list = JSON.parse(raw); } catch (err) { return false; }
    var ran = false;
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].trigger === trigger) {
        ran = true;
        runActions(el, list[i].actions);
      }
    }
    return ran;
  }

  document.addEventListener('click', function (e) {
    var backdrop = e.target;
    if (backdrop && backdrop.classList && backdrop.classList.contains('wf-overlay-backdrop')) {
      closeOverlay(backdrop.getAttribute('data-wf-overlay-id'));
      return;
    }
    var switchBtn = e.target && e.target.closest ? e.target.closest('[data-wf-switch]') : null;
    if (switchBtn) {
      e.preventDefault();
      switchScreen(switchBtn.getAttribute('data-wf-switch'), false);
      return;
    }
    var ixEl = e.target && e.target.closest ? e.target.closest('[data-wf-interactions]') : null;
    if (ixEl && handleInteractions(ixEl, 'click')) {
      e.preventDefault();
      return;
    }
    var gotoEl = e.target && e.target.closest ? e.target.closest('[data-wf-goto]') : null;
    if (gotoEl) {
      e.preventDefault();
      var tr = null;
      try { tr = JSON.parse(gotoEl.getAttribute('data-wf-transition') || 'null'); } catch (err) {}
      switchScreen(gotoEl.getAttribute('data-wf-goto'), true, tr);
    }
  });

  document.addEventListener('change', function (e) {
    var target = e.target;
    if (!target) return;
    var varName = target.getAttribute && target.getAttribute('data-wf-bind-var');
    if (varName) {
      state[varName] = target.type === 'checkbox' ? !!target.checked : target.value;
      applyBindings();
      notify('state_change', { vars: state, overlays: openOverlays.slice() });
    }
    var ixEl = target.closest ? target.closest('[data-wf-interactions]') : null;
    if (ixEl) handleInteractions(ixEl, 'change');
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && openOverlays.length > 0) {
      closeOverlay(openOverlays[openOverlays.length - 1]);
      return;
    }
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var el = e.target && e.target.closest ? e.target.closest('[data-wf-goto]') : null;
    if (!el || el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') return;
    e.preventDefault();
    switchScreen(el.getAttribute('data-wf-goto'), true);
  });

  var delayed = document.querySelectorAll('[data-wf-interactions]');
  for (var d = 0; d < delayed.length; d++) {
    (function (node) {
      var list;
      try { list = JSON.parse(node.getAttribute('data-wf-interactions') || '[]'); } catch (err) { return; }
      list.forEach(function (ix) {
        if (ix && ix.trigger === 'delay') {
          setTimeout(function () { runActions(node, ix.actions); }, Math.max(0, Number(ix.delayMs) || 300));
        }
      });
    })(delayed[d]);
  }

  applyBindings();${userScriptsBlock || ''}
})();`;
}

/**
 * Compile a single screen into a complete standalone offline HTML5 document.
 *
 * @param {object} project
 * @param {string} screenId
 * @param {{ previewBridge?: boolean, nonce?: string, includeSwitcher?: boolean }} [options={}]
 * @returns {string}
 */
export function compileScreenHtml(project, screenId, options = {}) {
  const {
    previewBridge = false,
    nonce = '',
    includeSwitcher = false,
  } = options;

  const screens = Array.isArray(project?.screens) ? project.screens : [];
  const screen = screens.find((s) => s.id === screenId);
  if (!screen) {
    throw new Error(`Screen "${screenId}" not found in project`);
  }

  if (includeSwitcher && screens.length > 1) {
    return compileProjectHtml(project, { activeScreenId: screenId, previewBridge, nonce });
  }

  const tokenMap = getActiveTokenMap(project?.tokens);
  const tokensCss = buildTokensCss(project?.tokens, ':root');
  const resolvedRoot = resolveTree(screen.root, project);
  const bodyHtml = compileNodeHtml(resolvedRoot, tokenMap);
  const safeTitle = escapeHtml(`${screen.name || screen.id} — ${project?.name || 'Wireframe'}`);
  const widthPx = typeof screen.width === 'number' && Number.isFinite(screen.width) ? screen.width : 1280;
  const heightPx = typeof screen.height === 'number' && Number.isFinite(screen.height) ? screen.height : 800;

  const stageClass = previewBridge ? 'wf-stage wf-stage--flush' : 'wf-stage';
  const frameClass = previewBridge ? 'wf-screen-frame wf-screen-frame--flush' : 'wf-screen-frame';
  const bridgeConfig = safeJsonForScript({
    previewBridge: Boolean(previewBridge),
    nonce: typeof nonce === 'string' ? nonce : '',
    activeScreenId: screen.id,
    screenIds: [screen.id],
  });

  const userScriptBlock = screen.script
    ? `\n  try {\n    (function () {\n${escapeScriptContent(screen.script)}\n    })();\n  } catch (err) { console.error('[vt-wireframe]', err); }`
    : '';

  const overlaysHtml = screens
    .filter((s) => s.isOverlay && s.id !== screen.id)
    .map((ov) => {
      const ovRoot = resolveTree(ov.root, project);
      const ovBody = compileNodeHtml(ovRoot, tokenMap);
      return `<div class="wf-overlay-backdrop pos-center" data-wf-overlay-id="${escapeHtml(ov.id)}" hidden><div class="wf-overlay-surface">${ovBody}</div></div>`;
    })
    .join('\n  ');

  const runtimeScript = buildRuntimeScript({
    bridgeConfig,
    themesMap: buildThemesVarMap(project?.tokens),
    variablesMap: project?.variables || {},
    userScriptsBlock: userScriptBlock,
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${safeTitle}</title>
  <style>
${tokensCss}
${buildBaseCss()}
  </style>
</head>
<body>
  <main class="${stageClass}">
    <section class="wf-screen-panel ${frameClass}" data-wf-screen-id="${escapeHtml(screen.id)}" style="width: ${widthPx}px; min-height: ${heightPx}px;">
      ${bodyHtml}
    </section>
  </main>
  ${overlaysHtml}
  <script>
${runtimeScript}
  </script>
</body>
</html>`;
}

/**
 * Compile all ready screens of a project into a standalone offline multi-screen
 * HTML5 document with a clean top switcher bar when more than one screen is exported.
 *
 * @param {object} project
 * @param {{ activeScreenId?: string, previewBridge?: boolean, nonce?: string }} [options={}]
 * @returns {string}
 */
export function compileProjectHtml(project, options = {}) {
  const {
    activeScreenId,
    previewBridge = false,
    nonce = '',
  } = options;

  const allScreens = Array.isArray(project?.screens) ? project.screens : [];
  const readyScreens = allScreens.filter((s) => s.status === 'ready');
  const screens = readyScreens.length > 0 ? readyScreens : allScreens;
  if (screens.length === 0) {
    return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><title>${escapeHtml(project?.name || 'Wireframe')}</title></head>
<body><p style="font-family: sans-serif; padding: 24px; color: #64748B;">No screens to export.</p></body>
</html>`;
  }

  const initialScreen = screens.find((s) => s.id === activeScreenId) || screens[0];
  const tokenMap = getActiveTokenMap(project?.tokens);
  const tokensCss = buildTokensCss(project?.tokens, ':root');
  const primaryScreens = screens.filter((s) => !s.isOverlay);
  const overlayScreens = screens.filter((s) => s.isOverlay);
  const tabScreens = primaryScreens.length > 0 ? primaryScreens : screens;
  const showSwitcher = tabScreens.length > 1;
  const safeProjectName = escapeHtml(project?.name || 'Wireframe');

  const tabsHtml = showSwitcher
    ? `<header class="wf-switcher" role="tablist" aria-label="Screens">
    <span class="wf-switcher__brand">${safeProjectName}</span>
    <nav class="wf-switcher__tabs">
      ${tabScreens.map((s) => {
        const isActive = s.id === initialScreen.id;
        return `<button type="button" class="wf-switcher__tab" role="tab" aria-selected="${isActive ? 'true' : 'false'}" data-wf-switch="${escapeHtml(s.id)}">${escapeHtml(s.name || s.id)}<span class="wf-switcher__device">${escapeHtml(s.device || '')}</span></button>`;
      }).join('\n      ')}
    </nav>
  </header>`
    : '';

  const panelsHtml = tabScreens.map((screen) => {
    const isActive = screen.id === initialScreen.id;
    const resolvedRoot = resolveTree(screen.root, project);
    const bodyHtml = compileNodeHtml(resolvedRoot, tokenMap);
    const widthPx = typeof screen.width === 'number' && Number.isFinite(screen.width) ? screen.width : 1280;
    const heightPx = typeof screen.height === 'number' && Number.isFinite(screen.height) ? screen.height : 800;
    const frameClass = previewBridge ? 'wf-screen-frame wf-screen-frame--flush' : 'wf-screen-frame';
    return `<section class="wf-screen-panel" data-wf-screen-id="${escapeHtml(screen.id)}"${isActive ? '' : ' hidden'}>
      <div class="${frameClass}" style="width: ${widthPx}px; min-height: ${heightPx}px;">
        ${bodyHtml}
      </div>
    </section>`;
  }).join('\n    ');

  const overlaysHtml = overlayScreens
    .map((ov) => {
      const ovRoot = resolveTree(ov.root, project);
      const ovBody = compileNodeHtml(ovRoot, tokenMap);
      return `<div class="wf-overlay-backdrop pos-center" data-wf-overlay-id="${escapeHtml(ov.id)}" hidden><div class="wf-overlay-surface">${ovBody}</div></div>`;
    })
    .join('\n  ');

  const screenScriptsBlock = screens
    .filter((s) => typeof s.script === 'string' && s.script.trim().length > 0)
    .map((s) => `\n  try {\n    (function () {\n${escapeScriptContent(s.script)}\n    })();\n  } catch (err) { console.error('[vt-wireframe:' + ${safeJsonForScript(String(s.id || 'screen'))} + ']', err); }`)
    .join('');

  const bridgeConfig = safeJsonForScript({
    previewBridge: Boolean(previewBridge),
    nonce: typeof nonce === 'string' ? nonce : '',
    activeScreenId: initialScreen.id,
    screenIds: screens.map((s) => s.id),
  });

  const stageClass = previewBridge ? 'wf-stage wf-stage--flush' : 'wf-stage';
  const runtimeScript = buildRuntimeScript({
    bridgeConfig,
    themesMap: buildThemesVarMap(project?.tokens),
    variablesMap: project?.variables || {},
    userScriptsBlock: screenScriptsBlock,
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${safeProjectName}</title>
  <style>
${tokensCss}
${buildBaseCss()}
  </style>
</head>
<body>
  ${tabsHtml}
  <main class="${stageClass}">
    ${panelsHtml}
  </main>
  ${overlaysHtml}
  <script>
${runtimeScript}
  </script>
</body>
</html>`;
}
