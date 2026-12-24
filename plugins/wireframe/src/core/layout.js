/**
 * Auto-layout helper for arranging screens and component sets neatly on canvas pages.
 * Pure ESM, immutable, zero dependencies, browser & Node safe.
 */

const DEFAULT_GAP_X = 64;
const DEFAULT_GAP_Y = 96;
const DEFAULT_ORIGIN_X = 80;
const DEFAULT_ORIGIN_Y = 80;
const DEFAULT_MAX_ROW_WIDTH = 2800;
const DEFAULT_COMPONENT_COLS = 3;

/**
 * Estimate a component set's canvas footprint for grid spacing.
 *
 * @param {object} cs
 * @returns {{ width: number, height: number }}
 */
function estimateComponentFootprint(cs) {
  const variantCount = Array.isArray(cs?.variants) ? cs.variants.length : 1;
  const cols = Math.min(3, Math.max(1, variantCount));
  const rows = Math.max(1, Math.ceil(variantCount / cols));
  const width = Math.max(360, cols * 160 + (cols - 1) * 24 + 48);
  const height = Math.max(220, rows * 96 + (rows - 1) * 20 + 76);
  return { width, height };
}

/**
 * Return a new project copy with screens arranged in rows per page
 * (`gapX = 64`, `gapY = 96`) and component sets arranged cleanly in a grid
 * on their assigned page.
 *
 * Does not mutate the input project.
 *
 * @param {object} project
 * @param {{
 *   gapX?: number,
 *   gapY?: number,
 *   originX?: number,
 *   originY?: number,
 *   maxRowWidth?: number,
 *   componentColumns?: number,
 * }} [options={}]
 * @returns {object}
 */
export function autoArrangeProject(project, options = {}) {
  if (!project || typeof project !== 'object') {
    return project;
  }

  const gapX = typeof options.gapX === 'number' && Number.isFinite(options.gapX) ? options.gapX : DEFAULT_GAP_X;
  const gapY = typeof options.gapY === 'number' && Number.isFinite(options.gapY) ? options.gapY : DEFAULT_GAP_Y;
  const originX = typeof options.originX === 'number' && Number.isFinite(options.originX) ? options.originX : DEFAULT_ORIGIN_X;
  const originY = typeof options.originY === 'number' && Number.isFinite(options.originY) ? options.originY : DEFAULT_ORIGIN_Y;
  const maxRowWidth = typeof options.maxRowWidth === 'number' && Number.isFinite(options.maxRowWidth)
    ? options.maxRowWidth
    : DEFAULT_MAX_ROW_WIDTH;
  const componentColumns = typeof options.componentColumns === 'number' && Number.isInteger(options.componentColumns) && options.componentColumns > 0
    ? options.componentColumns
    : DEFAULT_COMPONENT_COLS;

  const pages = Array.isArray(project.pages) ? project.pages : [];
  const pageOrder = pages.map((p) => p.id);
  const defaultComponentPageId = pageOrder.find((id) => id === 'components') || pageOrder[0] || '';

  // Arrange screens in rows per page
  const screens = Array.isArray(project.screens) ? project.screens : [];
  /** @type {Map<string, object[]>} */
  const screensByPage = new Map();
  for (const screen of screens) {
    const key = screen.pageId || '';
    if (!screensByPage.has(key)) screensByPage.set(key, []);
    screensByPage.get(key).push(screen);
  }

  /** @type {Map<string, { x: number, y: number }>} */
  const screenCoords = new Map();
  /** @type {Map<string, number>} */
  const pageBottomY = new Map();

  for (const [pageId, pageScreens] of screensByPage.entries()) {
    let cursorX = originX;
    let cursorY = originY;
    let rowHeight = 0;

    for (let i = 0; i < pageScreens.length; i++) {
      const s = pageScreens[i];
      const w = typeof s.width === 'number' && s.width > 0 ? s.width : 1280;
      const h = typeof s.height === 'number' && s.height > 0 ? s.height : 800;

      if (i > 0 && cursorX + w > originX + maxRowWidth) {
        cursorX = originX;
        cursorY += rowHeight + gapY;
        rowHeight = 0;
      }

      screenCoords.set(s.id, { x: cursorX, y: cursorY });
      cursorX += w + gapX;
      if (h > rowHeight) rowHeight = h;
    }

    pageBottomY.set(pageId, cursorY + rowHeight + gapY);
  }

  const nextScreens = screens.map((s) => {
    const pos = screenCoords.get(s.id);
    if (!pos) return { ...s };
    return { ...s, x: pos.x, y: pos.y };
  });

  // Arrange component sets in a grid per page
  const components = project.components && typeof project.components === 'object'
    ? project.components
    : {};
  /** @type {Map<string, object[]>} */
  const compsByPage = new Map();
  for (const cs of Object.values(components)) {
    const key = cs.pageId || defaultComponentPageId;
    if (!compsByPage.has(key)) compsByPage.set(key, []);
    compsByPage.get(key).push(cs);
  }

  /** @type {Record<string, object>} */
  const nextComponents = {};
  for (const [pageId, pageComps] of compsByPage.entries()) {
    let cursorX = originX;
    let cursorY = pageBottomY.get(pageId) ?? originY;
    let rowHeight = 0;
    let col = 0;

    for (const cs of pageComps) {
      const { width, height } = estimateComponentFootprint(cs);
      if (col > 0 && (col >= componentColumns || cursorX + width > originX + maxRowWidth)) {
        cursorX = originX;
        cursorY += rowHeight + gapY;
        rowHeight = 0;
        col = 0;
      }
      nextComponents[cs.id] = {
        ...cs,
        x: cursorX,
        y: cursorY,
      };
      cursorX += width + gapX;
      if (height > rowHeight) rowHeight = height;
      col += 1;
    }
  }

  return {
    ...project,
    screens: nextScreens,
    components: nextComponents,
  };
}
