---
title: "Phase 0: Green baseline on Linux"
status: done
---

# Phase 0: Green baseline on Linux

## Overview

Measure and repair the Linux baseline before touching any feature. The measured baseline is
1196 passed / 1 failed: `tests/sources.spec.ts:1097` expects `health.feishu` to be `error` after a
malformed JSON line, but the consumer's stderr `[event] ready` line can arrive after the parse
error and overwrite it with `ready`.

## Requirements

- [ ] `pnpm check` exits 0 on Linux with 1197 passing.
- [ ] The malformed-line test is deterministic on both stream orderings; no test is skipped or weakened to a pass.

## Files

- `src/sources/feishu-loops.ts` — `consume()` health reporting.
- `tests/sources.spec.ts` — the malformed-line test.
- `plans/reports/261216-0006-brief-multi-project-superagent.md` — record the measured baseline.

## TDD

Failing test (already red): `tests/sources.spec.ts` "takes in the event lines it reads …".
Add one case: a malformed line arriving **after** the ready line also leaves `health.feishu` in
`error` for that consumer run. Both orderings must end in the same observable state.

## Implementation steps

1. In `consume()`, track `reportedError` per consumer run; the `[event] ready` handler reports
   `ready` only while no parse error has been reported in the same run.
2. Keep the error report unchanged; do not clear it on later successful lines.
3. Re-run the suite and record the exact counts and the failing test name in the brief.

## Verification

```bash
cd /home/vif/workspace/dsh-superagent-mp
npx vitest run tests/sources.spec.ts -t "takes in the event lines"
pnpm check
```

## Success criteria

`pnpm check` exits 0; the test fails if the ready guard is removed.

## Risk / rollback

The guard only shapes the health entry, never event ingestion. Revert the commit to restore the
old reporting.