/**
 * Custom React Flow node components for Artboards (screens) and ComponentSets.
 */
import React from 'react'
import { Handle, Position } from '@xyflow/react'
import { DEVICE_PRESETS, collectSlots } from '../core/index.js'
import { SceneRenderer } from './SceneRenderer.jsx'

function getScreenDimensions(screen) {
  const presetKey = screen?.device || screen?.preset || 'mobile'
  const preset = DEVICE_PRESETS?.[presetKey] || { width: 390, height: 844 }
  const width = Number(screen?.width || preset.width) || 390
  const height = Number(screen?.height || preset.height) || 844
  return { width, height }
}

function SkeletonArtboard({ width, height, screenName }) {
  return (
    <div className="wf-skeleton-wrap" style={{ width, height }}>
      <div className="wf-skeleton-badge">
        <span>Generating {screenName || 'screen'}…</span>
      </div>
      <div className="wf-skeleton-bar" style={{ height: 42, width: '100%' }} />
      <div className="wf-skeleton-bar" style={{ height: 120, width: '100%' }} />
      <div style={{ display: 'flex', gap: 10 }}>
        <div className="wf-skeleton-bar" style={{ height: 76, flex: 1 }} />
        <div className="wf-skeleton-bar" style={{ height: 76, flex: 1 }} />
      </div>
      <div className="wf-skeleton-bar" style={{ height: 18, width: '65%' }} />
      <div className="wf-skeleton-bar" style={{ height: 14, width: '92%' }} />
      <div className="wf-skeleton-bar" style={{ height: 14, width: '80%' }} />
      <div className="wf-skeleton-bar" style={{ height: 40, width: '48%', marginTop: 8 }} />
      <div className="wf-skeleton-bar" style={{ height: 84, width: '100%', marginTop: 'auto' }} />
    </div>
  )
}

export const ArtboardNode = React.memo(function ArtboardNode({ data }) {
  const { screen, project, theme, selection, onSelectNode, onPreviewScreen } = data
  if (!screen) return null

  const { width, height } = getScreenDimensions(screen)
  const isSelected = Boolean(selection?.ownerKind === 'screen' && selection?.ownerId === screen.id)
  const isGenerating = screen.status === 'generating'
  const root = screen.root || screen.tree || null

  const handleSelectScreen = (event) => {
    event.stopPropagation()
    onSelectNode?.({
      ownerKind: 'screen',
      ownerId: screen.id,
      variantId: null,
      nodeId: root?.id || screen.id,
      instancePath: '',
    })
  }

  return (
    <div
      className={`wf-artboard ${isSelected ? 'is-selected' : ''}`}
      style={{ width }}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="wf-handle"
        style={{ top: 64 }}
      />
      <div className="wf-artboard-header wf-drag-handle" onClick={handleSelectScreen}>
        <div className="wf-artboard-title">
          <span className="wf-artboard-name">{screen.name || screen.id}</span>
          <span className="wf-artboard-size">{width}×{height}</span>
          {isGenerating ? (
            <span className="wf-chip wf-chip-accent">generating</span>
          ) : null}
        </div>
        <div className="wf-toolbar-group">
          <button
            type="button"
            className="wf-btn wf-btn-sm nodrag"
            title="Interactive Preview"
            onClick={(event) => {
              event.stopPropagation()
              onPreviewScreen?.(screen.id)
            }}
          >
            Preview
          </button>
        </div>
      </div>

      <div
        className="wf-artboard-body"
        style={{
          width,
          height,
          background: root?.style?.background || screen.background || '#ffffff',
        }}
        onClick={handleSelectScreen}
      >
        {isGenerating ? (
          <SkeletonArtboard width={width} height={height} screenName={screen.name || screen.id} />
        ) : (
          <SceneRenderer
            root={root}
            project={project}
            theme={theme}
            selection={selection}
            ownerKind="screen"
            ownerId={screen.id}
            onSelectNode={onSelectNode}
          />
        )}
      </div>

      <Handle
        type="source"
        position={Position.Right}
        className="wf-handle"
        style={{ top: 64 }}
      />
    </div>
  )
})

function getComponentVariants(componentSet) {
  if (!componentSet) return []
  if (Array.isArray(componentSet.variants) && componentSet.variants.length > 0) {
    return componentSet.variants
  }
  if (componentSet.root) {
    return [{ id: 'default', props: {}, root: componentSet.root }]
  }
  return []
}

