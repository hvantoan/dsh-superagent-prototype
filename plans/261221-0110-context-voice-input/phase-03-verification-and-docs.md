# Phase 03: Verification & Documentation

## Tasks

1. Implement `plugins/context-voice-input/check.mjs`:
   - WAV decode/validation/multipart buffer encoding tests.
   - Secret redactor tests.
   - Context Packet, `sendContext: false`, git cache, and hotword extraction tests.
   - 9Router mock server STT tests (`/models/stt`, `/audio/transcriptions`, `auto` 404→`chat-audio` fallback, abort safety, credential redaction).
   - Stage 2 fixer & guardrail matrix (≥ 10 Vi–En / prompt-injection / refusal / self-correction / length-ratio / timeout cases).
   - Full plugin HTTP route tests (auth/owner enforcement, `GET /config` never exposes `proxyApiKey`, `POST /config` persistence, `/prefetch`, `/transcribe` end-to-end).
   - Client pure helper tests (`encodeWave`, `audioBase64`, `trimSilence`, `sliceDraftTail`, `shouldTriggerHotkey`).
2. Write `plugins/context-voice-input/README.md` covering setup, disabling `@deepseek-ai/dsh-experimental-voice-input-bundle`, 9Router configuration (`https://9router.henmio.com/v1` vs `http://127.0.0.1:20128/v1`), API key env vars, HTTPS Secure Context requirement, and build/check commands.
3. Run:
   - `pnpm --dir plugins/context-voice-input build`
   - `node plugins/context-voice-input/check.mjs`
   - `pnpm check`
   - `node .gitnexus/run.cjs detect-changes --scope all --repo .`
4. Run fresh-context `code-reviewer` subagent and resolve any Critical/Important findings.
