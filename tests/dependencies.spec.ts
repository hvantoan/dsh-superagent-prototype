/** Dependency gating: a ticket starts only after every dependency has finished successfully, through every start path. */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { latestAssignment, ticketStage } from '../src/core/index.ts'
import { startRuntime, type Host } from './fixtures/host.ts'

let h: Host
beforeEach(async () => { h = await startRuntime() })
afterEach(async () => { await h.stop() })

const ticketOf = (id: string) => h.runtime.store.tickets.get(id)!
const create = async (title: string, deps?: string[]) => {
  const { status, body } = await h.api('POST', 'tickets', { title, brief: `Work on ${title}`, ...deps ? { deps } : {} })
  expect(status).toBe(200)
  return body.id as string
}
const worker = (id: string) => `worker-${id}`
const launched = (id: string) => h.agents.has(worker(id))
/** Reports from a launched ticket, as its worker Session does. */
const report = (id: string, state: string, summary: string) => h.runTool(worker(id), 'orchestrator_report', { state, summary })
/** Runs the effect queue as if two seconds passed, when a gated launch becomes due again. */
async function later(): Promise<void> {
  vi.useFakeTimers({ toFake: ['Date'], now: Date.now() + 6000 })
  try { await h.runtime.idle() } finally { vi.useRealTimers() }
}

describe('dependencies', () => {
  it('keeps a queued launch retrying while a dependency is unfinished, and starts nothing', async () => {
    const a = await create('Fix the parser')
    await h.runtime.idle()
    const b = await create('Fix the renderer', [a])
    await h.runtime.idle()
    expect(ticketOf(b).assignments.at(-1)).toMatchObject({ state: 'pending' })
    expect(launched(b)).toBe(false)
    await later()
    expect(ticketOf(b).assignments.at(-1)).toMatchObject({ state: 'pending' })
    expect(launched(b)).toBe(false)
    expect(h.runtime.effects.pending('launch')).toBe(true)
  })

  it('starts a waiting ticket once its dependency ends successfully, exactly once', async () => {
    const a = await create('Fix the parser')
    await h.runtime.idle()
    const b = await create('Fix the renderer', [a])
    await h.runtime.idle()
    await report(a, 'ready', 'done')
    await h.runtime.idle()
    expect(ticketOf(a).ended?.outcome).toBe('completed')
    await later()
    expect(ticketOf(b).assignments.at(-1)).toMatchObject({ state: 'running' })
    expect(ticketOf(b).assignments).toHaveLength(1)
    expect(launched(b)).toBe(true)
  })

  it('leaves a waiting ticket queued when its dependency fails, and names it', async () => {
    const a = await create('Fix the parser')
    await h.runtime.idle()
    const b = await create('Fix the renderer', [a])
    await h.runtime.idle()
    await report(a, 'failed', 'the parser cannot be fixed')
    await later()
    expect(launched(b)).toBe(false)
    expect(ticketStage(ticketOf(b), h.runtime.store.tickets.list()))
      .toMatchObject({ stage: 'working', action: 'queued', waitingFor: [a] })
  })

  it('refuses an unknown dependency and a dependency cycle', async () => {
    const a = await create('Fix the parser')
    await h.runtime.idle()
    const missing = await h.api('POST', 'tickets', { title: 'Fix missing', brief: 'x', deps: ['ticket-missing'] })
    expect(missing.status).toBe(404)
    const b = await create('Fix the renderer', [a])
    await h.runtime.idle()
    expect((await h.api('POST', `tickets/${a}/deps`, { deps: [b] })).status).toBe(400)
    expect(ticketOf(a).deps).toBeUndefined()
  })

  it('does not start a waiting ticket when the host resumes pending assignments', async () => {
    const a = await create('Fix the parser')
    await h.runtime.idle()
    const b = await create('Fix the renderer', [a])
    await h.runtime.idle()
    h.runtime.executor.resume()
    await h.runtime.idle()
    expect(ticketOf(b).assignments.at(-1)).toMatchObject({ state: 'pending' })
    expect(launched(b)).toBe(false)
  })

  it('does not let a retry or a new input bypass the gate', async () => {
    const a = await create('Fix the parser')
    await h.runtime.idle()
    const b = await create('Fix the renderer', [a])
    await h.runtime.idle()
    h.runtime.executor.start(ticketOf(b), latestAssignment(ticketOf(b))!)
    h.runtime.engine.note(b, 'A late note')
    await h.runtime.idle()
    await later()
    expect(ticketOf(b).assignments).toHaveLength(1)
    expect(ticketOf(b).assignments.at(-1)).toMatchObject({ state: 'pending' })
    expect(launched(b)).toBe(false)
  })
})