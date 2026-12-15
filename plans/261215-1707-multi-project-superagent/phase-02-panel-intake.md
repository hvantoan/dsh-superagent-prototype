---
title: "Phase 2: Panel intake"
status: todo
---

# Phase 2: Panel intake

## Overview

A ticket is created from the management panel without any external source: one Engine command
writes the synthesized Trigger, the Decision and the Ticket in one transaction, and the existing
accept path (including `prepareTicket` and `executor.start`) takes over. No evaluator or assessor
is involved because the operator already decided.

## Requirements

- [ ] `POST tickets` (under `/orchestrator/api/`) accepts `{title, brief, name?}` and creates a ticket.
- [ ] The accept outcome is complete: a valid `name` for `WorktreeNameSchema` (explicit or derived
      from the title, refused when neither works), `title` and `scope`, so the real `prepare` path runs.
- [ ] The synthesized Trigger carries `threads` (one `panel` thread), `actor`, `human`,
      addressed: 'direct', `at`, `text` = brief and `meta`, so `threadKey(threads[0])` and the
      assignment card work.
- [ ] The mandate uses `via: 'panel'`; `Policy.revalidate` accepts it explicitly and the docs state
      that source policy cannot revoke it (only a stop or the ticket's end).
- [ ] The Execution panel has a "New task" form and the list shows the new ticket.

## Files

- `src/core/model.ts` — `MandateBasis` variant `{ via: 'panel' }`.
- `src/policy.ts` — the `revalidate` branch for panel mandates.
- `src/core/tickets.ts` — a panel accept entry that reuses `create`.
- `src/core/engine.ts` — `createFromPanel` added to `EngineForPeople`.
- `src/app/http.ts` — the `'POST tickets'` route and its schema.
- `src/app/views/tickets.ts`, `src/app/cards.ts`.
- `src/client/execution.tsx`, `src/client/ticket.tsx`, `src/client/locales.ts`.
- `docs/002` (authorization), `docs/003` (execution), `docs/005` (panel).

## TDD

`tests/panel-intake.spec.ts` against the real `Runtime` host and the real `DshExecutor.prepare`,
not a bare fake:

1. `createFromPanel` writes one ticket whose origin trigger is `panel` with one thread, a
   `via: 'panel'` mandate, a valid `execution.name`, and a directory under the execution root.
2. The `launch` effect exists for the new assignment, and a `panel` thread subscription was written.
3. A title that cannot yield a valid worktree name without an explicit `name` is refused with 400;
   a traversal-shaped name is refused by `WorktreeNameSchema`.
4. `policy.revalidate` accepts the panel mandate; a ticket resuming with it keeps it.
5. `POST tickets` refuses an empty title or an over-long brief with 400.
6. The worker's first message reads the brief: the origin trigger is delivered alongside the
   assignment, and the assignment text carries the accepted scope and any note.

## Implementation steps

1. Add the mandate variant and an explicit `revalidate` branch; document it as operator authority.
2. Implement `Engine.createFromPanel`: inside one `atomic`, save the trigger (with its panel thread),
   save an `explicitRouted` decision, and call `Tickets.create` with the panel mandate and a complete
   accept outcome (`title`, `scope`, `name`, optional `note` = brief summary).
3. Derive the name from the title with `WorktreeNameSchema`; when it cannot be derived, require
   `name`.
4. Add the route with the existing convention and same-origin check; wire the form.
5. Keep the Feishu path untouched.

## Verification

```bash
cd /home/vif/workspace/dsh-superagent-mp
npx vitest run tests/panel-intake.spec.ts tests/http.spec.ts
pnpm check
```

Manual acceptance (record the outcome): with a dedicated profile and a fresh `stateDir` — never the
operator's `~/.dsh/state/superagent` — create a task from the panel, then check the ticket directory
and `pstree -p "$(pgrep -f 'dsh --profile superagent-accept' | head -1)" | grep -ci orca` = 0. The
git worktree appears only when the project's prepare command runs `git worktree add`; the executor
creates the directory.

## Success criteria

A panel ticket exists in SQLite, its value passes the real prepare path, its assignment is queued
through the normal launch effect, and its directory is under the execution root.

## Risk / rollback

The management API is loopback-only, same-origin and credential-less by design (docs/006): any
process of the operator's OS user can call it, including a worker shell. This phase adds no new
credential system; it documents the boundary and validates every input. Revert the commit to remove
the route.

## Red Team Review (applied)

- The trigger must have threads; `threadKey(trigger.threads[0]!)` throws otherwise.
- `ticketExecution` validates the worktree name; the panel must supply or derive a valid one.
- The brief reaches the worker as the origin trigger, not as the assignment text; both are delivered.
- `EngineForPeople` is the existing panel port; no `EngineForPanel`.
- The route is `'POST tickets'` under `/orchestrator/api/`, not `/api/tickets`.