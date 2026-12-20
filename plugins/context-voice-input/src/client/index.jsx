/**
 * Context-aware voice input composer activity for DSH Web.
 *
 * Mounts into `conversation.input.activity` (single-occupant slot) and portals
 * its settings popover to `document.body` so the composer card never clips it.
 */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { audioBase64, Recording, shouldTriggerHotkey, sliceDraftTail } from './audio.js'

const NAMESPACE = 'contextVoiceInput'
const API_BASE = '/context-voice'
const REVERT_PILL_MS = 12_000

export const inject = ['slots', 'locale']

const EN = {
  'mic.label': 'Dictate with context (Alt+Space)',
  'mic.stop': 'Stop recording',
  'mic.cancel': 'Cancel recording',
  'mic.retry': 'Record again',
  'mic.settings': 'Voice input settings',
  'status.requesting': 'Allow mic…',
  'status.recording': 'Listening…',
  'status.transcribing': 'Transcribing…',
  'status.refining': 'Refining with context…',
  'status.empty': 'No speech detected',
  'status.conflict': 'Draft changed while transcribing',
  'status.insert': 'Insert',
  'status.dismiss': 'Dismiss',
  'revert.fixed': 'Fixed',
  'revert.raw': 'Use raw',
  'revert.restore': 'Use fixed',
  'error.unavailable': 'Microphone requires HTTPS or localhost',
  'error.permission': 'Microphone permission denied',
  'error.deviceMissing': 'No microphone found',
  'error.interrupted': 'Microphone disconnected',
  'error.empty': 'Recording is empty',
  'error.cancelled': 'Cancelled',
  'error.generic': 'Voice input failed',
  'settings.title': 'Context Voice Input',
  'settings.baseUrl': '9Router Base URL',
  'settings.sttMode': 'STT Transport',
  'settings.mode.auto': 'Auto (transcriptions → chat-audio)',
  'settings.mode.transcriptions': '/audio/transcriptions',
  'settings.mode.chatAudio': '/chat/completions (input_audio)',
  'settings.sttModel': 'STT Model',
  'settings.refreshModels': 'Refresh',
  'settings.chatAudioModel': 'Chat-audio fallback model',
  'settings.fixerModel': 'Context fixer model (ctx.llm)',
  'settings.language': 'Language',
  'settings.autoFix': 'Auto-fix with context',
  'settings.sendContext': 'Send session & git context',
  'settings.glossary': 'Glossary (comma or newline separated)',
  'settings.apiKey.present': 'Host API key: configured',
  'settings.apiKey.missing': 'Host API key: not set (DSH_VOICE_API_KEY / NINEROUTER_API_KEY)',
  'settings.apiKey.restricted': 'Host API key withheld (custom URL differs from configured origin)',
  'settings.save': 'Save',
  'settings.saving': 'Saving…',
  'settings.saved': 'Saved',
  'settings.close': 'Close',
}

const VI = {
  'mic.label': 'Đọc giọng nói theo ngữ cảnh (Alt+Space)',
  'mic.stop': 'Dừng ghi âm',
  'mic.cancel': 'Hủy ghi âm',
  'mic.retry': 'Ghi lại',
  'mic.settings': 'Cài đặt voice input',
  'status.requesting': 'Chờ quyền micro…',
  'status.recording': 'Đang nghe…',
  'status.transcribing': 'Đang nhận dạng…',
  'status.refining': 'Đang chỉnh theo ngữ cảnh…',
  'status.empty': 'Không nghe thấy giọng nói',
  'status.conflict': 'Bản nháp đã đổi trong lúc xử lý',
  'status.insert': 'Chèn',
  'status.dismiss': 'Đóng',
  'revert.fixed': 'Đã sửa',
  'revert.raw': 'Dùng bản gốc',
  'revert.restore': 'Dùng bản sửa',
  'error.unavailable': 'Micro cần chạy qua HTTPS hoặc localhost',
  'error.permission': 'Đã bị từ chối quyền micro',
  'error.deviceMissing': 'Không tìm thấy micro',
  'error.interrupted': 'Micro bị ngắt kết nối',
  'error.empty': 'Bản ghi trống',
  'error.cancelled': 'Đã hủy',
  'error.generic': 'Lỗi voice input',
  'settings.title': 'Voice Input theo ngữ cảnh',
  'settings.baseUrl': '9Router Base URL',
  'settings.sttMode': 'Chế độ STT',
  'settings.mode.auto': 'Tự động (transcriptions → chat-audio)',
  'settings.mode.transcriptions': '/audio/transcriptions',
  'settings.mode.chatAudio': '/chat/completions (input_audio)',
  'settings.sttModel': 'Model STT',
  'settings.refreshModels': 'Tải lại',
  'settings.chatAudioModel': 'Model dự phòng chat-audio',
  'settings.fixerModel': 'Model sửa ngữ cảnh (ctx.llm)',
  'settings.language': 'Ngôn ngữ',
  'settings.autoFix': 'Tự sửa theo ngữ cảnh',
  'settings.sendContext': 'Gửi ngữ cảnh hội thoại & git',
  'settings.glossary': 'Từ điển dự án (cách nhau dấu phẩy hoặc xuống dòng)',
  'settings.apiKey.present': 'API key trên Host: đã cấu hình',
  'settings.apiKey.missing': 'API key trên Host: chưa có (DSH_VOICE_API_KEY / NINEROUTER_API_KEY)',
  'settings.apiKey.restricted': 'Đã khóa gửi API key Host (URL tùy chỉnh khác origin đã cấu hình)',
  'settings.save': 'Lưu',
  'settings.saving': 'Đang lưu…',
  'settings.saved': 'Đã lưu',
  'settings.close': 'Đóng',
}

