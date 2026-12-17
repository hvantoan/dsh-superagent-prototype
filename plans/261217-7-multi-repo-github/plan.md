# Multi-repo GitHub support

Issue: https://github.com/hvantoan/dsh-superagent-prototype/issues/7
Status: done (PR open)
Branch: feat/multi-repo-github (worktree dsh-superagent-multi-repo)

## Objective

One vt-agents instance polls and acts on an explicit list of GitHub repositories
under one shared agent account. Tickets, Threads, triggers, admission rows,
cursors and API calls are scoped to the repository they belong to. Tickets
route to the Project whose `githubRepository` matches, falling back to
`default`.

## Done means

- GitHub Source config with 2 repos (owner/name + per-repo observe flags) saves;
  setup verifies push access for every repo; `pnpm check` passes.
- Issue/PR #12 in two repos create two Threads and two Tickets pointing at their
  matching Project (or `default`), with `VT_AGENTS_GITHUB_REPOSITORY` set to the
  ticket's repo.
- A repo not listed in config creates no trigger.
- Toggling an observe flag on repo A changes only repo A's scope/admission row.
- Every GitHub API call is bound to the trigger/ticket/channel repository;
  paths outside it are rejected.
- Docs 001, 003, 006, 007, prompts/skill and example config describe the new
  behavior.

## Phases

1. Foundation: deployment/setup config list, Commands repo binding, KV repo
   scoping, SourceKind contract, GitHub trigger/pull/channel/read identity.
2. GitHub source: polling, notifications, notifications per repo, scope,
   policy rows, worker env, per-repo observe.
3. App integration: Project `githubRepository`, ticket routing, worker env,
   resource read binding, executor report tool, setup/HTTP view.
4. Client: rows switch column, deployment repositories list, Project field,
   locales.
5. Docs and prompts.
6. Tests and fixtures: adapt existing, add multi-repo coverage, run
   `ak host gate -- pnpm check`.

## Validation

- `ak host gate -- pnpm check` in the worktree (typecheck, full test suite, build).
- Three isolated reviews: two blocker rounds fixed, final review clean.
- Scope decision: no migration for old config/Thread/Channel/Mandate state; fresh state accepted.
- Targeted multi-repo tests in `tests/runtime.spec.ts` and new spec.
- No real GitHub API calls; live DSH profile untouched.

## Rollback

Revert the branch/PR; no data migration was included.