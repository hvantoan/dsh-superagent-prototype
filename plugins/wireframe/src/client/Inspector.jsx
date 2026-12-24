/**
 * Right Panel: Property Inspector for Artboards, Master Component Variants, Nodes, and Instances.
 */
import React from 'react'
import {
  DEVICE_PRESETS,
  ICON_NAMES,
  NODE_TYPES,
  collectSlots,
  findNodeById,
  selectVariant,
} from '../core/index.js'
import { buildTokenMap } from './SceneRenderer.jsx'

function getComponentsMap(project) {
  if (!project?.components || typeof project.components !== 'object' || Array.isArray(project.components)) {
    return {}
  }
  return project.components
}

function getComponentAxes(componentSet) {
  if (!componentSet) return {}
  const explicit = componentSet.axes || componentSet.variantAxes || componentSet.properties
  if (explicit && typeof explicit === 'object' && !Array.isArray(explicit)) {
    return explicit
  }
  const axes = {}
  for (const variant of componentSet.variants || []) {
    if (!variant?.props || typeof variant.props !== 'object') continue
    for (const [k, v] of Object.entries(variant.props)) {
      if (!axes[k]) axes[k] = []
      const s = String(v)
      if (!axes[k].includes(s)) axes[k].push(s)
    }
  }
  return axes
}

function getComponentSlots(componentSet) {
  return collectSlots(componentSet).map((s) => (typeof s === 'string' ? s : s.name))
}

function collectEditableChildren(root, componentsMap = {}, prefix = '', visited = new Set(), depth = 0) {
  const items = []
  if (!root || !Array.isArray(root.children) || depth > 6) return items
  for (const child of root.children) {
    if (!child?.id) continue
    const path = prefix ? `${prefix}/${child.id}` : child.id
    const isInstance = child.type === 'instance' || Boolean(child.componentId)
    items.push({
      key: path,
      id: child.id,
      name: child.name || child.text?.slice?.(0, 18) || child.id,
      type: child.type || 'node',
      isInstance,
      componentId: isInstance ? child.componentId || null : null,
    })
    if (isInstance && child.componentId && !visited.has(child.componentId)) {
      const nestedComp = componentsMap[child.componentId]
      if (nestedComp && typeof nestedComp === 'object') {
        let nestedVariant = null
        try {
          nestedVariant = selectVariant(nestedComp, child.variant || child.props || {})
        } catch {
          nestedVariant = nestedComp.variants?.[0] || null
        }
        const nestedRoot = nestedVariant?.root || nestedComp.root
        if (nestedRoot) {
          const nextVisited = new Set(visited)
          nextVisited.add(child.componentId)
          items.push(...collectEditableChildren(nestedRoot, componentsMap, path, nextVisited, depth + 1))
        }
      }
    } else if (Array.isArray(child.children) && child.children.length > 0 && child.type !== 'slot') {
      items.push(...collectEditableChildren(child, componentsMap, path, visited, depth + 1))
    }
  }
  return items
}

