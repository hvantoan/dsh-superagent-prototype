/**
 * Live DOM renderer for resolved vt-wireframe v2 scene trees.
 */
import React from 'react'
import {
  getActiveTokenMap,
  getIconSvg,
  isSafeImageSrc,
  resolveStyleTokens,
  resolveTokenValue,
  resolveTree,
  tokenVarName,
} from '../core/index.js'

/**
 * Extract the token map for a given theme from Scene Graph v2 tokens:
 * `{ activeTheme: 'default', themes: { default: { ... }, dark: { ... } } }`.
 */
export function buildTokenMap(project, theme) {
  const tokens = project?.tokens
  if (!tokens || typeof tokens !== 'object') return {}
  if (tokens.themes && typeof tokens.themes === 'object') {
    const chosen = theme && tokens.themes[theme]
      ? theme
      : (tokens.activeTheme && tokens.themes[tokens.activeTheme] ? tokens.activeTheme : Object.keys(tokens.themes)[0])
    const map = chosen ? tokens.themes[chosen] : null
    if (map && typeof map === 'object') return map
  }
  return getActiveTokenMap(tokens)
}

/**
 * Compute inline `--wf-token-<sanitized>` CSS custom properties matching
 * `src/core/tokens.js` so live token edits update every screen and component instantly.
 */
export function buildInlineTokenVars(tokenMap) {
  const vars = {}
  for (const [key, raw] of Object.entries(tokenMap || {})) {
    const cssVar = tokenVarName(key)
    const resolved = resolveTokenValue(raw, tokenMap)
    if (resolved != null && resolved !== '') {
      vars[cssVar] = String(resolved)
    }
  }
  return vars
}

function toPx(val) {
  if (val == null || val === '') return undefined
  if (typeof val === 'number' && Number.isFinite(val)) return `${val}px`
  return String(val)
}

function mapAlign(val) {
  switch (val) {
    case 'start': return 'flex-start'
    case 'end': return 'flex-end'
    case 'between': return 'space-between'
    case 'around': return 'space-around'
    case 'evenly': return 'space-evenly'
    default: return val || undefined
  }
}

function resolveVal(val, tokenMap) {
  if (val == null || val === '') return undefined
  const resolved = resolveTokenValue(val, tokenMap)
  return resolved == null || resolved === '' ? undefined : resolved
}

