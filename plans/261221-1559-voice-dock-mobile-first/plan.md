---
title: "Mobile-first VoiceDock in conversation.input.dock (order: 30)"
status: completed
branch: feat/voice-dock-mobile-first
target: dev
route: feature
---

# Plan: Mobile-first VoiceDock (`conversation.input.dock`)

## Outcome
Move the active voice recording/processing/feedback bar (`.cvi-bar`) and the revert bar (`.cvi-pill`) out of the cramped `conversation.input.activity` toolbar slot and into `conversation.input.dock` with `order: 30` (below `todo` at `order: 0` and `queue` at `order: 20`, closest to the composer card for mobile thumb reach). Keep the compact mic trigger button in `conversation.input.activity` without calling `onActiveChange(true)` so the composer toolbar and Send button never collapse.

## Constraints
- Do not modify DSH host code (`node_modules/@deepseek-ai/dsh`).
- Match `TodoPanel` / `QueueDock` dock geometry tokens (`--dsh-composer-side-clearance`, `--dsh-composer-dock-inset`, `--dsh-composer-card-max-width`, `--dsw-specific-menu`, `--dsw-radius-lg`, `--dsw-elevation-panel`).
- Preserve existing safety invariants: `TokenSpan` CAS (`captureInsertion`/`insertText`), `AbortController`, `Alt+Space`/`Escape` hotkeys, cleanup on session change/unmount.
- Mobile-first touch targets: ≥ 44×44px on `pointer: coarse`, readable wrapped error/conflict text, `role="status"` live region across every active phase including `recording`.

## Non-goals
- No changes to host STT pipeline (`src/host/*`), API routes, or `VoiceSettings.jsx`.
- No changes to `TodoDock` or `QueueDock`.

## Acceptance Criteria
1. When `phase === 'idle'` and `revertInfo === null`, `VoiceDock` renders `null` (0px height).
2. `VoiceDock` is registered in `conversation.input.dock` with `order: 30` (below `todo: 0` and `queue: 20`, directly above the composer card).
3. `VoiceActivity` keeps the mic trigger in `conversation.input.activity` without collapsing the toolbar; tapping mic while recording stops & transcribes (same toggle semantics as `Alt+Space`).
4. `VoiceDock` renders:
   - `recording`: `[Cancel] [pulse dot + timer 00:05 + flex:1 waveform] [Stop]`
   - `requesting` / `transcribing` / `refining`: `[Cancel] [spinner + full status text]`
   - `feedback`: wrapped status/error text + primary `Insert` (when `pendingText`) or `Retry` + `Close`
   - `revertInfo` (while `idle`): `[Fixed] [Use raw / Use fixed] [Close]`
5. On `pointer: coarse` / mobile, action buttons are ≥ 44px tall/wide and text wraps cleanly without ellipsis clipping.
6. `pnpm`/local `tsdown` builds `client.js` cleanly and `node plugins/context-voice-input/check.mjs` passes with new unit tests for `formatElapsedSeconds` and `voice-store` state transitions.

## Files to Create / Modify
- `plugins/context-voice-input/src/client/voice-store.js` (new): session-scoped store shared by `VoiceActivity` and `VoiceDock`.
- `plugins/context-voice-input/src/client/VoiceDock.jsx` (new): mobile-first dock card rendered in `conversation.input.dock` (`order: 30`).
- `plugins/context-voice-input/src/client/VoiceActivity.jsx`: slim mic trigger button subscribing to `voice-store` + global hotkey listener.
- `plugins/context-voice-input/src/client/index.jsx`: register `VoiceDock` into `conversation.input.dock` (`id: 'context-voice'`, `order: 30`).
- `plugins/context-voice-input/src/client/styles.css`: add mobile-first `.cvi-dock*` styles matching `TodoPanel`/`QueueDock`, remove cramped inline bar reliance, enlarge touch targets on `pointer: coarse`.
- `plugins/context-voice-input/src/client/locales.js`: add `mic.label.recording`, `mic.dismiss`, `dock.label` EN/VI strings.
- `plugins/context-voice-input/check.mjs`: add tests for `formatElapsedSeconds` and `voice-store` session isolation / lifecycle.
- `plugins/context-voice-input/client.js`: rebuilt bundle via `tsdown`.
