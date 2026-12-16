# Brief — GitHub-only multi-project superagent

Accepted brief for the `feat/multi-project-superagent` branch. Source: user decision after
`ak-advise`; every item below is confirmed unless marked **unverified**.

> **Direction change — 2026-12-16.** Mid-implementation the user reversed the source direction:
> remove Feishu, keep GitHub. The objective now reads: keep GitHub as the only external source,
> remove the Feishu surface, and still make the panel the way tickets are created and managed.
> Everything else — projects per ticket, dependencies, the verify gate, RAM admission and tiered
> answering — is unchanged. Where this file says "without GitHub intake" or "chat-first", read
> "without Feishu intake" and "GitHub/panel".

## Objective

Turn the dsh-superagent prototype into a GitHub-only superagent: GitHub remains the external
source, the Feishu surface is removed, the panel creates and manages tickets, every ticket belongs
to a project with its own workspace root, prepare command, test command and model, tickets carry
dependencies, `ready` requires the project's test command to exit 0 in the ticket worktree, and
parallel worker count is bounded by RAM as well as by slots.

## Done means

1. The panel creates a ticket with its own worktree under the ticket's project root; the DSH
   process tree contains no `orca` process.
2. A ticket has a `project`; root, prepare command, test command and model resolve per project
   (verified with two projects on two different roots).
3. The ticket becomes `ready` only when the project's test command exits 0 in its worktree; a
   failing test leaves it `blocked` with the output.
4. Tickets have dependencies; a ticket with an unfinished dependency is never launched, and a
   failed dependency leaves it waiting with a visible reason.
5. The concurrency cap includes a p90 RAM estimate per project; exceeding the budget queues the
   ticket instead of risking OOM.
6. `kill -9` of DSH mid-run followed by a restart resumes the ticket without loss and without
   running an assignment twice.
7. A worker question inside the brief is answered by the Main Session with the reason recorded on
   the ticket; a question that changes scope, schema, API or push becomes an Attention for a
   person. The rule lives in `prompts/orchestrator.md` and `prompts/worker.md`, not in
   classification code.
8. `pnpm typecheck`, `pnpm test` and `pnpm build` pass on Linux, with new tests for multi-project
   resolution, dependencies, the verify gate and RAM admission.

## Out of scope

- Every Feishu read/interaction: `src/sources/feishu*.ts`, Feishu links, attachments, chat
  history, bot setup probing and the `lark-cli` shim.
- The Docker preview stack and the intec-kit QA stack; verification is only the project's test
  command.
- Multi-user/RBAC, multi-tenancy, auto-merging the main branch.
- Runners other than DSH.
- Running intec todo in parallel on the same machine or queue.

## Constraints

- One state store: the prototype's SQLite. No second queue file.
- Keep the `SourceKind`/`SourceRegistry` seam and the `Executor` port; removing Feishu deletes a
  kind, not the seam.
- Keep `MasterAssessor` with its repository reads, because GitHub remains the external source.
- The Main Session never edits code; only the worker edits files in its own worktree.
- Prompts and Policy stay versioned; the answering-tier rule lives in the prompt files.
- No secret, token or private value in briefs, prompts or reports.
- Mandatory order, one green commit per step:
  (0) green baseline on Linux → (1) remove Feishu and its refs, build/test green → (2) entry from
  the panel → (3) projects + `Ticket.project` + per-project root/prepare → (4) dependencies → (5) verify
  gate → (6) RAM p90 → (7) tiered answering prompts + panel.

## Verified environment facts

- Working repo is the fork `hvantoan/dsh-superagent-prototype`; `origin` points at it and the
  account has ADMIN permission. `dev` is one commit ahead of `main`.
- `src/app/sessions.ts:138-146` creates worker Sessions with `ctx.workspaceRegistry.create(cwd)` on
  an absolute path, and `executionRoot()` is configurable, so workers already run outside the
  process workspace. Stop condition (a) is resolved.
- Linux baseline measured 2026-12-16: `pnpm check` = 1196 passed / 1 failed. The failure was
  `tests/sources.spec.ts:1097`: it expects `health.feishu` = `error` after a malformed JSON line,
  but `src/sources/feishu-loops.ts:83-86` reports `ready` from the stderr `[event] ready` line,
  which can arrive after the parse error and overwrite it. Deterministic on Linux when run alone;
  the test encoded a cross-stream ordering it could not guarantee. Fixed in phase 0: the consumer
  now keeps the first reported error for the run and the ready banner cannot overwrite it; both
  orderings are covered by tests and `pnpm check` exits 0.
- GitHub references: 194 across 26 files; `src/sources/github.ts` is 459 lines.
- `tests/docs.spec.ts` and `tests/class-docs.spec.ts` enforce the architecture tables, doc links
  and JSDoc on every class, so each step must update `docs/` in the same commit.
- Installed global `dsh` is 0.3.0-rc.2, outside `engines.dsh ^0.2.1-alpha.2`; docs pin
  `@deepseek-ai/dsh@0.2.1-rc.3`. **Unverified:** whether the bundle installs into a profile under
  that pin.
- `lark-cli` is not installed and no Feishu bot is configured on this machine, so the panel is the
  acceptance path for ticket creation; the Feishu source keeps its code and tests but is not a
  completion condition.

## Unconfirmed assumptions (record, do not ask)

- Workers may still push and open a PR with their own CLI; the plugin simply stops reading PRs.
- The first two real projects will be named by the user with their test commands; the
  implementation ships a validated project registry and a default project derived from the current
  executor settings, and tests use fixtures.