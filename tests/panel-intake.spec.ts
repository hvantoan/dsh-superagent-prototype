import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { join } from 'node:path'
import { threadKey } from '../src/core/index.ts'
import { executionRoot } from '../src/app/execution-environment.ts'
import { projectOf, settingsPolicy } from '../src/policy.ts'
import { LIMITS } from '../src/limits.ts'
import { startRuntime, type Host } from './fixtures/host.ts'

let h: Host
beforeEach(async () => { h = await startRuntime() })
afterEach(async () => { await h.stop() })

const create = (body: unknown) => h.api('POST', 'tickets', body)
const ticketOf = (id: string) => h.runtime.store.tickets.get(id)!

describe('panel intake', () => {
  it('writes the panel Trigger, its accept Decision and the Ticket in one transaction', async () => {
    const { status, body } = await create({ title: 'Fix login button', brief: 'Make the login button work' })
    expect(status).toBe(200)
    const id = body.id as string
    const ticket = ticketOf(id)
    const root = executionRoot(projectOf(h.runtime.store.settings(), ticket.project), h.directory)
    expect(ticket).toMatchObject({ title: 'Fix login button',
      mandate: { strength: 'explicit', basis: { via: 'panel', source: 'panel' }, actor: { source: 'panel', id: 'panel' },
        scope: 'Make the login button work' } })
    expect(ticket.execution?.name).toMatch(/^fix-login-button-[a-f0-9]{12}$/)
    expect(ticket.execution?.directory).toBe(join(root, ticket.execution!.name))
    const trigger = h.runtime.store.triggers.get(ticket.origin.triggerId)!
    expect(trigger).toMatchObject({ source: 'panel', threads: [{ source: 'panel', id }], human: true, addressed: 'direct',
      text: 'Make the login button work', meta: {} })
    expect(h.runtime.store.threads.get(threadKey(trigger.threads[0]!))?.subscriptions).toEqual([id])
    expect(h.runtime.store.decisions.get(ticket.decisionId)).toMatchObject({ kind: 'accept', ticketId: id, mandate: ticket.mandate })
    // The list the panel shows carries the new Ticket.
    const list = await h.api('GET', 'tickets')
    expect((list.body.items as { id: string }[]).map(item => item.id)).toContain(id)
  })

  it('queues the launch and delivers the brief as the origin trigger beside the assignment', async () => {
    const { body } = await create({ title: 'Fix login', brief: 'Make the login button work' })
    const id = body.id as string
    await h.runtime.idle()
    const texts = h.deliveries.mock.calls.map(([call]) => call).filter(call => call.sessionId === `worker-${id}`)
      .map(call => call.text).join('\n')
    expect(texts).toContain('Make the login button work')
  })

  it('derives a worktree name from the title, and refuses a title that cannot supply one', async () => {
    const derived = await create({ title: 'Improve the extremely long login button behaviour', brief: 'x' })
    expect(derived.status).toBe(200)
    expect(ticketOf(derived.body.id as string).execution?.name).toMatch(/^improve/)

    const missing = await create({ title: '修一下标题', brief: 'x' })
    expect(missing.status).toBe(400)
    expect(String(missing.body.error)).toMatch(/task name is required/)

    // An explicit name carries a title that cannot supply one, and is itself validated.
    const named = await create({ title: '修一下标题', brief: 'x', name: 'fix-title' })
    expect(named.status).toBe(200)
    expect(ticketOf(named.body.id as string).execution?.name).toMatch(/^fix-title-/)
    const traversal = await create({ title: 'Fix', brief: 'x', name: '../escape' })
    expect(traversal.status).toBe(400)
  })

  it('refuses an empty title, an over-long brief, and unknown fields', async () => {
    expect((await create({ title: '   ', brief: 'x' })).status).toBe(400)
    expect((await create({ title: 'Fix', brief: 'x'.repeat(LIMITS.taskBrief + 1) })).status).toBe(400)
    expect((await create({ title: 'Fix', brief: 'x', extra: true })).status).toBe(400)
  })

  it('keeps a panel Mandate through revalidation, even when the Source list changes', async () => {
    const { body } = await create({ title: 'Fix login', brief: 'Make the login button work' })
    const ticket = ticketOf(body.id as string)
    const settings = h.runtime.store.settings()
    h.runtime.store.saveSettings({ ...settings, policy: { ...settings.policy, sources: { github: { allowed: [] } } } })
    expect(settingsPolicy(h.runtime.store.settings(), h.runtime.sources).revalidate(ticket.mandate)).toBe(true)
  })
})