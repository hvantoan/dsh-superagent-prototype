---
title: "Phase 4: Dependencies"
status: done
---

# Phase 4: Dependencies

## Overview

A ticket may depend on other tickets. The launch effect refuses to start an assignment while any
dependency is unfinished and retries itself every five seconds, so a dependency's end releases the
waiting ticket through the same durable row that was blocked.

## Requirements

- [x] `Ticket.deps` lists ticket ids; creation validates that they exist, are live, and form no cycle.
- [x] No start path launches a ticket with an unfinished dependency: create, retry, input, wake,
      restart and host resume all funnel through the launch effect.
- [x] When a dependency ends successfully the waiting ticket launches within one retry (about 5 s).
- [x] When a dependency fails, the waiting ticket stays queued and the stage names the dependency.
- [x] `deps` is an optional JSON field read as `?? []`; no schema bump.

## Files

- `src/core/model.ts` — `Ticket.deps`, a pure `depsSatisfied(ticket, tickets)` helper.
- `src/core/tickets.ts` — accept with deps, cycle and referential checks.
- `src/executor/dsh.ts` — the check in `launchQueued`, before the slot is reserved, throwing `Later`.
- `src/app/views/tickets.ts`, `src/client/execution.tsx`, locales, `src/app/cards.ts`.
- `docs/001`, `docs/003`, `docs/005`.

## TDD

`tests/dependencies.spec.ts`:

1. Creating B with `deps: [A]` queues a launch effect that keeps retrying and starts nothing.
2. After A reports `ready` and ends, the next retry starts B exactly once.
3. After A ends `blocked`/`failed`, B stays queued and `ticketStage` names the dependency reason.
4. A cycle (`A → B → A`) is refused with a `UserError`; an unknown dependency is refused.
5. A host restart with B pending does not start B while A is unfinished.
6. A retry or a new input on B does not bypass the gate.

## Implementation steps

1. Add the field and the pure check.
2. Call the check at the top of `launchQueued` (after the pending/current check, before
   `slots.reserve`) and `throw new Later('A dependency has not finished')`.
3. Do not add a second check in the Engine; the effect handler is the single chokepoint.
4. Panel: choose deps from open tickets, show them in the detail and as a column; expose the reason
   when a ticket waits on a dependency.

## Verification

```bash
cd /home/vif/workspace/dsh-superagent-mp
npx vitest run tests/dependencies.spec.ts
pnpm check
```

## Success criteria

Dependency order holds through every start path, including a crash restart, without extra timers.

## Risk / rollback

A dependency that never finishes parks a ticket; the panel shows the reason and allows removing the
dependency. Because `deps` is JSON-only, reverting the commit leaves a readable database (schema
13) and simply ignores the field.

## Red Team Review (applied)

- `evaluateDue` never starts pending assignments, so the earlier "two-second pass" claim was false.
- Every start path converges on the `launch` effect; the gate belongs there, not in the Engine.
- `resume()` starts pending assignments directly, which is why the check must live in the handler.
- A schema bump for a JSON field is unnecessary; read it with a default.