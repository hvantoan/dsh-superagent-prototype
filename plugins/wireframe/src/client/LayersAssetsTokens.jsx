/**
 * Left Panel: Layers tree, Assets (ComponentSets), and Design Tokens editor.
 */
import React from 'react'
import { collectSlots, resolveTree, sanitizeId } from '../core/index.js'

const TOKEN_CATEGORIES = ['color', 'space', 'radius', 'font', 'size']

function normalizeTokensList(project) {
  const tokens = project?.tokens
  const entries = []
  if (!tokens || typeof tokens !== 'object') return entries

  if (tokens.themes && typeof tokens.themes === 'object') {
    const defaultMap = tokens.themes.default || {}
    const darkMap = tokens.themes.dark || {}
    const keys = Array.from(new Set([...Object.keys(defaultMap), ...Object.keys(darkMap)]))
    for (const key of keys) {
      entries.push({
        name: key,
        category: inferCategory(key),
        defaultValue: String(defaultMap[key] ?? darkMap[key] ?? ''),
        darkValue: String(darkMap[key] ?? defaultMap[key] ?? ''),
      })
    }
    return entries
  }

  for (const [k, v] of Object.entries(tokens)) {
    if (k === 'activeTheme' || k === 'themes') continue
    if (typeof v === 'string' || typeof v === 'number') {
      entries.push({
        name: k,
        category: inferCategory(k),
        defaultValue: String(v),
        darkValue: String(v),
      })
    }
  }
  return entries
}

function inferCategory(name, explicit) {
  const lower = String(explicit || '').toLowerCase()
  if (TOKEN_CATEGORIES.includes(lower)) return lower
  const prefix = String(name || '').split('.')[0].toLowerCase()
  if (prefix.includes('color') || prefix.includes('bg') || prefix.includes('fg') || prefix.includes('border') || prefix.includes('text')) return 'color'
  if (prefix.includes('space') || prefix.includes('gap') || prefix.includes('pad')) return 'space'
  if (prefix.includes('radius') || prefix.includes('round')) return 'radius'
  if (prefix.includes('font') || prefix.includes('type')) return 'font'
  if (prefix.includes('size') || prefix.includes('width') || prefix.includes('height')) return 'size'
  return 'color'
}

function isHexColor(val) {
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(String(val || '').trim())
}

function toInputHex(val) {
  const trimmed = String(val || '').trim()
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) return trimmed
  if (/^#[0-9a-fA-F]{3}$/.test(trimmed)) {
    const [, r, g, b] = trimmed
    return `#${r}${r}${g}${g}${b}${b}`
  }
  return '#2563eb'
}

function LayerTreeItem({
  node,
  depth = 0,
  selection,
  ownerKind,
  ownerId,
  variantId,
  onSelectNode,
  onToggleHidden,
  collapsedSet,
  onToggleCollapse,
  isInstanceChild = false,
  parentInstancePath = '',
}) {
  if (!node) return null
  const nodePath = typeof node.instancePath === 'string' ? node.instancePath : parentInstancePath
  const key = `${ownerKind}:${ownerId}:${variantId || ''}:${nodePath}:${node.id}`
  const isCollapsed = collapsedSet.has(key)
  const children = Array.isArray(node.children) ? node.children : []
  const hasChildren = children.length > 0
  const isInstance = node.type === 'instance' || Boolean(node.componentId) || Boolean(node.sourceComponentId)
  const selPath = typeof selection?.instancePath === 'string' ? selection.instancePath : ''

  const isSelected = Boolean(
    selection &&
    selection.ownerKind === ownerKind &&
    selection.ownerId === ownerId &&
    (ownerKind !== 'componentSet' || !variantId || selection.variantId === variantId) &&
    selection.nodeId === node.id &&
    selPath === nodePath
  )

  return (
    <>
      <div
        className={[
          'wf-tree-row',
          isSelected ? 'is-selected' : '',
          isInstance || node.type === 'slot' ? 'is-component' : '',
          node.hidden ? 'is-hidden' : '',
        ].filter(Boolean).join(' ')}
        style={{ paddingLeft: 6 + depth * 12 }}
        onClick={() => onSelectNode?.({
          ownerKind,
          ownerId,
          variantId: variantId || null,
          nodeId: node.id,
          instancePath: nodePath,
          isInstanceChild: isInstanceChild || Boolean(nodePath && !node.sourceComponentId),
          sourceComponentId: node.sourceComponentId || null,
        })}
      >
        <button
          type="button"
          className="wf-tree-toggle"
          onClick={(e) => {
            e.stopPropagation()
            if (hasChildren) onToggleCollapse(key)
          }}
          aria-label={hasChildren ? (isCollapsed ? 'Expand' : 'Collapse') : undefined}
        >
          {hasChildren ? (isCollapsed ? '▸' : '▾') : '·'}
        </button>
        <span className="wf-tree-label">
          {isInstance ? '◆ ' : node.type === 'slot' ? '◇ ' : ''}
          {node.name || node.text?.slice?.(0, 20) || node.id || node.type}
        </span>
        <span className={`wf-tree-badge ${isInstance || node.type === 'slot' ? 'is-component' : ''}`}>
          {isInstance ? (node.sourceComponentId || node.componentId || 'inst') : (node.type || 'node')}
        </span>
        {!isInstanceChild ? (
          <button
            type="button"
            className="wf-tree-eye"
            title={node.hidden ? 'Show layer' : 'Hide layer'}
            onClick={(e) => {
              e.stopPropagation()
              onToggleHidden?.({
                ownerKind,
                ownerId,
                variantId: variantId || null,
                nodeId: node.id,
              })
            }}
          >
            {node.hidden ? '○' : '◉'}
          </button>
        ) : null}
      </div>
      {hasChildren && !isCollapsed ? children.map((child, idx) => (
        <LayerTreeItem
          key={`${child?.id || idx}-${child?.instancePath || nodePath}`}
          node={child}
          depth={depth + 1}
          selection={selection}
          ownerKind={ownerKind}
          ownerId={ownerId}
          variantId={variantId}
          onSelectNode={onSelectNode}
          onToggleHidden={onToggleHidden}
          collapsedSet={collapsedSet}
          onToggleCollapse={onToggleCollapse}
          isInstanceChild={isInstanceChild || isInstance}
          parentInstancePath={nodePath}
        />
      )) : null}
    </>
  )
}

