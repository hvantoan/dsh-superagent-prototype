# Phase 02: Client UI & Bundle

## Modules

1. `plugins/context-voice-input/src/client/audio.js`
   - Pure helpers: `encodeWave(samples)`, `audioBase64(bytes)`, `trimSilence(samples, sampleRate)`, `sliceDraftTail(draft, maxChars)`, `shouldTriggerHotkey(event)`.
   - Browser `Recording` class: `getUserMedia`, `AnalyserNode` RMS meter, `MediaRecorder`, `OfflineAudioContext` 16 kHz mono resampling, idempotent cleanup.
2. `plugins/context-voice-input/src/client/index.jsx`
   - Registers EN/VI locale strings and mounts `VoiceActivity` into `conversation.input.activity`.
   - Mic trigger, `Alt+Space` toggle, `Escape` cancel, waveform bars, 2-phase status (`Đang nhận dạng…` / `Đang chỉnh theo ngữ cảnh…`).
   - Fires `/context-voice/prefetch` on recording start; reads draft tail & `@file` references safely.
   - Inserts via `inputActions.insertText(text, span)` with conflict fallback `Chèn` button.
   - Non-destructive 1-click revert pill (`Đã sửa · Bản gốc` ↔ `Fixed · Raw`).
   - Settings popover portaled to `document.body` (never clipped by composer).
3. Packaging: `package.json`, `cordis.patch.yml`, `tsdown.config.ts` (`window.__ModuleLoader__.load`, neverBundle react), `tsconfig.json`, `icon.svg`, `locale/en.json`, `locale/vi.json`.

## Verification

- `pnpm --dir plugins/context-voice-input build` emits `client.js` cleanly with loader banner/footer and externalized React imports.
- Client pure helper tests pass in `check.mjs`.
