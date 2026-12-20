---
title: "Context-Aware Voice Input Plugin via 9Router"
description: "Add @local/dsh-context-voice-input DSH plugin with 9Router Stage 1 STT, ctx.llm Stage 2 context fixer, deterministic guardrails, and conversation.input.activity UI."
status: completed
priority: P1
effort: 1d
branch: feat/context-voice-input
tags: [dsh, plugin, voice-input, 9router, tdd]
created: 2026-12-21
---

# Context-Aware Voice Input Plugin via 9Router

## Outcome

A standalone local DSH plugin (`plugins/context-voice-input`) mounted into `conversation.input.activity` that lets users dictate Vietnamese/English technical prompts via mic button or `Alt+Space`, transcribes via **9Router (`https://9router.henmio.com/v1`)**, fixes the transcript against current session conversation, draft tail, git branch/files, and project glossary via DSH `ctx.llm` (`flash`), guards against hallucination/prompt-injection/timeout, inserts safely via `TokenSpan` CAS, and offers 1-click revert to raw transcript.

## Constraints

- DSH `0.3.0-rc.3` local plugin layout matching `plugins/agent-browser-sidebar`.
- `conversation.input.activity` is `kind: 'single'`; keep `@deepseek-ai/dsh-experimental-voice-input-bundle` disabled.
- `dsh-llm` `ContentBlockMap` has no `audio` block: Stage 1 calls 9Router over HTTP; Stage 2 calls `ctx.llm.prepareCall()` out-of-band.
- Multipart uploads must be serialized synchronously into a `Buffer` (no undici streaming `FormData` abort crashes).
- Fixed popovers inside `conversation.input.activity` must portal to `document.body`.
- Host API key stays server-side only; redact secrets from Context Packet before outbound requests; never persist audio to disk; enforce `requireOwner(peer)` on all `/context-voice/*` routes with `auth: 'required'`.
- Hard audio limits: `<= 120s`, `<= 8 MiB`, canonical 16 kHz mono PCM16 WAV.

## Non-goals

- No WebSocket live streaming word-by-word in v1.
- No bidirectional Live Voice / TTS / barge-in.
- No auto-send bypassing user review.
- No local CPU STT (`faster-whisper` / `sherpa-onnx` / `sensevoice-local`).
- No `vt-agents` ticket/project sync in v1.

## Architecture

```mermaid
flowchart LR
  subgraph Client["Browser (conversation.input.activity)"]
    UI["Mic / Alt+Space / Esc"]
    REC["16kHz Mono PCM16 WAV + RMS"]
    DRAFT["Draft Tail + @file Labels"]
    INS["TokenSpan insertText + Raw Revert Pill"]
    CFG["Portaled Settings Popover"]
  end

  subgraph Host["DSH Host (@local/dsh-context-voice-input)"]
    ROUTES["/context-voice/{config,models,prefetch,transcribe}"]
    CTX["Context Collector (15s git cache)"]
    RED["Secret Redactor + Hotword Extractor"]
    STT["SttAdapter (9Router /audio/transcriptions | chat-audio fallback)"]
    FIX["Stage 2 ctx.llm Fixer (temp=0, 3s timeout)"]
    GRD["Deterministic Guardrails"]
  end

  UI --> REC --> ROUTES
  DRAFT --> ROUTES
  CFG --> ROUTES
  ROUTES --> CTX --> RED
  RED -->|"hotwords"| STT
  STT -->|"rawText"| FIX
  RED -->|"Context Packet"| FIX
  FIX --> GRD -->|"fixed + rawText"| INS
```

## Extension Trace (`SttAdapter`)

- **Stable contract:** `transcribeAudio({ wavBuffer, baseUrl, apiKey, sttMode, sttModel, chatAudioModel, language, prompt, signal, timeoutMs, fetchImpl }) -> { text, transport, model }`.
- **Variant 1 (primary):** `POST {baseUrl}/audio/transcriptions` using buffered `multipart/form-data`.
- **Variant 2 (auto fallback on HTTP 404/501):** `POST {baseUrl}/chat/completions` with `input_audio` `{ data, format: 'wav' }` and verbatim-only system prompt.
- **Proof:** `plugins/context-voice-input/check.mjs` runs both variants and `auto` 404-fallback against a real loopback mock HTTP server.

## Phases

| Phase | File | Status | Scope |
| --- | --- | --- | --- |
| 1 | [phase-01-host-core.md](./phase-01-host-core.md) | Completed | Pure host modules (`wav`, `redact`, `context`, `stt-adapter`, `fixer`) + Cordis `index.js` routes |
| 2 | [phase-02-client-ui.md](./phase-02-client-ui.md) | Completed | Browser capture/hotkey helpers, `conversation.input.activity` UI, Raw revert pill, portaled Settings popover, locales, `tsdown` build |
| 3 | [phase-03-verification-and-docs.md](./phase-03-verification-and-docs.md) | Completed | `check.mjs` TDD suite, `README.md`, root `pnpm check`, code review fixes |

## Acceptance Criteria

- [x] Settings expose `proxyBaseUrl` (default `https://9router.henmio.com/v1`), `sttMode`, `sttModel` (auto-discovered via `/models/stt` + free text), `chatAudioModel`, `fixerModel` (`flash`), `language`, `autoFix`, `sendContext`, `glossary` — persisted without leaking `proxyApiKey`.
- [x] Mic button + `Alt+Space` + `Escape` + waveform + 2-phase status + `TokenSpan` CAS insertion with manual `Insert` fallback on draft conflict.
- [x] Context Packet reads last 3–6 user/assistant text turns, 300-char draft tail, `@file` labels, cached git branch/status (15s TTL), and glossary, with secret redaction applied before outbound calls.
- [x] Guardrails block prompt-injection answers, refusals, meta-chatter, length ratio anomalies, and Stage 2 timeout (> 3s) by falling back cleanly to `rawText`.
- [x] 1-click revert pill toggles between `fixed` and `rawText` non-destructively.
- [x] `pnpm --dir plugins/context-voice-input build`, `node plugins/context-voice-input/check.mjs`, and `pnpm check` all exit 0.

## Gate Results

### Validation Gate
- Plan files follow whole-number `phase-NN-<name>.md` naming (`01`, `02`, `03`).
- Every requirement maps to concrete module ownership and automated checks in `check.mjs`.
- Links verified across `plan.md` and all phase files.

### Red-Team Gate (4-persona review)
1. **Assumptions:** 9Router instance may not yet expose `/v1/audio/transcriptions` or `/v1/models/stt` -> mitigated by `sttMode: 'auto'` fallback to `/v1/chat/completions` (`input_audio`) on HTTP 404/501 and graceful `models/stt` degradation.
2. **Failure:** Stage 2 LLM hangs, returns conversational answer, or user cancels mid-upload -> mitigated by buffered multipart upload (no undici streaming rejection), hard `timeoutMs` (3s) returning `rawText`, and deterministic guardrails (`ratio-expanded`, `ratio-shrunk`, refusal/meta-chatter filters).
3. **Scope:** No streaming WS, no TTS, no auto-send, no local CPU STT, no `vt-agents` coupling, no edits to existing core files.
4. **Security:** `auth: 'required'` + `requireOwner(peer)` on all routes; `proxyApiKey` never returned in `GET /config` or error messages; `redirect: 'error'` on outbound fetch; secret redactor scrubs Context Packet; `proxyBaseUrl` restricted to `http:`/`https:` without embedded credentials.