const CSS = `
.cvi-root {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font: var(--dsw-font-xxs-12, 12px/1.3 system-ui, sans-serif);
  color: var(--dsw-alias-label-primary, inherit);
}
.cvi-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  min-width: 28px;
  padding: 0 6px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  cursor: pointer;
}
.cvi-btn:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover, rgba(128, 128, 128, 0.14));
  color: var(--dsw-alias-label-primary, inherit);
}
.cvi-btn:disabled {
  opacity: 0.45;
  cursor: default;
}
.cvi-bar {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 6px;
  border-radius: 999px;
  border: 0.5px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.3));
  background: var(--dsw-alias-bg-layer-1, rgba(128, 128, 128, 0.1));
}
.cvi-wave {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  height: 16px;
}
.cvi-wave-bar {
  width: 2px;
  border-radius: 2px;
  background: var(--dsw-alias-state-business-primary, #4f7cff);
  transition: height 70ms linear;
}
.cvi-status {
  max-width: 190px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, inherit);
}
.cvi-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 8px;
  border-radius: 999px;
  border: 0.5px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.3));
  background: var(--dsw-alias-bg-layer-1, rgba(128, 128, 128, 0.12));
  color: var(--dsw-alias-label-secondary, inherit);
  font-size: 11px;
}
.cvi-link {
  border: 0;
  padding: 0 2px;
  background: transparent;
  color: var(--dsw-alias-state-business-primary, #4f7cff);
  font-size: 11px;
  cursor: pointer;
}
.cvi-link:hover { text-decoration: underline; }
.cvi-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9998;
  background: rgba(0, 0, 0, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
}
.cvi-dialog {
  width: min(440px, calc(100vw - 24px));
  max-height: calc(100vh - 48px);
  overflow: auto;
  padding: 16px;
  border-radius: 12px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.28));
  background: var(--dsw-alias-bg-layer-1, #1e2127);
  color: var(--dsw-alias-label-primary, #e6e8ec);
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.35);
  font: 12px/1.4 system-ui, sans-serif;
}
.cvi-dialog h3 { margin: 0 0 10px; font-size: 14px; font-weight: 600; }
.cvi-field { display: flex; flex-direction: column; gap: 4px; margin-bottom: 10px; }
.cvi-field label { font-size: 11px; color: var(--dsw-alias-label-secondary, #9aa0aa); }
.cvi-field input, .cvi-field select, .cvi-field textarea {
  padding: 6px 8px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.32));
  background: var(--dsw-alias-bg-base, #16181d);
  color: inherit;
  font: inherit;
}
.cvi-row { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
.cvi-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 12px; }
.cvi-primary {
  padding: 6px 12px;
  border-radius: 6px;
  border: 0;
  background: var(--dsw-alias-state-business-primary, #4f7cff);
  color: #fff;
  cursor: pointer;
}
.cvi-secondary {
  padding: 6px 12px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.32));
  background: transparent;
  color: inherit;
  cursor: pointer;
}
.cvi-note { font-size: 11px; color: var(--dsw-alias-label-secondary, #9aa0aa); margin: 4px 0 8px; }
.cvi-error { font-size: 11px; color: var(--dsw-alias-state-error-primary, #e06c75); margin: 4px 0; }
`