function summarizeComponentAxes(componentSet) {
  const axes = componentSet?.axes || componentSet?.variantAxes || componentSet?.properties
  if (axes && typeof axes === 'object' && !Array.isArray(axes)) {
    return Object.entries(axes).map(([k, vals]) => `${k}: ${Array.isArray(vals) ? vals.length : 1}`)
  }
  const map = new Map()
  for (const v of componentSet?.variants || []) {
    for (const [k, val] of Object.entries(v?.props || {})) {
      if (!map.has(k)) map.set(k, new Set())
      map.get(k).add(String(val))
    }
  }
  return Array.from(map.entries()).map(([k, set]) => `${k}: ${set.size}`)
}

function collectComponentSlots(componentSet) {
  return collectSlots(componentSet).map((s) => (typeof s === 'string' ? s : s.name))
}

export function LayersAssetsTokens({
  project,
  activePage,
  theme,
  onThemeChange,
  selection,
  onSelectNode,
  onToggleHidden,
  onInsertInstance,
  onUpdateToken,
  onAddToken,
  onFocusNode,
}) {
  const [tab, setTab] = React.useState('layers')
  const [collapsedSet, setCollapsedSet] = React.useState(() => new Set())
  const [addingToken, setAddingToken] = React.useState(false)
  const [newTokenName, setNewTokenName] = React.useState('')
  const [newTokenCategory, setNewTokenCategory] = React.useState('color')
  const [newTokenValue, setNewTokenValue] = React.useState('#2563eb')

  const toggleCollapse = (key) => {
    setCollapsedSet((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  const screens = Array.isArray(project?.screens) ? project.screens : []
  const componentSets = project?.components && typeof project.components === 'object' && !Array.isArray(project.components)
    ? Object.values(project.components).filter((cs) => cs && typeof cs === 'object')
    : []

  const isComponentsPage = activePage === 'components'
  const tokensList = React.useMemo(() => normalizeTokensList(project), [project])

  const groupedTokens = React.useMemo(() => {
    const groups = {}
    for (const cat of TOKEN_CATEGORIES) groups[cat] = []
    for (const tok of tokensList) {
      if (!groups[tok.category]) groups[tok.category] = []
      groups[tok.category].push(tok)
    }
    return groups
  }, [tokensList])

  const handleAddTokenSubmit = (e) => {
    e.preventDefault()
    const rawName = newTokenName.trim()
    if (!rawName) return
    const safeName = rawName.includes('.')
      ? rawName
      : `${newTokenCategory}.${typeof sanitizeId === 'function' ? sanitizeId(rawName) : rawName.replace(/\s+/g, '-')}`
    onAddToken?.({
      name: safeName,
      category: newTokenCategory,
      value: newTokenValue.trim() || (newTokenCategory === 'color' ? '#2563eb' : '8px'),
      theme,
    })
    setNewTokenName('')
    setAddingToken(false)
  }

  const resolveForTree = (root) => {
    if (!root) return null
    try {
      if (typeof resolveTree === 'function') {
        return resolveTree(root, project, { theme }) || root
      }
    } catch {
      // Fallback to raw tree.
    }
    return root
  }

  return (
    <aside className="wf-panel wf-panel-left">
      <div className="wf-panel-tabs">
        <button
          type="button"
          className={`wf-panel-tab ${tab === 'layers' ? 'is-active' : ''}`}
          onClick={() => setTab('layers')}
        >
          Layers
        </button>
        <button
          type="button"
          className={`wf-panel-tab ${tab === 'assets' ? 'is-active' : ''}`}
          onClick={() => setTab('assets')}
        >
          Assets
        </button>
        <button
          type="button"
          className={`wf-panel-tab ${tab === 'tokens' ? 'is-active' : ''}`}
          onClick={() => setTab('tokens')}
        >
          Tokens
        </button>
      </div>

      <div className="wf-panel-scroll">
        {tab === 'layers' ? (
          isComponentsPage ? (
            componentSets.length === 0 ? (
              <div className="wf-panel-empty">No components yet.</div>
            ) : componentSets.map((cs) => {
              const variants = Array.isArray(cs.variants) && cs.variants.length > 0
                ? cs.variants
                : cs.root ? [{ id: 'default', root: cs.root }] : []
              const key = `cs:${cs.id}`
              const collapsed = collapsedSet.has(key)
              return (
                <div key={cs.id} style={{ marginBottom: 6 }}>
                  <div
                    className={`wf-tree-row is-component ${selection?.ownerKind === 'componentSet' && selection?.ownerId === cs.id ? 'is-selected' : ''}`}
                    onClick={() => {
                      const first = variants[0]
                      onSelectNode?.({
                        ownerKind: 'componentSet',
                        ownerId: cs.id,
                        variantId: first?.id || null,
                        nodeId: first?.root?.id || cs.id,
                        instancePath: '',
                      })
                      onFocusNode?.(cs.id)
                    }}
                  >
                    <button
                      type="button"
                      className="wf-tree-toggle"
                      onClick={(e) => { e.stopPropagation(); toggleCollapse(key) }}
                    >
                      {collapsed ? '▸' : '▾'}
                    </button>
                    <span className="wf-tree-label">◆ {cs.name || cs.id}</span>
                    <span className="wf-tree-badge is-component">{variants.length}v</span>
                  </div>
                  {!collapsed ? variants.map((v, idx) => (
                    <div key={v.id || idx}>
                      <div
                        className="wf-tree-row is-component"
                        style={{ paddingLeft: 20, opacity: 0.85 }}
                        onClick={() => onSelectNode?.({
                          ownerKind: 'componentSet',
                          ownerId: cs.id,
                          variantId: v.id || `variant-${idx}`,
                          nodeId: v.root?.id || v.id,
                          instancePath: '',
                        })}
                      >
                        <span className="wf-tree-label">{v.label || v.name || v.id || `variant-${idx + 1}`}</span>
                      </div>
                      {v.root ? (
                        <LayerTreeItem
                          node={resolveForTree(v.root)}
                          depth={2}
                          selection={selection}
                          ownerKind="componentSet"
                          ownerId={cs.id}
                          variantId={v.id || `variant-${idx}`}
                          onSelectNode={onSelectNode}
                          onToggleHidden={onToggleHidden}
                          collapsedSet={collapsedSet}
                          onToggleCollapse={toggleCollapse}
                        />
                      ) : null}
                    </div>
                  )) : null}
                </div>
              )
            })
          ) : (
            screens.length === 0 ? (
              <div className="wf-panel-empty">No screens yet.</div>
            ) : screens.map((screen) => {
              const key = `scr:${screen.id}`
              const collapsed = collapsedSet.has(key)
              const root = resolveForTree(screen.root || screen.tree)
              const isActive = selection?.ownerKind === 'screen' && selection?.ownerId === screen.id
              return (
                <div key={screen.id} style={{ marginBottom: 6 }}>
                  <div
                    className={`wf-tree-row ${isActive ? 'is-selected' : ''}`}
                    onClick={() => {
                      onSelectNode?.({
                        ownerKind: 'screen',
                        ownerId: screen.id,
                        variantId: null,
                        nodeId: root?.id || screen.id,
                        instancePath: '',
                      })
                      onFocusNode?.(screen.id)
                    }}
                  >
                    <button
                      type="button"
                      className="wf-tree-toggle"
                      onClick={(e) => { e.stopPropagation(); toggleCollapse(key) }}
                    >
                      {collapsed ? '▸' : '▾'}
                    </button>
                    <span className="wf-tree-label" style={{ fontWeight: 600 }}>{screen.name || screen.id}</span>
                    <span className="wf-tree-badge">{screen.device || 'screen'}</span>
                  </div>
                  {!collapsed && root ? (
                    <LayerTreeItem
                      node={root}
                      depth={1}
                      selection={selection}
                      ownerKind="screen"
                      ownerId={screen.id}
                      onSelectNode={onSelectNode}
                      onToggleHidden={onToggleHidden}
                      collapsedSet={collapsedSet}
                      onToggleCollapse={toggleCollapse}
                    />
                  ) : null}
                </div>
              )
            })
          )
        ) : null}

        {tab === 'assets' ? (
          componentSets.length === 0 ? (
            <div className="wf-panel-empty">
              No ComponentSets in this project yet.
            </div>
          ) : componentSets.map((cs) => {
            const axes = summarizeComponentAxes(cs)
            const slots = collectComponentSlots(cs)
            const variantCount = Array.isArray(cs.variants) ? cs.variants.length : 1
            return (
              <div key={cs.id} className="wf-asset-card">
                <div className="wf-asset-head">
                  <span className="wf-asset-name">◆ {cs.name || cs.id}</span>
                  <button
                    type="button"
                    className="wf-btn wf-btn-sm wf-btn-primary"
                    onClick={() => onInsertInstance?.(cs)}
                    disabled={screens.length === 0 && isComponentsPage}
                  >
                    Insert
                  </button>
                </div>
                <div className="wf-asset-meta">
                  <span className="wf-chip wf-chip-component">{variantCount} variant{variantCount === 1 ? '' : 's'}</span>
                  {axes.map((a) => <span key={a} className="wf-chip">{a}</span>)}
                  {slots.map((s) => <span key={s} className="wf-chip wf-chip-component">slot:{s}</span>)}
                </div>
              </div>
            )
          })
        ) : null}

        {tab === 'tokens' ? (
          <>
            <div className="wf-token-header">
              <div className="wf-segmented">
                <button
                  type="button"
                  className={`wf-segmented-btn ${theme === 'default' ? 'is-active' : ''}`}
                  onClick={() => onThemeChange?.('default')}
                >
                  default
                </button>
                <button
                  type="button"
                  className={`wf-segmented-btn ${theme === 'dark' ? 'is-active' : ''}`}
                  onClick={() => onThemeChange?.('dark')}
                >
                  dark
                </button>
              </div>
              <button
                type="button"
                className="wf-btn wf-btn-sm"
                onClick={() => setAddingToken((v) => !v)}
              >
                + Token
              </button>
            </div>

            {addingToken ? (
              <form className="wf-token-add-form" onSubmit={handleAddTokenSubmit}>
                <div className="wf-field-row" style={{ marginBottom: 0 }}>
                  <select
                    className="wf-select"
                    value={newTokenCategory}
                    onChange={(e) => setNewTokenCategory(e.target.value)}
                  >
                    {TOKEN_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  <input
                    className="wf-input"
                    placeholder="name (e.g. primary)"
                    value={newTokenName}
                    onChange={(e) => setNewTokenName(e.target.value)}
                    required
                  />
                </div>
                <div className="wf-token-field">
                  {newTokenCategory === 'color' ? (
                    <input
                      type="color"
                      className="wf-token-swatch"
                      value={toInputHex(newTokenValue)}
                      onChange={(e) => setNewTokenValue(e.target.value)}
                    />
                  ) : null}
                  <input
                    className="wf-input"
                    placeholder="value"
                    value={newTokenValue}
                    onChange={(e) => setNewTokenValue(e.target.value)}
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 4 }}>
                  <button type="button" className="wf-btn wf-btn-sm" onClick={() => setAddingToken(false)}>Cancel</button>
                  <button type="submit" className="wf-btn wf-btn-sm wf-btn-primary">Add</button>
                </div>
              </form>
            ) : null}

            {TOKEN_CATEGORIES.map((cat) => {
              const items = groupedTokens[cat] || []
              if (items.length === 0) return null
              return (
                <div key={cat} className="wf-token-group">
                  <div className="wf-token-group-title">{cat}</div>
                  {items.map((tok) => {
                    const val = theme === 'dark' ? tok.darkValue : tok.defaultValue
                    const showColorPicker = cat === 'color' || isHexColor(val)
                    return (
                      <div key={tok.name} className="wf-token-row">
                        <span className="wf-token-name" title={`$${tok.name}`}>${tok.name}</span>
                        {showColorPicker ? (
                          <input
                            type="color"
                            className="wf-token-swatch"
                            value={toInputHex(val)}
                            onChange={(e) => onUpdateToken?.(tok.name, e.target.value, theme)}
                          />
                        ) : null}
                        <input
                          className="wf-input wf-token-input"
                          value={val}
                          onChange={(e) => onUpdateToken?.(tok.name, e.target.value, theme)}
                        />
                      </div>
                    )
                  })}
                </div>
              )
            })}

            {tokensList.length === 0 && !addingToken ? (
              <div className="wf-panel-empty">
                No design tokens defined yet.
              </div>
            ) : null}
          </>
        ) : null}
      </div>
    </aside>
  )
}
