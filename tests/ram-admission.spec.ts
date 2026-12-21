/** RAM admission: a Project's p90 estimate and the live free memory gate launches and person wakes. */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { estimateFor, MemorySampler, p90, ramAdmission } from '../src/executor/memory.ts'
import { commentTrigger } from '../src/sources/github-trigger.ts'
import { startRuntime, type Host } from './fixtures/host.ts'

const verdict = (state: { budgetMb: number; availableMb?: number; running: number; estimateMb: number }) =>
  ramAdmission({ availableMb: 1_000_000, ...state })

describe('RAM admission', () => {
  it('fits workers by the budget at the Project estimate, keeping one estimate for the host', () => {
    expect(verdict({ budgetMb: 8192, running: 0, estimateMb: 4096 }).admitted).toBe(true)
    // Two 4 GB projects against 8 GB: one worker, with the other estimate left for the host.
    expect(verdict({ budgetMb: 8192, running: 1, estimateMb: 4096 })).toMatchObject({ admitted: false, reason: expect.stringContaining('8') })
    expect(verdict({ budgetMb: 12_288, running: 1, estimateMb: 4096 }).admitted).toBe(true)
    expect(verdict({ budgetMb: 12_288, running: 2, estimateMb: 4096 }).admitted).toBe(false)
    // A disabled budget leaves concurrency to the worker slots alone.
    expect(verdict({ budgetMb: 0, running: 99, estimateMb: 4096 }).admitted).toBe(true)
  })

  it('admits one worker for a Project whose estimate exceeds the whole budget', () => {
    expect(verdict({ budgetMb: 4096, running: 0, estimateMb: 8192 }).admitted).toBe(true)
    expect(verdict({ budgetMb: 4096, running: 1, estimateMb: 8192 }).admitted).toBe(false)
  })

  it('refuses a launch the host has no free memory for, even with slots free', () => {
    expect(verdict({ budgetMb: 65_536, availableMb: 2048, running: 0, estimateMb: 4096 }))
      .toMatchObject({ admitted: false, reason: expect.stringContaining('2048') })
  })
})

describe('the estimate', () => {
  it('takes the p90 of enough samples, and a declared value as the bootstrap', () => {
    expect(p90([100, 200, 300, 400])).toBe(400)
    expect(p90([])).toBe(0)
    expect(p90(Array.from({ length: 200 }, (_, at) => at + 1))).toBe(180)
    expect(estimateFor(4096, [100, 120, 110, 130, 140])).toBe(140)
    // Fewer than five samples are not enough to describe the Project.
    expect(estimateFor(4096, [100, 120, 110, 130])).toBe(4096)
    expect(estimateFor(0, [])).toBe(0)
    expect(estimateFor(0, [100, 120, 110, 130, 140])).toBe(0)
  })
})

describe('the sampler', () => {
  const store = () => {
    const values = new Map<string, unknown>()
    return { values, get: (key: string) => values.get(key) as never, set: (key: string, value: unknown) => { values.set(key, value) } }
  }
  it('attributes an equal share of the process tree to each running Project and keeps 200 samples', async () => {
    vi.useFakeTimers()
    try {
      const memory = store(), controller = new AbortController()
      const sampler = new MemorySampler({ store: memory as never, running: () => ['one', 'two'], lifetime: controller.signal,
        intervalMs: 1000, rss: async () => 8192 })
      sampler.start()
      await vi.advanceTimersByTimeAsync(2200)
      expect(sampler.samplesOf('one')).toEqual([4096, 4096])
      // The store keeps what the first sample persisted; the second waits for the next minute's write.
      expect(memory.values.get('memory-samples:one')).toEqual([4096])
      controller.abort()
    } finally { vi.useRealTimers() }
  })
  it('stops sampling when its lifetime ends, so a disposed host writes nothing more', async () => {
    vi.useFakeTimers()
    try {
      const memory = store(), controller = new AbortController(), set = vi.spyOn(memory, 'set')
      const sampler = new MemorySampler({ store: memory as never, running: () => ['one'], lifetime: controller.signal,
        intervalMs: 1000, rss: async () => 2048 })
      sampler.start()
      await vi.advanceTimersByTimeAsync(1100)
      expect(set).toHaveBeenCalledTimes(1)
      controller.abort()
      await vi.advanceTimersByTimeAsync(60_000)
      expect(set).toHaveBeenCalledTimes(1)
      sampler.stop()
    } finally { vi.useRealTimers() }
  })
  it('reports a failed sample tick instead of leaving a rejection unhandled', async () => {
    vi.useFakeTimers()
    try {
      const memory = store(), controller = new AbortController(), failed: unknown[] = []
      const sampler = new MemorySampler({ store: memory as never, running: () => ['one'], lifetime: controller.signal,
        intervalMs: 1000, rss: async () => { throw new Error('readdir failed') }, onError: error => failed.push(error) })
      sampler.start()
      await vi.advanceTimersByTimeAsync(1100)
      expect(failed).toHaveLength(1)
      expect((failed[0] as Error).message).toBe('readdir failed')
      controller.abort()
    } finally { vi.useRealTimers() }
  })
  it('reports a successful sample after a failed tick, including when the host goes idle', async () => {
    vi.useFakeTimers()
    try {
      const memory = store(), controller = new AbortController(), events: string[] = []
      let calls = 0, running = ['one']
      const sampler = new MemorySampler({ store: memory as never, running: () => running, lifetime: controller.signal,
        intervalMs: 1000, rss: async () => { if (calls++ === 0) throw new Error('readdir failed'); return 512 },
        onError: () => events.push('error'), onSample: () => events.push('sample') })
      sampler.start()
      await vi.advanceTimersByTimeAsync(1100)
      running = []
      await vi.advanceTimersByTimeAsync(1000)
      expect(events).toEqual(['error', 'sample'])
      controller.abort()
    } finally { vi.useRealTimers() }
  })
  it('does not sample while nothing runs, and trims a long list', async () => {
    vi.useFakeTimers()
    try {
      const memory = store(), controller = new AbortController()
      let running: string[] = []
      let rss = 0
      const sampler = new MemorySampler({ store: memory as never, running: () => running, lifetime: controller.signal,
        intervalMs: 1000, rss: async () => rss })
      sampler.start()
      await vi.advanceTimersByTimeAsync(1100)
      expect(sampler.samplesOf('one')).toEqual([])
      running = ['one']; rss = 512
      for (let at = 0; at < 205; at++) await vi.advanceTimersByTimeAsync(1000)
      expect(sampler.samplesOf('one')).toHaveLength(200)
      controller.abort()
    } finally { vi.useRealTimers() }
  })
})

