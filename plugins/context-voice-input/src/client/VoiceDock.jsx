/**
 * Mobile-first Voice Dock (`conversation.input.dock`, order 30).
 * Positioned directly below `todo` (0) and `queue` (20), right above the composer card
 * for comfortable one-handed thumb reach and full-width readability.
 */
import { useEffect, useState, useSyncExternalStore } from 'react'
import { Button, StateDot } from '@deepseek-ai/dsh-client-ui-primitives/client'
import { formatElapsedSeconds, getVoiceSessionStore } from './voice-store.js'

const WAVE_BAR_COUNT = 18

function MicIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 10a7 7 0 0 0 14 0" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
    </svg>
  )
}

function StopIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="5" y="5" width="14" height="14" rx="2.5" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  )
}

function Waveform({ recording }) {
  const [levels, setLevels] = useState(() => Array.from({ length: WAVE_BAR_COUNT }, (_, i) => 4 + (i % 3) * 2))
  useEffect(() => {
    if (!recording) return
    const timer = window.setInterval(() => {
      const rms = recording.amplitude()
      const scaled = Math.min(22, Math.max(4, Math.round(rms * 180)))
      setLevels((prev) => [...prev.slice(1), scaled])
    }, 80)
    return () => window.clearInterval(timer)
  }, [recording])
  return (
    <span className="cvi-dock-wave" aria-hidden="true">
      {levels.map((h, idx) => (
        <span key={idx} className="cvi-dock-wave-bar" style={{ height: `${h}px` }} />
      ))}
    </span>
  )
}

export function createVoiceDock() {
  return function VoiceDock({ sessionId, useInput, inputActions, t }) {
    const store = getVoiceSessionStore(sessionId)
    const inputSnap = useInput((s) => s)
    store.syncContext({ sessionId, inputSnap, inputActions, t })

    useEffect(() => store.retain(), [store])

    const snap = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot)
    const { phase, message, pendingText, revertInfo, elapsedSeconds, maxDurationSeconds, recording } = snap

    if (phase === 'idle' && !revertInfo) return null

    const isProcessing = phase === 'requesting' || phase === 'transcribing' || phase === 'refining'

    return (
      <section
        className="cvi-dock"
        data-cvi-phase={phase}
        data-testid="cvi-voice-dock"
        aria-label={t('dock.label')}
      >
        {phase === 'recording' && (
          <div className="cvi-dock-row cvi-dock-recording">
            <button
              type="button"
              className="cvi-dock-icon-btn"
              aria-label={t('mic.cancel')}
              onMouseDown={(e) => e.preventDefault()}
              onClick={store.cancel}
            >
              <CloseIcon />
            </button>
            <div className="cvi-dock-meter">
              <span className="cvi-rec-dot" aria-hidden="true" />
              <span className="cvi-dock-timer" aria-hidden="true">
                {formatElapsedSeconds(elapsedSeconds)}
              </span>
              <span className="cvi-sr-only" role="status">
                {`${t('status.recording')} ${formatElapsedSeconds(elapsedSeconds)} / ${formatElapsedSeconds(maxDurationSeconds)}`}
              </span>
              <Waveform recording={recording} />
            </div>
            <button
              type="button"
              className="cvi-dock-stop-btn"
              aria-label={t('mic.stop')}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => void store.finish()}
            >
              <StopIcon />
              <span>{t('mic.stopShort')}</span>
            </button>
          </div>
        )}

        {isProcessing && (
          <div className="cvi-dock-row">
            <button
              type="button"
              className="cvi-dock-icon-btn"
              aria-label={t('mic.cancel')}
              onMouseDown={(e) => e.preventDefault()}
              onClick={store.cancel}
            >
              <CloseIcon />
            </button>
            <span className="cvi-dock-status" role="status">
              <StateDot state="ongoing" size={10} />
              <span>{t(`status.${phase}`)}</span>
            </span>
          </div>
        )}

        {phase === 'feedback' && (
          <div className="cvi-dock-feedback">
            <div className="cvi-dock-feedback-text" role="status">
              {message}
            </div>
            <div className="cvi-dock-feedback-actions">
              {pendingText ? (
                <Button variant="primary" size="sm" className="cvi-dock-action-btn" onClick={store.insertPending}>
                  {t('status.insert')}
                </Button>
              ) : (
                <Button variant="primary" size="sm" className="cvi-dock-action-btn" onClick={() => void store.start()}>
                  <MicIcon />
                  <span>{t('mic.retry')}</span>
                </Button>
              )}
              <Button variant="ghost" size="sm" className="cvi-dock-action-btn" onClick={store.dismissFeedback}>
                {t('mic.dismiss')}
              </Button>
            </div>
          </div>
        )}

        {phase === 'idle' && revertInfo && (
          <div className="cvi-dock-row cvi-dock-revert">
            <span className="cvi-dock-revert-label" role="status">
              {t('revert.fixed')}
            </span>
            <div className="cvi-dock-revert-actions">
              <Button variant="ghost" size="sm" className="cvi-dock-action-btn" onClick={store.toggleRevert}>
                {t(revertInfo.showingRaw ? 'revert.restore' : 'revert.raw')}
              </Button>
              <button
                type="button"
                className="cvi-dock-icon-btn cvi-dock-icon-btn-sm"
                aria-label={t('mic.dismiss')}
                onClick={store.dismissRevert}
              >
                <CloseIcon />
              </button>
            </div>
          </div>
        )}
      </section>
    )
  }
}
