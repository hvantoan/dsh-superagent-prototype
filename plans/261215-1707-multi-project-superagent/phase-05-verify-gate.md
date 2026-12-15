---
title: "Phase 5: Verify gate"
status: todo
---

# Phase 5: Verify gate

## Overview

A worker's `ready` report is a claim. The report tool does not record it: it claims the ready
state and enqueues a durable `verify` effect. The Executor runs the project's test command in the
ticket worktree; exit 0 makes the claim a `ready` report, anything else makes it `blocked` with a
redacted output tail. The effect row survives a crash, and the interrupted-assignment path must not
restart a worker that is only waiting for verification.

## Requirements

- [ ] `orchestrator_report` with `state: 'ready'` records `assignment.verifyingAt` and the claim in
      one transaction and enqueues a `verify` effect; it never records `ready` itself.
- [ ] The `verify` handler runs `project.testCommand` in `ticket.execution.directory` with the
      ticket environment plus `PATH` only, a 10-minute limit and a pid file under the state
      directory; exit 0 → `ready`, otherwise → `blocked` with the tail.
- [ ] `Assignments.interrupted` treats an assignment with `verifyingAt` and no later report as
      settled, so a restart resumes verification through the durable effect instead of restarting
      the worker.
- [ ] Before rerunning, the handler kills a live pid left by the crashed run.
- [ ] The tail is capped at 4000 characters and redacted (credential-shaped values, URL userinfo)
      before it is stored, shown or relayed.
- [ ] The panel shows the command, exit code, duration and tail.

## Files

- `src/core/model.ts` — `Assignment.verifyingAt`, `Assignment.verifyClaim`,
      `report.verify?: { command, exit, durationMs, tail, at }`.
- `src/core/assignments.ts` — the settled check for verifying assignments.
- `src/core/engine.ts` — `claimReady(ticketId, claim)` in `EngineForExecutor`.
- `src/core/tickets.ts` — the assignment write for `claimReady`.
- `src/app/tools/executor.ts` — the report tool calls `claimReady` for `ready`.
- `src/app/effects.ts` — `verify` effect kind and payload type.
- `src/app/runtime.ts` — wire `executor.requestVerify` into the Engine.
- `src/executor/dsh.ts` — the `verify` handler, command run, pid file, recovery kill.
- `src/infra/text.ts` — `redactSecrets`.
- `src/app/views/tickets.ts`, `src/client/execution.tsx`, `src/client/ticket.tsx`, locales.
- `docs/003`, `docs/005`, `docs/006`.

## TDD

`tests/verify-gate.spec.ts` using real `sh -c` commands in temp directories:

1. Report `ready` through the real tool → one `verify` effect, no `ready` report yet; then the
   handler runs `exit 0` → exactly one `ready` report with `verify.exit = 0`.
2. A command that writes to stderr and exits 1 → `blocked`, summary names the command, tail contains
   the output.
3. A command that sleeps past the limit → `blocked` with a timeout reason.
4. Crash simulation: `verifyingAt` set with the effect row still queued → restart runs it once and
   records exactly one report; the assignment is not restarted and the worker gets no recovery turn.
5. Orphan: a pid file pointing at a live `sleep` process → the handler kills it before rerunning
   (test with a real process, assert it is gone).
6. Environment: the command writes the absence of `SSH_AUTH_SOCK` and a credential-shaped variable to
   a file; assert both are absent.
7. Redaction: a failing command printing `token=...`, `Authorization: Bearer ...` and
   `https://user:pass@host` → the stored tail contains none of the values.
8. A project with an empty `testCommand` cannot launch (covered in phase 3); if the handler meets one
   anyway it reports `failed`, never `ready`.

## Implementation steps

1. Add the optional fields and the `verify` effect kind (JSON-only; no migration).
2. Implement `Engine.claimReady`: validate a live ticket and its running assignment, set
   `verifyingAt` + claim, then call the executor's `requestVerify` to enqueue the row inside the same
   transaction.
3. Change the report tool: `ready` → `claimReady`; other states unchanged.
4. Implement the `verify` handler with the environment allowlist, timeout, pid file, tail redaction
   and a final `engine.report` guarded by the assignment id and ticket liveness.
5. Update `Assignments.interrupted` and the resume path; add the orphan kill.
6. Panel: verify block and a retry that re-queues the effect.

## Verification

```bash
cd /home/vif/workspace/dsh-superagent-mp
npx vitest run tests/verify-gate.spec.ts
pnpm check
```

Manual: break a test in a fixture project, report `ready`, observe `blocked` with the tail; fix it,
retry, observe `ready`.

## Success criteria

No ticket reaches `ready` after this phase without a recorded passing test command; a crash during
verification produces one final report and no duplicate worker turn.

## Risk / rollback

The gate runs the project's command in the worker's worktree; a worker that edits the test script can
still pass it. This is a guardrail, not a security boundary — docs/003 states it. Reverting the commit
leaves the JSON fields unread; tickets stuck with `verifyingAt` wait for a person.

## Red Team Review (applied)

- The ready report never touches `DshExecutor`; the gate moves to the report tool plus a durable effect.
- `Store.atomic` is synchronous, so the subprocess runs after the transaction, never inside it.
- `Assignments.interrupted` would restart the worker; it must treat verifying as settled.
- A `kill -9` leaves the child alive; the pid file lets the next run kill it.
- The tail is untrusted text; redact before storing or relaying.