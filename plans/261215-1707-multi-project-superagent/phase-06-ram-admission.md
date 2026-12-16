---
title: "Phase 6: RAM admission"
status: done
---

# Phase 6: RAM admission

## Overview

Slots alone can oversubscribe memory. The Executor adds one RAM budget for worker processes: a
project's p90 estimate (measured samples with the declared value as bootstrap) plus a live
`MemAvailable` check decide whether a launch may reserve a slot. A refused launch stays a durable
`launch` row and retries.

## Requirements

- [x] `settings.executor.ramBudgetMb` (0 disables the estimate) is the only new knob.
- [x] Each project has an optional declared `ramP90Mb`; observed samples override it once there are
      enough, and the sample list is trimmed on write.
- [x] Admission = `max(1, ceil(budget / estimate) - 1)`, with one estimate left as host headroom, and
      refused also while `MemAvailable < estimate`.
- [x] The person's extra slot obeys the same RAM check; a refused wake waits as a durable input.
- [x] When the budget cannot fit a start, the `memory` health entry names the project and estimate;
      a project larger than the whole budget still runs alone and the entry warns about it.
- [x] The sampler is bound to `host.lifetime` and cleared in `dispose`; it persists at most once a
      minute.

## Files

- `src/limits.ts` — budget bounds; `src/policy.ts` — `ramBudgetMb`, project `ramP90Mb`.
- `src/executor/memory.ts` (new) — pure admission function and the sampler.
- `src/executor/dsh.ts` — `WorkerSlots.reserve` and `launches()` consult admission; dispose clears.
- `src/app/views/execution.ts` equivalents (`src/app/views/tickets.ts`), `src/client/execution.tsx`, locales.
- `docs/003`, `docs/005`, `docs/006`.

## TDD

`tests/ram-admission.spec.ts`:

1. Pure admission: two projects at 4 GB, budget 8 GB → one; budget 12 GB → two; budget 0 → slots only.
2. Floor of 1: a single project whose estimate exceeds the budget still admits one and reports health.
3. Samples: 200 samples give a p90 that overrides the declared value; fewer than 5 falls back.
4. Live guard: `MemAvailable` below the estimate refuses even with free slots.
5. Person wake: with the budget exhausted, a person's message waits instead of launching.
6. Dispose: the sampler stops writing after `dispose()` (assert no new samples).

## Implementation steps

1. Write the pure function and its tests first; name it `ramAdmission` and comment that it is
   unrelated to source admission in `src/admission.ts`.
2. Add settings fields and panel inputs.
3. Sample `/proc/meminfo` and the process-tree RSS every 5 s while assignments run; attribute the
   total divided by the running count (conservative); keep samples in memory and persist at most
   once a minute, trimmed to 200.
4. Wire admission into `WorkerSlots` for both launch and person wake; publish a health error when the
   estimate cannot fit.

## Verification

```bash
cd /home/vif/workspace/dsh-superagent-mp
npx vitest run tests/ram-admission.spec.ts
pnpm check
```

Manual: set a budget below the sum of two projects' estimates, create two tasks, observe one running
and one queued, and no OOM in `dmesg`.

## Success criteria

Exceeding the budget queues work; the host does not OOM under the configured limit.

## Risk / rollback

Per-ticket RSS is not separable inside one process; attribution is conservative and documented with
a `ponytail:` comment naming the ceiling (cgroup-level measurement is the upgrade). Reverting the
commit disables the gate; the samples remain harmless KV data.

## Red Team Review (applied)

- The sampler needs an owner and lifetime; `dispose` must clear it, or a remount leaks timers.
- The sample list must be trimmed on write, or it grows unbounded with a 5 s cadence.
- A floor of 0 would deadlock every launch; the floor is 1 and the situation is surfaced.
- The person's extra slot is not exempt from RAM, or the budget cannot prevent OOM.