describe('in the runtime', () => {
  let h: Host
  beforeEach(async () => { h = await startRuntime() })
  afterEach(async () => { await h.stop() })
  const REPOSITORY = 'acme/widgets'
  /** A GitHub conversation comment from Alice (or `sender`) on its own pull request thread. */
  const comment = (id: string, text: string, { thread = id, sender = 'alice' }: { thread?: string; sender?: string } = {}) => commentTrigger({
    id: Number(id), body: text.replaceAll('@bot', '@agent-bot'), user: { login: sender, type: 'User' },
    html_url: `https://github.com/${REPOSITORY}/pull/${thread}#issuecomment-${id}`,
    created_at: new Date(Date.parse('2026-09-09T00:00:00Z') + Number(id) * 1000).toISOString(),
  }, { repository: REPOSITORY, number: Number(thread), isPr: true }, 'conversation', 'agent-bot')
  const saveSettings = (budgetMb: number, estimateMb: number, settings = h.runtime.store.settings()) =>
    h.runtime.store.saveSettings({ ...settings, executor: { ...settings.executor, ramBudgetMb: budgetMb },
      projects: settings.projects.map(project => ({ ...project, ramP90Mb: estimateMb })) })
  const idle = (sessionId: string) => {
    const agent = h.agents.get(sessionId)!
    agent.status = 'idle'
    h.ctx.emit('agent/status', { agent, status: 'idle' } as never)
  }

  it('holds a person\'s message while the RAM budget is taken, and delivers it once the budget grows', async () => {
    saveSettings(4096, 4096)
    const one = await h.acceptedTicket(comment('1', '@bot Fix one'))
    idle(one.sessionId)
    await vi.waitFor(() => expect(h.runtime.store.tickets.get(one.ticket.id)!.assignments.at(-1)?.report?.state).toBe('waiting'))
    const two = await h.acceptedTicket(comment('5', '@bot Fix two'))
    expect(h.agents.get(two.sessionId)!.status).toBe('running')
    h.runtime.receive(comment('2', 'Follow-up one', { thread: '1', sender: 'ou_guest' }))
    await h.runtime.idle()
    // The worker slot is free (maxWorkers 3), but the one 4 GB estimate the budget admits is ticket two's.
    expect(h.runtime.store.tickets.get(one.ticket.id)!.undelivered).toHaveLength(1)
    expect(h.agents.get(one.sessionId)!.status).toBe('idle')
    // A queue wait is paused, not an error the CLI would report as needing an operator's restart.
    expect(h.runtime.health.memory?.state).toBe('paused')
    expect(h.runtime.effects.pending('delivery')).toBe(true)
    saveSettings(16_384, 4096)
    vi.useFakeTimers({ toFake: ['Date'], now: Date.now() + 3000 })
    try { await h.runtime.pump(); await h.runtime.idle() } finally { vi.useRealTimers() }
    expect(h.runtime.store.tickets.get(one.ticket.id)!.undelivered).toEqual([])
    expect(h.agents.get(one.sessionId)!.status).toBe('running')
  })

  it('launches a Project whose estimate exceeds the budget alone, and reports that in health', async () => {
    saveSettings(4096, 8192)
    const ticket = await h.acceptedTicket(comment('1', '@bot Fix one'))
    expect(h.runtime.store.tickets.get(ticket.ticket.id)!.assignments.at(-1)?.state).toBe('running')
    expect(h.runtime.health.memory).toMatchObject({ state: 'error', detail: expect.stringContaining('default') })
  })
})