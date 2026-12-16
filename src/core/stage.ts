/** Ticket stage classification and retry eligibility (docs/003). */
import { latestAssignment, unmetDeps, waitsForPerson, type Ticket } from './model.ts'

/** High-level execution stage of a ticket: waiting on a person, actively working or queued, idle between turns, or ended. */
export type TicketStage = { stage: 'person'; action: 'delivery' | 'answer' | 'review' | 'blocked' | 'failed' }
  | { stage: 'working'; action?: 'queued'; waitingFor?: string[] } | { stage: 'idle' } | { stage: 'ended' }

/**
 * Classifies a ticket's stage; the rules follow the table in docs/003 in order, where the first matching row wins.
 * Pass the current tickets to name the unfinished dependencies a queued ticket waits for.
 */
export function ticketStage(ticket: Ticket, tickets: readonly Ticket[] = []): TicketStage {
  if (ticket.ended) return { stage: 'ended' }
  if (ticket.delivery) return { stage: 'person', action: 'delivery' }
  if (ticket.attention) return { stage: 'person', action: 'answer' }
  const assignment = latestAssignment(ticket)
  const report = assignment?.report?.state
  if (report === 'ready') return { stage: 'person', action: 'review' }
  // A human follow-up after a blocked or failed report returns the ticket to the executor.
  if ((report === 'blocked' || report === 'failed') && waitsForPerson(ticket)) return { stage: 'person', action: report }
  if (!assignment || assignment.state === 'pending') {
    const waitingFor = unmetDeps(ticket, id => tickets.find(item => item.id === id))
    return { stage: 'working', action: 'queued', ...waitingFor.length ? { waitingFor } : {} }
  }
  // A ready claim whose test command still runs is work in progress, not an idle worker that a new Trigger resumes.
  if (assignment.verifyClaim) return { stage: 'working' }
  if (report === 'waiting' || assignment.state === 'ended') return { stage: 'idle' }
  return { stage: 'working' }
}

/** True when an open ticket is stalled on a blocked/failed report without a newer human follow-up, or has a failed input delivery. */
export function canRetry(ticket: Ticket): boolean {
  return !ticket.ended && (waitsForPerson(ticket) || !!ticket.delivery)
}
