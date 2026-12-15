---
title: "Phase 1: Remove GitHub"
status: todo
---

# Phase 1: Remove GitHub

## Overview

Delete the GitHub source kind and every read/interaction path, while keeping the
`SourceKind`/`SourceRegistry` seam, the `Executor` port and `MasterAssessor`. Existing databases
must lose the GitHub source instead of keeping a phantom kind, so the schema moves to 12.

## Requirements

- [ ] `src/sources/github*.ts` is deleted and the kind is neither registered nor exported.
- [ ] Startup needs only `stateDir`: the `github` setup place, `repository`, the account probe and
      the GitHub credential-helper check in `verifyEnvironment` are gone.
- [ ] Schema 12 strips `sources.github`, `policy.sources.github`, GitHub KV keys and `Ticket.follows`;
      `store.ts` dispatches migrations step by step so a schema-10 database reaches 12.
- [ ] `gh` is no longer a reserved worker command, so an operator can block it.
- [ ] Prompts, skills, locales, examples and docs describe a Feishu/panel product only.
- [ ] `pnpm check` exits 0 and no test is weakened or deleted except GitHub-specific ones.

## Inventory (regenerate with `rg -l -i github`)

Measured: 332 occurrences in 46 files under `src prompts skills locale examples scripts`, plus 842
in 41 test files. The earlier 194/26 count was wrong.

Product files that break if only the source files are dealt with:
`src/app/tools/executor.ts` (`readPull`/`claimPull`, `pr_number`, `host.github`),
`src/app/tools/main.ts`, `src/app/views/{tickets,threads,sources,overview}.ts`,
`src/app/{runtime,prompts,resources,assessment,cards,sessions,http,context,skill-files,setup}.ts`,
`src/client/{ticket,app,locales,text}.tsx`, `src/core/{engine,intake,assignments}.ts`,
`src/infra/{environment,commands,text}.ts`, `src/kv.ts`, `src/deployment.ts`, `src/setup.ts`,
`src/sources/kind.ts`, `package.json`, `cordis.patch.yml`, `prompts/*`, `skills/`,
`locale/*.json`, `examples/*`, `scripts/*`, `README.md`, `SETUP.md`, `docs/00{1,2,3,5,6,7,8}*`.

Test files: `tests/fixtures/{host,deployment,panel-server}.ts` and every spec importing GitHub
helpers (`sources`, `migration`, `assessment`, `environment`, `deployment`, `http`, `cards`,
`client`, `locales`, `commands`, `views`, `runtime`, `policy`, `timeline`, `registry`,
`model-surface`, `followups`, `core-engine`, `bundle-patch`, `markdown`, `github-read`). Delete or
update each in this commit; never weaken an assertion to compile.

## TDD

1. Deployment test first: a machine with only `stateDir` resolves with no problem; a `repository`
   key is reported as moved/unknown; Feishu stays optional.
2. Environment test: `writeEnvironment`/`verifyEnvironment` accept a deployment without a GitHub
   account and assert the worker git config has no credential helper.
3. Migration test: a schema-11 database with `sources.github`, a github policy part, `github-ended:`
   KV and a ticket with `follows` opens at 12 with all of it gone and Feishu state intact.
4. Migration test: a schema-10 database with legacy executor fields still opens at 12.
5. Keep the "stored instance of an uninstalled kind is listed" test to prove the seam tolerates
   removed kinds for unknown ids.

## Implementation steps

1. Delete the GitHub source files, their registrations, exports and the GitHub skill.
2. Remove `github` from `SetupPlace`, `SETUP_PROBLEMS`, `SETUP_FIELDS`, `Deployment`, the account
   probe in `src/app/setup.ts`, and the credential-helper assertion in `verifyEnvironment`.
3. In `src/infra/environment.ts`, keep blocked-command shims and the worker git config
   (`useConfigOnly`, no credential helper, no GitHub `insteadOf`); drop the `gh` shim; remove `gh`
   from `WORKER_COMMANDS`.
4. Strip GitHub from prompts, cards, views, locales; rewrite `docs/003`, `005`, `006`, `007`, `008`
   and the README/SETUP prose.
5. Add `migrateTo12` (sources, policy, KV, follows) and change `Store` to call every step from the
   stored version to `SCHEMA_VERSION`; add `'github'` to `REMOVED_SOURCES`; normalize settings
   structurally, never with the current strict schema.
6. Delete the PR-claim parameters from `orchestrator_report` and the `pullEndNotices` path.

## Verification

```bash
cd /home/vif/workspace/dsh-superagent-mp
rg -l -i github src prompts skills locale examples scripts docs README.md SETUP.md \
  --glob '!src/app/migration.ts' --glob '!tests/**'
npx vitest run tests/migration.spec.ts tests/deployment.spec.ts tests/environment.spec.ts
pnpm check
```

## Success criteria

The gate prints nothing; fresh and upgraded databases both open; `pnpm check` is green; a
deployment with no repository starts and runs passes.

## Risk / rollback

`docs.spec.ts` and `class-docs.spec.ts` enforce doc tables and JSDoc. `src/app/migration.ts`
legitimately reads GitHub-era keys to upgrade them and is the only exemption, documented inline.
Revert the commit, but the schema stays 12: pair it with the phase-0 state directory.

## Red Team Review (applied)

- Schema 11 must bump to 12, or existing databases keep the phantom GitHub source.
- `verifyEnvironment` checks the GitHub credential helper; leaving it breaks startup with no account.
- The file inventory was understated; regenerate it with `rg -l` before editing.
- Dropping the `gh` shim exposes the operator's CLI credentials; removing `gh` from
  `WORKER_COMMANDS` keeps it blockable and the docs state the limitation.