function ensureStyle() {
  if (typeof document === 'undefined') return
  if (document.getElementById('cvi-style')) return
  const style = document.createElement('style')
  style.id = 'cvi-style'
  style.textContent = CSS
  document.head.appendChild(style)
}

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

function SettingsDialog({ open, onClose, t }) {
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [models, setModels] = useState([])
  const [err, setErr] = useState('')
  const [savedNotice, setSavedNotice] = useState(false)
  const [form, setForm] = useState({
    proxyBaseUrl: 'https://9router.henmio.com/v1',
    sttMode: 'auto',
    sttModel: 'groq/whisper-large-v3-turbo',
    chatAudioModel: 'google/gemini-2.5-flash-lite',
    fixerModel: 'flash',
    language: 'vi',
    autoFix: true,
    sendContext: true,
    glossaryText: '',
    hasApiKey: false,
    apiKeyRestricted: false,
  })

  const refreshModels = useCallback(async (signal) => {
    try {
      const res = await fetch(`${API_BASE}/models`, { cache: 'no-store', signal })
      if (!res.ok) return
      const data = await res.json().catch(() => null)
      if (Array.isArray(data?.models)) setModels(data.models)
    } catch {
      // Discovery is optional; users can always enter a model ID manually.
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const controller = new AbortController()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    let active = true
    setLoading(true)
    setErr('')
    setSavedNotice(false)
    fetch(`${API_BASE}/config`, { cache: 'no-store', signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((cfg) => {
        if (!active) return
        setForm({
          proxyBaseUrl: cfg.proxyBaseUrl || 'https://9router.henmio.com/v1',
          sttMode: cfg.sttMode || 'auto',
          sttModel: cfg.sttModel || 'groq/whisper-large-v3-turbo',
          chatAudioModel: cfg.chatAudioModel || 'google/gemini-2.5-flash-lite',
          fixerModel: cfg.fixerModel || 'flash',
          language: cfg.language || 'vi',
          autoFix: cfg.autoFix !== false,
          sendContext: cfg.sendContext !== false,
          glossaryText: Array.isArray(cfg.glossary) ? cfg.glossary.join(', ') : '',
          hasApiKey: Boolean(cfg.hasApiKey),
          apiKeyRestricted: Boolean(cfg.apiKeyRestricted),
        })
        void refreshModels(controller.signal)
      })
      .catch((error) => {
        if (active && !controller.signal.aborted) {
          setErr(error instanceof Error ? error.message : String(error))
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
      controller.abort()
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose, refreshModels])

  if (!open || typeof document === 'undefined') return null

  const save = async (event) => {
    event.preventDefault()
    setSaving(true)
    setErr('')
    setSavedNotice(false)
    try {
      const res = await fetch(`${API_BASE}/config`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          proxyBaseUrl: form.proxyBaseUrl,
          sttMode: form.sttMode,
          sttModel: form.sttModel,
          chatAudioModel: form.chatAudioModel,
          fixerModel: form.fixerModel,
          language: form.language,
          autoFix: form.autoFix,
          sendContext: form.sendContext,
          glossary: form.glossaryText,
        }),
      })
      const payload = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(payload?.error || `HTTP ${res.status}`)
      setForm((prev) => ({
        ...prev,
        hasApiKey: Boolean(payload.hasApiKey),
        apiKeyRestricted: Boolean(payload.apiKeyRestricted),
      }))
      setSavedNotice(true)
      void refreshModels()
    } catch (error) {
      setErr(error instanceof Error ? error.message : String(error))
    } finally {
      setSaving(false)
    }
  }

  return createPortal(
    <div className="cvi-backdrop" onClick={onClose}>
      <form
        className="cvi-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={t('settings.title')}
        onClick={(e) => e.stopPropagation()}
        onSubmit={save}
      >
        <h3>{t('settings.title')}</h3>
        <div className="cvi-note">
          {t(form.apiKeyRestricted ? 'settings.apiKey.restricted' : form.hasApiKey ? 'settings.apiKey.present' : 'settings.apiKey.missing')}
        </div>
        {loading ? <div className="cvi-note">…</div> : (
          <>
            <div className="cvi-field">
              <label>{t('settings.baseUrl')}</label>
              <input value={form.proxyBaseUrl} onChange={(e) => setForm({ ...form, proxyBaseUrl: e.target.value })} placeholder="https://9router.henmio.com/v1" />
            </div>
            <div className="cvi-field">
              <label>{t('settings.sttMode')}</label>
              <select value={form.sttMode} onChange={(e) => setForm({ ...form, sttMode: e.target.value })}>
                <option value="auto">{t('settings.mode.auto')}</option>
                <option value="transcriptions">{t('settings.mode.transcriptions')}</option>
                <option value="chat-audio">{t('settings.mode.chatAudio')}</option>
              </select>
            </div>
            <div className="cvi-field">
              <label>{t('settings.sttModel')}</label>
              <div className="cvi-row" style={{ marginBottom: 0 }}>
                <input
                  style={{ flex: 1 }}
                  list="cvi-stt-models"
                  value={form.sttModel}
                  onChange={(e) => setForm({ ...form, sttModel: e.target.value })}
                />
                <datalist id="cvi-stt-models">
                  {models.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
                </datalist>
                <button type="button" className="cvi-secondary" onClick={() => void refreshModels()}>{t('settings.refreshModels')}</button>
              </div>
            </div>
            <div className="cvi-field">
              <label>{t('settings.chatAudioModel')}</label>
              <input value={form.chatAudioModel} onChange={(e) => setForm({ ...form, chatAudioModel: e.target.value })} />
            </div>
            <div className="cvi-field">
              <label>{t('settings.fixerModel')}</label>
              <input value={form.fixerModel} onChange={(e) => setForm({ ...form, fixerModel: e.target.value })} />
            </div>
            <div className="cvi-field">
              <label>{t('settings.language')}</label>
              <select value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })}>
                <option value="vi">Tiếng Việt (vi)</option>
                <option value="en">English (en)</option>
                <option value="auto">Auto</option>
              </select>
            </div>
            <div className="cvi-row">
              <input id="cvi-autofix" type="checkbox" checked={form.autoFix} onChange={(e) => setForm({ ...form, autoFix: e.target.checked })} />
              <label htmlFor="cvi-autofix">{t('settings.autoFix')}</label>
            </div>
            <div className="cvi-row">
              <input id="cvi-sendctx" type="checkbox" checked={form.sendContext} onChange={(e) => setForm({ ...form, sendContext: e.target.checked })} />
              <label htmlFor="cvi-sendctx">{t('settings.sendContext')}</label>
            </div>
            <div className="cvi-field">
              <label>{t('settings.glossary')}</label>
              <textarea rows={3} value={form.glossaryText} onChange={(e) => setForm({ ...form, glossaryText: e.target.value })} />
            </div>
          </>
        )}
        {err && <div className="cvi-error">{err}</div>}
        {savedNotice && <div className="cvi-note">{t('settings.saved')}</div>}
        <div className="cvi-actions">
          <button type="button" className="cvi-secondary" onClick={onClose}>{t('settings.close')}</button>
          <button type="submit" className="cvi-primary" disabled={saving || loading}>{saving ? t('settings.saving') : t('settings.save')}</button>
        </div>
      </form>
    </div>,
    document.body,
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

function VoiceActivity({ sessionId, useInput, inputActions, locked, onActiveChange, t }) {
  // Always call useInput unconditionally when provided by SessionStandardProps.
  const inputSnap = useInput((s) => s)
  const inputSnapRef = useRef(inputSnap)
  inputSnapRef.current = inputSnap

  const [phase, setPhase] = useState('idle') // idle | requesting | recording | transcribing | refining | feedback
  const [message, setMessage] = useState('')
  const [pendingText, setPendingText] = useState('')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [revertInfo, setRevertInfo] = useState(null) // { rawText, fixedText, showingRaw }
  const [limits, setLimits] = useState({ maxDurationSeconds: 120, maxAudioBytes: 8 * 1024 * 1024, autoFix: true })

  const activeRef = useRef(null)
  const genRef = useRef(0)
  const revertTimerRef = useRef(null)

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

  // Reset UI state, cancel active capture, and drop stale revert pills on session switch.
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
          if (run === genRef.current && activeRef.current === active) {
            setPhase('refining')
          }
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
      const inserted = inputActions.insertText(finalText, active.span)
      if (!inserted) {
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
    const effectiveLimits = limits
    fetch(`${API_BASE}/config`, { cache: 'no-store', signal: active.abort.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((cfg) => {
        if (cfg && run === genRef.current) {
          setLimits({
            maxDurationSeconds: cfg.maxDurationSeconds || 120,
            maxAudioBytes: cfg.maxAudioBytes || 8 * 1024 * 1024,
            autoFix: cfg.autoFix !== false,
          })
          if (activeRef.current) {
            activeRef.current.maxDurationSeconds = cfg.maxDurationSeconds || 120
            activeRef.current.maxAudioBytes = cfg.maxAudioBytes || 8 * 1024 * 1024
            activeRef.current.autoFix = cfg.autoFix !== false
          }
        }
      })
      .catch(() => {})

    const recording = new Recording()
    const active = {
      recording,
      abort: new AbortController(),
      span: inputActions.captureInsertion(),
      phase: 'requesting',
      maxDurationSeconds: effectiveLimits.maxDurationSeconds,
      maxAudioBytes: effectiveLimits.maxAudioBytes,
      autoFix: effectiveLimits.autoFix,
      timer: null,
      phaseTimer: null,
    }
    activeRef.current = active
    setPendingText('')
    setMessage('')
    setPhase('requesting')

    // Pre-fetch session & git Context Packet in parallel while user speaks.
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
    // Never duplicate text or wipe @file chips: hide the pill if exact safe replacement isn't possible.
    if (hasChips || !currentDraft.includes(fromText) || typeof inputActions.setDraft !== 'function') {
      setRevertInfo(null)
      return
    }
    const idx = currentDraft.lastIndexOf(fromText)
    const nextDraft = currentDraft.slice(0, idx) + toText + currentDraft.slice(idx + fromText.length)
    inputActions.setDraft(nextDraft)
    setRevertInfo({ ...revertInfo, showingRaw: !revertInfo.showingRaw })
    clearRevertSoon()
  }, [clearRevertSoon, inputActions, revertInfo])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (settingsOpen) return
      if (event.key === 'Escape' && activeRef.current) {
        event.preventDefault()
        cancel()
        return
      }
      if (shouldTriggerHotkey(event)) {
        event.preventDefault()
        if (activeRef.current?.phase === 'recording') void finish()
        else if (!activeRef.current && !locked) void start()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      if (revertTimerRef.current) window.clearTimeout(revertTimerRef.current)
      cancel()
    }
  }, [cancel, finish, locked, settingsOpen, start])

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
              <button type="button" className="cvi-link" onClick={toggleRevert}>
                {t(revertInfo.showingRaw ? 'revert.restore' : 'revert.raw')}
              </button>
            </span>
          )}
          <button
            type="button"
            className="cvi-btn"
            disabled={locked}
            title={t('mic.label')}
            aria-label={t('mic.label')}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => void start()}
          >
            <MicIcon />
          </button>
          <button
            type="button"
            className="cvi-btn"
            title={t('mic.settings')}
            aria-label={t('mic.settings')}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setSettingsOpen(true)}
          >
            <GearIcon />
          </button>
        </>
      ) : (
        <span className="cvi-bar" data-cvi-phase={phase}>
          <button type="button" className="cvi-btn" aria-label={t('mic.cancel')} onClick={cancel}>
            <CloseIcon />
          </button>
          {phase === 'recording' ? (
            <Waveform recording={activeRef.current?.recording} />
          ) : (
            <span className="cvi-status" role="status" title={pendingText || message}>
              {phase === 'feedback' ? message : t(`status.${phase}`)}
            </span>
          )}
          {phase === 'recording' && (
            <button type="button" className="cvi-btn" aria-label={t('mic.stop')} onClick={() => void finish()}>
              <StopIcon />
            </button>
          )}
          {phase === 'feedback' && pendingText && (
            <button type="button" className="cvi-link" onClick={insertPending}>{t('status.insert')}</button>
          )}
          {phase === 'feedback' && !pendingText && (
            <button type="button" className="cvi-btn" aria-label={t('mic.retry')} disabled={locked} onClick={() => void start()}>
              <MicIcon />
            </button>
          )}
        </span>
      )}
      <SettingsDialog open={settingsOpen} onClose={() => setSettingsOpen(false)} t={t} />
    </span>
  )
}

export function apply(ctx) {
  ensureStyle()
  ctx.effect(() => ctx.locale.register(NAMESPACE, { en: EN, vi: VI }), 'context-voice-input: locale')
  ctx.effect(
    () => ctx.slots.inject('conversation.input.activity', () =>
      ctx.slots.register({ name: 'conversation.input.activity', locale: NAMESPACE }, VoiceActivity)),
    'context-voice-input: activity slot',
  )
}
