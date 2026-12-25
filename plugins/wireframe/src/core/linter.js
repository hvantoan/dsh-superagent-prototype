/**
 * Static design-system & prototype linter for vt-wireframe v2 projects.
 * Catches schema issues, broken refs, undefined $tokens/$vars, duplicate IDs,
 * unreachable screens, instance cycles, WCAG AA contrast failures, and script warnings.
 *
 * Pure ESM, zero dependencies, browser & Node safe.
 */

import { resolveTree } from './resolver.js';
import { isVarRef, validateProject } from './schema.js';
import { getActiveTokenMap, isTokenRef, resolveTokenValue } from './tokens.js';

const HEX_SHORT_RE = /^#([0-9a-fA-F]{3})$/;
const HEX_LONG_RE = /^#([0-9a-fA-F]{6})([0-9a-fA-F]{2})?$/;

/**
 * Parse a hex color (`#rgb`, `#rrggbb`, `#rrggbbaa`) to `[r, g, b]` in `0..255`.
 * Returns `null` for non-hex values (`transparent`, gradients, `rgba(...)`, etc.).
 *
 * @param {unknown} value
 * @returns {[number, number, number] | null}
 */
export function parseHexColor(value) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  const s = HEX_SHORT_RE.exec(trimmed);
  if (s) {
    const [r, g, b] = s[1].split('').map((c) => Number.parseInt(c + c, 16));
    return [r, g, b];
  }
  const l = HEX_LONG_RE.exec(trimmed);
  if (l) {
    const hex = l[1];
    return [
      Number.parseInt(hex.slice(0, 2), 16),
      Number.parseInt(hex.slice(2, 4), 16),
      Number.parseInt(hex.slice(4, 6), 16),
    ];
  }
  return null;
}

/**
 * Compute relative luminance per WCAG 2.x.
 *
 * @param {[number, number, number]} rgb
 * @returns {number}
 */
function relativeLuminance([r, g, b]) {
  const chan = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * chan[0] + 0.7152 * chan[1] + 0.0722 * chan[2];
}

/**
 * Compute WCAG 2.x contrast ratio between two hex colors (`1..21`).
 * Returns `null` if either color is not a parseable hex value.
 *
 * @param {string} fg
 * @param {string} bg
 * @returns {number | null}
 */
