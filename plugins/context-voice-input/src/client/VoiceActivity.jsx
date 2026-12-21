/**
 * Composer microphone activity (`conversation.input.activity`) using DSH UI primitives.
 * The gear button is a 1-click shortcut to `vt-agents -> Settings -> Voice Input`.
 */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Button, StateDot, Tooltip } from '@deepseek-ai/dsh-client-ui-primitives/client'
import { audioBase64, Recording, shouldTriggerHotkey, sliceDraftTail } from './audio.js'

const API_BASE = '/context-voice'
const REVERT_PILL_MS = 12_000

function MicIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 10a7 7 0 0 0 14 0" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
    </svg>
  )
}

function StopIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="5" y="5" width="14" height="14" rx="2" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  )
}

function GearIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  )
}

function Waveform({ recording }) {
  const [levels, setLevels] = useState([3, 5, 4, 6, 4, 5, 3])
  useEffect(() => {
    if (!recording) return
    const timer = window.setInterval(() => {
      const rms = recording.amplitude()
      const scaled = Math.min(14, Math.max(3, Math.round(rms * 140)))
      setLevels((prev) => [...prev.slice(1), scaled])
    }, 80)
    return () => window.clearInterval(timer)
  }, [recording])
  return (
    <span className="cvi-wave" aria-hidden="true">
      {levels.map((h, idx) => (
        <span key={idx} className="cvi-wave-bar" style={{ height: `${h}px` }} />
      ))}
    </span>
  )
}

function readDraftMeta(snap) {
  try {
    const draftBeforeCursor = typeof snap?.draft === 'string' ? sliceDraftTail(snap.draft, 300) : ''
    const references = Array.isArray(snap?.occurrences)
      ? snap.occurrences.map((occ) => occ?.label || occ?.text || occ?.ref).filter((x) => typeof x === 'string' && x.trim())
      : []
    return { draftBeforeCursor, references }
  } catch {
    return { draftBeforeCursor: '', references: [] }
  }
}

