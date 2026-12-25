/**
 * Scene Graph v2 instance & slot resolver.
 * Expands `instance` nodes with variant selection, multi-level overrides,
 * nested swapInstance, slot children projection, and cycle/depth protection.
 *
 * Pure ESM, zero dependencies, browser & Node safe.
 */

export const MAX_RESOLVE_DEPTH = 12;

/**
 * Check whether a value is a plain object.
 *
 * @param {unknown} value
 * @returns {value is Record<string, any>}
 */
function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

/**
 * Select the best matching variant from a `ComponentSet`.
 * Strategy:
 *  1. Exact match against `{ ...defaultVariant, ...requestedProps }`.
 *  2. Best partial match (+2 per requested prop match, +1 per default prop match).
 *  3. Fallback to `variants[0]`.
 *
 * @param {object | null | undefined} componentSet
 * @param {Record<string, string>} [requestedProps={}]
 * @returns {object | null}
 */
export function selectVariant(componentSet, requestedProps = {}) {
  const variants = Array.isArray(componentSet?.variants) ? componentSet.variants : [];
  if (variants.length === 0) return null;

  const defaults = isPlainObject(componentSet.defaultVariant) ? componentSet.defaultVariant : {};
  const requested = isPlainObject(requestedProps) ? requestedProps : {};
  const desired = { ...defaults, ...requested };
  const desiredKeys = Object.keys(desired);

  // 1. Exact match
  for (const variant of variants) {
    const props = isPlainObject(variant.props) ? variant.props : {};
    const propKeys = Object.keys(props);
    if (propKeys.length !== desiredKeys.length) continue;
    const allMatch = desiredKeys.every((k) => props[k] === desired[k]);
    if (allMatch) {
      return variant;
    }
  }

  // 2. Best partial match
  let bestVariant = variants[0];
  let bestScore = -1;
  const reqKeys = Object.keys(requested);
  const defKeys = Object.keys(defaults);

  for (const variant of variants) {
    const props = isPlainObject(variant.props) ? variant.props : {};
    let score = 0;
    for (const k of reqKeys) {
      if (props[k] === requested[k]) score += 2;
    }
    for (const k of defKeys) {
      if (!(k in requested) && props[k] === defaults[k]) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestVariant = variant;
    }
  }

  return bestVariant;
}

/**
 * Recursively scan a node tree for `slot` nodes.
 *
 * @param {object} node
 * @param {Map<string, string>} found
 */
function scanSlots(node, found) {
  if (!node || typeof node !== 'object') return;
  if (node.type === 'slot' && typeof node.slotName === 'string' && !found.has(node.slotName)) {
    found.set(node.slotName, typeof node.name === 'string' && node.name ? node.name : node.slotName);
  }
  if (Array.isArray(node.children)) {
    for (const child of node.children) {
      scanSlots(child, found);
    }
  }
}

/**
 * Collect all slots declared on a `ComponentSet` or present inside its variant trees.
 *
 * @param {object | null | undefined} componentSet
 * @returns {Array<{ name: string, label: string }>}
 */
export function collectSlots(componentSet) {
  /** @type {Map<string, string>} */
  const map = new Map();
  if (Array.isArray(componentSet?.slots)) {
    for (const slot of componentSet.slots) {
      if (slot && typeof slot.name === 'string' && !map.has(slot.name)) {
        map.set(slot.name, typeof slot.label === 'string' && slot.label ? slot.label : slot.name);
      }
    }
  }
  if (Array.isArray(componentSet?.variants)) {
    for (const variant of componentSet.variants) {
      scanSlots(variant?.root, map);
    }
  }
  return Array.from(map.entries()).map(([name, label]) => ({ name, label }));
}

/**
 * Merge two override objects with `outer` taking precedence over `inner`.
 *
 * @param {object | undefined} inner
 * @param {object | undefined} outer
 * @returns {object | undefined}
 */
