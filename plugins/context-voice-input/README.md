# Context-Aware Voice Input (`@local/dsh-context-voice-input`)

A standalone local plugin for DeepSeek Harness (`DSH 0.3.0-rc.3`) that adds context-aware Vietnamese/English voice dictation right into the chat composer (`conversation.input.activity`).

## How it works

1. **Capture (Browser):** Mic button or `Alt+Space` toggles recording (`Escape` cancels). Audio is captured as canonical 16 kHz mono PCM16 WAV with silence trimming and live RMS waveform bars.
2. **Context Packet (Host):** Pre-fetched on recording start (`POST /context-voice/prefetch`). Collects the last 3–6 user/assistant text turns, the trailing 300 characters of the draft before the cursor, `@file` chip labels, cached git branch & status (15s TTL, max 25 files), and your custom glossary. Secrets (API keys, Bearer tokens, PEM blocks, env assignments) are redacted before any outbound call.
3. **Stage 1 STT (9Router Proxy Center):** Sends audio + extracted technical hotwords through an OpenAI-compatible proxy (default **`https://9router.henmio.com/v1`**):
   - `POST {baseUrl}/audio/transcriptions` using synchronous single-`Buffer` `multipart/form-data` (prevents undici unhandled rejections on early abort).
   - Automatic fallback to `POST {baseUrl}/chat/completions` (`input_audio` WAV) when `sttMode` is `auto` and the proxy returns HTTP `404` or `501`.
   - Model discovery via `GET {baseUrl}/models/stt` with manual override fallback.
4. **Stage 2 Context Fixer (`ctx.llm`):** Calls DSH's configured fast route (default `flash`) out-of-band (`temperature: 0`, minimal/off reasoning, hard 3s timeout) with strict XML-delimited anti-injection instructions to fix technical spelling, strip filler words, resolve spoken self-corrections, and continue cleanly from the draft.
5. **Guardrails & Non-Destructive UX:** Deterministic checks block conversational answers, refusals, meta-chatter, abnormal length ratios (`ratio-expanded` / `ratio-shrunk`), and timeouts by falling back to `rawText`. Results insert via `TokenSpan` CAS (`inputActions.insertText`), followed by a compact 1-click revert pill (**Fixed · Use raw** / **Đã sửa · Dùng bản gốc**).

## Installation in DSH

1. **Disable `@deepseek-ai/dsh-experimental-voice-input-bundle`** if enabled — `conversation.input.activity` is a single-occupant slot (`kind: 'single'`).
2. Add the local plugin path to your DSH profile's `cordis.patch.yml`:

```yaml
- insert:
    - id: context-voice-input
      name: '@local/dsh-context-voice-input'
      config:
        proxyBaseUrl: 'https://9router.henmio.com/v1' # or http://127.0.0.1:20128/v1 when colocated
        sttMode: 'auto'
        sttModel: 'groq/whisper-large-v3-turbo'
        chatAudioModel: 'google/gemini-2.5-flash-lite'
        fixerModel: 'flash'
        language: 'vi'
        autoFix: true
        sendContext: true
```

3. Provide the 9Router API key on the DSH Host via environment variable (resolved in order; never sent to the browser, and forwarded **only** when `proxyBaseUrl` shares the configured origin):
   - `DSH_VOICE_API_KEY`
   - `NINEROUTER_API_KEY`
   - Or `config.proxyApiKey` in your profile patch.

4. Open DSH Web over **`https://`** (e.g., `https://agents.henmio.com/`) or **`http://localhost`**. Browsers block `navigator.mediaDevices.getUserMedia` on insecure plain-HTTP LAN origins.

## Settings & Persistence

Click the gear icon next to the microphone button to edit `proxyBaseUrl`, `sttMode`, `sttModel` (auto-discovered via `/context-voice/models`), `chatAudioModel`, `fixerModel`, `language`, `autoFix`, `sendContext`, and `glossary`. Non-secret preferences persist to `~/.dsh/context-voice-input/prefs.json` and take effect immediately without restarting the plugin.

## Development & Verification

```bash
pnpm --dir plugins/context-voice-input build
node plugins/context-voice-input/check.mjs
```

## Security & Limits

- All `/context-voice/*` routes enforce `auth: 'required'` and `peer.principal.kind === 'owner'`.
- `GET /context-voice/config` never returns `proxyApiKey` (only `hasApiKey: boolean`).
- Outbound proxy calls use `redirect: 'error'`.
- Audio is never written to disk; hard limits are `120s` and `8 MiB` per recording.
- v1 does not include word-by-word WebSocket streaming, live TTS, auto-send, or local CPU STT.
