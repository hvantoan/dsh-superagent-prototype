/**
 * Live sidebar browser pane backed by agent-browser's WebSocket stream.
 * Reads defaults (theme, viewport, quickUrls, streamMaxFps) from Host `/config`
 * and updates live on `dsh:browser-config-updated`.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { keyboardMessages, mouseMessage, pointerPosition, wheelMessage, insertTextMessage } from './input.js'
import { EN } from './locales.js'
import { BrowserToolbar, VIEWPORT_PRESETS } from './BrowserToolbar.jsx'
import { CanvasIcon } from './canvas-icons.jsx'

const API = '/agent-browser-sidebar/api'
const CONFIG_API = '/agent-browser-sidebar/config'
const CONTROL = '/agent-browser-sidebar/control'
const STREAM = '/agent-browser-sidebar/stream'
const MAX_CONSOLE_ENTRIES = 100
const MIN_VIEWPORT = { width: 240, height: 240 }
const MAX_VIEWPORT = { width: 3840, height: 2400 }
const DEFAULT_QUICK_URLS = ['localhost:3000', 'localhost:5173', 'localhost:8080']

function isLocalUrl(rawUrl) {
  if (typeof rawUrl !== 'string' || !rawUrl) return false
  try {
    const parsed = new URL(rawUrl)
    const host = parsed.hostname.toLowerCase()
    return host === 'localhost' || host === '127.0.0.1' || host === '::1'
  } catch {
    return false
  }
}

function faviconUrlOf(rawUrl) {
  if (typeof rawUrl !== 'string' || !rawUrl) return ''
  try {
    const parsed = new URL(rawUrl)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return ''
    if (isLocalUrl(rawUrl)) return ''
    return `${parsed.origin}/favicon.ico`
  } catch {
    return ''
  }
}

function TabIcon({ url }) {
  const [failed, setFailed] = useState(false)
  const src = faviconUrlOf(url)
  useEffect(() => { setFailed(false) }, [src])
  if (!src || failed) {
    return (
      <span className="abs-tab-icon">
        <CanvasIcon name={isLocalUrl(url) ? 'local' : 'globe'} size={13} />
      </span>
    )
  }
  return (
    <span className="abs-tab-icon">
      <img src={src} alt="" width="13" height="13" loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} />
    </span>
  )
}

function shortSessionLabel(sid) {
  if (typeof sid !== 'string' || !sid) return ''
  const cleaned = sid.replace(/^session[-_]/i, '')
  return cleaned.length > 8 ? cleaned.slice(-6) : cleaned
}

function readInitialUrl(tab) {
  const url = tab?.params?.url
  return typeof url === 'string' ? url : ''
}

function parseViewportDraft(widthDraft, heightDraft) {
  if (!/^\d+$/.test(widthDraft.trim()) || !/^\d+$/.test(heightDraft.trim())) return undefined
  const width = Number(widthDraft)
  const height = Number(heightDraft)
  if (width < MIN_VIEWPORT.width || width > MAX_VIEWPORT.width || height < MIN_VIEWPORT.height || height > MAX_VIEWPORT.height) return undefined
  return { width, height }
}

function errorText(error) {
  return error instanceof Error ? error.message : String(error)
}

async function requestJson(url, options) {
  const response = await fetch(url, options)
  const payload = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(typeof payload?.error === 'string' ? payload.error : `HTTP ${response.status}`)
  return payload
}

function tabLabel(item, fallback) {
  const title = typeof item?.title === 'string' ? item.title.trim() : ''
  if (title) return title
  const raw = typeof item?.url === 'string' ? item.url.trim() : ''
  if (!raw || raw === 'about:blank') return fallback
  try {
    const parsed = new URL(raw)
    return parsed.pathname && parsed.pathname !== '/' ? `${parsed.host}${parsed.pathname}` : parsed.host || raw
  } catch {
    return raw
  }
}

function apiUrl(sessionId, tabId) {
  const search = new URLSearchParams({ session: sessionId, tab: tabId })
  return `${API}?${search}`
}

export function BrowserPane({ sessionId, t: translate, useTabInfo, canOpenSettings, onOpenSettings }) {
  const { tab } = useTabInfo()
  const tabId = tab.contentId
  const t = translate || ((key) => EN[key] || key)
  const initialUrl = readInitialUrl(tab)
  const navigationRevision = tab.navigation?.revision

  const [address, setAddress] = useState(initialUrl)
  const [opened, setOpened] = useState(false)
  const [busy, setBusy] = useState(false)
  const [sizing, setSizing] = useState(false)
  const [live, setLive] = useState(false)
  const [hasFrame, setHasFrame] = useState(false)
  const [error, setError] = useState(undefined)
  const [viewport, setViewport] = useState({ width: 1280, height: 800 })
  const [widthDraft, setWidthDraft] = useState('1280')
  const [heightDraft, setHeightDraft] = useState('800')
  const [popoverOpen, setPopoverOpen] = useState(false)
  const [theme, setTheme] = useState('auto')
  const [quickUrls, setQuickUrls] = useState(DEFAULT_QUICK_URLS)
  const [streamMaxFps, setStreamMaxFps] = useState(12)
  const [control, setControl] = useState({ mode: 'idle', action: null })
  const [consoleOpen, setConsoleOpen] = useState(false)
  const [consoleLogs, setConsoleLogs] = useState([])
  const [tabs, setTabs] = useState([])
  const [showAllTabs, setShowAllTabs] = useState(false)

  const wsRef = useRef(undefined)
  const maxFpsRef = useRef(12)
  const consoleIdRef = useRef(0)
  const canvasRef = useRef(undefined)
  const addressRef = useRef(undefined)
  const popoverRef = useRef(undefined)
  const triggerRef = useRef(undefined)
  const frameMetaRef = useRef(undefined)
  const openedRef = useRef(false)
  const mountedRef = useRef(false)
  const editingRef = useRef(false)
  const viewportEditingRef = useRef(false)
  const pendingViewportRef = useRef(undefined)
  const lastMoveRef = useRef(0)
  const reconnectRef = useRef(undefined)
  const reconnectAttemptsRef = useRef(0)

  useEffect(() => { maxFpsRef.current = streamMaxFps }, [streamMaxFps])

  const refreshTabs = useCallback(async () => {
    try {
      const payload = await requestJson(API, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ sessionId, tabId, action: 'tab_list' }),
      })
      if (Array.isArray(payload?.tabs)) {
        setTabs(payload.tabs)
      }
    } catch {
      // Keep current tab strip state.
    }
  }, [sessionId, tabId])

  const send = useCallback((message) => {
    const ws = wsRef.current
    if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(message))
  }, [])

  const applyHostConfig = useCallback((cfg) => {
    if (!cfg || typeof cfg !== 'object') return
    if (typeof cfg.theme === 'string') setTheme(cfg.theme)
    if (Array.isArray(cfg.quickUrls)) setQuickUrls(cfg.quickUrls)
    if (Number.isInteger(cfg.streamMaxFps) && cfg.streamMaxFps >= 1 && cfg.streamMaxFps <= 30) {
      setStreamMaxFps(cfg.streamMaxFps)
      maxFpsRef.current = cfg.streamMaxFps
      send({ type: 'config', pacing: 'ack', maxFps: cfg.streamMaxFps })
    }
    if (!openedRef.current && cfg.defaultViewport?.width && cfg.defaultViewport?.height) {
      setViewport({ width: cfg.defaultViewport.width, height: cfg.defaultViewport.height })
      setWidthDraft(String(cfg.defaultViewport.width))
      setHeightDraft(String(cfg.defaultViewport.height))
    }
  }, [send])

  useEffect(() => {
    const controller = new AbortController()
    requestJson(CONFIG_API, { cache: 'no-store', signal: controller.signal })
      .then((cfg) => { if (!controller.signal.aborted) applyHostConfig(cfg) })
      .catch(() => {})
    const onUpdated = (event) => applyHostConfig(event?.detail)
    window.addEventListener('dsh:browser-config-updated', onUpdated)
    return () => {
      controller.abort()
      window.removeEventListener('dsh:browser-config-updated', onUpdated)
    }
  }, [applyHostConfig])

  const syncViewport = useCallback((width, height) => {
    setViewport((prev) => (prev.width === width && prev.height === height ? prev : { width, height }))
    setWidthDraft((prev) => (prev === String(width) ? prev : String(width)))
    setHeightDraft((prev) => (prev === String(height) ? prev : String(height)))
  }, [])

  const closeSocket = useCallback(() => {
    clearTimeout(reconnectRef.current)
    reconnectRef.current = undefined
    const ws = wsRef.current
    wsRef.current = undefined
    if (ws) {
      ws.onclose = undefined
      ws.onmessage = undefined
      ws.close()
    }
    setLive(false)
  }, [])

  const connect = useCallback(() => {
    if (!mountedRef.current || !openedRef.current) return
    const existing = wsRef.current
    if (existing && (existing.readyState === WebSocket.CONNECTING || existing.readyState === WebSocket.OPEN)) return
    const url = new URL(STREAM, window.location.href)
    url.protocol = url.protocol === 'https:' ? 'wss:' : 'ws:'
    url.searchParams.set('session', sessionId)
    url.searchParams.set('tab', tabId)
    const ws = new WebSocket(url.href)
    wsRef.current = ws

    ws.onopen = () => {
      if (wsRef.current !== ws) return
      reconnectAttemptsRef.current = 0
      ws.send(JSON.stringify({ type: 'config', pacing: 'ack', maxFps: maxFpsRef.current }))
    }

    ws.onmessage = (event) => {
      if (wsRef.current !== ws) return
      let message
      try { message = JSON.parse(event.data) } catch { return }
      if (message.type === 'status') {
        setLive(message.connected !== false)
      } else if (message.type === 'tabs') {
        const list = Array.isArray(message.tabs)
          ? message.tabs.filter((item) => item && typeof item.tabId === 'string' && (!item.type || item.type === 'page'))
          : []
        setTabs((prev) => {
          const prevById = new Map(prev.map((p) => [p.tabId, p]))
          return list.map((item) => {
            const known = prevById.get(item.tabId)
            return {
              ...item,
              sessionId: item.sessionId ?? known?.sessionId ?? null,
              isCurrentSession: item.isCurrentSession ?? known?.isCurrentSession ?? false,
            }
          })
        })
        const active = list.find((item) => item.active)
        if (active && typeof active.url === 'string' && !editingRef.current) setAddress(active.url)
        void refreshTabs()
      } else if (message.type === 'url') {
        if (typeof message.url === 'string' && !editingRef.current) setAddress(message.url)
      } else if (message.type === 'console') {
        const rawLevel = String(message.level || message.kind || 'log').toLowerCase()
        const level = rawLevel === 'err' ? 'error' : (rawLevel === 'warning' ? 'warn' : rawLevel)
        const text = typeof message.text === 'string'
          ? message.text
          : (Array.isArray(message.args)
            ? message.args.map((arg) => (typeof arg === 'string' ? arg : JSON.stringify(arg))).join(' ')
            : JSON.stringify(message.message ?? message.data ?? message))
        if (text) {
          consoleIdRef.current += 1
          const entry = { id: consoleIdRef.current, level, text }
          setConsoleLogs((prev) => {
            const next = [...prev, entry]
            return next.length > MAX_CONSOLE_ENTRIES ? next.slice(next.length - MAX_CONSOLE_ENTRIES) : next
          })
        }
      } else if (message.type === 'frame') {
        const metadata = message.metadata
        frameMetaRef.current = metadata
        const width = metadata?.deviceWidth
        const height = metadata?.deviceHeight
        if (Number.isInteger(width) && width > 0 && Number.isInteger(height) && height > 0) {
          const pending = pendingViewportRef.current
          if (pending) {
            if (pending.width === width && pending.height === height) {
              pendingViewportRef.current = undefined
              syncViewport(width, height)
            }
          } else if (!viewportEditingRef.current) {
            syncViewport(width, height)
          }
        }
        const image = new Image()
        const finish = () => {
          if (wsRef.current === ws && ws.readyState === WebSocket.OPEN && typeof message.seq === 'number') {
            ws.send(JSON.stringify({ type: 'ack', seq: message.seq }))
          }
        }
        image.onload = () => {
          const canvas = canvasRef.current
          if (canvas && image.width > 0 && image.height > 0) {
            if (canvas.width !== image.width) canvas.width = image.width
            if (canvas.height !== image.height) canvas.height = image.height
            canvas.getContext('2d')?.drawImage(image, 0, 0)
            setHasFrame(true)
          }
          finish()
        }
        image.onerror = finish
        image.src = `data:image/jpeg;base64,${message.data}`
      }
    }

    ws.onclose = () => {
      if (wsRef.current !== ws) return
      wsRef.current = undefined
      setLive(false)
      if (!mountedRef.current || !openedRef.current) return
      const attempts = reconnectAttemptsRef.current
      if (attempts >= 3) { setError(t('stream.lost')); return }
      reconnectAttemptsRef.current = attempts + 1
      reconnectRef.current = setTimeout(connect, 800 * (attempts + 1))
    }
  }, [sessionId, tabId, t, syncViewport, refreshTabs])

  const perform = useCallback(async (action, value) => {
    setError(undefined)
    if (action === 'open') setBusy(true)
    if (action === 'viewport') setSizing(true)
    try {
      const body = { sessionId, tabId, action }
      if (action === 'open') body.url = value
      if (action === 'viewport') { body.width = value.width; body.height = value.height }
      const payload = await requestJson(API, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
      openedRef.current = true
      setOpened(true)
      if (action === 'open' && typeof payload?.url === 'string') setAddress(payload.url)
      if (Array.isArray(payload?.tabs)) setTabs(payload.tabs)
      if (action === 'viewport' && payload) {
        const next = { width: payload.width, height: payload.height }
        pendingViewportRef.current = next
        viewportEditingRef.current = false
        syncViewport(next.width, next.height)
      }
      reconnectAttemptsRef.current = 0
      connect()
    } catch (failure) {
      if (action === 'viewport') viewportEditingRef.current = false
      setError(errorText(failure))
    } finally {
      if (action === 'open') setBusy(false)
      if (action === 'viewport') setSizing(false)
    }
  }, [sessionId, tabId, connect, syncViewport])

  useEffect(() => {
    mountedRef.current = true
    if (initialUrl && !editingRef.current) setAddress(initialUrl)
    let cancelled = false
    ;(async () => {
      try {
        const status = await requestJson(apiUrl(sessionId, tabId))
        if (cancelled) return
        if (Array.isArray(status?.tabs)) setTabs(status.tabs)
        if (status?.opened) {
          openedRef.current = true
          setOpened(true)
          await requestJson(API, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ sessionId, tabId, action: 'activate' }),
          }).then((activated) => {
            if (!cancelled && Array.isArray(activated?.tabs)) setTabs(activated.tabs)
          }).catch(() => {})
          if (!cancelled) connect()
        } else if (initialUrl) {
          await perform('open', initialUrl)
        }
      } catch (failure) {
        if (!cancelled) setError(errorText(failure) || t('error.generic'))
      }
    })()
    return () => { cancelled = true; mountedRef.current = false; closeSocket() }
  }, [sessionId, tabId, initialUrl, navigationRevision])

  useEffect(() => {
    if (!popoverOpen) { viewportEditingRef.current = false; return undefined }
    const onPointerDown = (event) => {
      if (popoverRef.current?.contains(event.target) || triggerRef.current?.contains(event.target)) return
      setPopoverOpen(false)
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') { event.preventDefault(); setPopoverOpen(false); triggerRef.current?.focus() }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => { document.removeEventListener('pointerdown', onPointerDown); document.removeEventListener('keydown', onKeyDown) }
  }, [popoverOpen])

  const point = (event) => {
    const canvas = canvasRef.current
    return canvas ? pointerPosition(canvas.getBoundingClientRect(), frameMetaRef.current, event.clientX, event.clientY) : undefined
  }

  const setControlMode = useCallback(async (mode) => {
    try {
      const payload = await requestJson(CONTROL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ sessionId, mode }) })
      setControl(payload && typeof payload.mode === 'string' ? payload : { mode, action: null })
    } catch { /* retry next poll */ }
  }, [sessionId])

  useEffect(() => {
    if (!opened) { setControl({ mode: 'idle', action: null }); setTabs([]); return undefined }
    let cancelled = false
    const poll = async () => {
      try {
        const payload = await requestJson(`${CONTROL}?${new URLSearchParams({ session: sessionId })}`, { cache: 'no-store' })
        if (!cancelled && payload && typeof payload.mode === 'string') {
          setControl((prev) => (prev.mode === payload.mode && prev.action === (payload.action ?? null) ? prev : { mode: payload.mode, action: payload.action ?? null }))
        }
      } catch { /* retry */ }
    }
    void poll()
    const timer = window.setInterval(() => { void poll() }, 1000)
    return () => { cancelled = true; window.clearInterval(timer) }
  }, [opened, sessionId])

  const performTabAction = useCallback(async (action, extra = {}) => {
    setError(undefined)
    if (control.mode === 'agent') void setControlMode('user')
    try {
      const payload = await requestJson(API, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ sessionId, tabId, action, ...extra }) })
      if (Array.isArray(payload?.tabs)) {
        setTabs(payload.tabs)
        const hasOwnTabs = payload.tabs.some((item) => item.isCurrentSession)
        if (action === 'tab_new') {
          openedRef.current = true
          setOpened(true)
          connect()
        } else if (action === 'tab_close' && !hasOwnTabs) {
          openedRef.current = false
          setOpened(false)
          setHasFrame(false)
          closeSocket()
        }
        const active = payload.tabs.find((item) => item.active)
        if (active && typeof active.url === 'string' && !editingRef.current) {
          setAddress(active.url === 'about:blank' ? '' : active.url)
        }
      }
    } catch (failure) { setError(errorText(failure)) }
  }, [sessionId, tabId, control.mode, setControlMode, connect, closeSocket])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const onWheel = (event) => { event.preventDefault(); const pos = point(event); if (pos) send(wheelMessage(pos, event)) }
    canvas.addEventListener('wheel', onWheel, { passive: false })
    return () => canvas.removeEventListener('wheel', onWheel)
  }, [send])

  const notice = !error && (busy || (opened && !hasFrame)) ? (busy ? t('opening') : t('connecting')) : undefined
  const controlsDisabled = !opened || busy || sizing || !live
  const sizeDisabled = !opened || busy || sizing
  const presetId = VIEWPORT_PRESETS.find((item) => item.width === viewport.width && item.height === viewport.height)?.id ?? 'custom'
  const errorCount = consoleLogs.filter((entry) => entry.level === 'error').length
  const dotState = control.mode === 'agent' ? 'agent' : (control.mode === 'user' ? 'warn' : (live && hasFrame ? 'live' : (busy || opened ? 'warn' : 'idle')))
  const statusLeft = control.mode === 'agent'
    ? `${t('control.agent')}${control.action ? `: ${control.action}` : ''}`
    : (control.mode === 'user' ? t('control.manual') : (live && hasFrame ? t('status.live') : (busy ? t('opening') : (opened ? t('connecting') : t('status.idle')))))

  const sessionTabs = tabs.filter((item) => item.isCurrentSession)
  const otherTabCount = tabs.length - sessionTabs.length
  const visibleTabs = showAllTabs || sessionTabs.length === 0 ? tabs : sessionTabs
  const showTabBar = opened || tabs.length > 0

  return (
    <div className="abs-root" data-abs-theme={theme === 'auto' ? undefined : theme}>
      <BrowserToolbar
        t={t} opened={opened} busy={busy} controlsDisabled={controlsDisabled} sizeDisabled={sizeDisabled}
        dotState={dotState} address={address} setAddress={setAddress} addressRef={addressRef} editingRef={editingRef}
        onSubmit={(e) => { e.preventDefault(); editingRef.current = false; void perform('open', address) }}
        onPerform={perform} viewport={viewport} presetId={presetId} popoverOpen={popoverOpen} setPopoverOpen={setPopoverOpen}
        popoverRef={popoverRef} triggerRef={triggerRef} widthDraft={widthDraft} setWidthDraft={setWidthDraft}
        heightDraft={heightDraft} setHeightDraft={setHeightDraft} viewportEditingRef={viewportEditingRef}
        onSizeBlur={(e) => { if (!e.relatedTarget?.classList?.contains('abs-size')) viewportEditingRef.current = false }}
        onChoosePreset={(p) => { viewportEditingRef.current = true; setWidthDraft(String(p.width)); setHeightDraft(String(p.height)); setPopoverOpen(false); void perform('viewport', p) }}
        onSubmitSize={(e) => {
          e.preventDefault()
          const size = parseViewportDraft(widthDraft, heightDraft)
          if (!size) { setError(t('size.invalid')); return }
          viewportEditingRef.current = true; setPopoverOpen(false); void perform('viewport', size)
        }}
        canOpenSettings={Boolean(canOpenSettings?.())} onOpenSettings={onOpenSettings}
      />
      {showTabBar && (
        <div className="abs-tabs" role="tablist" aria-label={t('tabs.list')}>
          <div className="abs-tabs-scroll">
            {visibleTabs.map((item) => {
              const label = tabLabel(item, t('tabs.untitled'))
              const foreign = item.sessionId && !item.isCurrentSession
              const tip = [item.title, item.url, foreign ? `${t('tabs.otherSession')}: ${shortSessionLabel(item.sessionId)}` : ''].filter(Boolean).join(' — ') || item.tabId
              return (
                <div key={item.tabId} className={`abs-tab${item.active ? ' abs-tab-active' : ''}${foreign ? ' abs-tab-foreign' : ''}`}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={Boolean(item.active)}
                    className="abs-tab-btn"
                    title={tip}
                    onClick={() => { void performTabAction('tab_switch', { targetTabId: item.tabId }) }}
                  >
                    <TabIcon url={item.url} />
                    <span className="abs-tab-text">{label}</span>
                    {foreign && <span className="abs-tab-session-badge">{shortSessionLabel(item.sessionId)}</span>}
                  </button>
                  <button
                    type="button"
                    className="abs-tab-close"
                    title={t('tabs.close')}
                    aria-label={`${t('tabs.close')}: ${label}`}
                    onClick={() => { void performTabAction('tab_close', { targetTabId: item.tabId }) }}
                  >
                    <CanvasIcon name="close" size={11} />
                  </button>
                </div>
              )
            })}
            <button
              type="button"
              className="abs-tab-new"
              title={t('tabs.new')}
              aria-label={t('tabs.new')}
              onClick={() => { void performTabAction('tab_new') }}
            >
              <CanvasIcon name="plus" size={13} />
            </button>
          </div>
          {otherTabCount > 0 && (
            <button
              type="button"
              className={`abs-tab-scope${showAllTabs ? ' abs-tab-scope-active' : ''}`}
              title={t('tabs.sharedHint')}
              onClick={() => { setShowAllTabs((prev) => !prev) }}
            >
              {showAllTabs ? `${t('tabs.scopeAll')} (${tabs.length})` : `${t('tabs.scopeSession')} (${sessionTabs.length}/${tabs.length})`}
            </button>
          )}
        </div>
      )}
      <div className="abs-viewport">
        {!opened && !busy && (
          <div className="abs-empty">
            <div className="abs-empty-icon"><CanvasIcon name="emptyBrowser" size={44} /></div>
            <div className="abs-empty-title">{t('empty.title')}</div>
            <div className="abs-empty-sub">{t('empty.subtitle')}</div>
            <div className="abs-chips">
              {quickUrls.map((url) => (
                <button key={url} type="button" className="abs-chip" onClick={() => { editingRef.current = false; setAddress(url); void perform('open', url) }}>{url}</button>
              ))}
            </div>
          </div>
        )}
        <canvas
          ref={canvasRef} className="abs-canvas" style={hasFrame ? undefined : { display: 'none' }} tabIndex={0} role="application"
          aria-label={t('viewport.label')} aria-keyshortcuts="Escape" title={t('viewport.hint')}
          onMouseDown={(e) => { e.currentTarget.focus({ preventScroll: true }); if (control.mode === 'agent') void setControlMode('user'); const p = point(e); if (p) send(mouseMessage('mousePressed', p, e, Math.max(1, e.detail || 1))) }}
          onMouseUp={(e) => { const p = point(e); if (p) send(mouseMessage('mouseReleased', p, e, 0)) }}
          onMouseMove={(e) => { const now = performance.now(); if (now - lastMoveRef.current < 33) return; lastMoveRef.current = now; const p = point(e); if (p) send(mouseMessage('mouseMoved', p, e, 0)) }}
          onKeyDown={(e) => {
            e.preventDefault()
            if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'v') {
              void Promise.resolve().then(() => navigator.clipboard?.readText()).then((text) => { if (text) send(insertTextMessage(text)) }).catch(() => {})
              return
            }
            const msgs = keyboardMessages(e); send(msgs.down)
            if (e.key === 'Escape') { send(msgs.up); e.currentTarget.blur(); addressRef.current?.focus() }
          }}
          onKeyUp={(e) => { e.preventDefault(); send(keyboardMessages(e).up) }}
          onContextMenu={(e) => { e.preventDefault() }}
        />
        {notice && <div className="abs-notice" role="status">{notice}</div>}
      </div>
      {error && (
        <div className="abs-error" role="alert">
          <span className="abs-error-text">{error}</span>
          <button type="button" className="abs-error-close" title={t('error.dismiss')} aria-label={t('error.dismiss')} onClick={() => { setError(undefined) }}><CanvasIcon name="close" size={11} /></button>
        </div>
      )}
      {consoleOpen && (
        <div className="abs-console" role="region" aria-label={t('console.toggle')}>
          <div className="abs-console-head">
            <span>{`${t('console.toggle')} (${consoleLogs.length})`}</span>
            <button type="button" className="abs-status-btn" onClick={() => { setConsoleLogs([]) }}>{t('console.clear')}</button>
          </div>
          <div className="abs-console-list">
            {consoleLogs.length === 0 ? <div className="abs-console-empty">{t('console.empty')}</div>
              : consoleLogs.map((entry) => <div key={entry.id} className={`abs-console-row abs-console-row-${entry.level}`}>{entry.text}</div>)}
          </div>
        </div>
      )}
      <div className="abs-status-bar">
        <span className="abs-status-group" title={live && hasFrame ? t('status.esc') : t('status.waiting')}>{statusLeft}</span>
        <div className="abs-status-actions">
          {opened && (
            <button type="button" className={`abs-status-btn${control.mode === 'user' ? ' abs-status-btn-active' : ''}`}
              onClick={() => { void setControlMode(control.mode === 'user' ? 'idle' : 'user') }}>
              {t(control.mode === 'user' ? 'control.handback' : 'control.takeover')}
            </button>
          )}
          <button type="button" className="abs-status-btn" aria-pressed={consoleOpen} onClick={() => { setConsoleOpen((prev) => !prev) }}>
            <span>{t('console.toggle')}</span>
            {errorCount > 0 && <span className="abs-console-badge">{errorCount}</span>}
          </button>
        </div>
      </div>
    </div>
  )
}