function computeNodeStyle(node, tokenMap) {
  const rawStyle = node?.style && typeof node.style === 'object' ? node.style : {}
  const resolved = resolveStyleTokens(rawStyle, tokenMap, { css: true }) || {}
  const style = {}
  const type = node?.type || 'frame'

  // Respect Scene Graph v2 sizing modes before explicit style/dimension overrides (matching compiler.js)
  if (node?.sizing && typeof node.sizing === 'object') {
    if (node.sizing.w === 'fill') {
      style.width = '100%'
      if (style.flex === undefined) style.flex = '1 1 auto'
    } else if (node.sizing.w === 'hug') {
      style.width = 'fit-content'
    }
    if (node.sizing.h === 'fill') {
      style.height = '100%'
      if (style.flex === undefined) style.flex = '1 1 auto'
    } else if (node.sizing.h === 'hug') {
      style.height = 'fit-content'
    }
  }

  // Copy all resolved CSS properties from node.style
  for (const [key, val] of Object.entries(resolved)) {
    if (val != null && val !== '') style[key] = val
  }

  // Layout containers (frame / stack / slot / instance / anything with children)
  if (type === 'frame' || type === 'stack' || type === 'slot' || type === 'instance' || Array.isArray(node?.children)) {
    if (!style.display) style.display = 'flex'
    const dir = resolveVal(node?.direction, tokenMap) ?? style.flexDirection
    if (dir === 'row' || dir === 'horizontal') style.flexDirection = 'row'
    else if (dir === 'col' || dir === 'column' || dir === 'vertical') style.flexDirection = 'column'
    else if (!style.flexDirection) style.flexDirection = 'column'
  }

  // Direct Scene Graph v2 node layout props override defaults
  const gap = resolveVal(node?.gap, tokenMap)
  if (gap != null) style.gap = toPx(gap)

  const padding = resolveVal(node?.padding, tokenMap)
  if (padding != null) style.padding = toPx(padding)

  const align = resolveVal(node?.align, tokenMap)
  if (align != null) style.alignItems = mapAlign(align)

  const justify = resolveVal(node?.justify, tokenMap)
  if (justify != null) style.justifyContent = mapAlign(justify)

  if (node?.wrap === true || node?.wrap === 'wrap') style.flexWrap = 'wrap'

  const w = resolveVal(node?.width, tokenMap)
  if (w != null) style.width = w === 'fill' ? '100%' : w === 'hug' ? 'fit-content' : toPx(w)

  const h = resolveVal(node?.height, tokenMap)
  if (h != null) style.height = h === 'fill' ? '100%' : h === 'hug' ? 'fit-content' : toPx(h)

  // Support shorthand visual keys if stored on style or node directly
  const fill = resolveVal(node?.fill ?? rawStyle.fill, tokenMap)
  if (fill != null && !style.background && !style.backgroundColor) {
    style.background = fill
  }
  if (style.fill) {
    if (!style.background) style.background = style.fill
    delete style.fill
  }

  const stroke = resolveVal(node?.stroke ?? rawStyle.stroke, tokenMap)
  if (stroke != null && stroke !== 'none' && !style.border) {
    const sw = resolveVal(node?.strokeWidth ?? rawStyle.strokeWidth, tokenMap) ?? 1
    style.border = `${toPx(sw)} solid ${stroke}`
  }
  delete style.stroke
  delete style.strokeWidth

  const radius = resolveVal(node?.radius ?? rawStyle.radius, tokenMap)
  if (radius != null && !style.borderRadius) {
    style.borderRadius = toPx(radius)
  }
  delete style.radius

  // Ensure numeric px values get units on React inline styles
  for (const dimKey of ['gap', 'padding', 'fontSize', 'borderRadius', 'width', 'height', 'minWidth', 'minHeight', 'maxWidth', 'maxHeight']) {
    if (typeof style[dimKey] === 'number') style[dimKey] = `${style[dimKey]}px`
  }

  if (node?.position === 'absolute' && typeof node?.x === 'number' && typeof node?.y === 'number') {
    style.position = 'absolute'
    style.left = `${node.x}px`
    style.top = `${node.y}px`
  }

  if (type === 'text') {
    style.whiteSpace = style.whiteSpace || 'pre-wrap'
    style.wordBreak = 'break-word'
  }

  if (type === 'rect' && !style.minHeight && style.height == null) {
    style.minHeight = '24px'
  }

  if (type === 'image') {
    style.overflow = 'hidden'
    if (!style.background && !style.backgroundColor) style.background = '#e5e7eb'
  }

  if (type === 'icon') {
    style.display = style.display || 'inline-flex'
    style.alignItems = 'center'
    style.justifyContent = 'center'
  }

  return style
}

