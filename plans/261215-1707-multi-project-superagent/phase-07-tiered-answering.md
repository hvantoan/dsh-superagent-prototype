---
title: "Phase 7: Tiered answering"
status: done
---

# Phase 7: Tiered answering

## Overview

A worker needs a transport to ask the Main Session, and the Main Session needs a way to answer or
escalate. The worker gets `orchestrator_ask`; an answer becomes a `text` Input and is recorded with
its reason; an escalation becomes an Attention. Which questions are in-brief is decided by the
versioned prompts, not by code.

## Requirements

- [x] `orchestrator_ask` exists on the worker Session and records the question on the ticket and
      relays it to the Main Session; it never creates an Attention by itself.
- [x] `orchestrator_ticket_answer(ticketId, answer, reason)` records `{text, reason, at}` on the
      ticket and delivers the answer as a `text` Input; `reason` is required.
- [x] `orchestrator_ticket_escalate(ticketId, question, reason)` sets the ticket's Attention through
      the existing report path.
- [x] `prompts/worker.md` and `prompts/handoff-worker.md` say to ask the Main Session for in-brief
      technical questions; `prompts/orchestrator.md` and `prompts/handoff-orchestrator.md` say to
      answer in-brief questions and escalate only scope/schema/API/push changes.
- [x] The panel shows the pending question, the answers and their reasons.

## Files

- `src/core/model.ts` — `Ticket.questions?: { text, at, assignmentId }[]`,
      `Ticket.orchestratorAnswers?: { text, reason, at }[]`.
- `src/core/tickets.ts`, `src/core/engine.ts` — `ask`, `answer`, `escalate`; `EngineForMainSession`
      and `EngineForExecutor` entries.
- `src/app/tools/executor.ts` — `orchestrator_ask`.
- `src/app/tools/main.ts` — `orchestrator_ticket_answer`, `orchestrator_ticket_escalate`.
- `src/app/notices.ts` — relay the question to the Main Session.
- `prompts/worker.md`, `prompts/orchestrator.md`, `prompts/handoff-worker.md`,
  `prompts/handoff-orchestrator.md`.
- `src/app/cards.ts`, `src/app/views/tickets.ts`, `src/client/ticket.tsx`, locales.
- `docs/003`, `docs/004`, `docs/005`.

## TDD

`tests/tiered-answering.spec.ts` against the real tool hosts:

1. Worker calls `orchestrator_ask` → the ticket records the question, the Main Session receives one
   notice, and no Attention exists.
2. Main Session calls `orchestrator_ticket_answer` → the record is appended and exactly one `text`
   Input is delivered to the worker.
3. `orchestrator_ticket_escalate` → the ticket has an Attention with the question and reason.
4. Both tools refuse an empty reason; `answer` refuses an ended ticket.
5. Prompt contract: read `prompts/orchestrator.md` and `prompts/handoff-orchestrator.md` and assert
   the four escalation classes (scope, schema, API, push) are named, and read `prompts/worker.md`
   and `prompts/handoff-worker.md` and assert they say to ask the Main Session first.

## Implementation steps

1. Add the two optional fields (JSON-only; no migration).
2. Implement `Engine.ask` (records + relays), `Engine.answer` (records + delivers a `text` Input)
   and `Engine.escalate` (delegates to the existing report/attention path).
3. Register the worker and Main Session tools with descriptions that state the rule.
4. Rewrite the four prompt files; the built-in parts apply to the next model request without a
   version bump, since revisions only track team saves.
5. Panel: pending question, answers with reasons.

## Verification

```bash
cd /home/vif/workspace/dsh-superagent-mp
npx vitest run tests/tiered-answering.spec.ts
pnpm check
```

Manual: ask an in-brief question and confirm the answer arrives with its reason; ask for a schema
change and confirm an Attention appears.

## Success criteria

In-brief questions are answered without a person, out-of-brief questions always produce an Attention,
and the prompt files are pinned by tests.

## Risk / rollback

Prompt-only triage can drift; the prompt contract test and the tool descriptions pin the four classes.
Reverting the commit removes the tools and leaves the JSON fields unread.

## Red Team Review (applied)

- The worker had no transport to the Main Session; `send_message` is subagent-scoped and the worker is
  a top-level session. A dedicated ask tool is required.
- The handoff prompt parts, not only `worker.md`/`orchestrator.md`, drive the current behavior and
  must change with it.
- A success criterion about prompt behavior needs a test that reads the prompts.