export function createVoiceActivity({ onOpenSettings, canOpenSettings }) {
  return function VoiceActivity({ sessionId, useInput, inputActions, locked, onActiveChange, t }) {
    const inputSnap = useInput((s) => s)
    const inputSnapRef = useRef(inputSnap)
    inputSnapRef.current = inputSnap

    const [phase, setPhase] = useState('idle') // idle | requesting | recording | transcribing | refining | feedback
    const [message, setMessage] = useState('')
    const [pendingText, setPendingText] = useState('')
    const [revertInfo, setRevertInfo] = useState(null)
    const [settingsAvailable, setSettingsAvailable] = useState(() => canOpenSettings())
    const [limits, setLimits] = useState({ maxDurationSeconds: 120, maxAudioBytes: 8 * 1024 * 1024, autoFix: true })

    const activeRef = useRef(null)
    const genRef = useRef(0)
    const revertTimerRef = useRef(null)
    const startRef = useRef(null)
    const finishRef = useRef(null)
    const cancelRef = useRef(null)
    const lockedRef = useRef(locked)
    lockedRef.current = locked

    useEffect(() => {
      const sync = () => setSettingsAvailable(canOpenSettings())
      sync()
      window.addEventListener('dsh:vt-agents-settings-ready', sync)
      return () => window.removeEventListener('dsh:vt-agents-settings-ready', sync)
    }, [sessionId])

    const expanded = phase !== 'idle'
    useLayoutEffect(() => {
      onActiveChange?.(expanded)
      return () => { onActiveChange?.(false) }
    }, [expanded, onActiveChange])

    const clearRevertSoon = useCallback(() => {
      if (revertTimerRef.current) window.clearTimeout(revertTimerRef.current)
      revertTimerRef.current = window.setTimeout(() => setRevertInfo(null), REVERT_PILL_MS)
    }, [])

    const cancel = useCallback(() => {
      genRef.current++
      const active = activeRef.current
      activeRef.current = null
      if (active) {
        if (active.timer) window.clearTimeout(active.timer)
        if (active.phaseTimer) window.clearTimeout(active.phaseTimer)
        active.abort.abort()
        void active.recording.dispose().catch(() => {})
      }
      setPendingText('')
      setMessage('')
      setPhase('idle')
    }, [])

    useEffect(() => {
      if (revertTimerRef.current) {
        window.clearTimeout(revertTimerRef.current)
        revertTimerRef.current = null
      }
      setRevertInfo(null)
      cancel()
    }, [cancel, sessionId])

    const localizeError = useCallback((error) => {
      const kind = error?.kind
      if (kind && ['unavailable', 'permission', 'deviceMissing', 'interrupted', 'empty', 'cancelled'].includes(kind)) {
        return t(`error.${kind}`)
      }
      return error instanceof Error ? error.message : t('error.generic')
    }, [t])

    const finish = useCallback(async () => {
      const active = activeRef.current
      if (!active || active.phase !== 'recording') return
      active.phase = 'transcribing'
      const run = genRef.current
      if (active.timer) window.clearTimeout(active.timer)
      setPhase('transcribing')

      try {
        const wavBytes = await active.recording.stop(active.maxDurationSeconds)
        if (run !== genRef.current) return
        if (wavBytes.byteLength > active.maxAudioBytes) {
          setMessage(t('error.generic'))
          setPhase('feedback')
          return
        }
        if (active.autoFix) {
          active.phaseTimer = window.setTimeout(() => {
            if (run === genRef.current && activeRef.current === active) setPhase('refining')
          }, 900)
        }
        const meta = readDraftMeta(inputSnapRef.current)
        const response = await fetch(`${API_BASE}/transcribe`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            sessionId,
            audioBase64: audioBase64(wavBytes),
            draftBeforeCursor: meta.draftBeforeCursor,
            references: meta.references,
          }),
          signal: active.abort.signal,
        })
        if (active.phaseTimer) window.clearTimeout(active.phaseTimer)
        if (run !== genRef.current) return
        const payload = await response.json().catch(() => ({}))
        if (!response.ok) {
          setMessage(payload?.error || t('error.generic'))
          setPhase('feedback')
          return
        }
        const finalText = typeof payload?.text === 'string' ? payload.text : ''
        const rawText = typeof payload?.rawText === 'string' ? payload.rawText : finalText
        if (!finalText) {
          setMessage(t('status.empty'))
          setPhase('feedback')
          return
        }
        if (!inputActions.insertText(finalText, active.span)) {
          setPendingText(finalText)
          setMessage(t('status.conflict'))
          setPhase('feedback')
          return
        }
        if (payload.fixed && rawText && rawText !== finalText) {
          setRevertInfo({ rawText, fixedText: finalText, showingRaw: false })
          clearRevertSoon()
        } else {
          setRevertInfo(null)
        }
        setPhase('idle')
      } catch (error) {
        if (active.phaseTimer) window.clearTimeout(active.phaseTimer)
        if (run === genRef.current) {
          setMessage(localizeError(error))
          setPhase('feedback')
        }
      } finally {
        if (run === genRef.current) activeRef.current = null
      }
    }, [clearRevertSoon, inputActions, localizeError, sessionId, t])

    const start = useCallback(async () => {
      if (locked || activeRef.current) return
      const run = ++genRef.current
      const recording = new Recording()
      const active = {
        recording,
        abort: new AbortController(),
        span: inputActions.captureInsertion(),
        phase: 'requesting',
        maxDurationSeconds: limits.maxDurationSeconds,
        maxAudioBytes: limits.maxAudioBytes,
        autoFix: limits.autoFix,
        timer: null,
        phaseTimer: null,
      }
      activeRef.current = active
      setPendingText('')
      setMessage('')
      setPhase('requesting')

      fetch(`${API_BASE}/config`, { cache: 'no-store', signal: active.abort.signal })
        .then((res) => (res.ok ? res.json() : null))
        .then((cfg) => {
          if (cfg && run === genRef.current) {
            const nextLimits = {
              maxDurationSeconds: cfg.maxDurationSeconds || 120,
              maxAudioBytes: cfg.maxAudioBytes || 8 * 1024 * 1024,
              autoFix: cfg.autoFix !== false,
            }
            setLimits((prev) => (
              prev.maxDurationSeconds === nextLimits.maxDurationSeconds &&
              prev.maxAudioBytes === nextLimits.maxAudioBytes &&
              prev.autoFix === nextLimits.autoFix
                ? prev
                : nextLimits
            ))
            if (activeRef.current) Object.assign(activeRef.current, nextLimits)
          }
        })
        .catch(() => {})

      const meta = readDraftMeta(inputSnapRef.current)
      void fetch(`${API_BASE}/prefetch`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          draftBeforeCursor: meta.draftBeforeCursor,
          references: meta.references,
        }),
        signal: active.abort.signal,
      }).catch(() => {})

      try {
        await recording.start((error) => {
          if (run !== genRef.current || activeRef.current !== active || active.phase === 'transcribing') return
          activeRef.current = null
          if (active.timer) window.clearTimeout(active.timer)
          active.abort.abort()
          setMessage(localizeError(error))
          setPhase('feedback')
        })
        if (run !== genRef.current || activeRef.current !== active) return
        active.phase = 'recording'
        setPhase('recording')
        active.timer = window.setTimeout(() => { void finish() }, active.maxDurationSeconds * 1000)
      } catch (error) {
        await recording.dispose().catch(() => {})
        if (run === genRef.current) {
          activeRef.current = null
          setMessage(localizeError(error))
          setPhase('feedback')
        }
      }
    }, [finish, inputActions, limits, localizeError, locked, sessionId])

    const toggleRevert = useCallback(() => {
      if (!revertInfo) return
      const currentSnap = inputSnapRef.current
      const currentDraft = typeof currentSnap?.draft === 'string' ? currentSnap.draft : ''
      const hasChips = Array.isArray(currentSnap?.occurrences) && currentSnap.occurrences.length > 0
      const fromText = revertInfo.showingRaw ? revertInfo.rawText : revertInfo.fixedText
      const toText = revertInfo.showingRaw ? revertInfo.fixedText : revertInfo.rawText
      if (hasChips || !currentDraft.includes(fromText) || typeof inputActions.setDraft !== 'function') {
        setRevertInfo(null)
        return
      }
      const idx = currentDraft.lastIndexOf(fromText)
      inputActions.setDraft(currentDraft.slice(0, idx) + toText + currentDraft.slice(idx + fromText.length))
      setRevertInfo({ ...revertInfo, showingRaw: !revertInfo.showingRaw })
      clearRevertSoon()
    }, [clearRevertSoon, inputActions, revertInfo])

    startRef.current = start
    finishRef.current = finish
    cancelRef.current = cancel

    // Attach global hotkey listener once; read live callbacks via refs so state updates never cancel recording.
    useEffect(() => {
      const onKeyDown = (event) => {
        if (event.key === 'Escape' && activeRef.current) {
          event.preventDefault()
          cancelRef.current?.()
          return
        }
        if (shouldTriggerHotkey(event)) {
          event.preventDefault()
          if (activeRef.current?.phase === 'recording') void finishRef.current?.()
          else if (!activeRef.current && !lockedRef.current) void startRef.current?.()
        }
      }
      document.addEventListener('keydown', onKeyDown)
      return () => {
        document.removeEventListener('keydown', onKeyDown)
      }
    }, [])

    // Unmount-only cleanup so dependency churn never aborts an active recording.
    useEffect(() => () => {
      if (revertTimerRef.current) window.clearTimeout(revertTimerRef.current)
      cancelRef.current?.()
    }, [])

    const insertPending = () => {
      if (pendingText && inputActions.insertText(pendingText, inputActions.captureInsertion())) {
        setPendingText('')
        setPhase('idle')
      }
    }

    return (
      <span className="cvi-root">
        {!expanded ? (
          <>
            {revertInfo && (
              <span className="cvi-pill">
                <span>{t('revert.fixed')}</span>
                <Button variant="ghost" size="sm" onClick={toggleRevert}>
                  {t(revertInfo.showingRaw ? 'revert.restore' : 'revert.raw')}
                </Button>
              </span>
            )}
            <Tooltip label={t('mic.label')} side="top" portal>
              <Button
                variant="toolbar"
                size="sm"
                className="cvi-icon-btn"
                disabled={locked}
                aria-label={t('mic.label')}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => void start()}
              >
                <MicIcon />
              </Button>
            </Tooltip>
            {settingsAvailable && (
              <Tooltip label={t('mic.settings')} side="top" portal>
                <Button
                  variant="toolbar"
                  size="sm"
                  className="cvi-icon-btn"
                  aria-label={t('mic.settings')}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => onOpenSettings()}
                >
                  <GearIcon />
                </Button>
              </Tooltip>
            )}
          </>
        ) : (
          <span className="cvi-bar" data-cvi-phase={phase}>
            <Button variant="ghost" size="sm" className="cvi-icon-btn" aria-label={t('mic.cancel')} onClick={cancel}>
              <CloseIcon />
            </Button>
            {phase === 'recording' ? (
              <Waveform recording={activeRef.current?.recording} />
            ) : (
              <span className="cvi-status" role="status" title={pendingText || message}>
                {(phase === 'requesting' || phase === 'transcribing' || phase === 'refining') && <StateDot state="ongoing" size={10} />}
                {phase === 'feedback' ? message : t(`status.${phase}`)}
              </span>
            )}
            {phase === 'recording' && (
              <Button variant="ghost" size="sm" className="cvi-icon-btn" aria-label={t('mic.stop')} onClick={() => void finish()}>
                <StopIcon />
              </Button>
            )}
            {phase === 'feedback' && pendingText && (
              <Button variant="primary" size="sm" onClick={insertPending}>{t('status.insert')}</Button>
            )}
            {phase === 'feedback' && !pendingText && (
              <Button variant="ghost" size="sm" className="cvi-icon-btn" aria-label={t('mic.retry')} disabled={locked} onClick={() => void start()}>
                <MicIcon />
              </Button>
            )}
          </span>
        )}
      </span>
    )
  }
}
