# Phase 01: Host Core & Routes

## Modules (Pure ESM `.js`)

1. `plugins/context-voice-input/src/host/wav.js`
   - `decodeBase64Audio(base64, maxAudioBytes)` — canonical base64 check + byte limit.
   - `validateWave(buffer, maxDurationSeconds)` — canonical RIFF/WAVE PCM16 mono 16 kHz header and `data` chunk validation.
   - `buildMultipartFormData(fields, file)` — synchronous single-`Buffer` multipart encoder.
2. `plugins/context-voice-input/src/host/redact.js`
   - `redactSecrets(text)` — masks Bearer tokens, `sk-*`, `ghp_*`/`gho_*`/`github_pat_*`, `AIza*`, `AKIA*`, PEM blocks, and `KEY/TOKEN/SECRET/PASSWORD=...` values.
3. `plugins/context-voice-input/src/host/context.js`
   - `extractHotwords(packet, maxCount = 60)` — extracts unique technical identifiers for Stage 1 STT prompt hints.
   - `collectContextPacket(...)` — gathers last 3–6 text turns (`readEvents()` / `snapshotEvents()`), 300-char draft tail, `@file` labels, 15s cached git branch/status (max 25 files, 1.5s timeout), glossary, respects `sendContext`, redacts all fields.
4. `plugins/context-voice-input/src/host/stt-adapter.js`
   - `normalizeBaseUrl(input)` — validates `http:`/`https:`, forbids credentials/hash, trims trailing slash, appends `/v1` when bare origin.
   - `listSttModels(...)` — `GET ${baseUrl}/models/stt` with `redirect: 'error'`, 8s timeout.
   - `transcribeAudio(...)` — supports `transcriptions`, `chat-audio`, and `auto` (404/501 fallback).
5. `plugins/context-voice-input/src/host/fixer.js`
   - `buildFixerMessages(rawText, packet)` — anti-answering / anti-injection system prompt + XML-delimited data blocks.
   - `applyGuardrails(rawText, candidateText)` — strips wrappers/meta-chatter, blocks refusals and abnormal length ratios.
   - `fixTranscriptWithContext(...)` — `ctx.llm.prepareCall()` primary path (low/off reasoning, `temperature: 0`, hard 3s timeout), optional proxy `/chat/completions` fallback when `ctx.llm` has no route, always falls back to `rawText` on error.
6. `plugins/context-voice-input/index.js`
   - Cordis plugin `@local/dsh-context-voice-input`, `inject = ['webServer']`, `.volatile()` `schemastery` config, key env resolution (`DSH_VOICE_API_KEY` → `NINEROUTER_API_KEY` → `OPENROUTER_API_KEY`), JSON prefs persistence.
   - Owner-only `auth: 'required'` routes: `GET/POST /context-voice/config`, `GET /context-voice/models`, `POST /context-voice/prefetch`, `POST /context-voice/transcribe`.

## Verification

- All unit and loopback HTTP integration tests in `check.mjs` pass.
