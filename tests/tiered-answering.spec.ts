/** Tiered answering: a worker asks the main Session, which answers in-brief questions or escalates to a person. */
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { latestAssignment } from '../src/core/index.ts'
import { commentTrigger } from '../src/sources/github-trigger.ts'
import { startRuntime, type Host } from './fixtures/host.ts'

let h: Host
beforeEach(async () => { h = await startRuntime() })
afterEach(async () => { await h.stop() })
const REPOSITORY = 'acme/widgets'
const comment = (id: string, text: string) => commentTrigger({
  id: Number(id), body: text.replaceAll('@bot', '@agent-bot'), user: { login: 'alice', type: 'User' },
  html_url: `https://github.com/${REPOSITORY}/pull/${id}#issuecomment-${id}`,
  created_at: new Date(Date.parse('2026-09-09T00:00:00Z') + Number(id) * 1000).toISOString(),
}, { number: Number(id), isPr: true }, 'conversation', 'agent-bot')
const ticketOf = (id: string) => h.runtime.store.tickets.get(id)!
const prompt = (name: string) => readFileSync(new URL(`../prompts/${name}`, import.meta.url), 'utf8')
const notices = () => h.agents.get(h.runtime.masterId)!.inject.mock.calls.map(([message]) => JSON.stringify(message))

describe('tiered answering', () => {
  it('records a worker\'s question on the ticket and tells the main Session, without asking a person', async () => {
    const one = await h.acceptedTicket(comment('1', '@bot 修一'))
    await h.runTool(one.sessionId, 'orchestrator_ask', { question: 'Which existing footer component should I reuse?' })
    await h.runtime.idle()
    const ticket = ticketOf(one.ticket.id)
    expect(ticket.questions).toEqual([{ text: 'Which existing footer component should I reuse?', at: expect.any(String),
      assignmentId: latestAssignment(ticket)!.id }])
    expect(ticket.attention).toBeUndefined()
    expect(notices().filter(text => text.includes('ticket_asked'))).toHaveLength(1)
    expect(notices().find(text => text.includes('ticket_asked'))).toContain('Which existing footer component should I reuse?')
  })

  it('answers an in-brief question with a reason and delivers the answer once as a text input', async () => {
    const one = await h.acceptedTicket(comment('1', '@bot 修一'))
    await h.runTool(one.sessionId, 'orchestrator_ask', { question: 'Which existing footer component should I reuse?' })
    await h.runtime.idle()
    await h.runTool(h.runtime.masterId, 'orchestrator_ticket_answer', { ticket_id: one.ticket.id,
      answer: 'Reuse the shared footer component.', reason: 'The brief names the existing footer.' })
    await h.runtime.idle()
    const ticket = ticketOf(one.ticket.id)
    expect(ticket.orchestratorAnswers).toEqual([{ text: 'Reuse the shared footer component.', reason: 'The brief names the existing footer.',
      at: expect.any(String) }])
    expect(ticket.inputs.filter(input => input.kind === 'text')).toHaveLength(1)
    const delivered = h.deliveries.mock.calls.map(([call]) => call).filter(call => call.sessionId === one.sessionId
      && call.text.includes('Reuse the shared footer component.'))
    expect(delivered).toHaveLength(1)
  })

  it('escalates an out-of-brief question to a person through the attention path', async () => {
    const one = await h.acceptedTicket(comment('1', '@bot 修一'))
    await h.runTool(h.runtime.masterId, 'orchestrator_ticket_escalate', { ticket_id: one.ticket.id,
      question: 'May I add a new API endpoint for this?', reason: 'A new endpoint changes the API, which is out of the brief.' })
    await h.runtime.idle()
    const ticket = ticketOf(one.ticket.id)
    expect(ticket.attention).toMatchObject({ question: 'May I add a new API endpoint for this?' })
    expect(latestAssignment(ticket)!.report).toMatchObject({ state: 'progress', summary: 'A new endpoint changes the API, which is out of the brief.' })
    expect(ticket.inputs.filter(input => input.kind === 'text')).toHaveLength(0)
  })

  it('refuses an empty reason, and an answer to a ticket that ended', async () => {
    const one = await h.acceptedTicket(comment('1', '@bot 修一'))
    await expect(h.runTool(h.runtime.masterId, 'orchestrator_ticket_answer', { ticket_id: one.ticket.id, answer: 'Yes', reason: ' ' }))
      .rejects.toThrow()
    await expect(h.runTool(h.runtime.masterId, 'orchestrator_ticket_escalate', { ticket_id: one.ticket.id, question: 'New API?',
      reason: '' })).rejects.toThrow()
    // The fixture's Project test command passes, so a ready report ends the ticket.
    await h.runTool(one.sessionId, 'orchestrator_report', { state: 'ready', summary: 'Done' })
    await h.runtime.idle()
    expect(ticketOf(one.ticket.id).ended).toBeDefined()
    await expect(h.runTool(h.runtime.masterId, 'orchestrator_ticket_answer', { ticket_id: one.ticket.id, answer: 'Yes',
      reason: 'It was asked' })).rejects.toThrow(/ended/i)
  })
})

describe('the prompt contract', () => {
  it('sends workers to the main Session first for an in-brief technical question', () => {
    for (const name of ['worker.md', 'handoff-worker.md']) {
      expect(prompt(name)).toContain('orchestrator_ask')
      expect(prompt(name)).toContain('main Session')
    }
  })
  it('names the four escalation classes for the main Session', () => {
    for (const name of ['orchestrator.md', 'handoff-orchestrator.md']) {
      const text = prompt(name)
      for (const kind of ['scope', 'schema', 'API', 'push']) expect(text).toContain(kind)
      expect(text).toContain('orchestrator_ticket_escalate')
    }
  })
})