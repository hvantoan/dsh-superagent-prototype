/**
 * Barrel exports for the `vt-wireframe` v2 pure ESM Scene Graph core engine.
 */

export {
  SCHEMA_VERSION,
  DEVICE_PRESETS,
  NODE_TYPES,
  PAGE_MODES,
  DEVICE_TYPES,
  SCREEN_STATUSES,
  SIZING_MODES,
  STACK_DIRECTIONS,
  isValidId,
  sanitizeId,
  isSafeImageSrc,
  validateTokenMap,
  validateNode,
  validateComponentSet,
  validateScreen,
  validateProject,
  findNodeById,
  updateNodeById,
  appendChildById,
  removeNodeById,
  summarizeProject,
} from './schema.js';

export {
  isSafeCssValue,
  tokenVarName,
  isTokenRef,
  getActiveTokenMap,
  resolveTokenValue,
  resolveTokenCss,
  resolveStyleTokens,
  buildTokensCss,
} from './tokens.js';

export {
  ICONS,
  ICON_NAMES,
  getIconSvg,
} from './icons.js';

export {
  MAX_RESOLVE_DEPTH,
  selectVariant,
  collectSlots,
  resolveTree,
  extractInstanceOutline,
} from './resolver.js';

export {
  escapeHtml,
  escapeScriptContent,
  compileNodeHtml,
  compileScreenHtml,
  compileProjectHtml,
} from './compiler.js';

export {
  autoArrangeProject,
} from './layout.js';

export {
  createSeedProject,
} from './seed.js';