function TokenBoundInput({
  label,
  value,
  onChange,
  tokenKeys,
  placeholder = '',
  filterPrefix,
}) {
  const [open, setOpen] = React.useState(false)
  const strVal = value == null ? '' : String(value)
  const isBound = strVal.startsWith('$')

  const matchingTokens = React.useMemo(() => {
    if (!filterPrefix) return tokenKeys
    const primary = tokenKeys.filter((k) => k.toLowerCase().startsWith(filterPrefix.toLowerCase()))
    const rest = tokenKeys.filter((k) => !k.toLowerCase().startsWith(filterPrefix.toLowerCase()))
    return [...primary, ...rest]
  }, [tokenKeys, filterPrefix])

  return (
    <div className="wf-field">
      <span className="wf-field-label">{label}</span>
      <div className="wf-token-field" style={{ position: 'relative' }}>
        <input
          className="wf-input"
          value={strVal}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
        <button
          type="button"
          className={`wf-token-picker-btn ${isBound ? 'is-bound' : ''}`}
          title="Pick design token"
          onClick={() => setOpen((v) => !v)}
        >
          $
        </button>
        {open ? (
          <div className="wf-dropdown-menu" style={{ maxHeight: 190, overflowY: 'auto', minWidth: 165 }}>
            {matchingTokens.length === 0 ? (
              <div style={{ padding: '6px 8px', fontSize: 11, color: '#9ca3af' }}>No tokens yet</div>
            ) : matchingTokens.map((key) => (
              <button
                key={key}
                type="button"
                className="wf-dropdown-item"
                onClick={() => {
                  onChange(`$${key}`)
                  setOpen(false)
                }}
              >
                <span style={{ fontFamily: 'var(--wf-mono)', fontSize: 10.5 }}>${key}</span>
              </button>
            ))}
            {isBound ? (
              <button
                type="button"
                className="wf-dropdown-item"
                style={{ color: '#dc2626', borderTop: '1px solid var(--wf-border)' }}
                onClick={() => {
                  onChange('')
                  setOpen(false)
                }}
              >
                Detach token
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  )
}

function makeQuickNode(type, componentSet) {
  const uid = `${type}-${Math.random().toString(36).slice(2, 7)}`
  if (type === 'stack') {
    return { id: uid, type: 'stack', name: 'Stack', direction: 'column', gap: 8, padding: 12, children: [] }
  }
  if (type === 'text') {
    return { id: uid, type: 'text', name: 'Text', text: 'New text', style: { fontSize: '14px', color: '#181a1f' } }
  }
  if (type === 'rect') {
    return { id: uid, type: 'rect', name: 'Box', width: 'fill', height: 48, style: { background: '#f3f4f6', borderRadius: '8px' } }
  }
  if (type === 'image') {
    return { id: uid, type: 'image', name: 'Image', width: 'fill', height: 140, style: { borderRadius: '8px' } }
  }
  if (type === 'icon') {
    return { id: uid, type: 'icon', name: 'Icon', icon: 'star', size: 20, style: { color: '#2563eb' } }
  }
  if (type === 'instance' && componentSet) {
    const firstVariant = componentSet.variants?.[0]
    return {
      id: `inst-${Math.random().toString(36).slice(2, 7)}`,
      type: 'instance',
      name: componentSet.name || componentSet.id,
      componentId: componentSet.id,
      variant: { ...(firstVariant?.props || {}) },
      overrides: {},
      slotChildren: {},
    }
  }
  return { id: uid, type: 'frame', name: 'Frame', padding: 12, gap: 8, children: [] }
}

export function Inspector({
  project,
  theme,
  selection,
  onUpdateScreen,
  onUpdateNode,
  onAddChild,
  onDeleteNode,
  onDeleteScreen,
  onPreviewScreen,
}) {
  const tokenMap = React.useMemo(() => buildTokenMap(project, theme), [project, theme])
  const tokenKeys = React.useMemo(() => Object.keys(tokenMap), [tokenMap])
  const screens = Array.isArray(project?.screens) ? project.screens : []
  const componentsMap = React.useMemo(() => getComponentsMap(project), [project])
  const components = React.useMemo(() => Object.values(componentsMap).filter((cs) => cs && typeof cs === 'object'), [componentsMap])

  const [overrideTargetKey, setOverrideTargetKey] = React.useState('')
  const [slotChildType, setSlotChildType] = React.useState('text')
  const [slotChildCompId, setSlotChildCompId] = React.useState('')

  React.useEffect(() => {
    setOverrideTargetKey('')
  }, [selection?.ownerId, selection?.nodeId])

  const isComponentMaster = selection?.ownerKind === 'componentSet'
  const activeScreen = project && selection && !isComponentMaster
    ? screens.find((s) => s.id === selection.ownerId)
    : null
  const activeComponentSet = project && selection && isComponentMaster
    ? componentsMap[selection.ownerId] || null
    : null
  const activeVariant = isComponentMaster && activeComponentSet
    ? (activeComponentSet.variants || []).find((v) => v.id === selection?.variantId)
      || activeComponentSet.variants?.[0]
      || (activeComponentSet.root ? { id: 'default', root: activeComponentSet.root } : null)
    : null

  const rootNode = isComponentMaster
    ? activeVariant?.root
    : (activeScreen?.root || activeScreen?.tree)

  const targetNodeId = selection
    ? (selection.isInstanceChild && typeof selection.instancePath === 'string' && selection.instancePath
      ? selection.instancePath.split('/')[0]
      : selection.nodeId)
    : null

  let selectedNode = null
  if (rootNode && targetNodeId) {
    try {
      selectedNode = typeof findNodeById === 'function'
        ? findNodeById(rootNode, targetNodeId)
        : null
    } catch {
      selectedNode = null
    }
    if (!selectedNode && rootNode.id === targetNodeId) selectedNode = rootNode
  }

  const isScreenRoot = Boolean(activeScreen && (!selectedNode || selectedNode.id === rootNode?.id))
  const isInstance = Boolean(selectedNode && (selectedNode.type === 'instance' || Boolean(selectedNode.componentId)))
  const instanceComp = isInstance && selectedNode.componentId
    ? componentsMap[selectedNode.componentId] || null
    : null
  const instanceAxes = getComponentAxes(instanceComp)
  const instanceSlots = getComponentSlots(instanceComp)
  const instanceVariantProps = selectedNode?.variant || selectedNode?.props || {}
  const instanceVariant = React.useMemo(() => {
    if (!instanceComp) return null
    try {
      return selectVariant(instanceComp, instanceVariantProps)
    } catch {
      return instanceComp.variants?.[0] || { root: instanceComp.root }
    }
  }, [instanceComp, selectedNode?.variant, selectedNode?.props])
  const instanceChildrenList = React.useMemo(() => {
    if (!instanceVariant?.root) return []
    const visited = new Set()
    if (instanceComp?.id) visited.add(instanceComp.id)
    return collectEditableChildren(instanceVariant.root, componentsMap, '', visited)
  }, [instanceVariant, instanceComp?.id, componentsMap])

  if (!selection || !project) {
    return (
      <aside className="wf-panel wf-panel-right">
        <div className="wf-panel-scroll">
          <div className="wf-panel-empty">
            Select an artboard, component variant, or layer to inspect its properties.
          </div>
        </div>
      </aside>
    )
  }

  const nodeStyle = selectedNode?.style || {}
  const updateLayoutField = (key, val) => {
    if (!selectedNode) return
    onUpdateNode?.(selection, selectedNode.id, (n) => {
      const next = { ...n }
      if (val === '' || val == null) {
        delete next[key]
      } else if (/^-?\d+(\.\d+)?$/.test(String(val).trim()) && ['gap', 'padding', 'width', 'height'].includes(key)) {
        next[key] = Number(val)
      } else {
        next[key] = val
      }
      return next
    })
  }

  const updateStyle = (key, val) => {
    if (!selectedNode) return
    onUpdateNode?.(selection, selectedNode.id, (n) => {
      const nextStyle = { ...(n.style || {}) }
      const trimmed = val == null ? '' : String(val).trim()
      if (val === '' || val == null || trimmed === '') {
        delete nextStyle[key]
      } else if (/^-?\d+(\.\d+)?$/.test(trimmed) && ['opacity', 'size', 'strokeWidth'].includes(key)) {
        nextStyle[key] = Number(trimmed)
      } else if (/^-?\d+(\.\d+)?$/.test(trimmed) && ['fontSize', 'borderRadius'].includes(key)) {
        nextStyle[key] = `${trimmed}px`
      } else {
        nextStyle[key] = val
      }
      return { ...n, style: nextStyle }
    })
  }

  const updateField = (key, val) => {
    if (!selectedNode) return
    onUpdateNode?.(selection, selectedNode.id, (n) => ({ ...n, [key]: val }))
  }

  const canAddChildren = Boolean(
    selectedNode &&
    !isInstance &&
    ['frame', 'stack', 'slot'].includes(selectedNode.type || 'frame')
  )

  const knownNodeTypes = Array.isArray(NODE_TYPES)
    ? NODE_TYPES
    : ['frame', 'stack', 'text', 'rect', 'image', 'icon']

  const updateOverride = (targetKey, patch) => {
    if (!selectedNode || !targetKey) return
    onUpdateNode?.(selection, selectedNode.id, (n) => {
      const overrides = { ...(n.overrides || {}) }
      const existing = overrides[targetKey] && typeof overrides[targetKey] === 'object' ? { ...overrides[targetKey] } : {}
      const next = { ...existing, ...patch }
      for (const [k, v] of Object.entries(next)) {
        if (v === '' || v == null || (typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length === 0)) {
          delete next[k]
        }
      }
      if (Object.keys(next).length === 0) delete overrides[targetKey]
      else overrides[targetKey] = next
      return { ...n, overrides }
    })
  }

  const updateOverrideStyle = (targetKey, styleKey, val) => {
    if (!selectedNode || !targetKey) return
    onUpdateNode?.(selection, selectedNode.id, (n) => {
      const overrides = { ...(n.overrides || {}) }
      const existing = overrides[targetKey] && typeof overrides[targetKey] === 'object' ? { ...overrides[targetKey] } : {}
      const nextStyle = existing.style && typeof existing.style === 'object' ? { ...existing.style } : {}
      if (val === '' || val == null) delete nextStyle[styleKey]
      else nextStyle[styleKey] = val
      if (Object.keys(nextStyle).length === 0) delete existing.style
      else existing.style = nextStyle
      if (Object.keys(existing).length === 0) delete overrides[targetKey]
      else overrides[targetKey] = existing
      return { ...n, overrides }
    })
  }

  const updateOverrideVariant = (targetKey, axis, val) => {
    if (!selectedNode || !targetKey || !axis) return
    onUpdateNode?.(selection, selectedNode.id, (n) => {
      const overrides = { ...(n.overrides || {}) }
      const existing = overrides[targetKey] && typeof overrides[targetKey] === 'object' ? { ...overrides[targetKey] } : {}
      const nextVariant = existing.variant && typeof existing.variant === 'object' && !Array.isArray(existing.variant)
        ? { ...existing.variant }
        : {}
      if (val === '' || val == null) delete nextVariant[axis]
      else nextVariant[axis] = String(val)
      if (Object.keys(nextVariant).length === 0) delete existing.variant
      else existing.variant = nextVariant
      if (Object.keys(existing).length === 0) delete overrides[targetKey]
      else overrides[targetKey] = existing
      return { ...n, overrides }
    })
  }

  const handleSwapInstance = (newComponentId) => {
    const nextComp = components.find((c) => c.id === newComponentId)
    if (!nextComp || !selectedNode) return
    const compatibleSlots = new Set(getComponentSlots(nextComp))
    const prevSlots = selectedNode.slotChildren || {}
    const preservedSlots = {}
    for (const [slotName, children] of Object.entries(prevSlots)) {
      if (compatibleSlots.has(slotName)) preservedSlots[slotName] = children
    }
    const firstVariantProps = nextComp.variants?.[0]?.props || {}
    onUpdateNode?.(selection, selectedNode.id, (n) => ({
      ...n,
      componentId: nextComp.id,
      name: nextComp.name || nextComp.id,
      variant: { ...firstVariantProps },
      slotChildren: preservedSlots,
      overrides: {},
    }))
  }

  const handleAddSlotChild = (slotName) => {
    if (!selectedNode) return
    const comp = slotChildType === 'instance'
      ? (components.find((c) => c.id === slotChildCompId) || components[0])
      : null
    const newChild = makeQuickNode(slotChildType, comp)
    onUpdateNode?.(selection, selectedNode.id, (n) => {
      const slotChildren = { ...(n.slotChildren || {}) }
      const arr = Array.isArray(slotChildren[slotName]) ? [...slotChildren[slotName]] : []
      arr.push(newChild)
      slotChildren[slotName] = arr
      return { ...n, slotChildren }
    })
  }

  const handleRemoveSlotChild = (slotName, childId) => {
    if (!selectedNode) return
    onUpdateNode?.(selection, selectedNode.id, (n) => {
      const slotChildren = { ...(n.slotChildren || {}) }
      const arr = Array.isArray(slotChildren[slotName])
        ? slotChildren[slotName].filter((c) => c.id !== childId)
        : []
      slotChildren[slotName] = arr
      return { ...n, slotChildren }
    })
  }

  const currentOverrides = selectedNode?.overrides || {}
  const activeOverrideObj = overrideTargetKey ? (currentOverrides[overrideTargetKey] || {}) : null
  const activeOverrideTarget = overrideTargetKey
    ? instanceChildrenList.find((c) => c.key === overrideTargetKey) || null
    : null
  const nestedOverrideComp = activeOverrideTarget?.isInstance && activeOverrideTarget.componentId
    ? componentsMap[activeOverrideTarget.componentId] || null
    : null
  const nestedOverrideAxes = nestedOverrideComp ? getComponentAxes(nestedOverrideComp) : {}

  return (
    <aside className="wf-panel wf-panel-right">
      <div className="wf-panel-scroll">
        <div className="wf-inspector-head">
          <span className="wf-inspector-title">
            {isInstance ? `◆ ${selectedNode.name || selectedNode.componentId}` : (selectedNode?.name || activeScreen?.name || activeComponentSet?.name || 'Inspector')}
          </span>
          <span className={`wf-tree-badge ${isComponentMaster || isInstance ? 'is-component' : ''}`}>
            {isInstance ? 'instance' : (selectedNode?.type || (activeScreen ? 'screen' : 'component'))}
          </span>
        </div>

        {isComponentMaster ? (
          <div className="wf-master-banner">
            ◆ Editing Master Component — updates all instances
          </div>
        ) : null}

        {selection.isInstanceChild ? (
          <div className="wf-master-banner" style={{ fontWeight: 500 }}>
            Inside instance — showing parent instance controls. Edit overrides below.
          </div>
        ) : null}

        {/* Screen Root Properties */}
        {activeScreen && isScreenRoot ? (
          <div className="wf-section">
            <div className="wf-section-title">
              <span>Artboard</span>
              <button
                type="button"
                className="wf-btn wf-btn-sm"
                onClick={() => onPreviewScreen?.(activeScreen.id)}
              >
                Preview
              </button>
            </div>
            <div className="wf-field">
              <span className="wf-field-label">Screen Name</span>
              <input
                className="wf-input"
                value={activeScreen.name || ''}
                onChange={(e) => onUpdateScreen?.(activeScreen.id, (s) => ({ ...s, name: e.target.value }))}
              />
            </div>
            <div className="wf-field">
              <span className="wf-field-label">Device Preset</span>
              <select
                className="wf-select"
                value={activeScreen.device || 'mobile'}
                onChange={(e) => {
                  const key = e.target.value
                  const preset = DEVICE_PRESETS?.[key]
                  onUpdateScreen?.(activeScreen.id, (s) => ({
                    ...s,
                    device: key,
                    ...(preset ? { width: preset.width, height: preset.height } : {}),
                  }))
                }}
              >
                {Object.entries(DEVICE_PRESETS || { mobile: { width: 390, height: 844 }, web: { width: 1280, height: 800 } }).map(([k, d]) => (
                  <option key={k} value={k}>{k} ({d.width}×{d.height})</option>
                ))}
              </select>
            </div>
            <div className="wf-field-row">
              <div className="wf-field">
                <span className="wf-field-label">Width</span>
                <input
                  className="wf-input"
                  type="number"
                  value={activeScreen.width || DEVICE_PRESETS?.[activeScreen.device]?.width || 390}
                  onChange={(e) => onUpdateScreen?.(activeScreen.id, (s) => ({ ...s, width: Number(e.target.value) || 390 }))}
                />
              </div>
              <div className="wf-field">
                <span className="wf-field-label">Height</span>
                <input
                  className="wf-input"
                  type="number"
                  value={activeScreen.height || DEVICE_PRESETS?.[activeScreen.device]?.height || 844}
                  onChange={(e) => onUpdateScreen?.(activeScreen.id, (s) => ({ ...s, height: Number(e.target.value) || 844 }))}
                />
              </div>
            </div>
            <TokenBoundInput
              label="Background"
              value={activeScreen.root?.style?.background ?? activeScreen.tree?.style?.background ?? activeScreen.background ?? ''}
              placeholder="#ffffff"
              tokenKeys={tokenKeys}
              filterPrefix="color"
              onChange={(val) => onUpdateScreen?.(activeScreen.id, (s) => {
                const rootKey = s.root ? 'root' : (s.tree ? 'tree' : 'root')
                const existingRoot = s[rootKey] && typeof s[rootKey] === 'object' ? s[rootKey] : {}
                const nextStyle = existingRoot.style && typeof existingRoot.style === 'object'
                  ? { ...existingRoot.style }
                  : {}
                if (val) nextStyle.background = val
                else delete nextStyle.background
                const next = {
                  ...s,
                  [rootKey]: { ...existingRoot, style: nextStyle },
                }
                delete next.background
                return next
              })}
            />
            <div style={{ marginTop: 6 }}>
              <button
                type="button"
                className="wf-btn wf-btn-sm wf-btn-danger"
                onClick={() => onDeleteScreen?.(activeScreen.id)}
              >
                Delete Screen
              </button>
            </div>
          </div>
        ) : null}

        {/* Selected Node General Section */}
        {selectedNode ? (
          <div className="wf-section">
            <div className="wf-section-title">Node</div>
            <div className="wf-field">
              <span className="wf-field-label">Name</span>
              <input
                className="wf-input"
                value={selectedNode.name || ''}
                onChange={(e) => updateField('name', e.target.value)}
              />
            </div>

            {selectedNode.type === 'text' ? (
              <div className="wf-field">
                <span className="wf-field-label">Text</span>
                <textarea
                  className="wf-textarea"
                  value={selectedNode.text ?? ''}
                  onChange={(e) => updateField('text', e.target.value)}
                />
              </div>
            ) : null}

            {selectedNode.type === 'icon' ? (
              <div className="wf-field">
                <span className="wf-field-label">Icon</span>
                <select
                  className="wf-select"
                  value={selectedNode.icon || 'star'}
                  onChange={(e) => updateField('icon', e.target.value)}
                >
                  {ICON_NAMES.map((icon) => (
                    <option key={icon} value={icon}>{icon}</option>
                  ))}
                </select>
              </div>
            ) : null}

            {selectedNode.type === 'image' ? (
              <div className="wf-field">
                <span className="wf-field-label">Image URL</span>
                <input
                  className="wf-input"
                  placeholder="https://... or data:..."
                  value={selectedNode.src || ''}
                  onChange={(e) => updateField('src', e.target.value)}
                />
              </div>
            ) : null}

            <div className="wf-field-row" style={{ alignItems: 'center' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11.5, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={Boolean(selectedNode.hidden)}
                  onChange={(e) => updateField('hidden', e.target.checked)}
                />
                Hidden
              </label>
            </div>

            <div className="wf-field">
              <span className="wf-field-label">Navigate To (goto)</span>
              <select
                className="wf-select"
                value={selectedNode.goto || ''}
                onChange={(e) => updateField('goto', e.target.value || undefined)}
              >
                <option value="">None</option>
                {screens.map((s) => (
                  <option key={s.id} value={s.id}>{s.name || s.id}</option>
                ))}
              </select>
            </div>
          </div>
        ) : null}

        {/* Instance Controls (Figma-style!) */}
        {isInstance ? (
          <div className="wf-section">
            <div className="wf-section-title">Instance</div>

            <div className="wf-field">
              <span className="wf-field-label">Swap Component</span>
              <select
                className="wf-select"
                value={selectedNode.componentId || ''}
                onChange={(e) => handleSwapInstance(e.target.value)}
              >
                {components.map((c) => (
                  <option key={c.id} value={c.id}>{c.name || c.id}</option>
                ))}
              </select>
            </div>

            {Object.keys(instanceAxes).length > 0 ? (
              <div style={{ marginTop: 8 }}>
                <div className="wf-field-label" style={{ marginBottom: 4, fontWeight: 600 }}>Variant Props</div>
                {Object.entries(instanceAxes).map(([axis, values]) => (
                  <div key={axis} className="wf-field">
                    <span className="wf-field-label">{axis}</span>
                    <select
                      className="wf-select"
                      value={selectedNode.variant?.[axis] ?? selectedNode.props?.[axis] ?? values[0] ?? ''}
                      onChange={(e) => {
                        const val = e.target.value
                        onUpdateNode?.(selection, selectedNode.id, (n) => ({
                          ...n,
                          variant: { ...(n.variant || n.props || {}), [axis]: val },
                        }))
                      }}
                    >
                      {(Array.isArray(values) ? values : [values]).map((opt) => (
                        <option key={String(opt)} value={String(opt)}>{String(opt)}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            ) : null}

            {/* Overrides editor */}
            <div style={{ marginTop: 10 }}>
              <div className="wf-field-label" style={{ marginBottom: 4, fontWeight: 600 }}>Overrides</div>
              <select
                className="wf-select"
                style={{ width: '100%', marginBottom: 6 }}
                value={overrideTargetKey}
                onChange={(e) => setOverrideTargetKey(e.target.value)}
              >
                <option value="">Select child to override…</option>
                {instanceChildrenList.map((child) => (
                  <option key={child.key} value={child.key}>
                    {child.key} ({child.type})
                  </option>
                ))}
              </select>

              {overrideTargetKey ? (
                <div className="wf-override-card">
                  <div className="wf-field">
                    <span className="wf-field-label">Override Text</span>
                    <input
                      className="wf-input"
                      value={activeOverrideObj?.text ?? ''}
                      placeholder="(inherit)"
                      onChange={(e) => updateOverride(overrideTargetKey, { text: e.target.value })}
                    />
                  </div>
                  <div className="wf-field-row">
                    <TokenBoundInput
                      label="Fill"
                      value={activeOverrideObj?.style?.background ?? ''}
                      tokenKeys={tokenKeys}
                      filterPrefix="color"
                      onChange={(v) => updateOverrideStyle(overrideTargetKey, 'background', v)}
                    />
                    <TokenBoundInput
                      label="Color"
                      value={activeOverrideObj?.style?.color ?? ''}
                      tokenKeys={tokenKeys}
                      filterPrefix="color"
                      onChange={(v) => updateOverrideStyle(overrideTargetKey, 'color', v)}
                    />
                  </div>
                  <div className="wf-field-row" style={{ alignItems: 'center' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11 }}>
                      <input
                        type="checkbox"
                        checked={Boolean(activeOverrideObj?.hidden)}
                        onChange={(e) => updateOverride(overrideTargetKey, { hidden: e.target.checked || undefined })}
                      />
                      Hidden
                    </label>
                  </div>
                  {Object.keys(nestedOverrideAxes).length > 0 ? (
                    <div style={{ marginTop: 4 }}>
                      <div className="wf-field-label" style={{ marginBottom: 4, fontWeight: 600 }}>Nested Variant</div>
                      {Object.entries(nestedOverrideAxes).map(([axis, values]) => {
                        const curVariant = activeOverrideObj?.variant && typeof activeOverrideObj.variant === 'object' && !Array.isArray(activeOverrideObj.variant)
                          ? activeOverrideObj.variant
                          : {}
                        return (
                          <div key={axis} className="wf-field">
                            <span className="wf-field-label">{axis}</span>
                            <select
                              className="wf-select"
                              value={curVariant[axis] ?? ''}
                              onChange={(e) => updateOverrideVariant(overrideTargetKey, axis, e.target.value)}
                            >
                              <option value="">(inherit)</option>
                              {(Array.isArray(values) ? values : [values]).map((opt) => (
                                <option key={String(opt)} value={String(opt)}>{String(opt)}</option>
                              ))}
                            </select>
                          </div>
                        )
                      })}
                    </div>
                  ) : null}
                </div>
              ) : null}

              {Object.keys(currentOverrides).length > 0 ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                  {Object.keys(currentOverrides).map((key) => (
                    <button
                      key={key}
                      type="button"
                      className={`wf-chip ${overrideTargetKey === key ? 'wf-chip-component' : ''}`}
                      style={{ cursor: 'pointer' }}
                      onClick={() => setOverrideTargetKey(key)}
                    >
                      {key}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            {/* Slot Children editor */}
            {instanceSlots.length > 0 ? (
              <div style={{ marginTop: 10 }}>
                <div className="wf-field-label" style={{ marginBottom: 4, fontWeight: 600 }}>Slots</div>
                <div className="wf-field-row" style={{ marginBottom: 6 }}>
                  <select
                    className="wf-select"
                    value={slotChildType}
                    onChange={(e) => setSlotChildType(e.target.value)}
                  >
                    <option value="text">text</option>
                    <option value="rect">rect</option>
                    <option value="icon">icon</option>
                    <option value="stack">stack</option>
                    {components.length > 0 ? <option value="instance">instance</option> : null}
                  </select>
                  {slotChildType === 'instance' ? (
                    <select
                      className="wf-select"
                      value={slotChildCompId || components[0]?.id || ''}
                      onChange={(e) => setSlotChildCompId(e.target.value)}
                    >
                      {components.map((c) => (
                        <option key={c.id} value={c.id}>{c.name || c.id}</option>
                      ))}
                    </select>
                  ) : <span />}
                </div>

                {instanceSlots.map((slotName) => {
                  const slotItems = Array.isArray(selectedNode.slotChildren?.[slotName])
                    ? selectedNode.slotChildren[slotName]
                    : []
                  return (
                    <div key={slotName} className="wf-slot-card">
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                        <span style={{ fontWeight: 600, fontSize: 11, color: 'var(--wf-component)' }}>◇ {slotName}</span>
                        <button
                          type="button"
                          className="wf-btn wf-btn-sm"
                          onClick={() => handleAddSlotChild(slotName)}
                        >
                          + {slotChildType}
                        </button>
                      </div>
                      {slotItems.length === 0 ? (
                        <div style={{ fontSize: 10.5, color: 'var(--wf-text-faint)' }}>Empty slot</div>
                      ) : slotItems.map((child) => (
                        <div key={child.id} className="wf-slot-child-row">
                          <span>{child.type === 'instance' ? `◆ ${child.componentId}` : (child.text || child.name || child.type)}</span>
                          <button
                            type="button"
                            className="wf-btn wf-btn-sm wf-btn-danger"
                            onClick={() => handleRemoveSlotChild(slotName, child.id)}
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )
                })}
              </div>
            ) : null}
          </div>
        ) : null}

        {/* Layout & Style Controls */}
        {selectedNode ? (
          <div className="wf-section">
            <div className="wf-section-title">Layout & Style</div>
            {['frame', 'stack', 'slot'].includes(selectedNode.type || 'frame') ? (
              <>
                <div className="wf-field-row">
                  <div className="wf-field">
                    <span className="wf-field-label">Direction</span>
                    <select
                      className="wf-select"
                      value={selectedNode.direction || nodeStyle.direction || 'column'}
                      onChange={(e) => updateLayoutField('direction', e.target.value)}
                    >
                      <option value="column">column</option>
                      <option value="row">row</option>
                    </select>
                  </div>
                  <TokenBoundInput
                    label="Gap"
                    value={selectedNode.gap ?? nodeStyle.gap}
                    placeholder="$space.sm"
                    tokenKeys={tokenKeys}
                    filterPrefix="space"
                    onChange={(v) => updateLayoutField('gap', v)}
                  />
                </div>
                <div className="wf-field-row">
                  <div className="wf-field">
                    <span className="wf-field-label">Align</span>
                    <select
                      className="wf-select"
                      value={selectedNode.align || nodeStyle.align || ''}
                      onChange={(e) => updateLayoutField('align', e.target.value)}
                    >
                      <option value="">default</option>
                      <option value="start">start</option>
                      <option value="center">center</option>
                      <option value="end">end</option>
                      <option value="stretch">stretch</option>
                    </select>
                  </div>
                  <div className="wf-field">
                    <span className="wf-field-label">Justify</span>
                    <select
                      className="wf-select"
                      value={selectedNode.justify || nodeStyle.justify || ''}
                      onChange={(e) => updateLayoutField('justify', e.target.value)}
                    >
                      <option value="">default</option>
                      <option value="start">start</option>
                      <option value="center">center</option>
                      <option value="end">end</option>
                      <option value="space-between">space-between</option>
                    </select>
                  </div>
                </div>
                <TokenBoundInput
                  label="Padding"
                  value={selectedNode.padding ?? nodeStyle.padding}
                  placeholder="$space.md"
                  tokenKeys={tokenKeys}
                  filterPrefix="space"
                  onChange={(v) => updateLayoutField('padding', v)}
                />
              </>
            ) : null}

            <div className="wf-field-row">
              <TokenBoundInput
                label="Width"
                value={selectedNode.width ?? nodeStyle.width}
                placeholder="fill / 200"
                tokenKeys={tokenKeys}
                filterPrefix="size"
                onChange={(v) => updateLayoutField('width', v)}
              />
              <TokenBoundInput
                label="Height"
                value={selectedNode.height ?? nodeStyle.height}
                placeholder="hug / 48"
                tokenKeys={tokenKeys}
                filterPrefix="size"
                onChange={(v) => updateLayoutField('height', v)}
              />
            </div>

            <div className="wf-field-row">
              <TokenBoundInput
                label="Background"
                value={nodeStyle.background ?? nodeStyle.fill}
                placeholder="$color.bg.surface"
                tokenKeys={tokenKeys}
                filterPrefix="color"
                onChange={(v) => updateStyle('background', v)}
              />
              <TokenBoundInput
                label="Color"
                value={nodeStyle.color}
                placeholder="$color.text.primary"
                tokenKeys={tokenKeys}
                filterPrefix="color"
                onChange={(v) => updateStyle('color', v)}
              />
            </div>

            <div className="wf-field-row">
              <TokenBoundInput
                label="Border"
                value={nodeStyle.border ?? nodeStyle.stroke}
                placeholder="1px solid $color.border"
                tokenKeys={tokenKeys}
                filterPrefix="color"
                onChange={(v) => updateStyle('border', v)}
              />
              <TokenBoundInput
                label="Radius"
                value={nodeStyle.borderRadius ?? nodeStyle.radius}
                placeholder="$radius.md"
                tokenKeys={tokenKeys}
                filterPrefix="radius"
                onChange={(v) => updateStyle('borderRadius', v)}
              />
            </div>

            <div className="wf-field-row">
              <TokenBoundInput
                label="Font Size"
                value={nodeStyle.fontSize}
                placeholder="14"
                tokenKeys={tokenKeys}
                filterPrefix="font"
                onChange={(v) => updateStyle('fontSize', v)}
              />
              <div className="wf-field">
                <span className="wf-field-label">Font Weight</span>
                <select
                  className="wf-select"
                  value={nodeStyle.fontWeight || ''}
                  onChange={(e) => updateStyle('fontWeight', e.target.value)}
                >
                  <option value="">inherit</option>
                  <option value="400">400</option>
                  <option value="500">500</option>
                  <option value="600">600</option>
                  <option value="700">700</option>
                </select>
              </div>
            </div>
          </div>
        ) : null}

        {/* Quick Add & Remove */}
        {canAddChildren ? (
          <div className="wf-section">
            <div className="wf-section-title">Quick Add</div>
            <div className="wf-quick-add">
              {['stack', 'text', 'rect', 'image', 'icon'].filter((t) => knownNodeTypes.includes(t) || ['stack', 'text', 'rect', 'image', 'icon'].includes(t)).map((type) => (
                <button
                  key={type}
                  type="button"
                  className="wf-btn wf-btn-sm"
                  onClick={() => onAddChild?.(selection, selectedNode.id, makeQuickNode(type))}
                >
                  + {type}
                </button>
              ))}
              {components.length > 0 ? (
                <button
                  type="button"
                  className="wf-btn wf-btn-sm"
                  style={{ color: 'var(--wf-component)' }}
                  onClick={() => onAddChild?.(selection, selectedNode.id, makeQuickNode('instance', components[0]))}
                >
                  + instance
                </button>
              ) : null}
            </div>
          </div>
        ) : null}

        {selectedNode && selectedNode.id !== rootNode?.id ? (
          <div className="wf-section">
            <button
              type="button"
              className="wf-btn wf-btn-sm wf-btn-danger"
              onClick={() => onDeleteNode?.(selection, selectedNode.id)}
            >
              Delete Node
            </button>
          </div>
        ) : null}
      </div>
    </aside>
  )
}
