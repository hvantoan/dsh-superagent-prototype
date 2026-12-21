# Context-Aware Voice Input (`@local/dsh-context-voice-input`)

A standalone local plugin for DeepSeek Harness (`DSH 0.3.0-rc.3`) that adds context-aware Vietnamese/English voice dictation into the chat composer (`conversation.input.activity`) and mounts its settings inside **`vt-agents → Settings → Voice Input`**.

## How it works

1. **Capture (Browser):** Mic button or `Alt+Space` toggles recording (`Escape` cancels). Captures canonical 16 kHz mono PCM16 WAV with silence trimming and live RMS waveform bars.
2. **Context Packet (Host):** Pre-fetched on recording start (`POST /context-voice/prefetch`). Collects the last 3–6 user/assistant text turns, the trailing 300 characters of the draft, `@file` labels, cached git branch & status (15s TTL, max 25 files), and your glossary. Secrets are redacted before any outbound call.
3. **Stage 1 STT (DSH Provider Reuse or Custom Proxy):**
   - **DSH Provider (`sttSource: 'dsh-provider'`):** Reuses `baseURL` from `ctx.settings.describe()` (`llm-pi-ai`) and resolves API keys per-request through `ctx.credentials` (record first, then ref, then env) — never exposed to the browser.
   - **Custom Proxy (`sttSource: 'custom'`):** Defaults to **`https://9router.henmio.com/v1`** (or `http://127.0.0.1:20128/v1` when colocated).
   - Sends buffered `multipart/form-data` to `POST {baseUrl}/audio/transcriptions`, with `auto` fallback to `POST {baseUrl}/chat/completions` (`input_audio` WAV) on HTTP `404`/`501`.
4. **Stage 2 Context Fixer (`ctx.llm`):** Uses any model registered in DSH `ctx.llm` (default `flash`, selectable from dropdown in Settings) out-of-band (`temperature: 0`, minimal/off reasoning, hard 3s timeout) with XML-delimited anti-injection instructions and deterministic guardrails.
5. **Non-Destructive UX:** Inserts via `TokenSpan` CAS (`inputActions.insertText`), followed by a 1-click revert pill (**Fixed · Use raw** / **Đã sửa · Dùng bản gốc**).

## Unified Settings & UI

- Settings live in **`vt-agents → Settings → Voice Input`**, rendered with DSH's runtime `@deepseek-ai/dsh-client-ui-primitives/client` (0 KB bundled UI library overhead). Model fields use the shared `ModelCombobox` (grouped API models, typing filter, 80-row DOM cap, custom model IDs).
- The gear icon next to the microphone is a 1-click shortcut to `vt-agents → Settings → Voice Input` (hidden gracefully when `vt-agents` is not installed).
- Non-secret preferences persist atomically (`0o600`) to `~/.dsh/context-voice-input/prefs.json` and apply immediately without restarting DSH.

## Host Endpoints (Owner-Only, `auth: 'required'`)

- `GET/POST /context-voice/config`
- `GET /context-voice/providers` (sanitized DSH `llm-pi-ai` providers; never returns keys)
- `GET /context-voice/fixer-models` (DSH `ctx.llm` catalog)
- `GET /context-voice/models` (discovers `{baseUrl}/models/stt` and `{baseUrl}/models` in parallel; `audioInput` preserved; 60s cache keyed by baseUrl + hashed API key; `?refresh=1` bypasses cache; errors are redacted and never cached)
- `POST /context-voice/prefetch`
- `POST /context-voice/transcribe`

## Development & Verification

```bash
pnpm --dir plugins/context-voice-input build
node plugins/context-voice-input/check.mjs
```

## Security & Limits

- Disable `@deepseek-ai/dsh-experimental-voice-input-bundle` because `conversation.input.activity` is a single-occupant slot.
- Host API keys for custom proxy are resolved from `DSH_VOICE_API_KEY`, `NINEROUTER_API_KEY`, or `config.proxyApiKey`, and forwarded **only** when `proxyBaseUrl` matches the configured origin.
- Browser `getUserMedia` requires `https://` or `http://localhost`.
- Audio is never written to disk; limits are `120s` and `8 MiB`.