function mergeOverride(inner, outer) {
  if (!inner && !outer) return undefined;
  if (!inner) return outer;
  if (!outer) return inner;
  return {
    ...inner,
    ...outer,
    ...(inner.style || outer.style
      ? { style: { ...(inner.style || {}), ...(outer.style || {}) } }
      : {}),
    ...(inner.variant || outer.variant
      ? { variant: { ...(inner.variant || {}), ...(outer.variant || {}) } }
      : {}),
    ...(inner.slotChildren || outer.slotChildren
      ? { slotChildren: { ...(inner.slotChildren || {}), ...(outer.slotChildren || {}) } }
      : {}),
  };
}

/**
 * Extract the direct override for a node and any prefixed child overrides
 * that should be forwarded into a nested instance.
 *
 * Supports both direct ID targeting (`'btn-submit'`, `'btn-submit/label'`)
 * and relative path targeting (`'footer/btn-submit'`, `'footer/btn-submit/label'`).
 *
 * @param {Record<string, object> | undefined} overrideMap
 * @param {string} nodeId
 * @param {string} localPath
 * @returns {{ self: object | undefined, children: Record<string, object> }}
 */
function extractOverridesForNode(overrideMap, nodeId, localPath) {
  if (!isPlainObject(overrideMap)) {
    return { self: undefined, children: {} };
  }

  let self = undefined;
  if (localPath && localPath !== nodeId && Object.prototype.hasOwnProperty.call(overrideMap, localPath)) {
    self = mergeOverride(self, overrideMap[localPath]);
  }
  if (nodeId && Object.prototype.hasOwnProperty.call(overrideMap, nodeId)) {
    self = mergeOverride(overrideMap[nodeId], self);
  }

  /** @type {Record<string, object>} */
  const children = {};
  const idPrefix = `${nodeId}/`;
  const pathPrefix = localPath && localPath !== nodeId ? `${localPath}/` : '';

  for (const [key, val] of Object.entries(overrideMap)) {
    if (!isPlainObject(val)) continue;
    if (pathPrefix && key.startsWith(pathPrefix)) {
      const rest = key.slice(pathPrefix.length);
      if (rest) {
        children[rest] = mergeOverride(children[rest], val);
      }
      continue;
    }
    if (nodeId && key.startsWith(idPrefix)) {
      const rest = key.slice(idPrefix.length);
      if (rest) {
        children[rest] = mergeOverride(val, children[rest]);
      }
    }
  }

  return { self, children };
}

/**
 * Merge nested override maps with `outer` taking precedence over `inner`.
 *
 * @param {Record<string, object> | undefined} innerMap
 * @param {Record<string, object> | undefined} outerMap
 * @returns {Record<string, object>}
 */
function mergeOverrideMaps(innerMap, outerMap) {
  /** @type {Record<string, object>} */
  const out = {};
  if (isPlainObject(innerMap)) {
    for (const [k, v] of Object.entries(innerMap)) {
      out[k] = v;
    }
  }
  if (isPlainObject(outerMap)) {
    for (const [k, v] of Object.entries(outerMap)) {
      out[k] = mergeOverride(out[k], v);
    }
  }
  return out;
}

/**
 * Filter `slotChildren` to slots compatible with the target `ComponentSet`.
 * Used when `swapInstance` switches an instance's `componentId`.
 *
 * @param {Record<string, object[]> | undefined} slotChildren
 * @param {object} targetComponentSet
 * @returns {Record<string, object[]>}
 */
function filterCompatibleSlotChildren(slotChildren, targetComponentSet) {
  if (!isPlainObject(slotChildren)) return {};
  const compatible = new Set(collectSlots(targetComponentSet).map((s) => s.name));
  /** @type {Record<string, object[]>} */
  const out = {};
  for (const [slotName, nodes] of Object.entries(slotChildren)) {
    if (compatible.has(slotName) && Array.isArray(nodes)) {
      out[slotName] = nodes;
    }
  }
  return out;
}

