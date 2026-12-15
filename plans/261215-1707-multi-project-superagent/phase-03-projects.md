---
title: "Phase 3: Projects"
status: todo
---

# Phase 3: Projects

## Overview

Every ticket belongs to a project. A project is a validated, guarded settings row carrying its own
repository root, execution root, prepare command, test command and model. Schema 13 backfills
existing tickets and moves the old executor directory/prepare into a default project.

## Requirements

- [ ] `settings.projects` is a non-empty array with a default project, so `SettingsSchema.parse({})`
      still yields usable settings; ids are unique.
- [ ] `repoRoot` and `executionRoot` are absolute or empty (empty means `<stateDir>/work` and
      `<stateDir>/work/<id>`); `Ticket.project` is required after backfill.
- [ ] Root, prepare, test and model resolve from the ticket's project; `executor.model` stays as the
      global fallback, while `executor.directory`/`prepare` are removed.
- [ ] A project with an empty `testCommand` is *incomplete*: creating or launching a ticket for it is
      refused with a clear reason, so the verify gate can never fail open.
- [ ] The `projects` settings block is guarded like `executor`: a non-panel origin cannot change a
      root, a prepare command or a test command.
- [ ] A project referenced by a live ticket cannot be deleted; it can be disabled.
- [ ] Schema 13 rewrites current and historical settings, removing the moved executor keys.

## Files

- `src/policy.ts` — `ProjectSchema`, `settings.projects`, `SettingsBlock` gains `'projects'`.
- `src/core/model.ts` — `Ticket.project`.
- `src/app/settings.ts` — `BLOCKS.projects`, `block()`, fingerprint extended with project shell fields.
- `src/app/settings-history.ts`, `src/app/resources.ts`, `src/app/views/settings.ts` — model/labels.
- `src/app/http.ts` — `SettingsBlockSchema` gains `'projects'`.
- `src/client/settings*.tsx`, `src/client/execution.tsx`, locales.
- `src/app/migration.ts` — `migrateTo13`, structural normalization.
- `src/app/store.ts` — the migration chain.
- `src/executor/dsh.ts` — `ticketExecution`/prepare use the project.
- `src/app/execution-environment.ts` — `executionRoot(project, stateDir)`.
- `src/app/sessions.ts`, `src/app/role-models.ts` — project model with the executor fallback.
- `docs/001`, `docs/003`, `docs/005`, `docs/006`, `docs/007`.

## TDD

`tests/projects.spec.ts`:

1. Two projects on different roots: tickets in each get directories under their own root, and the
   prepare command called is that project's.
2. Model resolution: project model wins, `executor.model` is the fallback.
3. A project with an empty `testCommand`, a relative root, or a duplicate id: the first refuses
   creation with a reason, the others fail validation.
4. Non-panel origins cannot change `repoRoot`, `executionRoot`, `prepare` or `testCommand`; the panel can.
5. Deleting a project with a live ticket is refused; disabling it blocks new launches.
6. Migration: a schema-12 database with tickets and old executor `directory`/`prepare` opens at 13
   with one default project, every ticket pointing at it, `executor.model` preserved, and no moved
   key left in current or historical settings.
7. Migration: a schema-10 database still reaches 13 and reads valid settings.
8. `SettingsSchema.parse({})` yields one default project and no executor directory/prepare.

## Implementation steps

1. Add `ProjectSchema` with defaults (id `default`, empty roots and commands, null model) and
   `settings.projects` defaulting to that one project; extend `SettingsBlock`, `BLOCKS`, `block()`
   and `SettingsBlockSchema`.
2. Extend the `environment()` fingerprint with the project shell fields so the panel-only guard
   covers them.
3. Add `Ticket.project`; resolve `ticketExecution`, `ticketEnvironment`, `executionRoot` and
   `initializeRoleModel` through the project, keeping `executor.model` as fallback.
4. `migrateTo13`: build the default project from the old executor block, backfill tickets, remove
   `directory`/`prepare` from the current snapshot and every `settings-version:` snapshot; wire the
   chain in `store.ts`.
5. Refuse ticket creation and launches for an incomplete project (empty `testCommand`).
6. Panel: project editor, project field in the new-task form and ticket detail.

## Verification

```bash
cd /home/vif/workspace/dsh-superagent-mp
npx vitest run tests/projects.spec.ts tests/migration.spec.ts tests/settings.spec.ts
pnpm check
```

## Success criteria

Two projects run side by side without sharing a root, a prepare command, a test command or a model;
an upgraded database keeps every ticket and reads valid settings.

## Risk / rollback

The migration is one transaction; a failure leaves the previous version. Reverting the commit leaves
a schema-13 database the older build refuses (`Store` rejects a newer version) — pair the build with
its state directory or restore a backup.

## Red Team Review (applied)

- Strict settings schemas parse on every read; migration 13 must rewrite current and historical
  snapshots structurally, before any current-schema parse.
- A default project keeps `SettingsSchema.parse({})` working; an empty test command blocks launch
  instead of silently skipping verification.
- The settings block registry must learn `'projects'`, or the editor cannot save.
- Project shell commands are a prompt-injection target; the block carries the executor guard.
- `executor.model` stays as the global fallback; only `directory`/`prepare` move.
- `ensure` does not re-check an existing session's workspace; changing a project's root affects new
  tickets only, which docs must say.