function renderSafeIcon(name, { size = 18, color = 'currentColor' } = {}) {
  try {
    const svg = getIconSvg(name || 'square', { size, color })
    if (typeof svg === 'string' && svg.trim().startsWith('<svg')) {
      return (
        <span
          aria-hidden="true"
          style={{ display: 'inline-flex', width: size, height: size, alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      )
    }
  } catch {
    // Fallback icon below.
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="3" />
    </svg>
  )
}

export const SceneNode = React.memo(function SceneNode({
  node,
  tokenMap,
  selection,
  ownerKind,
  ownerId,
  variantId,
  onSelectNode,
  isRoot = false,
  parentInstancePath = '',
}) {
  if (!node || node.hidden) return null

  const type = node.type || 'frame'
  const nodeInstancePath = typeof node.instancePath === 'string'
    ? node.instancePath
    : parentInstancePath

  const selPath = typeof selection?.instancePath === 'string' ? selection.instancePath : ''
  const isSelected = Boolean(
    selection &&
    selection.ownerKind === ownerKind &&
    selection.ownerId === ownerId &&
    (ownerKind !== 'componentSet' || !variantId || selection.variantId === variantId) &&
    selection.nodeId === node.id &&
    selPath === nodeInstancePath
  )

  const style = computeNodeStyle(node, tokenMap)
  const isInstance = type === 'instance' || Boolean(node.componentId) || Boolean(node.sourceComponentId)
  const isInstanceChild = Boolean(nodeInstancePath && !node.sourceComponentId)

  const handleClick = (event) => {
    event.stopPropagation()
    onSelectNode?.({
      ownerKind,
      ownerId,
      variantId: variantId || null,
      nodeId: node.id,
      instancePath: nodeInstancePath,
      isInstanceChild,
      sourceComponentId: node.sourceComponentId || null,
    })
  }

  const className = [
    'wf-scene-node',
    isRoot ? 'is-root' : '',
    isInstance ? 'is-instance' : '',
    isSelected ? 'is-selected' : '',
  ].filter(Boolean).join(' ')

  const gotoTarget = node.goto || node.action?.goto || node.action?.target
  const children = Array.isArray(node.children) ? node.children : []

  let innerContent = null
  if (type === 'text') {
    innerContent = node.text ?? node.content ?? node.label ?? ''
  } else if (type === 'icon') {
    const rawSize = resolveVal(node.size ?? node.style?.size ?? node.style?.width, tokenMap)
    const iconSize = Number.parseFloat(rawSize) || 18
    const iconColor = style.color || 'currentColor'
    innerContent = renderSafeIcon(node.icon || node.name, { size: iconSize, color: iconColor })
  } else if (type === 'image') {
    const src = typeof node.src === 'string' ? node.src.trim() : ''
    if (src && isSafeImageSrc(src)) {
      innerContent = (
        <img
          src={src}
          alt={node.alt || node.name || ''}
          style={{ width: '100%', height: '100%', objectFit: node.style?.objectFit || 'cover', display: 'block', pointerEvents: 'none' }}
        />
      )
    } else {
      innerContent = (
        <div style={{ width: '100%', height: '100%', minHeight: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b7280', fontSize: 11 }}>
          {node.name || 'Image'}
        </div>
      )
    }
  } else if (type === 'slot' && children.length === 0) {
    innerContent = (
      <div className="wf-slot-placeholder">
        slot: {node.slotName || node.name || node.id}
      </div>
    )
  } else if (children.length > 0) {
    innerContent = children.map((child, idx) => (
      <SceneNode
        key={`${child?.id || idx}-${child?.instancePath || nodeInstancePath}`}
        node={child}
        tokenMap={tokenMap}
        selection={selection}
        ownerKind={ownerKind}
        ownerId={ownerId}
        variantId={variantId}
        onSelectNode={onSelectNode}
        parentInstancePath={nodeInstancePath}
      />
    ))
  } else if (type === 'rect' && node.text) {
    innerContent = node.text
  }

  return (
    <div
      className={className}
      data-wf-node-id={node.id}
      data-wf-node-type={type}
      data-wf-instance-path={nodeInstancePath || undefined}
      style={style}
      onClick={handleClick}
    >
      {innerContent}
      {gotoTarget ? (
        <span className="wf-goto-dot" title={`Links to ${gotoTarget}`}>→</span>
      ) : null}
    </div>
  )
})

export const SceneRenderer = React.memo(function SceneRenderer({
  root,
  project,
  theme = 'default',
  selection,
  ownerKind,
  ownerId,
  variantId,
  onSelectNode,
  className = '',
  style = {},
}) {
  const tokenMap = React.useMemo(() => buildTokenMap(project, theme), [project, theme])
  const tokenVars = React.useMemo(() => buildInlineTokenVars(tokenMap), [tokenMap])

  const resolvedRoot = React.useMemo(() => {
    if (!root) return null
    try {
      return resolveTree(root, project) || root
    } catch {
      return root
    }
  }, [root, project])

  if (!resolvedRoot) {
    return (
      <div className={className} style={{ ...tokenVars, ...style, padding: 16, color: '#9ca3af', fontSize: 12 }}>
        Empty canvas
      </div>
    )
  }

  return (
    <div
      className={className}
      style={{ ...tokenVars, ...style, width: '100%', height: '100%' }}
    >
      <SceneNode
        node={resolvedRoot}
        tokenMap={tokenMap}
        selection={selection}
        ownerKind={ownerKind}
        ownerId={ownerId}
        variantId={variantId}
        onSelectNode={onSelectNode}
        isRoot
      />
    </div>
  )
})