/**
 * Build a safe error placeholder node for cycle, max_depth, or missing_component.
 *
 * @param {object} node
 * @param {'cycle' | 'max_depth' | 'missing_component'} errorType
 * @param {string} componentId
 * @param {string} instancePath
 * @returns {object}
 */
function createErrorPlaceholder(node, errorType, componentId, instancePath) {
  const labels = {
    cycle: `Circular ref: ${componentId}`,
    max_depth: `Max depth reached: ${componentId}`,
    missing_component: `Missing component: ${componentId}`,
  };
  return {
    id: node.id,
    type: 'rect',
    name: labels[errorType] || 'Instance error',
    _error: errorType,
    instancePath,
    sourceComponentId: componentId,
    style: {
      width: node.width ?? '160px',
      height: node.height ?? '40px',
      background: '#FEF2F2',
      border: '1px dashed #EF4444',
      borderRadius: '6px',
      color: '#B91C1C',
      fontSize: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '6px 10px',
      ...(isPlainObject(node.style) ? node.style : {}),
    },
  };
}

/**
 * Apply scalar/style override properties onto a resolved non-instance node.
 *
 * @param {object} node
 * @param {object | undefined} override
 * @returns {object}
 */
function applyNodeOverride(node, override) {
  if (!isPlainObject(override)) return node;
  const next = { ...node };
  if (override.hidden !== undefined) next.hidden = override.hidden;
  if (override.goto !== undefined) next.goto = override.goto;
  if (override.style !== undefined) {
    next.style = { ...(isPlainObject(node.style) ? node.style : {}), ...override.style };
  }
  if (node.type === 'text' && override.text !== undefined) {
    next.text = override.text;
  }
  if (node.type === 'icon' && override.icon !== undefined) {
    next.icon = override.icon;
  }
  if (node.type === 'image') {
    if (override.src !== undefined) next.src = override.src;
    if (override.label !== undefined) next.label = override.label;
  }
  if (node.type !== 'text' && node.type !== 'image' && override.label !== undefined) {
    next.name = override.label;
  }
  return next;
}

/**
 * Resolve a SceneNode recursively.
 *
 * @param {object} node
 * @param {object} project
 * @param {object} ctx
 * @returns {object}
 */
