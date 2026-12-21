/**
 * Composer microphone trigger (`conversation.input.activity`).
 * Active recording/processing/feedback/revert UI lives in `VoiceDock`
 * (`conversation.input.dock`, order 30) so the toolbar and Send button never collapse.
 */
import { useEffect, useLayoutEffect, useSyncExternalStore } from 'react'
import { Tooltip } from '@deepseek-ai/dsh-client-ui-primitives/client'
import { shouldTriggerHotkey } from './audio.js'
import { getVoiceSessionStore } from './voice-store.js'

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

export function createVoiceActivity() {
  return function VoiceActivity({ sessionId, useInput, inputActions, locked, onActiveChange, t }) {
    const store = getVoiceSessionStore(sessionId)
    const inputSnap = useInput((s) => s)
    store.syncContext({ sessionId, inputSnap, inputActions, locked, t })

    // Never collapse the composer toolbar: VoiceDock owns the expanded surface.
    useLayoutEffect(() => {
      onActiveChange?.(false)
    }, [onActiveChange])

    useEffect(() => store.retain(), [store])

    const snap = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot)
    const { phase } = snap
    const isRecording = phase === 'recording'
    const isBusy = phase === 'requesting' || phase === 'transcribing' || phase === 'refining'

    // Attach global hotkey listener once per active store.
    useEffect(() => {
      const onKeyDown = (event) => {
        if (event.key === 'Escape' && store.isActive()) {
          event.preventDefault()
          store.cancel()
          return
        }
        if (shouldTriggerHotkey(event)) {
          event.preventDefault()
          if (store.isRecording()) void store.finish()
          else if (!store.isActive() && !store.isLocked()) void store.start()
        }
      }
      document.addEventListener('keydown', onKeyDown)
      return () => { document.removeEventListener('keydown', onKeyDown) }
    }, [store])

    const handleClick = () => {
      if (isRecording) {
        void store.finish()
      } else if (!isBusy && !locked) {
        void store.start()
      }
    }

    const label = isRecording ? t('mic.label.recording') : t('mic.label')

    return (
      <span className="cvi-root">
        <Tooltip label={label} side="top" portal>
          <button
            type="button"
            className="cvi-mic-icon"
            data-cvi-recording={isRecording ? 'true' : undefined}
            aria-pressed={isRecording}
            disabled={locked || isBusy}
            aria-label={label}
            onMouseDown={(e) => e.preventDefault()}
            onClick={handleClick}
          >
            <MicIcon />
          </button>
        </Tooltip>
      </span>
    )
  }
}
