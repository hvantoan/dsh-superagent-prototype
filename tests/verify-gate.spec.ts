/** The verify gate: a ready report is held until the Project's test command exits 0 in the ticket's directory. */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { spawn as nodeSpawn } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { commentTrigger } from '../src/sources/github-trigger.ts'
import { startRuntime, type Host, type Spawn } from './fixtures/host.ts'

/** Runs `sh -c` commands for real, so a test command's output, exit code and timeout are the operating system's. */
const realShell: Spawn = (spec, fallback) => {
  if (spec.argv[0] !== 'sh') return fallback(spec)
  const child = nodeSpawn(spec.argv[0]!, spec.argv.slice(1), { cwd: spec.cwd, env: spec.env, stdio: ['ignore', 'pipe', 'pipe'], detached: true })
  let stdout = '', stderr = ''
  child.stdout.on('data', chunk => { stdout += String(chunk) })
  child.stderr.on('data', chunk => { stderr += String(chunk) })
  const done = new Promise(resolve => {
    child.on('error', () => { resolve({ exitCode: 127, signal: null }) })
    child.on('close', (exitCode, signal) => { resolve({ exitCode, signal }) })
    spec.signal?.addEventListener('abort', () => {
      if (!child.pid) return
      try { process.kill(-child.pid, 'SIGKILL') } catch { child.kill('SIGKILL') }
    }, { once: true })
  })
  const reader = (text: () => string) => ({ readFrom: () => ({ text: text(), nextOffset: 0, lossy: false }) })
  return { done, collected: { stdout: reader(() => stdout), stderr: reader(() => stderr) } }
}

let h: Host
beforeEach(async () => { h = await startRuntime(undefined, realShell) })
afterEach(async () => { await h.stop() })

const ticketOf = (id: string) => h.runtime.store.tickets.get(id)!
const latest = (id: string) => ticketOf(id).assignments.at(-1)!
const setTest = (command: string) => {
  const settings = h.runtime.store.settings()
  h.runtime.store.saveSettings({ ...settings, projects: settings.projects.map(project => ({ ...project, testCommand: command })) })
}
async function createTicket(command: string): Promise<string> {
  setTest(command)
  const { status, body } = await h.api('POST', 'tickets', { title: 'Verify the gate', brief: 'Prove it with the project test command' })
  expect(status).toBe(200)
  const id = body.id as string
  await h.runtime.idle()
  return id
}
const ready = (id: string) => h.runTool(`worker-${id}`, 'orchestrator_report', { state: 'ready', summary: 'The work is done' })
async function ticket(command: string): Promise<string> {
  const id = await createTicket(command)
  await ready(id)
  return id
}
const pause = () => h.runtime.settings.pause(true, 'panel')
const resume = () => h.runtime.settings.pause(false, 'panel')
const REPOSITORY = 'acme/widgets'
const comment = (id: string, text: string) => commentTrigger({
  id: Number(id), body: text.replaceAll('@bot', '@agent-bot'), user: { login: 'alice', type: 'User' },
  html_url: `https://github.com/${REPOSITORY}/pull/${id}#issuecomment-${id}`,
  created_at: new Date(Date.parse('2026-09-09T00:00:00Z') + Number(id) * 1000).toISOString(),
}, { repository: REPOSITORY, number: Number(id), isPr: true }, 'conversation', 'agent-bot')