function resolveNodeInternal(node, project, ctx) {
  if (!node || typeof node !== 'object') return node;

  const {
    ancestors,
    depth,
    parentInstancePath,
    localPathPrefix,
    overrideMap,
    slotContext,
  } = ctx;

  const localPath = localPathPrefix ? `${localPathPrefix}/${node.id}` : node.id;
  const currentInstancePath = parentInstancePath
    ? `${parentInstancePath}/${node.id}`
    : (ctx.inInstance ? node.id : undefined);

  const { self: selfOverride, children: forwardedOverrides } = extractOverridesForNode(
    overrideMap,
    node.id,
    localPath,
  );

  // Handle `instance` expansion
  if (node.type === 'instance') {
    const instancePath = parentInstancePath ? `${parentInstancePath}/${node.id}` : node.id;
    const isSwapped = Boolean(selfOverride?.componentId && selfOverride.componentId !== node.componentId);
    const effectiveComponentId = selfOverride?.componentId ?? node.componentId;

    if (depth >= MAX_RESOLVE_DEPTH) {
      return createErrorPlaceholder(node, 'max_depth', effectiveComponentId, instancePath);
    }
    if (ancestors.has(effectiveComponentId)) {
      return createErrorPlaceholder(node, 'cycle', effectiveComponentId, instancePath);
    }

    const components = isPlainObject(project?.components) ? project.components : {};
    const componentSet = Object.prototype.hasOwnProperty.call(components, effectiveComponentId)
      ? components[effectiveComponentId]
      : null;

    if (!componentSet) {
      return createErrorPlaceholder(node, 'missing_component', effectiveComponentId, instancePath);
    }

    const effectiveVariantProps = {
      ...(isPlainObject(node.variant) ? node.variant : {}),
      ...(isPlainObject(selfOverride?.variant) ? selfOverride.variant : {}),
    };

    const variant = selectVariant(componentSet, effectiveVariantProps);
    if (!variant || !variant.root) {
      return createErrorPlaceholder(node, 'missing_component', effectiveComponentId, instancePath);
    }

    // Slot children: when swapped, preserve compatible slotChildren from original instance
    const baseSlots = isSwapped
      ? filterCompatibleSlotChildren(node.slotChildren, componentSet)
      : (isPlainObject(node.slotChildren) ? node.slotChildren : {});
    const overrideSlots = isPlainObject(selfOverride?.slotChildren) ? selfOverride.slotChildren : {};
    const effectiveSlotChildren = { ...baseSlots, ...overrideSlots };

    // Merge inner overrides with outer forwarded overrides (outer wins)
    const effectiveOverrides = mergeOverrideMaps(node.overrides, forwardedOverrides);

    // Caller context for resolving caller-supplied slotChildren
    const callerSlotCtx = {
      ancestors,
      depth: depth + 1,
      parentInstancePath: instancePath,
      localPathPrefix: '',
      overrideMap: {},
      slotContext,
      inInstance: true,
    };

    // Component template context for resolving the variant root & its internal subtree
    const nextAncestors = new Set(ancestors);
    nextAncestors.add(effectiveComponentId);

    const innerRoot = variant.root;
    const innerCtx = {
      ancestors: nextAncestors,
      depth: depth + 1,
      parentInstancePath: instancePath,
      localPathPrefix: '',
      overrideMap: effectiveOverrides,
      slotContext: {
        slotChildren: effectiveSlotChildren,
        callerCtx: callerSlotCtx,
      },
      inInstance: true,
    };

    // Resolve the variant root directly (preserving the instance node's ID and outer metadata)
    const resolvedRoot = resolveTemplateNode(innerRoot, project, innerCtx, true);

    const mergedStyle = {
      ...(isPlainObject(resolvedRoot.style) ? resolvedRoot.style : {}),
      ...(isPlainObject(node.style) ? node.style : {}),
      ...(isPlainObject(selfOverride?.style) ? selfOverride.style : {}),
    };
    if (node.width !== undefined && mergedStyle.width === undefined) {
      mergedStyle.width = node.width;
    }
    if (node.height !== undefined && mergedStyle.height === undefined) {
      mergedStyle.height = node.height;
    }

    const result = {
      ...resolvedRoot,
      id: node.id,
      name: node.name ?? resolvedRoot.name ?? componentSet.name,
      instancePath,
      sourceComponentId: effectiveComponentId,
      sourceVariantId: variant.id,
      sourceVariantProps: isPlainObject(variant.props) ? { ...variant.props } : {},
      style: mergedStyle,
    };

    if (node.hidden !== undefined) result.hidden = node.hidden;
    if (selfOverride?.hidden !== undefined) result.hidden = selfOverride.hidden;
    if (node.goto !== undefined) result.goto = node.goto;
    if (selfOverride?.goto !== undefined) result.goto = selfOverride.goto;
    if (node.width !== undefined) result.width = node.width;
    if (node.height !== undefined) result.height = node.height;
    if (resolvedRoot.type === 'text' && selfOverride?.text !== undefined) {
      result.text = selfOverride.text;
    }

    return result;
  }

  // Handle `slot` node resolution
  if (node.type === 'slot') {
    const slotName = node.slotName;
    const provided = slotContext?.slotChildren && Object.prototype.hasOwnProperty.call(slotContext.slotChildren, slotName)
      ? slotContext.slotChildren[slotName]
      : undefined;

    let resolvedChildren;
    if (Array.isArray(provided)) {
      const callerCtx = slotContext?.callerCtx || ctx;
      resolvedChildren = provided.map((child) => resolveNodeInternal(child, project, callerCtx));
    } else if (Array.isArray(node.children)) {
      const childCtx = { ...ctx, localPathPrefix: localPath };
      resolvedChildren = node.children.map((child) => resolveNodeInternal(child, project, childCtx));
    } else {
      resolvedChildren = [];
    }

    const slotOut = applyNodeOverride(
      {
        ...node,
        slotName,
        children: resolvedChildren,
        ...(currentInstancePath ? { instancePath: currentInstancePath } : {}),
      },
      selfOverride,
    );
    return slotOut;
  }

  // Regular node (`frame`, `stack`, `text`, `rect`, `image`, `icon`)
  let resolved = {
    ...node,
    ...(currentInstancePath ? { instancePath: currentInstancePath } : {}),
  };

  if (Array.isArray(node.children)) {
    const childCtx = { ...ctx, localPathPrefix: localPath };
    resolved.children = node.children.map((child) => resolveNodeInternal(child, project, childCtx));
  }

  resolved = applyNodeOverride(resolved, selfOverride);
  return resolved;
}