export function contrastRatio(fg, bg) {
  const rgbFg = parseHexColor(fg);
  const rgbBg = parseHexColor(bg);
  if (!rgbFg || !rgbBg) return null;
  const l1 = relativeLuminance(rgbFg);
  const l2 = relativeLuminance(rgbBg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Parse a CSS fontSize string or number into pixels.
 *
 * @param {unknown} val
 * @returns {number}
 */
function parseFontSizePx(val) {
  if (typeof val === 'number' && Number.isFinite(val)) return val;
  if (typeof val === 'string') {
    const m = /^(\d+(?:\.\d+)?)(px)?$/i.exec(val.trim());
    if (m) return Number.parseFloat(m[1]);
  }
  return 14;
}

/**
 * Lint a `project` and return structured `{ ok, errors, warnings, stats }`.
 *
 * @param {object} project
 * @returns {{
 *   ok: boolean,
 *   errors: Array<{ code: string, path: string, message: string, hint?: string }>,
 *   warnings: Array<{ code: string, path: string, message: string, hint?: string }>,
 *   stats: object,
 * }}
 */
export function lintProject(project) {
  const errors = [];
  const warnings = [];

  const schemaRes = validateProject(project);
  if (!schemaRes.ok) {
    for (const msg of schemaRes.errors) {
      errors.push({
        code: 'SCHEMA_INVALID',
        path: msg.split(':')[0] || 'project',
        message: msg,
        hint: 'Fix schema error before running further checks.',
      });
    }
    return {
      ok: false,
      errors,
      warnings,
      stats: { errorCount: errors.length, warningCount: warnings.length, screenCount: 0, componentCount: 0 },
    };
  }

  const tokenMap = getActiveTokenMap(project.tokens);
  const variables = project.variables && typeof project.variables === 'object' ? project.variables : {};
  const components = project.components && typeof project.components === 'object' ? project.components : {};
  const screens = Array.isArray(project.screens) ? project.screens : [];
  const screenIds = new Set(screens.map((s) => s.id));
  const themeNames = new Set(Object.keys(project.tokens?.themes || {}));

  const reachable = new Set();
  /** @type {Map<string, Set<string>>} */
  const graph = new Map();
  for (const s of screens) graph.set(s.id, new Set());

  let nodeCount = 0;
  let contrastChecks = 0;

  function checkTokenRefsInObject(obj, path) {
    if (!obj || typeof obj !== 'object') return;
    for (const [k, v] of Object.entries(obj)) {
      if (isTokenRef(v)) {
        const key = v.slice(1);
        if (!Object.prototype.hasOwnProperty.call(tokenMap, key)) {
          errors.push({
            code: 'UNDEFINED_TOKEN',
            path: `${path}.${k}`,
            message: `Token "${v}" is not defined in active theme "${project.tokens.activeTheme}".`,
            hint: `Add "${key}" via canvas_set_tokens or change the style reference.`,
          });
        }
      }
    }
  }

  function checkVarRef(ref, path) {
    if (typeof ref !== 'string') return;
    const cleaned = ref.startsWith('!') ? ref.slice(1) : ref;
    if (isVarRef(cleaned)) {
      const varName = cleaned.slice('$var.'.length);
      if (!Object.prototype.hasOwnProperty.call(variables, varName)) {
        errors.push({
          code: 'UNDEFINED_VAR',
          path,
          message: `Variable "$var.${varName}" is not defined in project.variables.`,
          hint: `Define "${varName}" in project.variables via canvas_apply_ops (set_variable).`,
        });
      }
    }
  }

  function walkRawNode(node, ctxPath, ownerScreenId, seenIds, inheritedBg) {
    if (!node || typeof node !== 'object') return;
    nodeCount += 1;

    if (seenIds.has(node.id)) {
      errors.push({
        code: 'DUPLICATE_NODE_ID',
        path: ctxPath,
        message: `Duplicate node ID "${node.id}".`,
        hint: 'Give every node within the same screen/component variant a unique ID.',
      });
    } else {
      seenIds.add(node.id);
    }

    if (node.style) checkTokenRefsInObject(node.style, `${ctxPath}.style`);
    if (node.icon && node.color && isTokenRef(node.color)) {
      checkTokenRefsInObject({ color: node.color }, ctxPath);
    }

    if (node.type === 'vector' && Array.isArray(node.paths)) {
      node.paths.forEach((p, i) => {
        checkTokenRefsInObject({ fill: p.fill, stroke: p.stroke }, `${ctxPath}.paths[${i}]`);
      });
    }

    // Track effective hex background for WCAG contrast check
    let currentBg = inheritedBg;
    const ownBgRaw = node.style?.backgroundColor ?? node.style?.background;
    if (ownBgRaw) {
      const resolvedBg = resolveTokenValue(ownBgRaw, tokenMap);
      if (parseHexColor(resolvedBg)) currentBg = resolvedBg;
    }

    if ((node.type === 'text' || node.type === 'control') && !node.hidden && node.style?.color && currentBg) {
      const resolvedFg = resolveTokenValue(node.style.color, tokenMap);
      const ratio = contrastRatio(String(resolvedFg), String(currentBg));
      if (ratio !== null) {
        contrastChecks += 1;
        const sizePx = parseFontSizePx(resolveTokenValue(node.style.fontSize, tokenMap));
        const weight = Number(node.style.fontWeight) || 400;
        const isLarge = sizePx >= 18 || (sizePx >= 14 && weight >= 700);
        const minRatio = isLarge ? 3.0 : 4.5;
        if (ratio < minRatio) {
          errors.push({
            code: 'LOW_CONTRAST',
            path: `${ctxPath}.style.color`,
            message: `Contrast ratio ${ratio.toFixed(2)}:1 (${String(resolvedFg)} on ${String(currentBg)}) is below WCAG AA ${minRatio}:1.`,
            hint: 'Darken text or lighten background (or adjust semantic token).',
          });
        }
      }
    }

    // Variable bindings
    if (node.type === 'control' && node.bindVar) {
      if (!Object.prototype.hasOwnProperty.call(variables, node.bindVar)) {
        errors.push({
          code: 'UNDEFINED_VAR',
          path: `${ctxPath}.bindVar`,
          message: `Control bindVar "${node.bindVar}" is not defined in project.variables.`,
        });
      }
    }
    if (node.bind && typeof node.bind === 'object') {
      if (node.bind.text) checkVarRef(node.bind.text, `${ctxPath}.bind.text`);
      if (node.bind.value) checkVarRef(node.bind.value, `${ctxPath}.bind.value`);
      if (node.bind.hidden) checkVarRef(node.bind.hidden, `${ctxPath}.bind.hidden`);
      if (node.bind.checked) checkVarRef(node.bind.checked, `${ctxPath}.bind.checked`);
      if (node.bind.disabled) checkVarRef(node.bind.disabled, `${ctxPath}.bind.disabled`);
      if (node.bind.style) {
        for (const [sk, sv] of Object.entries(node.bind.style)) checkVarRef(sv, `${ctxPath}.bind.style.${sk}`);
      }
      if (node.bind.variant) {
        for (const [vk, vv] of Object.entries(node.bind.variant)) checkVarRef(vv, `${ctxPath}.bind.variant.${vk}`);
      }
    }

    // Navigation & interaction refs
    if (node.goto) {
      if (!screenIds.has(node.goto)) {
        errors.push({
          code: 'BROKEN_GOTO',
          path: `${ctxPath}.goto`,
          message: `goto target screen "${node.goto}" does not exist.`,
          hint: `Available screens: ${[...screenIds].join(', ') || 'none'}.`,
        });
      } else if (ownerScreenId) {
        graph.get(ownerScreenId)?.add(node.goto);
      }
    }
    if (Array.isArray(node.interactions)) {
      node.interactions.forEach((ix, iIdx) => {
        if (!Array.isArray(ix.actions)) return;
        ix.actions.forEach((act, aIdx) => {
          const aPath = `${ctxPath}.interactions[${iIdx}].actions[${aIdx}]`;
          if (act.type === 'goto' || act.type === 'openOverlay') {
            if (!screenIds.has(act.screenId)) {
              errors.push({
                code: act.type === 'goto' ? 'BROKEN_GOTO' : 'BROKEN_OVERLAY',
                path: `${aPath}.screenId`,
                message: `${act.type} target screen "${act.screenId}" does not exist.`,
              });
            } else if (ownerScreenId) {
              graph.get(ownerScreenId)?.add(act.screenId);
            }
          } else if (act.type === 'setVar' || act.type === 'toggleVar') {
            if (!Object.prototype.hasOwnProperty.call(variables, act.name)) {
              errors.push({
                code: 'UNDEFINED_VAR',
                path: `${aPath}.name`,
                message: `${act.type} references undefined variable "${act.name}".`,
              });
            }
          } else if (act.type === 'setTheme') {
            if (!themeNames.has(act.theme)) {
              errors.push({
                code: 'BROKEN_THEME',
                path: `${aPath}.theme`,
                message: `setTheme references unknown theme "${act.theme}".`,
              });
            }
          }
        });
      });
    }

    // Component instance refs
    if (node.type === 'instance') {
      if (!Object.prototype.hasOwnProperty.call(components, node.componentId)) {
        errors.push({
          code: 'BROKEN_COMPONENT_REF',
          path: `${ctxPath}.componentId`,
          message: `Instance references missing component "${node.componentId}".`,
          hint: 'Create the component first via canvas_upsert_component or canvas_apply_kit.',
        });
      }
    }

    if (Array.isArray(node.children)) {
      node.children.forEach((c, idx) => walkRawNode(c, `${ctxPath}.children[${idx}]`, ownerScreenId, seenIds, currentBg));
    }
    if (node.slotChildren && typeof node.slotChildren === 'object') {
      for (const [sn, list] of Object.entries(node.slotChildren)) {
        if (Array.isArray(list)) {
          list.forEach((c, idx) => walkRawNode(c, `${ctxPath}.slotChildren.${sn}[${idx}]`, ownerScreenId, seenIds, currentBg));
        }
      }
    }
    if (node.type === 'table' && Array.isArray(node.rows)) {
      node.rows.forEach((row, rIdx) => {
        for (const [ck, cv] of Object.entries(row)) {
          if (cv && typeof cv === 'object' && typeof cv.type === 'string') {
            walkRawNode(cv, `${ctxPath}.rows[${rIdx}].${ck}`, ownerScreenId, seenIds, currentBg);
          }
        }
      });
    }
  }

  function scanResolvedErrors(node, path) {
    if (!node || typeof node !== 'object') return;
    if (node._error === 'cycle') {
      errors.push({
        code: 'INSTANCE_CYCLE',
        path,
        message: `Circular component reference detected at "${node.sourceComponentId || node.id}".`,
      });
    } else if (node._error === 'max_depth') {
      errors.push({
        code: 'INSTANCE_MAX_DEPTH',
        path,
        message: `Maximum component nesting depth exceeded at "${node.sourceComponentId || node.id}".`,
      });
    }
    if (Array.isArray(node.children)) {
      node.children.forEach((c, idx) => scanResolvedErrors(c, `${path}.children[${idx}]`));
    }
  }

  // Walk screens
  for (const screen of screens) {
    const defaultBgRaw = screen.root?.style?.backgroundColor ?? screen.root?.style?.background ?? tokenMap['color.surface'] ?? '#ffffff';
    const defaultBg = resolveTokenValue(defaultBgRaw, tokenMap);
    walkRawNode(screen.root, `screen.${screen.id}`, screen.id, new Set(), parseHexColor(defaultBg) ? defaultBg : '#ffffff');

    const resolved = resolveTree(screen.root, project);
    scanResolvedErrors(resolved, `screen.${screen.id}`);

    if (typeof screen.script === 'string' && screen.script.trim().length > 0) {
      warnings.push({
        code: 'INLINE_SCRIPT_ESCAPE_HATCH',
        path: `screen.${screen.id}.script`,
        message: `Screen "${screen.id}" uses inline screen.script instead of declarative interactions[].`,
        hint: 'Prefer interactions[] (goto/openOverlay/setVar/swapVariant/setTheme) for statically verifiable flows; keep screen.script only for complex client-side logic.',
      });
    }
  }

  // Walk component variants
  for (const cs of Object.values(components)) {
    for (const variant of cs.variants || []) {
      const baseBg = resolveTokenValue(variant.root?.style?.background ?? tokenMap['color.surface'] ?? '#ffffff', tokenMap);
      walkRawNode(variant.root, `component.${cs.id}.${variant.id}`, null, new Set(), parseHexColor(baseBg) ? baseBg : null);
      const resolved = resolveTree(variant.root, project, { ancestors: new Set([cs.id]) });
      scanResolvedErrors(resolved, `component.${cs.id}.${variant.id}`);
    }
  }

  // BFS reachability from first non-overlay screen
  const entry = screens.find((s) => !s.isOverlay) || screens[0];
  if (entry) {
    const queue = [entry.id];
    reachable.add(entry.id);
    while (queue.length > 0) {
      const cur = queue.shift();
      for (const nxt of graph.get(cur) || []) {
        if (!reachable.has(nxt)) {
          reachable.add(nxt);
          queue.push(nxt);
        }
      }
    }
    for (const s of screens) {
      if (!reachable.has(s.id)) {
        warnings.push({
          code: 'UNREACHABLE_SCREEN',
          path: `screen.${s.id}`,
          message: `Screen "${s.id}" is not reachable from entry screen "${entry.id}" via goto/openOverlay.`,
          hint: 'Link it from an interactive node or keep it intentionally standalone.',
        });
      }
    }
  }

  // Check active theme token pairs for baseline contrast
  const fgBgPairs = [
    ['color.text', 'color.bg'],
    ['color.text', 'color.surface'],
    ['color.primaryText', 'color.primary'],
  ];
  for (const [fgKey, bgKey] of fgBgPairs) {
    const fg = resolveTokenValue(tokenMap[fgKey], tokenMap);
    const bg = resolveTokenValue(tokenMap[bgKey], tokenMap);
    const ratio = contrastRatio(String(fg), String(bg));
    if (ratio !== null) {
      contrastChecks += 1;
      if (ratio < 4.5) {
        errors.push({
          code: 'LOW_CONTRAST_TOKEN',
          path: `tokens.${project.tokens.activeTheme}.${fgKey}`,
          message: `Token pair ${fgKey} (${fg}) on ${bgKey} (${bg}) has contrast ${ratio.toFixed(2)}:1 (< 4.5:1 WCAG AA).`,
        });
      }
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    warnings,
    stats: {
      errorCount: errors.length,
      warningCount: warnings.length,
      screenCount: screens.length,
      componentCount: Object.keys(components).length,
      nodeCount,
      contrastChecks,
      reachableScreens: reachable.size,
    },
  };
}
