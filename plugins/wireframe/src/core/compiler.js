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
import { isSafeImageSrc } from './schema.js';
import {
  buildTokensCss,
  getActiveTokenMap,
  isSafeCssValue,
  resolveStyleTokens,
  resolveTokenCss,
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
    attrs.push('role="button"');
    attrs.push('tabindex="0"');
  }
  if (node._error) {
    attrs.push(`data-wf-error="${escapeHtml(node._error)}"`);
  }
  return attrs.join(' ');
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
  if (resolvedNode.goto) {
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
      return `<div ${buildCommonAttrs(resolvedNode)} style="${escapeHtml(styleAttr)}">${childrenHtml}</div>`;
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
      return `<div ${buildCommonAttrs(resolvedNode)} style="${escapeHtml(styleAttr)}">${childrenHtml}</div>`;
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
      return `<div ${buildCommonAttrs(resolvedNode)} style="${escapeHtml(styleAttr)}">${escapeHtml(resolvedNode.text)}</div>`;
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
 * Shared base reset and layout styles for exported documents.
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
  background: var(--wf-token-color-bg-canvas, #F1F5F9);
  color: var(--wf-token-color-text-primary, #0F172A);
  -webkit-font-smoothing: antialiased;
}
[data-wf-goto] { cursor: pointer; transition: opacity 120ms ease, transform 120ms ease; }
[data-wf-goto]:hover { opacity: 0.92; }
[data-wf-goto]:focus-visible { outline: 2px solid var(--wf-token-color-primary, #2563EB); outline-offset: 2px; }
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
  background: var(--wf-token-color-bg-surface, #FFFFFF);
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
.wf-switcher__brand {
  font-weight: 600;
  color: #F8FAFC;
  margin-right: 8px;
  white-space: nowrap;
}
.wf-switcher__tabs {
  display: flex;
  align-items: center;
  gap: 6px;
  overflow-x: auto;
}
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
.wf-switcher__tab:hover {
  background: #334155;
  color: #FFFFFF;
}
.wf-switcher__tab[aria-selected="true"] {
  background: var(--wf-token-color-primary, #2563EB);
  border-color: var(--wf-token-color-primary, #2563EB);
  color: #FFFFFF;
}
.wf-switcher__device {
  font-size: 10px;
  opacity: 0.75;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.wf-screen-panel[hidden] { display: none !important; }
`.trim();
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
    screenId: screen.id,
  });

  const userScriptBlock = screen.script
    ? `\n  try {\n    (function () {\n${escapeScriptContent(screen.script)}\n    })();\n  } catch (err) { console.error('[vt-wireframe]', err); }`
    : '';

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
    <section class="${frameClass}" data-wf-screen-id="${escapeHtml(screen.id)}" style="width: ${widthPx}px; min-height: ${heightPx}px;">
      ${bodyHtml}
    </section>
  </main>
  <script>
(function () {
  var cfg = ${bridgeConfig};
  function notifyGoto(targetId) {
    if (!targetId) return;
    if (cfg.previewBridge && cfg.nonce && window.parent && window.parent !== window) {
      window.parent.postMessage({
        source: 'vt-wireframe-preview',
        nonce: cfg.nonce,
        type: 'goto',
        screenId: targetId
      }, '*');
    }
  }
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-wf-goto]') : null;
    if (!el) return;
    e.preventDefault();
    notifyGoto(el.getAttribute('data-wf-goto'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var el = e.target && e.target.closest ? e.target.closest('[data-wf-goto]') : null;
    if (!el) return;
    e.preventDefault();
    notifyGoto(el.getAttribute('data-wf-goto'));
  });${userScriptBlock}
})();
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
  const showSwitcher = screens.length > 1;
  const safeProjectName = escapeHtml(project?.name || 'Wireframe');

  const tabsHtml = showSwitcher
    ? `<header class="wf-switcher" role="tablist" aria-label="Screens">
    <span class="wf-switcher__brand">${safeProjectName}</span>
    <nav class="wf-switcher__tabs">
      ${screens.map((s) => {
        const isActive = s.id === initialScreen.id;
        return `<button type="button" class="wf-switcher__tab" role="tab" aria-selected="${isActive ? 'true' : 'false'}" data-wf-switch="${escapeHtml(s.id)}">${escapeHtml(s.name || s.id)}<span class="wf-switcher__device">${escapeHtml(s.device || '')}</span></button>`;
      }).join('\n      ')}
    </nav>
  </header>`
    : '';

  const panelsHtml = screens.map((screen) => {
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
  <script>
(function () {
  var cfg = ${bridgeConfig};
  function switchScreen(targetId, fromGoto) {
    if (!targetId) return;
    var hasScreen = cfg.screenIds.indexOf(targetId) !== -1;
    if (hasScreen) {
      var panels = document.querySelectorAll('.wf-screen-panel[data-wf-screen-id]');
      for (var i = 0; i < panels.length; i++) {
        var panel = panels[i];
        var match = panel.getAttribute('data-wf-screen-id') === targetId;
        if (match) {
          panel.removeAttribute('hidden');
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
    if (fromGoto && cfg.previewBridge && cfg.nonce && window.parent && window.parent !== window) {
      window.parent.postMessage({
        source: 'vt-wireframe-preview',
        nonce: cfg.nonce,
        type: 'goto',
        screenId: targetId
      }, '*');
    }
  }
  document.addEventListener('click', function (e) {
    var switchBtn = e.target && e.target.closest ? e.target.closest('[data-wf-switch]') : null;
    if (switchBtn) {
      e.preventDefault();
      switchScreen(switchBtn.getAttribute('data-wf-switch'), false);
      return;
    }
    var gotoEl = e.target && e.target.closest ? e.target.closest('[data-wf-goto]') : null;
    if (gotoEl) {
      e.preventDefault();
      switchScreen(gotoEl.getAttribute('data-wf-goto'), true);
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var gotoEl = e.target && e.target.closest ? e.target.closest('[data-wf-goto]') : null;
    if (!gotoEl) return;
    e.preventDefault();
    switchScreen(gotoEl.getAttribute('data-wf-goto'), true);
  });${screenScriptsBlock}
})();
  </script>
</body>
</html>`;
}
