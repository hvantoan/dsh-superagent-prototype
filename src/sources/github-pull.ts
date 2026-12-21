/** Pull request binding and lifecycle observation. */
import { z } from 'zod'
import { liveTicket, type ThreadFact, type Ticket } from '../core/index.ts'
import type { Deployment } from '../deployment.ts'
import { repoKey, sameName } from '../infra/text.ts'
import type { SourceContext } from './host.ts'
import { githubThreadKey, SOURCE, UserSchema } from './github-trigger.ts'

const PullSchema = z.looseObject({
  title: z.string().optional(), state: z.string(), html_url: z.string(), user: UserSchema,
  body: z.string().nullish(), created_at: z.string().optional(),
  merged: z.boolean().optional(), merged_at: z.string().nullish(), closed_at: z.string().nullish(), auto_merge: z.unknown().optional(),
  head: z.looseObject({ sha: z.string(), ref: z.string(), repo: z.looseObject({ full_name: z.string() }).nullish() }),
})
export type Pull = z.infer<typeof PullSchema> & { repository: string; number: number }
export const readPull = async (ctx: Pick<SourceContext, 'commands'>, repository: string, number: number, signal?: AbortSignal): Promise<Pull> =>
  ({ ...await ctx.commands.withSignal(signal).forRepository(repository).api(PullSchema, `pulls/${number}`), repository, number })
export interface PullTarget { repository: string; number: number }
const pullNumber = (thread: string): PullTarget | undefined => {
  const match = /^github:([^:]+):([1-9]\d*)$/.exec(thread)
  return match ? { repository: match[1]!, number: Number(match[2]) } : undefined
}
export const pullsOf = (ticket: Pick<Ticket, 'follows'>, open = false): PullTarget[] =>
  (ticket.follows ?? []).filter(item => !open || !item.closed).flatMap(item => pullNumber(item.thread) ?? [])
export const pullOf = (ticket: Pick<Ticket, 'follows'>): number | undefined => pullsOf(ticket, true).at(-1)?.number ?? pullsOf(ticket).at(-1)?.number
/** True when the PR was opened by the agent account from a branch in the repository it belongs to (not a fork). */
export const agentPull = (pr: Pick<Pull, 'repository' | 'user' | 'head'>, deployment: Pick<Deployment, 'github'>): boolean =>
  sameName(pr.user.login, deployment.github.login) && sameName(pr.head?.repo?.full_name ?? '', pr.repository)
/** True when a branch belongs to the ticket: its last path segment is the ticket's short name, such as `agent/<name>`. */
export const ticketBranch = (ticket: Pick<Ticket, 'execution'>, ref: string): boolean =>
  !!ticket.execution?.name && ref.split('/').at(-1) === ticket.execution.name
const AUTO_MERGE_ON: ThreadFact = { label: { vi: 'Tự động gộp', en: 'Auto-merge' }, value: { vi: 'đang bật', en: 'on' } }
const samePull = (target: PullTarget, pr: Pull): boolean => sameName(target.repository, repoKey(pr.repository)) && target.number === pr.number

/**
 * Validates and binds an open PR to a ticket when the PR is either the ticket's origin PR or an agent-authored PR on the ticket's branch, enforcing that one PR binds to at most one open ticket in the same repository.
 * Returns an error message when binding is rejected, or undefined when the PR is bound or when the PR is not open (which is not an error).
 */
export function claimPull(ctx: SourceContext, ticketId: string, pr: Pull): string | undefined {
  const ticket = ctx.tickets.get(ticketId)
  if (!ticket || !liveTicket(ticket)) return 'Ticket ended because its PR was closed'
  const repository = ctx.ticketRepository(ticket)
  if (repository && !sameName(repository, pr.repository)) return `PR does not belong to this ticket: it is in ${pr.repository}, not ${repository}`
  const source = ctx.triggers.get(ticket.origin.triggerId)
  const started = source?.source === SOURCE && source.meta.isPr === true && source.meta.number === pr.number
    && typeof source.meta.repository === 'string' && sameName(source.meta.repository, pr.repository)
  const opened = agentPull(pr, ctx.deployment) && ticketBranch(ticket, pr.head.ref)
  if (!started && !opened) {
    const { login } = ctx.deployment.github
    return `PR does not belong to this ticket: use the source PR or a PR by ${login} from a branch whose last path segment is VT_AGENTS_NAME; omit pr_number when no PR exists`
  }
  const owner = ctx.tickets.open().find(item => pullsOf(item, true).some(target => samePull(target, pr)))
  if (owner && owner.id !== ticketId) return 'PR already belongs to another active ticket'
  const thread = githubThreadKey(pr.repository, pr.number)
  const follow = ticket.follows?.find(item => item.thread === thread)
  if (pr.state === 'open' && (!follow || follow.closed || (opened && !follow.own))) bind(ctx, ticketId, pr, opened)
  return undefined
}
/**
 * Reconciles a polled PR's open/merged/closed state and auto-merge fact with any bound or branch-matching ticket.
 * An open agent PR auto-binds to the single open ticket on its branch unless that ticket already follows another open PR
 * (which only the Executor's report changes).
 * @returns whether the PR has ended.
 */
export async function observePull(ctx: SourceContext, pr: Pull): Promise<boolean> {
  const ended = pr.state === 'closed' || !!pr.merged
  if (ended) closePull(ctx, pr)
  else {
    const candidates = agentPull(pr, ctx.deployment) ? ctx.tickets.open().filter(ticket => {
      const repository = ctx.ticketRepository(ticket)
      return ticketBranch(ticket, pr.head.ref) && (!repository || sameName(repository, pr.repository))
    }) : []
    const ticket = candidates.length === 1 ? candidates[0]! : undefined
    const thread = githubThreadKey(pr.repository, pr.number)
    // A PR the ticket followed until it closed, and that is open again, is followed again.
    const reopened = ticket?.follows?.some(item => item.thread === thread && item.closed)
    if (ticket && (reopened || pullsOf(ticket, true).every(target => samePull(target, pr)))) claimPull(ctx, ticket.id, pr)
  }
  ctx.threads.describe(githubThreadKey(pr.repository, pr.number), { facts: { autoMerge: !ended && pr.auto_merge != null ? AUTO_MERGE_ON : null } })
  return ended
}
function bind(ctx: SourceContext, ticketId: string, pr: Pull, own: boolean): void {
  ctx.atomic(() => {
    ctx.tickets.bindThread(ticketId, { source: SOURCE, id: `${repoKey(pr.repository)}:${pr.number}` }, own)
    ctx.threads.patch(githubThreadKey(pr.repository, pr.number), { repository: pr.repository, number: pr.number, isPr: true, url: pr.html_url, prAuthor: pr.user.login })
  })
}
/**
 * Reports a merged or closed PR once to the open tickets that follow it, whose end the core decides.
 * Their subscription to the PR stays so a later human comment there resumes the ticket.
 */
function closePull(ctx: SourceContext, pr: Pull): void {
  if (!ctx.tickets.open().some(ticket => pullsOf(ticket, true).some(target => samePull(target, pr)))) return
  const at = pr.merged_at ?? pr.closed_at ?? new Date().toISOString()
  ctx.tickets.threadClosed({ source: SOURCE, id: `${repoKey(pr.repository)}:${pr.number}` }, pr.merged ? 'merged' : 'closed', at)
}