function formatVariantLabel(variant, idx) {
  if (variant?.label) return variant.label
  if (variant?.name) return variant.name
  const props = variant?.props
  if (props && typeof props === 'object' && Object.keys(props).length > 0) {
    return Object.entries(props).map(([k, v]) => `${k}=${v}`).join(' · ')
  }
  return variant?.id || `variant-${idx + 1}`
}

function collectSlotNames(componentSet) {
  return collectSlots(componentSet).map((s) => (typeof s === 'string' ? s : s.name))
}

function summarizeAxes(componentSet) {
  const axes = componentSet?.axes || componentSet?.variantAxes || componentSet?.properties
  if (axes && typeof axes === 'object' && !Array.isArray(axes)) {
    return Object.entries(axes).map(([k, vals]) => {
      const count = Array.isArray(vals) ? vals.length : 1
      return `${k} (${count})`
    })
  }
  const map = new Map()
  for (const v of getComponentVariants(componentSet)) {
    if (v?.props && typeof v.props === 'object') {
      for (const [k, val] of Object.entries(v.props)) {
        if (!map.has(k)) map.set(k, new Set())
        map.get(k).add(String(val))
      }
    }
  }
  return Array.from(map.entries()).map(([k, set]) => `${k} (${set.size})`)
}

export const ComponentSetNode = React.memo(function ComponentSetNode({ data }) {
  const { componentSet, project, theme, selection, onSelectNode } = data
  if (!componentSet) return null

  const variants = getComponentVariants(componentSet)
  const axesSummary = summarizeAxes(componentSet)
  const slotNames = collectSlotNames(componentSet)
  const isSetSelected = Boolean(selection?.ownerKind === 'componentSet' && selection?.ownerId === componentSet.id)

  const handleSelectSet = (event) => {
    event.stopPropagation()
    const firstVariant = variants[0]
    onSelectNode?.({
      ownerKind: 'componentSet',
      ownerId: componentSet.id,
      variantId: firstVariant?.id || null,
      nodeId: firstVariant?.root?.id || componentSet.id,
      instancePath: '',
    })
  }

  return (
    <div className={`wf-compset ${isSetSelected ? 'is-selected' : ''}`}>
      <div className="wf-compset-header wf-drag-handle" onClick={handleSelectSet}>
        <div className="wf-artboard-title">
          <span className="wf-chip wf-chip-component">◆ ComponentSet</span>
          <span className="wf-compset-name">{componentSet.name || componentSet.id}</span>
        </div>
        <div className="wf-asset-meta">
          {axesSummary.map((label) => (
            <span key={label} className="wf-chip">{label}</span>
          ))}
          {slotNames.map((slot) => (
            <span key={slot} className="wf-chip wf-chip-component">slot: {slot}</span>
          ))}
        </div>
      </div>

      <div className="wf-compset-body">
        {variants.length === 0 ? (
          <div style={{ color: '#9ca3af', fontSize: 12 }}>No variants defined</div>
        ) : (
          <div className="wf-variant-grid">
            {variants.map((variant, idx) => {
              const vId = variant.id || `variant-${idx}`
              const isVarSelected = isSetSelected && selection?.variantId === vId
              return (
                <div
                  key={vId}
                  className={`wf-variant-cell ${isVarSelected ? 'is-selected' : ''}`}
                  onClick={(event) => {
                    event.stopPropagation()
                    onSelectNode?.({
                      ownerKind: 'componentSet',
                      ownerId: componentSet.id,
                      variantId: vId,
                      nodeId: variant.root?.id || vId,
                      instancePath: '',
                    })
                  }}
                >
                  <span className="wf-variant-label">{formatVariantLabel(variant, idx)}</span>
                  <div style={{ minWidth: 64, minHeight: 28 }}>
                    <SceneRenderer
                      root={variant.root}
                      project={project}
                      theme={theme}
                      selection={selection}
                      ownerKind="componentSet"
                      ownerId={componentSet.id}
                      variantId={vId}
                      onSelectNode={onSelectNode}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
})

export const nodeTypes = {
  artboard: ArtboardNode,
  componentSet: ComponentSetNode,
}
