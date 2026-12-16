/** What the Executor and its workers report about the Assignments that run tickets. */
import { randomUUID } from 'node:crypto'
import { key } from './ids.ts'
import { UserError } from './errors.ts'
import { latestAssignment, liveTicket, runningAssignment } from './model.ts'
import type { Assignment, ReportState, Ticket, VerifyResult } from './model.ts'
import { EnginePart, type EngineOptions } from './part.ts'
import type { Replies } from './replies.ts'
import { automatic, type Tickets } from './tickets.ts'

/** What an Assignment reports: a worker's report, or the Executor's own (`waiting` after an idle turn, `failed` after an error). */
export interface WorkerReport {
  state: ReportState
  summary: string
  /** Open question for a person: a string asks it, `null` clears an open one, and `undefined` keeps the current one. */
  question?: string | null
  /** The person's message whose request raised the question; routes the question to the channel where it was written. */
  askedBy?: string
  /** The person's question this report answers, which the worker thereby takes up; authorizes the main Session to send an answer reply. */
  answers?: string
}
const RECOVERY_NOTE = 'The host restarted during this ticket. Inspect the current worktree, git history and GitHub state before continuing. Do not repeat an already completed external operation. Finish the original assignment and report its status.'
/** One line naming the command and why the ready claim did not pass; the output tail stays in the report's `verify`. */
function verifySummary(result: VerifyResult): string {
  const ran = `The test command ${JSON.stringify(result.command)}`
  const why = result.problem ?? (result.exit === null ? 'did not finish' : `exited with ${result.exit}`)
  return `${ran} ${why} after ${(result.durationMs / 1000).toFixed(1)}s; the ready claim is ${result.failed ? 'failed' : 'blocked'}.`
}

/**
 * Assignments records what the Executor and its workers report about the Assignments that run tickets: one started, Inputs
 * reached it or failed to, its worker's Session took Inputs into a step, a turn of its worker ended, a host restart
 * interrupted it, and a worker's report with its question for a person. It depends on
 * Tickets to restart or end a ticket and on Replies to withdraw a question a report replaced; the Engine routes the
 * Executor's lifecycle callbacks and its workers' reports here.
 */
export class Assignments extends EnginePart {
  constructor(options: EngineOptions, private readonly tickets: Tickets, private readonly replies: Replies) { super(options) }