/**
 * Resolve a variant's root node inside an instance without treating the root's
 * own ID as an extra path prefix for its direct children.
 *
 * @param {object} rootNode
 * @param {object} project
 * @param {object} ctx
 * @param {boolean} isVariantRoot
 * @returns {object}
 */
function resolveTemplateNode(rootNode, project, ctx, isVariantRoot) {
  if (!isVariantRoot || !rootNode || typeof rootNode !== 'object') {
    return resolveNodeInternal(rootNode, project, ctx);
  }
  if (rootNode.type === 'instance' || rootNode.type === 'slot') {
    return resolveNodeInternal(rootNode, project, ctx);
  }

  const resolved = { ...rootNode };
  if (Array.isArray(rootNode.children)) {
    resolved.children = rootNode.children.map((child) => resolveNodeInternal(child, project, ctx));
  }
  return resolved;
}

/**
 * Expand all `instance` and `slot` nodes in a SceneNode tree against `project`.
 *
 * @param {object} root
 * @param {object} project
 * @param {{ ancestors?: Set<string>, depth?: number, instancePath?: string }} [options={}]
 * @returns {object}
 */
export function resolveTree(root, project, options = {}) {
  const {
    ancestors = new Set(),
    depth = 0,
    instancePath = '',
  } = options;

  return resolveNodeInternal(root, project, {
    ancestors: new Set(ancestors),
    depth,
    parentInstancePath: instancePath,
    localPathPrefix: '',
    overrideMap: {},
    slotContext: null,
    inInstance: Boolean(instancePath),
  });
}

/**
 * Extract a compact outline of a resolved node tree for Inspector/UI display.
 *
 * @param {object | null | undefined} resolvedNode
 * @returns {object | null}
 */
export function extractInstanceOutline(resolvedNode) {
  if (!resolvedNode || typeof resolvedNode !== 'object') return null;
  /** @type {Record<string, any>} */
  const entry = {
    id: resolvedNode.id,
    type: resolvedNode.type,
  };
  if (resolvedNode.name) entry.name = resolvedNode.name;
  if (resolvedNode.hidden) entry.hidden = true;
  if (resolvedNode.instancePath) entry.instancePath = resolvedNode.instancePath;
  if (resolvedNode.sourceComponentId) entry.sourceComponentId = resolvedNode.sourceComponentId;
  if (resolvedNode.sourceVariantId) entry.sourceVariantId = resolvedNode.sourceVariantId;
  if (resolvedNode.sourceVariantProps) entry.sourceVariantProps = resolvedNode.sourceVariantProps;
  if (resolvedNode.slotName) entry.slotName = resolvedNode.slotName;
  if (resolvedNode._error) entry._error = resolvedNode._error;
  if (resolvedNode.goto) entry.goto = resolvedNode.goto;
  if (Array.isArray(resolvedNode.children) && resolvedNode.children.length > 0) {
    entry.children = resolvedNode.children.map(extractInstanceOutline).filter(Boolean);
  }
  return entry;
}
