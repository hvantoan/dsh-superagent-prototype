/**
 * Session-scoped client state shared between `VoiceActivity` (composer toolbar mic trigger)
 * and `VoiceDock` (`conversation.input.dock`, order 30).
 */
import { audioBase64, Recording, sliceDraftTail } from './audio.js'

const API_BASE = '/context-voice'
const REVERT_PILL_MS = 12_000
const DEFAULT_LIMITS = { maxDurationSeconds: 120, maxAudioBytes: 8 * 1024 * 1024, autoFix: true }

/**
 * Format elapsed recording seconds as `MM:SS`.
 * @param {number} totalSeconds
 * @returns {string}
 */
export function formatElapsedSeconds(totalSeconds) {
  const safe = Number.isFinite(totalSeconds) && totalSeconds > 0 ? Math.floor(totalSeconds) : 0
  const mins = Math.floor(safe / 60)
  const secs = safe % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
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

function createEmptySnapshot() {
  return {
    phase: 'idle', // idle | requesting | recording | transcribing | refining | feedback
    message: '',
    pendingText: '',
    revertInfo: null, // { rawText, fixedText, showingRaw }
    elapsedSeconds: 0,
    maxDurationSeconds: DEFAULT_LIMITS.maxDurationSeconds,
    recording: null,
  }
}

/**
 * Create a single-session voice capture controller compatible with `useSyncExternalStore`.
 * Accepts optional dependency overrides so Node tests can exercise state transitions directly.
 */
export function createVoiceSessionStore(deps = {}) {
  const RecordingClass = deps.RecordingClass ?? Recording
  const fetchFn = deps.fetchFn ?? ((...args) => fetch(...args))
  const setTimeoutFn = deps.setTimeoutFn ?? ((fn, ms) => window.setTimeout(fn, ms))
  const clearTimeoutFn = deps.clearTimeoutFn ?? ((id) => window.clearTimeout(id))
  const setIntervalFn = deps.setIntervalFn ?? ((fn, ms) => window.setInterval(fn, ms))
  const clearIntervalFn = deps.clearIntervalFn ?? ((id) => window.clearInterval(id))
  const nowFn = deps.nowFn ?? (() => Date.now())

  let state = createEmptySnapshot()
  let limits = { ...DEFAULT_LIMITS }
  let active = null
  let gen = 0
  let revertTimer = null
  let elapsedTimer = null
  let mounts = 0
  let unmountTimer = null

  let sessionId = ''
  let inputSnap = null
  let inputActions = null
  let locked = false
  let t = (key) => key

  const listeners = new Set()

  const emit = () => {
    for (const listener of listeners) listener()
  }

  const setState = (patch) => {
    state = { ...state, ...patch }
    emit()
  }

  const clearElapsedTimer = () => {
    if (elapsedTimer !== null) {
      clearIntervalFn(elapsedTimer)
      elapsedTimer = null
    }
  }

  const clearRevertTimer = () => {
    if (revertTimer !== null) {
      clearTimeoutFn(revertTimer)
      revertTimer = null
    }
  }

  const clearRevertSoon = () => {
    clearRevertTimer()
    revertTimer = setTimeoutFn(() => {
      revertTimer = null
      setState({ revertInfo: null })
    }, REVERT_PILL_MS)
  }

  const localizeError = (error) => {
    const kind = error?.kind
    if (kind && ['unavailable', 'permission', 'deviceMissing', 'interrupted', 'empty', 'cancelled'].includes(kind)) {
      return t(`error.${kind}`)
    }
    return error instanceof Error ? error.message : t('error.generic')
  }

  const cancel = () => {
    gen += 1
    clearElapsedTimer()
    const current = active
    active = null
    if (current) {
      if (current.timer !== null) clearTimeoutFn(current.timer)
      if (current.phaseTimer !== null) clearTimeoutFn(current.phaseTimer)
      current.abort.abort()
      void current.recording.dispose().catch(() => {})
    }
    setState({
      phase: 'idle',
      message: '',
      pendingText: '',
      elapsedSeconds: 0,
      recording: null,
    })
  }

  const resetForSessionChange = () => {
    clearRevertTimer()
    setState({ revertInfo: null })
    cancel()
  }

  const dismissFeedback = () => {
    if (state.phase !== 'feedback') return
    setState({ phase: 'idle', message: '', pendingText: '', elapsedSeconds: 0, recording: null })
  }

  const dismissRevert = () => {
    clearRevertTimer()
    setState({ revertInfo: null })
  }

  const finish = async () => {
    const current = active
    if (!current || current.phase !== 'recording') return
    current.phase = 'transcribing'
    const run = gen
    if (current.timer !== null) {
      clearTimeoutFn(current.timer)
      current.timer = null
    }
    clearElapsedTimer()
    setState({ phase: 'transcribing', recording: null })

    try {
      const wavBytes = await current.recording.stop(current.maxDurationSeconds)
      if (run !== gen) return
      if (wavBytes.byteLength > current.maxAudioBytes) {
        setState({ phase: 'feedback', message: t('error.generic'), pendingText: '' })
        return
      }
      if (current.autoFix) {
        current.phaseTimer = setTimeoutFn(() => {
          if (run === gen && active === current) setState({ phase: 'refining' })
        }, 900)
      }
      const meta = readDraftMeta(inputSnap)
      const response = await fetchFn(`${API_BASE}/transcribe`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          audioBase64: audioBase64(wavBytes),
          draftBeforeCursor: meta.draftBeforeCursor,
          references: meta.references,
        }),
        signal: current.abort.signal,
      })
      if (current.phaseTimer !== null) {
        clearTimeoutFn(current.phaseTimer)
        current.phaseTimer = null
      }
      if (run !== gen) return
      const payload = await response.json().catch(() => ({}))
      if (!response.ok) {
        setState({ phase: 'feedback', message: payload?.error || t('error.generic'), pendingText: '' })
        return
      }
      const finalText = typeof payload?.text === 'string' ? payload.text : ''
      const rawText = typeof payload?.rawText === 'string' ? payload.rawText : finalText
      if (!finalText) {
        setState({ phase: 'feedback', message: t('status.empty'), pendingText: '' })
        return
      }
      if (!inputActions?.insertText(finalText, current.span)) {
        setState({ phase: 'feedback', message: t('status.conflict'), pendingText: finalText })
        return
      }
      if (payload.fixed && rawText && rawText !== finalText) {
        setState({
          phase: 'idle',
          message: '',
          pendingText: '',
          elapsedSeconds: 0,
          revertInfo: { rawText, fixedText: finalText, showingRaw: false },
        })
        clearRevertSoon()
      } else {
        setState({
          phase: 'idle',
          message: '',
          pendingText: '',
          elapsedSeconds: 0,
          revertInfo: null,
        })
      }
    } catch (error) {
      if (current.phaseTimer !== null) {
        clearTimeoutFn(current.phaseTimer)
        current.phaseTimer = null
      }
      if (run === gen) {
        setState({ phase: 'feedback', message: localizeError(error), pendingText: '' })
      }
    } finally {
      if (run === gen) active = null
    }
  }

  const start = async () => {
    if (locked || active || !inputActions) return
    const run = ++gen
    const recording = new RecordingClass()
    const current = {
      recording,
      abort: new AbortController(),
      span: inputActions.captureInsertion(),
      phase: 'requesting',
      maxDurationSeconds: limits.maxDurationSeconds,
      maxAudioBytes: limits.maxAudioBytes,
      autoFix: limits.autoFix,
      startedAt: 0,
      timer: null,
      phaseTimer: null,
    }
    active = current
    setState({
      phase: 'requesting',
      message: '',
      pendingText: '',
      elapsedSeconds: 0,
      maxDurationSeconds: limits.maxDurationSeconds,
      recording: null,
    })

    Promise.resolve()
      .then(() => fetchFn(`${API_BASE}/config`, { cache: 'no-store', signal: current.abort.signal }))
      .then((res) => (res && res.ok ? res.json() : null))
      .then((cfg) => {
        if (cfg && run === gen) {
          limits = {
            maxDurationSeconds: cfg.maxDurationSeconds || DEFAULT_LIMITS.maxDurationSeconds,
            maxAudioBytes: cfg.maxAudioBytes || DEFAULT_LIMITS.maxAudioBytes,
            autoFix: cfg.autoFix !== false,
          }
          if (active) Object.assign(active, limits)
          setState({ maxDurationSeconds: limits.maxDurationSeconds })
        }
      })
      .catch(() => {})

    const meta = readDraftMeta(inputSnap)
    void Promise.resolve()
      .then(() => fetchFn(`${API_BASE}/prefetch`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          draftBeforeCursor: meta.draftBeforeCursor,
          references: meta.references,
        }),
        signal: current.abort.signal,
      }))
      .catch(() => {})

    try {
      await recording.start((error) => {
        if (run !== gen || active !== current || current.phase === 'transcribing') return
        active = null
        clearElapsedTimer()
        if (current.timer !== null) clearTimeoutFn(current.timer)
        current.abort.abort()
        setState({ phase: 'feedback', message: localizeError(error), pendingText: '', recording: null })
      })
      if (run !== gen || active !== current) return
      current.phase = 'recording'
      current.startedAt = nowFn()
      clearElapsedTimer()
      elapsedTimer = setIntervalFn(() => {
        if (run !== gen || active !== current || current.phase !== 'recording') return
        const nextElapsed = Math.floor((nowFn() - current.startedAt) / 1000)
        if (nextElapsed !== state.elapsedSeconds) setState({ elapsedSeconds: nextElapsed })
      }, 250)
      current.timer = setTimeoutFn(() => { void finish() }, current.maxDurationSeconds * 1000)
      setState({ phase: 'recording', elapsedSeconds: 0, recording })
    } catch (error) {
      await recording.dispose().catch(() => {})
      if (run === gen) {
        active = null
        clearElapsedTimer()
        setState({ phase: 'feedback', message: localizeError(error), pendingText: '', recording: null })
      }
    }
  }

  const toggleRevert = () => {
    const info = state.revertInfo
    if (!info) return
    const currentDraft = typeof inputSnap?.draft === 'string' ? inputSnap.draft : ''
    const hasChips = Array.isArray(inputSnap?.occurrences) && inputSnap.occurrences.length > 0
    const fromText = info.showingRaw ? info.rawText : info.fixedText
    const toText = info.showingRaw ? info.fixedText : info.rawText
    if (hasChips || !currentDraft.includes(fromText) || typeof inputActions?.setDraft !== 'function') {
      dismissRevert()
      return
    }
    const idx = currentDraft.lastIndexOf(fromText)
    inputActions.setDraft(currentDraft.slice(0, idx) + toText + currentDraft.slice(idx + fromText.length))
    setState({ revertInfo: { ...info, showingRaw: !info.showingRaw } })
    clearRevertSoon()
  }

  const insertPending = () => {
    if (!state.pendingText || !inputActions) return
    if (inputActions.insertText(state.pendingText, inputActions.captureInsertion())) {
      setState({ phase: 'idle', message: '', pendingText: '', elapsedSeconds: 0, recording: null })
    }
  }

  return {
    getSnapshot: () => state,
    subscribe: (listener) => {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
    syncContext: (ctx) => {
      if (ctx.sessionId !== undefined) sessionId = ctx.sessionId
      if (ctx.inputSnap !== undefined) inputSnap = ctx.inputSnap
      if (ctx.inputActions !== undefined) inputActions = ctx.inputActions
      if (ctx.locked !== undefined) locked = ctx.locked
      if (ctx.t !== undefined) t = ctx.t
    },
    retain: () => {
      if (unmountTimer !== null) {
        clearTimeoutFn(unmountTimer)
        unmountTimer = null
      }
      mounts += 1
      return () => {
        mounts = Math.max(0, mounts - 1)
        if (mounts === 0) {
          // Defer cleanup by one tick so React remounts / StrictMode do not kill active audio.
          unmountTimer = setTimeoutFn(() => {
            unmountTimer = null
            if (mounts === 0) {
              clearRevertTimer()
              cancel()
            }
          }, 0)
        }
      }
    },
    isActive: () => active !== null,
    isRecording: () => active?.phase === 'recording',
    isLocked: () => locked,
    start,
    finish,
    cancel,
    dismissFeedback,
    dismissRevert,
    toggleRevert,
    insertPending,
    resetForSessionChange,
  }
}

const sessionStores = new Map()

/**
 * Retrieve (or lazily create) the voice store bound to a DSH conversation session.
 * @param {string} sessionId
 */
export function getVoiceSessionStore(sessionId) {
  const key = sessionId || '__default__'
  let store = sessionStores.get(key)
  if (!store) {
    store = createVoiceSessionStore()
    sessionStores.set(key, store)
  }
  return store
}
