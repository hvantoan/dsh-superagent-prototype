# Multi-project superagent ships at 0.2.0

**Date**: 2026-12-16 09:16
**Severity**: Medium
**Component**: dsh-superagent (intake, projects, execution, verify gate, memory admission, answering)
**Status**: Resolved

## What Happened

Twelve commits from `8c32a9d` to `abff7f5` turned the single-repository prototype into a panel-driven, multi-project superagent. Feishu intake is gone and GitHub remains the only external source. A ticket is created in the management panel, belongs to a Project with its own workspace root, prepare command, test command and model, and carries dependencies that gate its launch inside the durable effect. A `ready` claim is no longer trusted as a fact: the host runs the Project's test command in the ticket worktree to prove it. Worker admission now includes a p90 RAM estimate learned by a process-tree sampler. Questions run through three tiers: a worker's `orchestrator_ask`, a `ticket_asked` steering relay to the main Session, and either an answer from the main Session or an escalation to Attention. The version is 0.2.0.

## The Brutal Truth

The features were not the hard part; the seams between durable state and live processes were. The verify gate produced a race that only appeared when a second ready claim arrived while a test was still running, and the fix was a single field nobody would have drawn on a whiteboard. The migration is the part I trust least. It creates a default Project with no test command, so every open ticket fails closed until an operator configures one. That is the right behavior, but it means the first restart after deploy will look broken to whoever forgot the step.

## Technical Details

- The verify effect payload carries the claim timestamp: `verify: { ticketId, assignmentId, at }`. `verifyQueued` refuses to run when `assignment.verifyingAt !== claimAt`, and `verifyFinished(ticketId, assignmentId, at, result)` returns `undefined` when the token does not name the current claim. Before this, a second ready report while a test ran was proving the newer claim with the older run's result.
- Stopping or retrying a ticket calls `effects.cancel('verify', assignment.id)` and `stopLeftover(verifyPidFile(stateDir, assignmentId))`. The latter reads `<assignmentId>.pid` under `stateDir/verify` and sends `SIGKILL` to the recorded process before the queued row is dropped.
- The sampler attributes an equal share of the host process tree's RSS to each running Project and keeps the last 200 samples per Project. `estimateFor` returns the nearest-rank p90 once five samples exist, otherwise the declared `ramP90Mb`; a declared `0` disables the estimate and observed samples no longer override it.
- A failed sampler tick is passed to `onError` and recorded on the memory health entry instead of rejecting and taking the host down. A launch that is merely waiting for RAM reports `paused`, not `error`, because the CLI treats `error` as needing an operator action.
- Migration 13 moves execution root and prepare command onto a `default` Project and assigns `project: 'default'` to every existing ticket. The default Project has an empty test command, so open tickets fail closed until an operator fills it in.
- Migration 12 marks pending Feishu receipts `dropped` with reason `channelGone` and deletes the matching `reply` effects, so a removed Source cannot retry a send that can never succeed.

## What We Tried

The first verify implementation re-ran verification on every ready report and let the last writer win; interleaving beat it. Serializing the effect was not enough either, because the queued row still named an older claim. Putting the claim timestamp on the payload was the smallest fix that made the row's identity part of the work.

## Root Cause Analysis

We modeled `ready` as a fact to record rather than a claim to prove, so the first implementation had no identity for "which claim does this result belong to". With no token on the result, any concurrency exposed the gap. The migration gap has the same shape: an unconfigured Project was made safe by failing closed, but the release did not make that state visible enough to the person who has to fix it.

## Lessons Learned

A durable effect that outlives a state transition needs the identity of the state it serves, not just the entity ID. Cancel and stop paths must own the child process, not only the queue row. "Fail closed" is only half an answer; the operator must be able to see why it closed.

## Next Steps

An operator must configure the default Project's test command before open tickets can verify. Watch the first restart after deploy for `paused` memory entries and failed verify rows. Add a startup or panel warning when a Project referenced by open tickets has no test command.