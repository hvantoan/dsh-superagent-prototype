---
title: "Chat-only multi-project superagent"
description: "Remove GitHub intake and turn dsh-superagent into a panel-driven, multi-project superagent with dependencies, a test verify gate and RAM-aware concurrency."
status: pending
priority: P1
effort: "L"
tags: [dsh-superagent, multi-project, verify-gate, dependencies]
created: 2026-12-15
---

# Chat-only multi-project superagent

## Overview

The prototype is a proactive agent for one GitHub repository: intake comes from GitHub and
Feishu, every ticket shares one execution root, prepare command and model, and a worker's own
`ready` report is the only proof of completion. This plan removes the GitHub surface, makes the
management panel the way tickets are created and managed, gives every ticket a project with its
own root, prepare command, test command and model, adds ticket dependencies, turns `ready` into a
gate the host must pass by running the project's test command, bounds parallel workers by a RAM
estimate, and moves the question-triage rule into versioned prompts.

Source brief: [brief](../reports/261216-0006-brief-multi-project-superagent.md).

## Goals

| # | Goal | Priority |
|---|------|----------|
| 1 | Tickets are created and managed from the panel without any GitHub dependency | P1 |
| 2 | Each ticket resolves root, prepare, test and model from its project | P1 |
| 3 | `ready` requires the project's test command to exit 0 in the ticket worktree | P1 |
| 4 | Unfinished dependencies block a launch; failures surface a reason | P1 |
| 5 | Parallel workers are capped by slot count and a p90 RAM estimate | P2 |
| 6 | In-brief worker questions are answered by the Main Session and recorded | P2 |

## Phase order (mandatory)

One green commit per phase, in this order:

| # | Phase | Status |
|---|-------|--------|
| 0 | [Baseline on Linux](./phase-00-baseline.md) | Done |
| 1 | [Remove GitHub](./phase-01-remove-github.md) | Pending |
| 2 | [Panel intake](./phase-02-panel-intake.md) | Pending |
| 3 | [Projects](./phase-03-projects.md) | Pending |
| 4 | [Dependencies](./phase-04-dependencies.md) | Pending |
| 5 | [Verify gate](./phase-05-verify-gate.md) | Pending |
| 6 | [RAM admission](./phase-06-ram-admission.md) | Pending |
| 7 | [Tiered answering](./phase-07-tiered-answering.md) | Pending |

Phase 1 lands before phase 2 because startup currently refuses to run without a GitHub account and
existing schema-11 databases keep a phantom GitHub source. Phase 3 lands before 4–6 because
dependencies, verify commands and RAM estimates are per project.

Schema versions move forward once per phase that changes stored shape: **12** in phase 1 (strip
GitHub), **13** in phase 3 (projects). Phase 4 and 7 add optional JSON fields and read them with a
default instead of bumping. `src/app/store.ts` dispatches the migration chain in order; every step
is idempotent for a database already at a later version.

## Architecture

```mermaid
flowchart LR
  P[Panel POST tickets] --> ENG[Engine.createFromPanel]
  F[Feishu source] --> EVAL[Eval]
  EVAL --> ENG
  ENG --> ST[(SQLite)]
  ST --> LAUNCH{Launch effect:<br/>deps done, slot, RAM}
  LAUNCH -- "Later, retry 5s" --> LAUNCH
  LAUNCH --> EX[Worker session]
  EX -- "report ready" --> VQ[verify effect]
  VQ --> VER{project test command}
  VER -- "exit 0" --> OK[ready]
  VER --> BLOCK[blocked + redacted tail]
```

The Engine stays the only writer of Tickets and Assignments. The Executor owns workspaces,
processes and the verify command; the launching and verify steps are durable `effect` rows, so a
crash resumes them instead of losing them. Projects are validated settings data with a guarded
block, not a plugin registry; the `SourceKind` seam stays only for external sources.

## Boundary trace (extension check)

The credible next variant is another external source (the seam already carries Feishu) or another
executor (out of scope). Project configuration is deliberately *not* plugin-shaped: adding a
project is one validated settings row guarded like the executor block, and it touches only the
registry schema, the migration backfill and the two panel editors. Adding a source later reuses
`SourceKind`, `SourceRegistry` and the policy parts unchanged. The plan proves the project boundary
with a two-project test that runs two different roots in one store.

## Success Criteria

- [ ] A ticket created from the panel gets a directory under its project's execution root, and its
      prepare command creates the git worktree there; the DSH process tree has no `orca`.
- [ ] Root, prepare, test and model resolve per project (two-project test).
- [ ] A failing project test leaves the ticket `blocked` with a redacted output tail; a passing one
      makes it `ready`. A project without a test command is rejected by validation, not skipped.
- [ ] A ticket with an unfinished dependency never launches, through create, retry, input, wake,
      restart or host resume.
- [ ] Exceeding the RAM budget queues instead of launching.
- [ ] `kill -9` plus restart resumes work and verification without loss or duplication.
- [ ] In-brief questions are answered automatically with a recorded reason; out-of-brief questions become Attentions.
- [ ] `pnpm typecheck`, `pnpm test`, `pnpm build` pass on Linux.

## Risks

