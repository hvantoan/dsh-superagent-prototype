---
title: "Phase 1: Remove Feishu"
status: done
---

# Phase 1: Remove Feishu

## Overview

Delete the Feishu source kind and every intake, delivery, link and setup path it owns, while
keeping GitHub, the `SourceKind`/`SourceRegistry` seam, the `Executor` port and `MasterAssessor`.
Existing databases must lose the Feishu source instead of keeping a phantom kind, so the schema
moves to 12.

## Requirements

- [ ] `src/sources/feishu*.ts` is deleted and the kind is neither registered nor exported.
- [ ] Setup resolves only the GitHub account; `FeishuBot`, `feishuProblem`, `resolveFeishuBot`, the
      `lark-cli` probe and the `feishu*` setup problems are gone.
- [ ] Schema 12 strips `sources.feishu`, `policy.sources.feishu`, Feishu KV keys and Feishu channel
      references; `store.ts` dispatches migrations step by step so a schema-10 database reaches 12.
- [ ] `lark-cli` is no longer a reserved worker command and its shim is gone; `gh` stays reserved
      because GitHub remains.
- [ ] Prompts, skills, locales, examples and docs describe a GitHub/panel product only.
- [ ] `pnpm check` exits 0 and no test is weakened or deleted except Feishu-specific ones.

## Inventory (regenerate with `rg -l -i feishu`)

Measured: 59 product files under `src prompts skills locale examples scripts docs README.md
SETUP.md`, and the Feishu specs under `tests/`.

Product files: the six source modules (`feishu.ts`, `feishu-channel.ts`, `feishu-image.ts`,
`feishu-loops.ts`, `feishu-read.ts`, `feishu-trigger.ts`), plus `src/app/{links,cache,context,http,
migration,outbox,prompts,resources,runtime,sessions,settings,setup,skill-files,source-context}.ts`,
`src/app/tools/{executor,main}.ts`, `src/app/views/{sources,threads}.ts`, `src/client/{app,
deployment,locales,overview,text}.tsx`, `src/core/model.ts`, `src/deployment.ts`, `src/setup.ts`,
`src/infra/{commands,environment}.ts`, `src/kv.ts`, `src/sources/{host,kind}.ts`,
`prompts/*`, `skills/dsh-superagent-feishu`, `locale/*.json`, `package.json`, `cordis.patch.yml`,
`tsdown.config.ts`, `examples/profile.cordis.patch.yml`, `scripts/dsh-superagent`, `README.md`,
`SETUP.md`, `docs/00{0..8}*`.

Test files: `tests/fixtures/{host,deployment,panel-server}.ts` and every spec importing Feishu
helpers (`sources`, `migration`, `deployment`, `environment`, `http`, `commands`, `cards`, `views`,
`runtime`, `policy`, `timeline`, `registry`, `model-surface`, `sessions`, `outbox`, `links`,
`panel-*`, `prompt-config`, `prompts`). Update or delete each in this commit; never weaken an
assertion to compile.

## TDD

1. Deployment test first: a machine with `stateDir` and a GitHub account resolves with no Feishu
   problem; a stored `sources.feishu` key is reported as unknown.
2. Environment test: the worker shim directory has no `lark-cli`, `lark-cli` can be blocked, and
   the GitHub credential helper assertion still passes.
3. Migration test: a schema-11 database with `sources.feishu`, a feishu policy part, `feishu-*` KV
   and a Feishu channel on a ticket opens at 12 with all of it gone, GitHub state and trigger
   history intact.
4. Migration test: a schema-10 database with legacy executor fields still opens at 12.
5. Keep the "stored instance of an uninstalled kind is listed" test to prove the seam tolerates
   removed kinds for unknown ids.

## Implementation steps

1. Delete the Feishu source modules, the `dsh-superagent-feishu` skill, their registrations,
   exports, tsdown entry and Cordis row.
2. Remove `FeishuBot`, `resolveFeishuBot`, the `feishu` setup place/fields/problems from
   `src/deployment.ts`, `src/setup.ts` and `src/app/setup.ts`; `Setup.resolve` becomes GitHub-only.
3. In `src/infra/environment.ts`, drop the `lark-cli` shim and remove `lark-cli` from
   `WORKER_COMMANDS`; keep the `gh` shim, the GitHub credential helper and the worker git config.
   Remove the `lark` command helper from `src/infra/commands.ts`.
4. Remove Feishu from links, outbox text checks, resources, source context, sessions' bundled
   skill, prompt parts, locales, the deployment card, the sources view and the overview.
5. Add `migrateTo12` (sources, policy, KV, channel refs) and change `Store` to call every step
   from the stored version to `SCHEMA_VERSION`; add `'feishu'` to `REMOVED_SOURCES`; normalize
   settings structurally, never with the current strict schema.
6. Rewrite the prompts and docs that describe two sources so they describe GitHub and the panel.

## Verification

```bash
cd /home/vif/workspace/dsh-superagent-mp
rg -l -i feishu src prompts skills locale examples scripts docs README.md SETUP.md \
  --glob '!src/app/migration.ts' --glob '!tests/**'
npx vitest run tests/migration.spec.ts tests/deployment.spec.ts tests/environment.spec.ts
pnpm check
```

## Success criteria

The gate prints nothing; fresh and upgraded databases both open; `pnpm check` is green; a GitHub
deployment starts and runs a pass without any Feishu configuration.

## Risk / rollback

`docs.spec.ts` and `class-docs.spec.ts` enforce doc tables and JSDoc. `src/app/migration.ts`
legitimately reads Feishu-era keys to upgrade them and is the only exemption, documented inline.
Revert the commit, but the schema stays 12: pair it with the phase-0 state directory.

## Red Team Review (applied)

- Schema 11 must bump to 12, or existing databases keep the phantom Feishu source.
- Setup treats a failed Feishu probe as non-fatal today; deleting the probe must not leave
  `feishuProblem` read paths that reject a Feishu-free deployment.
- The Feishu inventory is larger than the GitHub one: six source modules, a skill, a link reader,
  attachment handling and a locale table all go.
- `lark-cli` is in `WORKER_COMMANDS`; removing the shim without removing the reservation would let
  a worker call the operator's authenticated CLI unblocked.