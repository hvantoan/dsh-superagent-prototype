/**
 * Interactive sandboxed Preview overlay for vt-wireframe v2.
 * Uses sandbox="allow-scripts" strictly isolated from the host origin.
 */
import React from 'react'
import * as core from '../core/index.js'
import { getPreviewUrl } from './api.js'

function createNonce() {
  try {
    const bytes = new Uint8Array(16)
    crypto.getRandomValues(bytes)
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
  } catch {
    return `${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`
  }
}

function getDimensions(screen) {
  const presetKey = screen?.device || screen?.preset || 'mobile'
  const preset = core.DEVICE_PRESETS?.[presetKey] || { width: 390, height: 844 }
  return {
    width: Number(screen?.width || preset.width) || 390,
    height: Number(screen?.height || preset.height) || 844,
  }
}

export function PreviewOverlay({
  project,
  initialScreenId,
  theme = 'default',
  onClose,
}) {
  const screens = Array.isArray(project?.screens) ? project.screens : []
  const [activeScreenId, setActiveScreenId] = React.useState(
    () => initialScreenId || screens[0]?.id || ''
  )
  const [nonce, setNonce] = React.useState(() => createNonce())
  const [activeOverlays, setActiveOverlays] = React.useState([])
  const [previewTheme, setPreviewTheme] = React.useState(theme)
  const iframeRef = React.useRef(null)

  React.useEffect(() => {
    setPreviewTheme(theme)
  }, [theme])

  React.useEffect(() => {
    if (initialScreenId && screens.some((s) => s.id === initialScreenId)) {
      setActiveScreenId(initialScreenId)
      setActiveOverlays([])
      setNonce(createNonce())
    }
  }, [initialScreenId])

  const selectScreen = React.useCallback((screenId) => {
    if (!screens.some((s) => s.id === screenId)) return
    setActiveScreenId(screenId)
    setActiveOverlays([])
    setNonce(createNonce())
  }, [screens])

  React.useEffect(() => {
    const onMessage = (event) => {
      if (event.source !== iframeRef.current?.contentWindow) return
      const data = event.data
      if (!data || typeof data !== 'object') return
      if (data.source !== 'vt-wireframe-preview') return
      if (data.nonce !== nonce) return
      if (data.type === 'overlay') {
        setActiveOverlays(Array.isArray(data.openOverlays) ? data.openOverlays.filter((id) => typeof id === 'string') : [])
        return
      }
      if (data.type === 'state_change') {
        if (typeof data.theme === 'string' && project?.tokens?.themes?.[data.theme]) {
          setPreviewTheme(data.theme)
        }
        if (Array.isArray(data.overlays)) {
          setActiveOverlays(data.overlays.filter((id) => typeof id === 'string'))
        }
        return
      }
      if (data.type !== 'goto') return
      const targetId = data.screenId
      if (typeof targetId !== 'string') return
      if (!screens.some((s) => s.id === targetId)) return
      selectScreen(targetId)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [nonce, screens, selectScreen, project?.tokens?.themes])

  const activeScreen = screens.find((s) => s.id === activeScreenId) || screens[0] || null
  const dims = getDimensions(activeScreen)

  const compiledHtml = React.useMemo(() => {
    if (!project || !activeScreen) return ''
    if (typeof core.compileScreenHtml === 'function') {
      try {
        const themedProject = project.tokens?.themes
          ? { ...project, tokens: { ...project.tokens, activeTheme: previewTheme } }
          : project
        return core.compileScreenHtml(themedProject, activeScreen.id, {
          previewBridge: true,
          nonce,
        })
      } catch {
        return ''
      }
    }
    return ''
  }, [project, activeScreen?.id, project?.updatedAt, project?.tokens, project?.screens, project?.components, nonce, previewTheme])

  const fallbackUrl = React.useMemo(() => {
    if (compiledHtml || !project?.id || !activeScreen?.id) return ''
    return getPreviewUrl(project.id, { screenId: activeScreen.id, nonce })
  }, [compiledHtml, project?.id, activeScreen?.id, nonce])

  return (
    <div className="wf-preview-overlay">
      <div className="wf-preview-bar">
        <span style={{ fontWeight: 700, fontSize: 12, marginRight: 4 }}>Preview</span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, flex: '1 1 auto', minWidth: 0 }}>
          {screens.map((screen) => (
            <button
              key={screen.id}
              type="button"
              className={`wf-preview-pill ${screen.id === activeScreen?.id ? 'is-active' : ''}`}
              onClick={() => selectScreen(screen.id)}
            >
              {screen.name || screen.id}
            </button>
          ))}
        </div>
        {activeOverlays.length > 0 ? (
          <span style={{ fontFamily: 'var(--wf-mono)', fontSize: 11, color: '#93c5fd' }}>
            overlay: {activeOverlays.join(', ')}
          </span>
        ) : null}
        {project?.tokens?.themes && Object.keys(project.tokens.themes).length > 1 ? (
          <select
            aria-label="Preview theme"
            value={previewTheme}
            onChange={(e) => { setPreviewTheme(e.target.value); setNonce(createNonce()) }}
            style={{ background: '#1f2937', color: '#f9fafb', border: '1px solid #374151', borderRadius: 4, fontSize: 11, padding: '3px 6px' }}
          >
            {Object.keys(project.tokens.themes).map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        ) : null}
        {activeScreen ? (
          <span style={{ fontFamily: 'var(--wf-mono)', fontSize: 11, color: '#9ca3af' }}>
            {dims.width}×{dims.height}
          </span>
        ) : null}
        <button
          type="button"
          className="wf-btn wf-btn-sm"
          style={{ background: '#374151', borderColor: '#4b5563', color: '#f9fafb' }}
          onClick={onClose}
        >
          Back to Canvas
        </button>
      </div>

      <div className="wf-preview-stage">
        {!activeScreen ? (
          <div style={{ color: '#9ca3af', fontSize: 13 }}>No screens available to preview.</div>
        ) : (
          <div className="wf-preview-frame-shell" style={{ width: dims.width, height: dims.height }}>
            <iframe
              key={`${activeScreen.id}:${nonce}`}
              ref={iframeRef}
              title={`Preview: ${activeScreen.name || activeScreen.id}`}
              className="wf-preview-iframe"
              sandbox="allow-scripts"
              srcDoc={compiledHtml || undefined}
              src={compiledHtml ? undefined : fallbackUrl}
              style={{ width: dims.width, height: dims.height }}
            />
          </div>
        )}
      </div>
    </div>
  )
}