describe('verify gate', () => {
  it('holds a ready report until the test command passes, then records exactly one ready report', async () => {
    const id = await ticket('exit 0')
    expect(latest(id).report?.state).not.toBe('ready')
    expect(latest(id).verifyClaim).toMatchObject({ summary: 'The work is done' })
    expect(h.runtime.effects.pending('verify')).toBe(true)
    await h.runtime.idle()
    expect(ticketOf(id).assignments.at(-1)!.report).toMatchObject({ state: 'ready', verify: { exit: 0 } })
    expect(ticketOf(id).assignments).toHaveLength(1)
    expect(ticketOf(id).ended?.outcome).toBe('completed')
    expect(h.runtime.effects.pending('verify')).toBe(false)
  })

  it('proves a claim stored before tokens existed after an upgrade', async () => {
    const id = await createTicket('exit 0')
    await pause()
    await ready(id)
    const assignment = latest(id).id
    // Simulate a claim an earlier build stored: its timestamp identifies it, and its queued row carries no token.
    const stored = ticketOf(id)
    delete stored.assignments.find(item => item.id === assignment)!.verifyToken
    h.runtime.store.tickets.save(stored)
    h.runtime.effects.cancel('verify', assignment)
    h.runtime.effects.enqueue('verify', assignment, { ticketId: id, assignmentId: assignment })
    await resume()
    await h.runtime.idle()
    expect(latest(id).report).toMatchObject({ state: 'ready', verify: { exit: 0 } })
    expect(latest(id).verifyClaim).toBeUndefined()
  })

  it('relays a failure when a claim can no longer record its answer', async () => {
    const one = await h.acceptedTicket(comment('1', '@bot Fix one'))
    await pause()
    await h.runTool(one.sessionId, 'orchestrator_report', { state: 'ready', summary: 'The answer is applied', reply_to_trigger_id: one.trigger.id })
    expect(latest(one.ticket.id).verifyClaim?.answers).toBe(one.trigger.id)
    // The person's message is gone by the time the test command passes, so recording the ready report now refuses.
    h.runtime.store.db.prepare('DELETE FROM trigger WHERE id = ?').run(one.trigger.id)
    await resume()
    await h.runtime.idle()
    const report = latest(one.ticket.id).report!
    expect(report.state).toBe('failed')
    expect(report.summary).toContain('could not be recorded')
    expect(latest(one.ticket.id).verifyClaim).toBeUndefined()
    const relays = h.relays(h.runtime.masterId).filter(item => item.kind === 'worker_report'
      && (item.ticket as { ticket_id: string }).ticket_id === one.ticket.id)
    expect(relays).toHaveLength(1)
    expect(relays[0]).toMatchObject({ state: 'failed', summary: expect.stringContaining('could not be recorded') })
  })

  it('ignores a test result for a claim a later report superseded', async () => {
    const id = await createTicket('exit 0')
    await pause()
    await ready(id)
    expect(latest(id).verifyClaim).toMatchObject({ summary: 'The work is done' })
    await h.runTool(`worker-${id}`, 'orchestrator_report', { state: 'progress', summary: 'Still checking the edge cases' })
    expect(latest(id).verifyClaim).toBeUndefined()
    expect(latest(id).verifyingAt).toBeUndefined()
    await resume()
    await h.runtime.idle()
    expect(latest(id).report).toMatchObject({ state: 'progress', summary: 'Still checking the edge cases' })
    expect(ticketOf(id).ended).toBeUndefined()
  })

  it('keeps a ready claim when the worker\'s turn ends before the test finishes', async () => {
    const id = await createTicket('while [ ! -f go ]; do sleep 0.1; done; exit 0')
    await ready(id)
    expect(latest(id).verifyClaim).toBeDefined()
    const agent = h.agents.get(`worker-${id}`)!
    agent.status = 'idle'
    h.ctx.emit('agent/status', { agent, status: 'idle' } as never)
    // The turn-end handler runs outside the effect queue; give it a moment without waiting on the still-running command.
    await new Promise(resolve => setTimeout(resolve, 300))
    // The turn-end handler ran (it stamps idleAt), but a turn that ended after a ready claim must not record a waiting report.
    expect(latest(id).idleAt).toBeDefined()
    expect(latest(id).report?.state).not.toBe('waiting')
    expect(latest(id).verifyClaim).toBeDefined()
    writeFileSync(join(ticketOf(id).execution!.directory, 'go'), '')
    await h.runtime.idle()
    expect(latest(id).report).toMatchObject({ state: 'ready', verify: { exit: 0 } })
  })

  it('ignores an earlier test run when a newer ready claim arrives while it runs', async () => {
    const id = await createTicket('n=$(cat n 2>/dev/null || echo 0); n=$((n+1)); echo $n > n; while [ ! -f go ]; do sleep 0.1; done; [ "$n" -ge 2 ]')
    const directory = ticketOf(id).execution!.directory
    await ready(id)
    const pidFile = join(h.directory, 'verify', `${latest(id).id}.pid`)
    for (let tries = 0; tries < 300 && !existsSync(pidFile); tries++) await new Promise(resolve => setTimeout(resolve, 10))
    expect(existsSync(pidFile)).toBe(true)
    await h.runTool(`worker-${id}`, 'orchestrator_report', { state: 'ready', summary: 'Second claim' })
    expect(latest(id).verifyClaim).toMatchObject({ summary: 'Second claim' })
    writeFileSync(join(directory, 'go'), '')
    await h.runtime.idle()
    // The first run failed; only the second run, which the newer claim queued, may record the report.
    expect(latest(id).report).toMatchObject({ state: 'ready', summary: 'Second claim' })
    expect(readFileSync(join(directory, 'n'), 'utf8').trim()).toBe('2')
  })

  it('stops a verification process tree still running when a person stops the ticket', async () => {
    const id = await createTicket('sleep 30 & echo $! > child.pid; wait')
    await ready(id)
    const directory = ticketOf(id).execution!.directory
    const pidFile = join(h.directory, 'verify', `${latest(id).id}.pid`)
    const childFile = join(directory, 'child.pid')
    for (let tries = 0; tries < 300 && !(existsSync(pidFile) && existsSync(childFile)); tries++) await new Promise(resolve => setTimeout(resolve, 10))
    const pid = Number(readFileSync(pidFile, 'utf8').trim())
    const childPid = Number(readFileSync(childFile, 'utf8').trim())
    expect(pid).toBeGreaterThan(0)
    expect(childPid).toBeGreaterThan(0)
    const { status } = await h.api('POST', `tickets/${id}/stop`)
    expect(status).toBe(200)
    await h.runtime.idle()
    expect(ticketOf(id).ended?.outcome).toBe('stopped')
    expect(h.runtime.effects.pending('verify')).toBe(false)
    for (const target of [pid, childPid]) {
      for (let tries = 0; tries < 200; tries++) {
        try { process.kill(target, 0) } catch { break }
        await new Promise(resolve => setTimeout(resolve, 10))
      }
      expect(() => process.kill(target, 0)).toThrow()
    }
  })

  it('records a failed verification when the test command cannot start', async () => {
    await h.stop()
    h = await startRuntime(undefined, (spec, fallback) => {
      if (spec.argv[0] === 'sh' && spec.argv[2]?.includes('echo $$ >')) throw new Error('spawn EAGAIN')
      return realShell(spec, fallback)
    })
    const id = await createTicket('exit 0')
    await ready(id)
    await h.runtime.idle()
    expect(latest(id).report).toMatchObject({ state: 'failed' })
    expect(latest(id).report!.summary).toContain('could not run')
    expect(latest(id).verifyClaim).toBeUndefined()
  })

  it('blocks the claim when the command exits non-zero, naming it and keeping its output', async () => {
    const id = await ticket('echo boom >&2; exit 1')
    await h.runtime.idle()
    const report = latest(id).report!
    expect(report.state).toBe('blocked')
    expect(report.summary).toContain('echo boom >&2; exit 1')
    expect(report.verify).toMatchObject({ exit: 1 })
    expect(report.verify!.tail).toContain('boom')
    expect(ticketOf(id).ended).toBeUndefined()
  })

  it('blocks a command that runs past the ten-minute limit', async () => {
    const id = await createTicket('sleep 30')
    await pause()
    await ready(id)
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] })
    try {
      const resumed = resume()
      // The wrapper writes its pid file before exec, so its presence means the command started and its timeout is scheduled.
      const pidFile = join(h.directory, 'verify', `${latest(id).id}.pid`)
      for (let tries = 0; tries < 1000 && !existsSync(pidFile); tries++) await new Promise(done => setImmediate(done))
      await vi.advanceTimersByTimeAsync(601_000)
      await resumed
      await h.runtime.idle()
    } finally { vi.useRealTimers() }
    const report = latest(id).report!
    expect(report.state).toBe('blocked')
    expect(report.verify).toMatchObject({ exit: null, problem: 'timed out after 10 minutes' })
    expect(report.summary).toContain('timed out after 10 minutes')
  })

  it('finishes verification after a restart interruption without restarting the worker', async () => {
    const id = await createTicket('exit 0')
    await pause()
    await ready(id)
    const assignment = latest(id).id
    h.runtime.engine.assignmentInterrupted(id, assignment)
    await resume()
    await h.runtime.idle()
    expect(ticketOf(id).assignments).toHaveLength(1)
    expect(latest(id).endedReason).toBeUndefined()
    expect(latest(id).report).toMatchObject({ state: 'ready', verify: { exit: 0 } })
  })

  it('stops a verification orphaned by a crashed host before it reruns', async () => {
    const id = await createTicket('exit 0')
    await pause()
    await ready(id)
    const pidFile = join(h.directory, 'verify', `${latest(id).id}.pid`)
    mkdirSync(join(h.directory, 'verify'), { recursive: true })
    const orphan = nodeSpawn('sleep', ['30'], { detached: true, stdio: 'ignore' })
    writeFileSync(pidFile, String(orphan.pid))
    try {
      const exited = new Promise<[number | null, string | null]>(resolve => orphan.on('close', (code, signal) => resolve([code, signal])))
      await resume()
      await h.runtime.idle()
      expect(await exited).toEqual([null, 'SIGKILL'])
    } finally { orphan.kill('SIGKILL') }
    expect(latest(id).report?.state).toBe('ready')
  })

  it('runs the command with the ticket environment and PATH only', async () => {
    const saved = { SSH_AUTH_SOCK: process.env.SSH_AUTH_SOCK, MY_TOKEN: process.env.MY_TOKEN }
    let id = ''
    process.env.SSH_AUTH_SOCK = '/tmp/agent.sock'; process.env.MY_TOKEN = 'sk-should-not-leak'
    try {
      id = await ticket('printf "%s|%s" "$SSH_AUTH_SOCK" "$MY_TOKEN" > env.txt')
      await h.runtime.idle()
    } finally {
      for (const [name, value] of Object.entries(saved)) if (value === undefined) delete process.env[name]; else process.env[name] = value
    }
    const directory = ticketOf(id).execution!.directory
    expect(readFileSync(join(directory, 'env.txt'), 'utf8')).toBe('|')
    expect(latest(id).report?.state).toBe('ready')
  })

  it('redacts credential-shaped output before storing the tail', async () => {
    const id = await ticket('printf "token=abc123\\nAuthorization: Bearer xyz789\\nhttps://user:pass@host/x\\n" >&2; exit 1')
    await h.runtime.idle()
    const tail = latest(id).report!.verify!.tail
    expect(tail).toContain('[redacted]')
    expect(tail).not.toContain('abc123')
    expect(tail).not.toContain('xyz789')
    expect(tail).not.toContain('user:pass')
  })

  it('fails rather than passing a claim when the project has no test command by then', async () => {
    const id = await createTicket('exit 0')
    await pause()
    await ready(id)
    setTest('')
    await resume()
    await h.runtime.idle()
    const report = latest(id).report!
    expect(report.state).toBe('failed')
    expect(report.verify).toMatchObject({ failed: true, exit: null })
    expect(ticketOf(id).ended).toBeUndefined()
  })
})