| Risk | Mitigation |
|------|------------|
| Worker `ready` reports bypass the Executor | Verify runs from a durable `verify` effect enqueued by the report tool; `Assignments.interrupted` treats a verifying assignment as settled |
| Dependency gates are one-shot | The check lives in the `launch` effect handler and throws `Later`, so the durable row retries every 5 s through every start path |
| Migration chain 10→11→12→13 is hard-coded | `store.ts` dispatches step by step; every step normalizes settings structurally, never with the current strict schema |
| Project shell commands become a prompt-injection path | `projects` is its own guarded settings block; non-panel origins cannot change roots, prepare or test commands |
| The gate runs a worker-editable test script | Documented as a guardrail, not a security boundary; the project command is host-owned, the script is not |
| Verify output can carry secrets or injected text | Tail capped and redacted before storing, showing and relaying |
| RAM sampler leaks timers on remount | Sampler bound to `host.lifetime` and cleared in `dispose`; samples trimmed on write |
| Existing state directories are the user's live data | Never run a migration against the operator's state directory during acceptance; use a separate profile and `stateDir` |

## Rollback

Every phase is one commit on `feat/multi-project-superagent`. Revert that commit to roll back the
phase. Database migrations are forward-only and `Store` refuses a database newer than the build,
so a reverted build needs the matching state directory or a restore; it never opens a newer
schema. Never rewrite shared history.

## Red Team Review

### Session — 2026-12-16

Four adversarial reviewers (security, failure mode, assumption, scope) read the plan against the
codebase. All findings were verified against `file:line` before adjudication. Every finding was
accepted; none changes the confirmed scope, so the plan was revised in place rather than deferred
to the user.

**Findings:** 40 (31 accepted, 9 merged into duplicates, 0 rejected)
**Severity breakdown:** 6 Critical, 17 High, 17 Medium

| # | Finding | Severity | Disposition | Applied To |
|---|---------|----------|-------------|------------|
| 1 | The verify gate has no interception point in `dsh.ts`; worker reports go through the tool | Critical | Accept | Phase 5 |
| 2 | Verify recovery restarts the worker or hangs; `interrupted` ignores the marker | Critical | Accept | Phase 5 |
| 3 | Dependency release is never re-evaluated; `resume` bypasses the gate | Critical | Accept | Phase 4 |
| 4 | The subprocess cannot run inside synchronous `Store.atomic` | Critical | Accept | Phase 5 |
| 5 | Panel tickets cannot run through the real executor (no threads, no worktree name) | Critical | Accept | Phase 2 |
| 6 | No worker→Main Session transport exists; `send_message` is subagent-scoped | Critical | Accept | Phase 7 |
| 7 | Schema 11 kept while its content changes leaves the phantom GitHub source | High | Accept | Phase 1 |
| 8 | The migration dispatcher is hard-coded to `migrateTo11` | Critical | Accept | Phases 1, 3 |
| 9 | Strict settings parsing breaks upgrades after executor fields move | Critical | Accept | Phase 3 |
| 10 | `verifyEnvironment` still checks the GitHub credential helper | High | Accept | Phase 1 |
| 11 | The GitHub inventory and test list are understated | High | Accept | Phase 1 |
| 12 | Project shell commands escape the panel-only settings guard | High | Accept | Phase 3 |
| 13 | The verify gate fails open when a project has no test command | High | Accept | Phases 3, 5 |
| 14 | The verify tail is stored and relayed unredacted | Medium | Accept | Phase 5 |
| 15 | A crash can leave an orphan verify process that reruns concurrently | High | Accept | Phase 5 |
| 16 | The RAM sampler has no lifetime and leaks timers on remount | High | Accept | Phase 6 |
| 17 | RAM admission can be zero forever and the person slot bypasses the budget | Medium | Accept | Phase 6 |
| 18 | The model fallback contradicts removing `executor.model` | High | Accept | Phase 3 |
| 19 | Views and route names in the plan do not exist | Medium | Accept | Phases 2, 5, 6 |
| 20 | `via: 'panel'` is an unconditional authority and `EngineForPanel` is redundant | Medium | Accept | Phase 2 |
| 21 | Two-project roots rely on a mocked workspace registry | High | Accept | Phase 3, acceptance |
| 22 | The gate runs a worker-editable test script | Critical | Accept (documented limitation) | Phase 5, docs |
| 23 | Panel HTTP has no caller identity | High | Accept (documented boundary) | Phase 2, docs |
| 24 | `gh` loses its shim and stays unblockable | High | Accept | Phase 1 |
| 25 | Prompt behavior has no test (phantom criterion) | Medium | Accept | Phase 7 |

### Whole-plan consistency sweep

- Every phase file has a TDD section, a verification command and a rollback note.
- Every referenced file exists or is created by an earlier phase; `src/app/views/execution.ts` was
  replaced by `src/app/views/tickets.ts`, and `POST /api/tickets` by `'POST tickets'`.
- Schema versions are strictly increasing per phase and dispatched by `store.ts`.
- No phase weakens or deletes a test except the GitHub-specific ones it removes.
- The only accepted risk that is not code-fixable is documented: the verify command runs in the
  worker's worktree, so it is a guardrail, not a security boundary.

<!-- slug: multi-project-superagent -->