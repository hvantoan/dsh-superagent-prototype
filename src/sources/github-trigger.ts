/** Normalizes GitHub issues, pull requests, comments, reviews, and CI transitions into domain Triggers. */
import { z } from 'zod'
import { key, type ChannelRef, type Ticket, type Trigger } from '../core/index.ts'
import { escapeRegExp, repoKey, sameName } from '../infra/text.ts'

export const SOURCE = 'github'
/** Lowercase repository key used in Thread keys, ref IDs, Trigger IDs, and KV records. */
export const repositoryKey = repoKey
/** Thread key for an Issue or PR in a repository. */
export const githubThreadKey = (repository: string, number: number): string => `${SOURCE}:${repoKey(repository)}:${number}`
/** Thread key for a repository's default-branch CI. */
export const githubCiThreadKey = (repository: string, branch: string): string => `${SOURCE}:${repoKey(repository)}:ci:${branch}`
/** Parses a GitHub Thread ref ID into its repository and issue/PR number or CI branch. */
export function parseGithubThreadId(id: string): { repository: string; number?: number; branch?: string } | undefined {
  const parsed = /^([^:]+):(?:ci:(.*)|([1-9]\d*))$/.exec(id)
  if (!parsed) return undefined
  return parsed[2] !== undefined ? { repository: parsed[1]!, branch: parsed[2] } : { repository: parsed[1]!, number: Number(parsed[3]) }
}
/** GitHub reply address: issue/PR conversation, or a review thread when `url` points at a discussion comment. */
export const githubChannel = (repository: string, number: number, url?: string): ChannelRef =>
  ({ source: SOURCE, thread: githubThreadKey(repository, number), address: { repository, number: String(number), ...(url ? { url } : {}) } })
/** Repository a ticket works in: the GitHub trigger's repository, else its Project's declared repository. */
export function githubRepositoryOf(trigger: Trigger | undefined, project?: { githubRepository?: string }): string {
  const fromTrigger = trigger?.source === SOURCE && typeof trigger.meta.repository === 'string' ? trigger.meta.repository : ''
  return fromTrigger || project?.githubRepository || ''
}
/**
 * The repository a ticket works in, as configured: its GitHub origin Trigger's; else the one its Project named when it was
 * prepared, so a later Project edit does not move it; else a GitHub Channel it was accepted from; else its Project's current
 * one; else the deployment's only repository. Empty when none applies, such as an unmapped ticket among several repositories.
 */
export function ticketGithubRepository(input: { trigger?: Trigger; ticket?: Pick<Ticket, 'execution' | 'channels'>;
  project?: { githubRepository?: string }; repositories: readonly string[] }): string {
  const { trigger, ticket, project, repositories } = input
  return githubRepositoryOf(trigger) || ticket?.execution?.githubRepository
    || ticket?.channels.find(channel => channel.source === SOURCE)?.address.repository || project?.githubRepository
    || (repositories.length === 1 ? repositories[0]! : '')
}
export const githubPage = (repository: string, number: number, pr = false): string =>
  `https://github.com/${repository}/${pr ? 'pull' : 'issues'}/${number}`