  /** Marks a non-ended assignment running, queues delivery of waiting undelivered inputs on an open ticket, and emits `assignment.started`. */
  started(ticketId: string, assignmentId: string): void {
    const ticket = this.require(ticketId)
    const assignment = ticket.assignments.find(item => item.id === assignmentId)
    if (!assignment || assignment.state === 'ended') return
    assignment.state = 'running'; assignment.startedAt ??= this.now()
    ticket.updatedAt = this.now()
    this.repo.tickets.save(ticket)
    if (liveTicket(ticket) && ticket.undelivered.length) this.options.executor.deliver(ticket, assignment)
    this.emit('assignment.started', { ticketId, assignmentId })
  }
  /**
   * Marks `inputIds` delivered on the ticket's running assignment and clears any prior `delivery` failure; ignored if no
   * longer running. Its worker reads each once its Session takes it into a step (see `read`).
   */
  delivered(ticketId: string, assignmentId: string, inputIds: string[]): void {
    const ticket = this.running(ticketId, assignmentId)
    if (!ticket) return
    ticket.undelivered = ticket.undelivered.filter(id => !inputIds.includes(id)); ticket.updatedAt = this.now()
    runningAssignment(ticket)!.deliveredAt = ticket.updatedAt
    for (const input of ticket.inputs) {
      if (input.kind === 'trigger' && inputIds.includes(input.id)) { input.readAt ??= null; input.deliveredTo = assignmentId }
    }
    delete ticket.delivery
    this.repo.tickets.save(ticket)
  }
  /** Records when the worker's Session of an open ticket took `inputIds` into a step, from which its model reads them. */
  read(ticketId: string, inputIds: string[]): void {
    const ticket = this.require(ticketId)
    if (!liveTicket(ticket)) return
    for (const input of ticket.inputs) if (input.kind === 'trigger' && inputIds.includes(input.id)) input.readAt ||= this.now()
    this.repo.tickets.save(ticket)
  }
  turnEnded(ticketId: string, assignmentId: string): void {
    const ticket = this.running(ticketId, assignmentId)
    if (!ticket) return
    runningAssignment(ticket)!.idleAt = this.now()
    this.repo.tickets.save(ticket)
  }
  deliveryFailed(ticketId: string, assignmentId: string, error: string): void {
    const ticket = this.running(ticketId, assignmentId)
    if (!ticket) return
    ticket.delivery = { error: error.slice(0, 300), at: this.now() }
    this.repo.tickets.save(ticket)
  }
  /**
   * Handles a running assignment interrupted by a host restart: restarts it with a recovery note unless its latest report is
   * `waiting`, `ready`, `blocked`, or `failed` and no input was delivered after that report, in which case it keeps its
   * session and flushes any waiting undelivered inputs.
   */
  interrupted(ticketId: string, assignmentId: string): void {
    const ticket = this.running(ticketId, assignmentId)
    const running = ticket && runningAssignment(ticket)
    if (!ticket || !running) return
    const report = running.report
    const busy = !!running.deliveredAt && !!report && running.deliveredAt >= report.at
    // A ready claim waiting for the test command keeps its worker turn; the durable `verify` effect finishes it after a restart.
    const verifying = !!running.verifyClaim
    const settled = verifying || (!!report && ['waiting', 'ready', 'blocked', 'failed'].includes(report.state) && !busy)
    if (!settled) this.tickets.restart(ticket, running, 'hostRestarted', RECOVERY_NOTE)
    else if (ticket.undelivered.length) this.options.executor.deliver(ticket, running)
  }
  /**
   * Holds a worker's ready claim instead of recording it: the Project's test command proves it through `verifyFinished`.
   * @throws UserError as `report` does, since the claim carries the same question and answer references.
   */
  claim(ticketId: string, report: WorkerReport): Ticket {
    if (report.state !== 'ready') throw new Error('Only a ready report is verified')
    const ticket = this.require(ticketId)
    if (!liveTicket(ticket)) throw new UserError('ticketEnded')
    this.checked(ticket, report)
    const assignment = this.target(ticket)
    const at = this.now()
    assignment.verifyClaim = { summary: report.summary, ...(report.answers ? { answers: report.answers } : {}) }
    assignment.verifyingAt = at
    assignment.verifyToken = randomUUID()
    ticket.updatedAt = at
    this.repo.tickets.save(ticket)
    this.options.executor.requestVerify(ticket, assignment)
    return ticket
  }
  /**
   * Records a claim's test result: exit 0 becomes the `ready` report it claimed, and any other result becomes `blocked` with
   * the command and its tail (or `failed` when the command could not run at all). A repeated call for the same Assignment
   * after the claim is cleared does nothing, so a crash after recording never reports twice.
   * @returns the ticket and the report it recorded, for relaying to the main Session.
   */
  verifyFinished(ticketId: string, assignmentId: string, token: string, result: VerifyResult): { ticket: Ticket; report: WorkerReport } | undefined {
    const ticket = this.require(ticketId)
    if (!liveTicket(ticket)) return undefined
    const assignment = ticket.assignments.find(item => item.id === assignmentId)
    const claim = assignment?.verifyClaim
    if (!assignment || assignment.state === 'ended' || !claim) return undefined
    // A claim made before tokens existed is identified by its timestamp; its queued row proves it after an upgrade.
    if ((assignment.verifyToken ?? assignment.verifyingAt) !== token) return undefined
    const report: WorkerReport = result.exit === 0 && !result.problem && !result.failed
      ? { state: 'ready', summary: claim.summary, ...(claim.answers ? { answers: claim.answers } : {}) }
      : { state: result.failed ? 'failed' : 'blocked', summary: verifySummary(result) }
    const updated = this.report(ticketId, report)
    const finished = updated.assignments.find(item => item.id === assignmentId)
    if (finished) {
      delete finished.verifyClaim
      delete finished.verifyingAt
      delete finished.verifyToken
      if (finished.report) finished.report.verify = result
      this.repo.tickets.save(updated)
    }
    return { ticket: updated, report }
  }
  /**
   * Records a worker status report on an open ticket's current assignment, updating `attention`, `answers`, held automated
   * inputs, and ending the ticket when `dropped` or when `ready` and not waiting on followed threads (`followsDone`).
   * A report that arrives while its ready claim's test command still runs supersedes the claim, so the stale result is ignored.
   * @throws UserError for an unknown or ended ticket, an ended assignment, a question combined with a ready result or answer,
   * or a question/answer referencing a non-human or unreached trigger.
   */
  report(ticketId: string, report: WorkerReport): Ticket {
    const ticket = this.require(ticketId)
    if (!liveTicket(ticket)) throw new UserError('ticketEnded')
    this.checked(ticket, report)
    const assignment = this.target(ticket)
    delete assignment.verifyClaim
    delete assignment.verifyingAt
    delete assignment.verifyToken
    const at = this.now()
    const previous = ticket.attention
    const ask = (question: string) => ({ id: key('attention', ticketId, question, at), question, ...(report.askedBy ? { triggerId: report.askedBy } : {}) })
    const asked = report.question && report.question !== previous?.question ? ask(report.question) : previous
    const attention = report.question === null || report.state === 'ready' ? undefined : asked
    if (attention) ticket.attention = attention
    else delete ticket.attention
    // A replaced or cleared attention question withdraws any pending unsent reply for the previous question from the outbox.
    if (previous && previous.id !== attention?.id) this.replies.withdrawAttention(previous.id)
    assignment.report = { state: report.state, summary: report.summary, at }
    ticket.updatedAt = at
    if (report.answers && !ticket.answers?.includes(report.answers)) ticket.answers = [...ticket.answers ?? [], report.answers]
    if (report.answers) this.takeUp(ticketId, report.answers)
    if (report.state === 'blocked' || report.state === 'failed') ticket.undelivered = ticket.undelivered.filter(id => !automatic(ticket.inputs.find(input => input.id === id)))
    this.repo.tickets.save(ticket)
    // A ticket that follows Threads ends with them: a ready report ends it only once followsDone holds, with that outcome.
    const ready = !ticket.follows?.length ? 'completed' : this.tickets.followsDone(ticket)?.outcome
    // A dropped report after a close the ticket deferred ends it as the close did, which its final notice tells.
    const outcome = report.state === 'dropped' ? this.tickets.followsDone(ticket)?.outcome ?? 'dropped' : report.state === 'ready' ? ready : undefined
    if (outcome) this.tickets.end(ticketId, 'executor', outcome, at)
    return this.require(ticketId)
  }
  /**
   * Ask a person the question the main Session cannot answer within the brief, through the same attention path a worker's
   * own question uses; the reason is recorded as the Assignment's progress summary. No relay is sent back to the main Session.
   * @throws UserError as `report` does.
   */
  escalate(ticketId: string, question: string, reason: string): Ticket {
    return this.report(ticketId, { state: 'progress', summary: reason, question })
  }
  /** Refuses a report whose question and answer references do not hold for this ticket. */
  private checked(ticket: Ticket, report: WorkerReport): void {
    if (report.question && (report.state === 'ready' || report.answers)) throw new UserError('questionWithResult')
    if (report.askedBy && !report.question) throw new UserError('askerWithoutQuestion')
    const person = (id: string, channel: boolean) => {
      const trigger = this.repo.triggers.get(id)
      return !!trigger?.human && (!channel || !!trigger.channel) && this.reaches(ticket, trigger, false)
    }
    if (report.askedBy && !person(report.askedBy, true)) throw new UserError('notAsker')
    if (report.answers && !person(report.answers, false)) throw new UserError('notAnswerable')
  }
  /** The open assignment a report lands on: the running one, else the latest. */
  private target(ticket: Ticket): Assignment {
    const assignment = runningAssignment(ticket) ?? latestAssignment(ticket)
    if (!assignment) throw new UserError('unknownAssignment')
    if (assignment.state === 'ended') throw new UserError('assignmentEnded')
    return assignment
  }
  /** The ticket, while it is open and `assignmentId` runs it. */
  private running(ticketId: string, assignmentId: string): Ticket | undefined {
    const ticket = this.require(ticketId)
    return liveTicket(ticket) && runningAssignment(ticket)?.id === assignmentId ? ticket : undefined
  }
}