/** Parses a web or API URL for an Issue, PR, or review comment in `repository`; returns undefined for other URLs or repositories. */
export function githubAddress(url: string, repository: string): { number: number; pr: boolean; discussion?: number } | undefined {
  const address = /^https:\/\/(?:api\.github\.com\/repos|github\.com)\/([^/]+\/[^/]+)\/(issues|pulls?)\/(\d+)\/?(?:#discussion_r(\d+)|#[\w-]*)?$/i
  const match = address.exec(url)
  if (!match || !sameName(match[1]!, repository)) return undefined
  return { number: Number(match[3]), pr: match[2]!.toLowerCase() !== 'issues', ...match[4] ? { discussion: Number(match[4]) } : {} }
}
/** GitHub returns a deleted account as `null` and displays it as `ghost`. */
export const UserSchema = z.looseObject({ login: z.string(), type: z.string().optional() }).nullable()
  .transform(user => user ?? { login: 'ghost', type: 'User' })
/**
 * A GitHub comment or review; a review carries `state` and `commit_id`, and an inline review comment carries its file,
 * line, diff hunk, and `in_reply_to_id` (the root comment ID of its review thread).
 */
export const CommentSchema = z.looseObject({
  id: z.number(), body: z.string().nullish(), user: UserSchema, html_url: z.string().nullish(),
  created_at: z.string().nullish(), updated_at: z.string().nullish(), submitted_at: z.string().nullish(),
  state: z.string().nullish(), commit_id: z.string().nullish(),
  path: z.string().nullish(), line: z.number().nullish(), original_line: z.number().nullish(), diff_hunk: z.string().nullish(),
  in_reply_to_id: z.number().nullish(),
})
export type GithubComment = z.infer<typeof CommentSchema>
/** An Issue as `issues/<number>` returns it; GitHub sets `pull_request` when the number is a pull request. */
export const IssueSchema = CommentSchema.extend({
  number: z.number(), title: z.string(), state: z.string(), created_at: z.string(), html_url: z.string(),
  pull_request: z.looseObject({ url: z.string() }).nullish(),
})
export type GithubIssue = z.infer<typeof IssueSchema>
type Opened = Pick<GithubIssue, 'number' | 'title' | 'body' | 'user' | 'created_at' | 'html_url'>
export interface PullRef { repository: string; number: number; isPr: boolean; url?: string; prAuthor?: string }
/**
 * True when GitHub reports the account as a regular user rather than a bot or GitHub App.
 * Review bots running under ordinary user accounts count as human here; the prompts identify which accounts are automated.
 */
export const isHumanLogin = (user: { login: string; type?: string }): boolean =>
  !/\[bot\]$/.test(user.login) && (!user.type || user.type === 'User')
/** Formats an inline review comment's file:line and the trailing lines of its diff hunk, which GitHub ends at the commented line. */
export function reviewPlace(comment: GithubComment): string {
  const line = comment.line ?? comment.original_line
  const hunk = (comment.diff_hunk ?? '').split('\n').slice(-3).join('\n')
  return [`${comment.path}${line != null ? `:${line}` : ''}`, hunk].filter(Boolean).join('\n')
}
function commentText(comment: GithubComment, kind: 'conversation' | 'inline' | 'review'): string {
  const decided = kind === 'review' && comment.state && comment.state !== 'COMMENTED'
  const decision = decided ? `${comment.state} review of commit ${comment.commit_id ?? 'unknown'}` : ''
  const place = kind === 'inline' && comment.path ? reviewPlace(comment) : ''
  return [decision, place, comment.body ?? ''].filter(Boolean).join('\n\n')
}
export const mentions = (text: string, login: string): boolean =>
  new RegExp(`(?:^|[^a-zA-Z0-9_@])@${escapeRegExp(login)}(?![a-zA-Z0-9_-])`, 'i').test(text)
const author = (user: { login: string; type?: string }, agent: string) =>
  ({ actor: { source: SOURCE, id: user.login }, human: isHumanLogin(user) && !sameName(user.login, agent) })
/** Builds a trigger for a comment or review; text is empty for a bodyless comment or a `COMMENTED` review without a body. */
export function commentTrigger(comment: GithubComment, ref: PullRef, kind: 'conversation' | 'inline' | 'review', agent: string): Trigger {
  const at = comment.updated_at ?? comment.submitted_at ?? comment.created_at ?? new Date().toISOString()
  const version = comment.updated_at ?? comment.submitted_at ?? ''
  const repository = ref.repository
  const id = key('github-comment', repoKey(repository), comment.html_url ?? `github:${ref.number}`, String(comment.id), version)
  return { id, source: SOURCE, threads: [{ source: SOURCE, id: `${repoKey(repository)}:${ref.number}` }], ...author(comment.user, agent), at,
    text: commentText(comment, kind),
    ...(mentions(comment.body ?? '', agent) ? { addressed: 'mention' as const } : {}),
    channel: githubChannel(repository, ref.number, comment.html_url ?? undefined),
    ...(comment.html_url ?? ref.url ? { url: comment.html_url ?? ref.url } : {}),
    meta: { repository, number: ref.number, isPr: ref.isPr, ...(ref.prAuthor ? { prAuthor: ref.prAuthor } : {}), commentId: comment.id, kind,
      ...comment.path ? { path: comment.path, line: comment.line ?? comment.original_line ?? null } : {},
      ...comment.in_reply_to_id ? { inReplyTo: comment.in_reply_to_id } : {} } }
}
/** Builds the trigger for a newly opened Issue's title and body in `repository`. */
export function issueTrigger(issue: Opened, agent: string, repository: string): Trigger {
  const body = issue.body ?? ''
  return { id: key('github-issue', repoKey(repository), String(issue.number)), source: SOURCE,
    threads: [{ source: SOURCE, id: `${repoKey(repository)}:${issue.number}` }], ...author(issue.user, agent), at: issue.created_at,
    text: `${issue.title}\n\n${body}`,
    ...(mentions(body, agent) ? { addressed: 'mention' as const } : {}),
    channel: githubChannel(repository, issue.number, issue.html_url), url: issue.html_url,
    meta: { repository, number: issue.number, isPr: false, kind: 'issue' } }
}
/** Builds the trigger for a newly opened PR's title and description in `repository`. */
export function pullTrigger(pull: Opened, agent: string, repository: string): Trigger {
  return { ...issueTrigger(pull, agent, repository), meta: { repository, number: pull.number, isPr: true, prAuthor: pull.user.login, kind: 'pull' } }
}
/** Builds a trigger for a default-branch CI transition; default-branch CI has no person to reply to, so it has no `channel`. */
export function branchCiTrigger(repository: string, branch: string, sha: string, revision: number, summary: string, url: string): Trigger {
  return { id: key('github-ci', repoKey(repository), `branch:${branch}`, String(revision)), source: SOURCE,
    threads: [{ source: SOURCE, id: `${repoKey(repository)}:ci:${branch}` }], actor: { source: SOURCE, id: '' }, human: false,
    at: new Date().toISOString(), text: summary, url, meta: { repository, ci: true, branch, sha, revision } }
}
export function ciTrigger(pr: { repository: string; number: number; html_url: string; user: { login: string } }, revision: number, summary: string): Trigger {
  return { id: key('github-ci', repoKey(pr.repository), String(pr.number), String(revision)), source: SOURCE,
    threads: [{ source: SOURCE, id: `${repoKey(pr.repository)}:${pr.number}` }],
    actor: { source: SOURCE, id: '' }, human: false, at: new Date().toISOString(),
    text: summary, channel: githubChannel(pr.repository, pr.number), url: pr.html_url,
    meta: { repository: pr.repository, number: pr.number, isPr: true, prAuthor: pr.user.login, ci: true, revision } }
}