/** GitHub source kind definition, notification and repository polling loops, and Cordis plugin entry. */
import type { Context } from '@deepseek-ai/cordis'
import { key, type Thread } from '../core/index.ts'
import { repoKey, sameName } from '../infra/text.ts'
import { canonicalRepository, GithubAccountsSchema } from '../deployment.ts'
import { CliError, validItems, type Tally } from '../infra/commands.ts'
import { ciCounts, ciFact, ciFailures, ciSummary, githubThreadContext, pullChecks } from './github-read.ts'
import { branchCiTrigger, ciTrigger, commentTrigger, CommentSchema, githubAddress, githubCiThreadKey, githubRepositoryOf,
  githubThreadKey, issueTrigger, IssueSchema, parseGithubThreadId, pullTrigger, SOURCE }
  from './github-trigger.ts'
import { githubLink, sendGithub } from './github-channel.ts'
import type { GithubComment, PullRef } from './github-trigger.ts'
import { observePull, pullsOf, readPull, type Pull, type PullTarget } from './github-pull.ts'
import { health, sourceContext, type Health, type SourceContext } from './host.ts'
import { KV } from '../kv.ts'
import { cursorAt, pause, POLL_HORIZON_MS, pollThreads as pollEach } from './poll.ts'
import type { Localized, SourceKind } from './kind.ts'
import { z } from 'zod'

export { commentTrigger, type GithubComment } from './github-trigger.ts'
/** A notification of the agent account; `subject.url` is the API address of its Issue or PR. */
const NotificationSchema = z.looseObject({
  repository: z.looseObject({ full_name: z.string() }), subject: z.looseObject({ url: z.string().nullish() }),
})

const GithubConfigSchema = GithubAccountsSchema.extend({ pollSeconds: z.number().int().min(60).max(3600).default(60),
  failuresBeforeError: z.number().int().min(1).max(20).default(3) }).strict().superRefine((config, ctx) => {
  const names = config.repositories.map(row => row.repository).filter(Boolean)
  if (!names.length) ctx.addIssue({ code: 'custom', path: ['repositories'], message: 'Add at least one repository' })
  const seen = new Map<string, number>()
  config.repositories.forEach((row, index) => {
    if (!row.repository) return
    const lower = row.repository.toLowerCase()
    if (seen.has(lower)) ctx.addIssue({ code: 'custom', path: ['repositories', index, 'repository'], message: 'Duplicate repository' })
    else seen.set(lower, index)
  })
})
export type GithubConfig = z.infer<typeof GithubConfigSchema>
type GithubRepositoryConfig = GithubConfig['repositories'][number]
const OBSERVED = { issues: 'observeIssues', pulls: 'observePulls', comments: 'observeComments', ci: 'observeCi' } as const
type Scope = keyof typeof OBSERVED
const SINGULAR: Record<Scope, string> = { issues: 'issue', pulls: 'pull', comments: 'comment', ci: 'ci' }
function scopeOf(meta: Record<string, unknown>): Scope | undefined {
  if (meta.ci === true) return typeof meta.branch === 'string' ? 'ci' : undefined
  if (meta.kind === 'issue') return 'issues'
  if (meta.kind === 'pull') return 'pulls'
  return meta.kind === 'conversation' || meta.kind === 'inline' || meta.kind === 'review' ? 'comments' : undefined
}
const configuredRow = (config: GithubConfig, repository: string): GithubRepositoryConfig | undefined =>
  repository ? config.repositories.find(row => row.repository && sameName(row.repository, repository)) : undefined
/** Configured repositories paired with their canonical deployment name and observation flags. */
function repositoriesOf(ctx: Pick<SourceContext, 'deployment'>, config: GithubConfig): { repository: string; row: GithubRepositoryConfig }[] {
  return ctx.deployment.repositories.flatMap(repository => {
    const row = configuredRow(config, repository)
    return row ? [{ repository, row }] : []
  })
}
const pullId = (repository: string, number: number): string => `${repoKey(repository)}:${number}`
const pullLabel = (repository: string, number: number): string => `${repoKey(repository)}#${number}`
export const githubKind: SourceKind<GithubConfig> = {
  kind: SOURCE,
  title: { vi: 'GitHub', en: 'GitHub' },
  description: { vi: 'Tài khoản GitHub của agent; nhận thông báo gửi cho agent trong các kho đã liệt kê, thảo luận trên Issue và PR đang theo dõi, thay đổi CI và việc gộp hoặc đóng PR.', en: 'The agent\'s GitHub accounts; receives notifications to it in the listed repositories, discussion on subscribed Issues and PRs, CI changes, and PR merge or close.' },
  schema: GithubConfigSchema,
  normalize: (config, deployment) => {
    if (!deployment.repositoryNames) return config
    const repositories: GithubRepositoryConfig[] = []
    const at = new Map<string, number>()
    for (const row of config.repositories) {
      const repository = canonicalRepository(deployment, row.repository)
      if (!repository) { repositories.push(row); continue }
      const key = repository.toLowerCase(), index = at.get(key)
      if (index === undefined) { at.set(key, repositories.length); repositories.push({ ...row, repository }); continue }
      const previous = repositories[index]!
      // Two configured names can resolve to the same renamed repository; keep one row with both rows' switches.
      repositories[index] = { ...previous, observeIssues: previous.observeIssues || row.observeIssues,
        observePulls: previous.observePulls || row.observePulls, observeComments: previous.observeComments || row.observeComments,
        observeCi: previous.observeCi || row.observeCi }
    }
    return { ...config, repositories }
  },
  fields: [
    { key: 'repositories', type: 'rows', label: { vi: 'Các kho theo dõi', en: 'Repositories' },
      hint: { vi: 'Mỗi dòng một kho dạng owner/name, kèm các hoạt động cần nhận của kho đó. Khi lưu sẽ kiểm tra tài khoản agent có quyền push lên từng kho rồi khởi động lại vt-agents; kho không có trong danh sách sẽ không tạo Trigger.', en: 'One owner/name per row, with the activity to receive for that repository. Saving checks that the agent account can push to each, then restarts vt-agents; unlisted repositories produce no triggers.' },
      columns: [{ key: 'repository', type: 'text', label: { vi: 'Kho', en: 'Repository' }, pattern: '[A-Za-z0-9_.\\-]+/[A-Za-z0-9_.\\-]+' },
        { key: 'observeIssues', type: 'switch', label: { vi: 'Issue mới', en: 'Issues' } },
        { key: 'observePulls', type: 'switch', label: { vi: 'PR mới', en: 'PRs' } },
        { key: 'observeComments', type: 'switch', label: { vi: 'Bình luận', en: 'Comments' } },
        { key: 'observeCi', type: 'switch', label: { vi: 'CI', en: 'CI' } }] },
    { key: 'cli', type: 'text', label: { vi: 'GitHub CLI của agent', en: 'Agent GitHub CLI' },
      hint: { vi: 'Tên lệnh hoặc đường dẫn tuyệt đối, thường là script bọc gh đăng nhập tài khoản agent qua GH_CONFIG_DIR. Agent hành động bằng tài khoản này và Bộ thực thi gọi nó dưới tên gh. Khi lưu sẽ kiểm tra tài khoản này có quyền push lên từng kho hay không rồi khởi động lại vt-agents.', en: 'A command name or absolute path, usually a gh wrapper signed in to the agent account through GH_CONFIG_DIR. The agent acts as the account it is signed in to, and the Executor calls it as gh. Saving checks that this account can push to every repository, then restarts vt-agents.' } },
    { key: 'pollSeconds', type: 'number', advanced: true, min: 60, max: 3600, label: { vi: 'Chu kỳ hỏi thăm / giây', en: 'Polling interval / seconds' }, hint: { vi: 'Nếu GitHub yêu cầu chu kỳ dài hơn thì ưu tiên giá trị từ GitHub.', en: 'A longer interval requested by GitHub wins.' } },
    { key: 'failuresBeforeError', type: 'number', advanced: true, min: 1, max: 20, label: { vi: 'Số lần lỗi liên tiếp trước khi báo lỗi', en: 'Failed polls before reporting an error' }, hint: { vi: 'Một lần gián đoạn mạng đơn lẻ sẽ tự thử lại ở lượt sau và không cần báo lỗi.', en: 'A single network interruption is retried on the next poll and need not be reported.' } }],
  // What the Source observes across a repository it receives in full; elsewhere, only what addresses the agent.
  scope: ({ meta }, config) => {
    const row = scopeOf(meta)
    const repository = typeof meta.repository === 'string' ? meta.repository : ''
    const entry = configuredRow(config, repository)
    if (!entry) return { listened: false, reason: 'repository_not_configured' }
    return { listened: true, observed: row !== undefined && entry[OBSERVED[row]], ...row ? { row: `${repoKey(entry.repository)}:${SINGULAR[row]}` } : {} }
  },
  health: ['github'],
  channel: { send: sendGithub, link: githubLink },
  threadContext: githubThreadContext,
  // `#12`, `12`, or the page of an Issue or PR names matching Threads in every configured repository.
  find: (query, config) => {
    const repositories = config.repositories.map(row => row.repository).filter(Boolean)
    const url = /github\.com\/([^/\s]+\/[^/\s]+)\/(?:pull|issues)\/(\d+)/.exec(query)
    if (url) {
      const repository = repositories.find(name => sameName(name, url[1]!))
      return { threads: repository ? [`${SOURCE}:${repoKey(repository)}:${url[2]}`] : [], terms: [] }
    }
    const number = /^#?(\d+)$/.exec(query.trim())?.[1]
    return { threads: number ? repositories.map(repository => `${SOURCE}:${repoKey(repository)}:${number}`) : [], terms: [] }
  },
  policy: {
    schema: z.object({ allowed: z.array(z.object({ id: z.string().regex(/^[A-Za-z0-9-]+$/) }).strict()).default([]),
      bots: z.array(z.object({ id: z.string().regex(/^[A-Za-z0-9-]+(\[bot\])?$/) }).strict()).optional() }).strict(),
    fields: [{ key: 'allowed', type: 'rows', label: { vi: 'Tài khoản GitHub được phép khởi tạo công việc', en: 'GitHub accounts that may originate work' },
      columns: [{ key: 'id', type: 'text', label: { vi: 'Tài khoản', en: 'Account' }, pattern: '[A-Za-z0-9\\-]+' }] },
    { key: 'bots', type: 'rows', label: { vi: 'Bot có bình luận được phép làm ứng viên', en: 'Bots whose comments may become candidates' },
      hint: { vi: 'Bình luận từ tài khoản bot trong danh sách này (ví dụ dependabot[bot]) sẽ thành ứng viên suy luận để đánh giá khi Nguồn nhận được: khi bình luận nhắc đến agent, hoặc khi kho của nó bật nhận bình luận. Bình luận này không bao giờ là yêu cầu rõ ràng hay dừng Phiếu việc; bình luận của bot khác sẽ không được tiếp nhận.', en: 'A comment of a bot account on this list, such as dependabot[bot], becomes an inferred candidate for an assessment when the Source receives it: when it mentions the agent, or with Comments reception on for its repository. Such a comment never makes an explicit request or stops a ticket; other bots\' comments are not admitted.' },
      columns: [{ key: 'id', type: 'text', label: { vi: 'Tài khoản', en: 'Account' }, pattern: '[A-Za-z0-9\\-]+(\\[bot\\])?' }] }],
    explicit: { vi: 'Tài khoản trong danh sách @ nhắc đến tài khoản của agent trong Issue hoặc bình luận.', en: 'An account on the list mentions the agent\'s account in an Issue or a comment.' },
    rows(stored) {
      const config = GithubAccountsSchema.partial().parse(stored)
      const note = (observed: boolean | undefined) => observed ? { vi: 'Tất cả', en: 'All' } : { vi: 'Chỉ @', en: '@ only' }
      const row = (repository: string, id: Scope, label: Localized) => {
        const observed = config.repositories?.find(item => item.repository && sameName(item.repository, repository))?.[OBSERVED[id]]
        return { id: `${repoKey(repository)}:${SINGULAR[id]}`, label: { vi: `${repository} ${label.vi}`, en: `${repository} ${label.en}` }, note: note(observed),
          cells: { listedUnaddressed: !!observed, unlistedAddressed: true, unlistedUnaddressed: !!observed } }
      }
      return (config.repositories ?? []).flatMap(item => {
        if (!item.repository) return []
        const repository = item.repository
        // CI has no sender, so only the cell of a sender off the list who does not address the agent applies.
        return [row(repository, 'issues', { vi: 'Issue mới', en: 'new Issues' }),
          row(repository, 'pulls', { vi: 'PR mới', en: 'new pull requests' }),
          row(repository, 'comments', { vi: 'Bình luận', en: 'Comments' }),
          { id: `${repoKey(repository)}:ci`, label: { vi: `${repository} CI nhánh mặc định`, en: `${repository} default branch CI` },
            note: item.observeCi ? { vi: 'Có nhận', en: 'Received' } : { vi: 'Không nhận', en: 'Not received' },
            cells: { listedUnaddressed: false, unlistedAddressed: false, unlistedUnaddressed: !!item.observeCi } }]
      })
    },
  },
  environment: {
    variables: [
      { key: 'VT_AGENTS_GITHUB_REPOSITORY', description: { vi: 'Kho GitHub mà Phiếu việc này làm việc, dạng owner/name. PR do agent mở tại đây từ nhánh có đoạn cuối là VT_AGENTS_NAME (ví dụ agent/$VT_AGENTS_NAME) sẽ tự gắn vào Phiếu việc', en: 'The GitHub repository this ticket works in, as owner/name. A PR the agent opens there from a branch whose last path segment is VT_AGENTS_NAME (for example agent/$VT_AGENTS_NAME) binds to the ticket' } },
      { key: 'VT_AGENTS_GITHUB_ACCOUNT', description: { vi: 'Tài khoản GitHub của agent; gh đã đăng nhập bằng tài khoản này. Dùng gh cho mọi thao tác GitHub trừ tự động gộp, không dùng tài khoản hoặc thông tin xác thực khác', en: 'The agent\'s GitHub account. gh is signed in to it; use gh for every GitHub operation except auto-merge, and never another account or credential' } },
      { key: 'VT_AGENTS_GITHUB_COMMIT_EMAIL', description: { vi: 'Email commit của tài khoản agent. git ở đây không có danh tính sẵn: commit theo tác giả nêu trong hướng dẫn, hoặc dùng tài khoản agent và email này nếu không nêu', en: 'Commit email of the agent\'s account. git has no identity here: commit as the author these instructions name, or as the agent\'s account with this email when they name none' } },
      { key: 'VT_AGENTS_GITHUB_NUMBER', description: { vi: 'Số Issue hoặc PR đã khởi tạo Phiếu việc; để trống nếu Phiếu việc không bắt nguồn từ GitHub', en: 'Number of the Issue or PR that started the ticket; empty when the ticket did not start on GitHub' } },
      { key: 'VT_AGENTS_GITHUB_PR_HEAD', description: { vi: 'Tham chiếu head refs/pull/<số>/head của PR đã khởi tạo Phiếu việc; để trống nếu không phải PR', en: 'Head ref refs/pull/<number>/head of the PR that started the ticket; empty when it was not a PR' } },
    ],
    values: ({ deployment, trigger, project }) => {
      const fromTrigger = canonicalRepository(deployment, githubRepositoryOf(trigger))
      const fromProject = canonicalRepository(deployment, project?.githubRepository ?? '')
      const repository = fromTrigger || fromProject || (deployment.repositories.length === 1 ? deployment.repositories[0]! : '')
      const number = trigger?.source === SOURCE ? Number(trigger.meta.number) || 0 : 0
      return { VT_AGENTS_GITHUB_REPOSITORY: repository, VT_AGENTS_GITHUB_ACCOUNT: deployment.github.login, VT_AGENTS_GITHUB_COMMIT_EMAIL: deployment.github.noreply, VT_AGENTS_GITHUB_NUMBER: number ? String(number) : '',
        VT_AGENTS_GITHUB_PR_HEAD: number && trigger?.meta.isPr === true ? `refs/pull/${number}/head` : '' }
    },
  },
  facts: (deployment): Record<string, Localized | string> => deployment ? {
    cli: { vi: `Tài khoản hiện tại @${deployment.github.login}`, en: `Current account @${deployment.github.login}` },
  } : {},
}
export const name = 'vt-agents-github'
export const inject = ['orchestrator']
export function apply(ctx: Context): void {
  ctx.effect(() => ctx.orchestrator.sources.register(githubKind), 'github: source kind')
  ctx.effect(() => {
    const source = sourceContext(ctx.orchestrator, githubKind)
    const controller = new AbortController()
    // Unhandled rejections terminate the DSH process, so a failure escaping the polling loop is reported as source health instead.
    const running = watch(source, controller.signal)
      .catch((error: unknown) => { source.report('github', { state: 'error', detail: String(error) }) })
    return async () => { controller.abort(); await running }
  })
}
/** Returns an error health once `failures` consecutive polls fail, or undefined so a single network interruption stays quiet. */
export function pollFailure(failures: number, threshold: number, error: unknown): Health | undefined {
  return failures >= threshold ? health('error', 'pollFailures', { count: String(failures), error: String(error) }) : undefined
}
async function watch(ctx: SourceContext, signal: AbortSignal): Promise<void> {
  let interval = 60
  let failures = 0
  await ctx.ready
  // Setup restarts vt-agents once it resolves the accounts; until then nothing is polled.
  if (!ctx.configured()) { ctx.report('github', health('paused', 'setupPending')); return }
  while (!signal.aborted) {
    const config = ctx.config<GithubConfig>(SOURCE)
    try {
      if (config) interval = await pollRound(ctx, signal)
      else ctx.report('github', health('paused', 'sourceOff'))
      failures = 0
    } catch (error) {
      failures += 1
      const failed = pollFailure(failures, config?.failuresBeforeError ?? 1, error)
      if (!signal.aborted && failed) ctx.report('github', failed)
    }
    await pause(Math.max(interval, ctx.config<GithubConfig>(SOURCE)?.pollSeconds ?? 60) * 1000, signal)
  }
}
interface Round {
  started: string; signal?: AbortSignal | undefined
  pulls: Map<string, Promise<Pull>>; read: Set<string>; failures: string[]; dropped: string[]; abandoned: string[]
  tally: Tally
}
const newRound = (signal?: AbortSignal): Round => ({ started: new Date().toISOString(), signal, pulls: new Map(), read: new Set(),
  failures: [], dropped: [], abandoned: [], tally: { skipped: 0 } })
const stopped = (ctx: SourceContext, round: Round): boolean => !!round.signal?.aborted || !ctx.config(SOURCE)
export interface Retry { since: string; pr: boolean; failedAt?: string; attempts?: number }
const RETRY_WINDOW_MS = 24 * 3600_000
/** True when GitHub returns HTTP 410 (Gone); HTTP 404 is retried because it can indicate revoked access to a private repository. */
const deleted = (error: unknown): boolean => error instanceof CliError && error.code === 410
/** Records a failed read on the Thread and in the round; deleted (410) or abandoned (24h+) threads do not fail the round. */
function failed(ctx: SourceContext, round: Round, repository: string, number: number, error: unknown, abandoned = false): void {
  const label = pullLabel(repository, number)
  if (deleted(error)) round.dropped.push(label)
  else if (abandoned) round.abandoned.push(label)
  else round.failures.push(`${label}: ${String(error)}`)
  ctx.threads.patch(githubThreadKey(repository, number), { pollError: String(error) })
}
function included(raw: string): { headers: string; body: string } {
  const split = raw.search(/\r?\n\r?\n/)
  if (split < 0) throw new Error('GitHub returned no HTTP headers')
  return { headers: raw.slice(0, split), body: raw.slice(split).trim() }
}
const ListedSchema = CommentSchema.extend({ issue_url: z.string().nullish(), pull_request_url: z.string().nullish() })
/** Repository-wide event streams; GitHub's `/issues` endpoint includes PRs, and `/issues/comments` covers issue and PR conversation comments (excluding inline review comments). */
const STREAMS = [
  { id: 'issues', observed: (row: GithubRepositoryConfig) => row.observeIssues || row.observePulls, path: 'issues?state=all' },
  { id: 'comments', observed: (row: GithubRepositoryConfig) => row.observeComments, path: 'issues/comments?' },
  { id: 'review-comments', observed: (row: GithubRepositoryConfig) => row.observeComments, path: 'pulls/comments?' },
] as const
/** Polls repository-wide streams (new Issues/PRs, comments, default-branch CI) per configured repository; each stream reads from when it was switched on, resets when switched off, and fails independently. */
async function pollRepository(ctx: SourceContext, round: Round): Promise<void> {
  const config = ctx.config<GithubConfig>(SOURCE)
  if (!config) return
  for (const { repository, row } of repositoriesOf(ctx, config)) {
    for (const stream of STREAMS) {
      if (stopped(ctx, round)) return
      const name = KV.github.stream(repoKey(repository), stream.id)
      if (!stream.observed(row)) { ctx.state.set(name, undefined); continue }
      try { await readStream(ctx, round, repository, stream.id, stream.path, row) }
      catch (error) { if (!stopped(ctx, round)) round.failures.push(`${repoKey(repository)} ${stream.id}: ${String(error)}`) }
    }
    if (stopped(ctx, round)) return
    const branchState = KV.github.branchCi(repoKey(repository))
    // When CI observation is turned off, clear the failure baseline but preserve the revision counter so future triggers have unique IDs.
    if (!row.observeCi) {
      const seen = ctx.state.get(branchState)
      ctx.state.set(branchState, seen && { revision: seen.revision })
      continue
    }
    try { await pollBranchCi(ctx, round, repository) }
    catch (error) { if (!stopped(ctx, round)) round.failures.push(`${repoKey(repository)} default branch CI: ${String(error)}`) }
  }
}
/**
 * Polls one repository-wide event stream (oldest first) since its cursor and steps the cursor to five seconds before the
 * newest item (`cursorAt`), relying on Trigger ID deduplication so repeated messages are no-ops. While the cursor stays
 * unchanged (including when clamped to the hourly horizon), sending the last page's ETag makes an unchanged list return
 * HTTP 304 and cost no rate limit. Items from before their kind was switched on or beyond the horizon are ignored.
 */
async function readStream(ctx: SourceContext, round: Round, repository: string, id: string, path: string, row: GithubRepositoryConfig): Promise<void> {
  const name = KV.github.stream(repoKey(repository), id)
  const stored = ctx.state.get(name)
  const kinds = id === 'issues' ? [...row.observeIssues ? ['issues'] : [], ...row.observePulls ? ['pulls'] : []] : ['comments']
  const before = typeof stored?.started === 'object' ? stored.started : {}
  const started: Record<string, string> = Object.fromEntries(kinds.map(kind => [kind, before[kind] ?? round.started]))
  const horizon = Math.floor((Date.parse(round.started) - POLL_HORIZON_MS) / 3_600_000) * 3_600_000
  const since = new Date(Math.max(Date.parse(stored?.since ?? round.started), horizon)).toISOString()
  const conditional = stored?.etag && stored.since === since ? ['-H', `If-None-Match: ${stored.etag}`] : []
  let raw: string
  const listed = `${path}&sort=updated&direction=asc&per_page=100&since=${encodeURIComponent(since)}`
  try { raw = await ctx.commands.withSignal(round.signal).forRepository(repository).api(listed, '--include', ...conditional) }
  catch (error) {
    if (error instanceof CliError && error.code === 304) return
    throw error
  }
  const { headers, body } = included(raw)
  const items = validItems(ListedSchema, z.array(z.unknown()).parse(JSON.parse(body)), round.tally)
  const { login } = ctx.deployment.github
  const fresh = (at: string | null | undefined, kind: string) =>
    kind in started && Date.parse(at ?? '') >= Math.max(Date.parse(started[kind]!), horizon)
  for (const item of items) {
    // Stopping mid-stream aborts before advancing the cursor so unread items are retried.
    if (stopped(ctx, round)) throw new Error('The GitHub Source stopped during the poll')
    if (sameName(item.user.login, login)) continue
    if (id === 'issues') {
      const issue = IssueSchema.safeParse(item)
      const pr = issue.success && !!issue.data.pull_request
      if (!issue.success || !fresh(issue.data.created_at, pr ? 'pulls' : 'issues')) continue
      await ctx.receive(pr ? pullTrigger(issue.data, login, repository) : issueTrigger(issue.data, login, repository))
      nameThread(ctx, repository, issue.data.number, issue.data.title)
      continue
    }
    const number = Number(/\/(?:issues|pulls)\/(\d+)$/.exec((id === 'comments' ? item.issue_url : item.pull_request_url) ?? '')?.[1])
    if (!number || !fresh(item.updated_at ?? item.created_at, 'comments')) continue
    const isPr = id === 'review-comments' || /\/pull\//.test(item.html_url ?? '')
    const ref = { repository, number, isPr, ...item.html_url ? { url: item.html_url } : {} }
    const trigger = commentTrigger(item, ref, id === 'comments' ? 'conversation' : 'inline', login)
    if (trigger.text) await ctx.receive(trigger)
  }
  const newest = Math.max(...items.map(item => Date.parse(item.updated_at ?? '')).filter(Number.isFinite))
  const moved = Number.isFinite(newest) ? cursorAt(new Date(newest).toISOString()) : since
  const next = Date.parse(moved) > Date.parse(since) ? moved : since
  const etag = /^etag:\s*(.+)$/im.exec(headers)?.[1]?.trim()
  // The ETag belongs to this request, which the next round repeats only while the cursor stays unchanged.
  ctx.state.set(name, { since: next, started, ...etag && next === since ? { etag } : {} })
}
/** Polls default-branch CI checks for one repository, emitting a trigger only when the set of failing checks changes after the initial baseline. */
async function pollBranchCi(ctx: SourceContext, round: Round, repository: string): Promise<void> {
  const commands = ctx.commands.withSignal(round.signal).forRepository(repository)
  const { default_branch: branch } = await commands.api(z.looseObject({ default_branch: z.string() }), '')
  const head = await commands.api(z.looseObject({ sha: z.string() }), `commits/${encodeURIComponent(branch)}`)
  const snapshot = await pullChecks(commands, head.sha, round.tally)
  const branchState = KV.github.branchCi(repoKey(repository))
  const previous = ctx.state.get(branchState)
  // The first observation after switching on or renaming the default branch establishes the baseline.
  const known = previous?.branch === branch ? previous.failures : undefined
  const failures = ciFailures(snapshot)
  const counts = ciCounts(snapshot)
  // Retain previous failures while checks are still running so recovery is reported only once all checks pass.
  const now = failures.length || !counts.running ? failures : known ?? []
  let revision = previous?.revision ?? 0
  if (known && JSON.stringify(now) !== JSON.stringify(known)) {
    revision += 1
    const summary = ciSummary(snapshot, branch, `github/${repository}/commits/${head.sha}/checks`)
    const url = `https://github.com/${repository}/commit/${head.sha}`
    await ctx.receive(branchCiTrigger(repository, branch, head.sha, revision, summary, url))
    ctx.threads.describe(githubCiThreadKey(repository, branch), { label: `CI on ${branch}`, facts: { ci: ciFact(counts) } })
  }
  ctx.state.set(branchState, { branch, failures: now, revision })
}
/**
 * One polling round: notifications, then observed repository streams, then the PRs of open tickets with their CI, then
 * subscribed Threads. Each step, repository, and Issue, PR, or Thread fails independently so all steps run before the round fails.
 * Other read failures (including 404) fail the round toward the error threshold, whereas deleted (410) or abandoned
 * (24h+) threads are recorded only on the thread and in health detail.
 * @returns the polling interval requested by GitHub, in seconds.
 */
export async function pollRound(ctx: SourceContext, signal?: AbortSignal): Promise<number> {
  const round = newRound(signal)
  const config = ctx.config<GithubConfig>(SOURCE)
  const notified = config ? await pollNotifications(ctx, round, config) : { count: 0, interval: 60 }
  await pollRepository(ctx, round)
  await pollTicketPulls(ctx, signal, round)
  await pollThreads(ctx, signal, round)
  if (signal?.aborted) return notified.interval
  if (round.failures.length) throw new Error(`${round.failures.length} GitHub reads failed: ${round.failures.slice(0, 3).join('; ')}`)
  const named = (labels: string[]) => [...new Set(labels)].sort().join(', ')
  const dropped = (round.dropped.length ? `; deleted on GitHub: ${named(round.dropped)}` : '')
    + (round.abandoned.length ? `; dropped after their reads kept failing: ${named(round.abandoned)}` : '')
    + (round.tally.skipped ? `; ${round.tally.skipped} unreadable items skipped` : '')
  ctx.report('github', { state: 'ready', detail: `${notified.count} notifications; next poll ≥ ${notified.interval}s${dropped}`, at: round.started })
  return notified.interval
}
/** Reads notifications for every configured repository, isolating one repository's failure from the others. */
async function pollNotifications(ctx: SourceContext, round: Round, config: GithubConfig): Promise<{ count: number; interval: number }> {
  let count = 0, interval = 60
  for (const { repository } of repositoriesOf(ctx, config)) {
    if (stopped(ctx, round)) break
    try {
      const result = await pollNotificationsFor(ctx, round, repository)
      count += result.count
      interval = Math.max(interval, result.interval)
    } catch (error) {
      if (!stopped(ctx, round)) round.failures.push(`${repoKey(repository)} notifications: ${String(error)}`)
    }
  }
  return { count, interval }
}
/** Reads notifications since the repository cursor and each Issue or PR they name, advancing the cursor atomically with the retry map for failed reads; deleted (410) Issues are dropped once their error is recorded. */
async function pollNotificationsFor(ctx: SourceContext, round: Round, repository: string): Promise<{ count: number; interval: number }> {
  const { state } = ctx
  const bound = ctx.commands.withSignal(round.signal).forRepository(repository)
  const sinceName = KV.github.since(repoKey(repository))
  const retriesName = KV.github.retries(repoKey(repository))
  const since = state.get(sinceName) ?? round.started
  if (state.get(sinceName) === undefined) state.set(sinceName, since)
  const path = `notifications?all=true&per_page=50&since=${encodeURIComponent(since)}`
  const raw = await bound.api(path, '--include')
  const split = raw.search(/\r?\n\r?\n/)
  if (split < 0) throw new Error('GitHub returned no HTTP headers')
  const headers = raw.slice(0, split)
  const body = raw.slice(split).trim()
  const asked = Number(/x-poll-interval:\s*(\d+)/i.exec(headers)?.[1] ?? 60)
  const interval = Math.max(60, Number.isFinite(asked) ? asked : 60)
  const notifications = /rel="next"/.test(headers)
    ? await bound.pages(NotificationSchema, path, round.tally)
    : validItems(NotificationSchema, z.array(z.unknown()).parse(JSON.parse(body)), round.tally)
  const retries = { ...state.get(retriesName) }
  // Failed items from the previous round run first, followed by newly notified items in chronological order; each is read once.
  const items = new Map(Object.entries(retries).map(([number, retry]) => [Number(number), retry]))
  for (const notification of notifications.reverse()) {
    if (!sameName(notification.repository.full_name, repository)) continue
    const address = githubAddress(notification.subject.url ?? '', repository)
    if (!address || address.discussion || items.has(address.number)) continue
    const { number, pr } = address
    items.set(number, { since: [state.get(KV.github.cursor(repoKey(repository), number)) ?? since, since].sort().at(-1)!, pr })
  }
  for (const [number, item] of items) {
    if (stopped(ctx, round)) return { count: notifications.length, interval }
    round.read.add(pullId(repository, number))
    try {
      await readNotified(ctx, round, repository, number, item)
      delete retries[number]
    } catch (error) {
      if (stopped(ctx, round)) return { count: notifications.length, interval }
      const retry = { ...item, failedAt: item.failedAt ?? round.started, attempts: (item.attempts ?? 0) + 1 }
      // Abandon notification retries after 24 hours of failures so a permanently unreadable thread does not hold source health in error; its cursor stays so a later notification or thread poll still reads what was missed.
      const abandoned = Date.parse(round.started) - Date.parse(retry.failedAt) >= RETRY_WINDOW_MS
      failed(ctx, round, repository, number, error, abandoned)
      if (!deleted(error) && !abandoned) { retries[number] = retry; continue }
      delete retries[number]
    }
  }
  ctx.atomic(() => { state.set(sinceName, cursorAt(round.started)); state.set(retriesName, retries) })
  return { count: notifications.length, interval }
}
async function readNotified(ctx: SourceContext, round: Round, repository: string, number: number, item: Retry): Promise<void> {
  const { since } = item
  let isPr = item.pr
  const bound = ctx.commands.withSignal(round.signal).forRepository(repository)
  if (!isPr) {
    const issue = await bound.api(IssueSchema, `issues/${number}`)
    // `issues/<n>` also returns PRs with `pull_request` set; handle them in the PR branch below.
    isPr = !!issue.pull_request
    if (!isPr) {
      // An Issue opened by someone other than the agent since the cursor brings its body so a mention in it reaches the gate.
      // A mention added by a later edit to the body is not read: only the author can be the actor of the body.
      const { login } = ctx.deployment.github
      const opened = Date.parse(issue.created_at) >= Date.parse(since) && !sameName(issue.user.login, login)
      if (opened) await ctx.receive(issueTrigger(issue, login, repository))
      await intakeComments(ctx, { repository, number, isPr: false, url: issue.html_url }, since, round)
      nameThread(ctx, repository, number, issue.title)
    }
  }
  if (isPr) {
    const pr = await pull(ctx, round, repository, number)
    // Emit a PR description trigger for PRs opened since the cursor; its ID is the same as the one produced by the repository PR stream.
    const { login } = ctx.deployment.github
    if (pr.created_at && Date.parse(pr.created_at) >= Date.parse(since) && !sameName(pr.user.login, login)) {
      const opened = { number, title: pr.title ?? '', body: pr.body, user: pr.user, created_at: pr.created_at, html_url: pr.html_url }
      await ctx.receive(pullTrigger(opened, login, repository))
    }
    await intakeComments(ctx, { repository, number, isPr: true, url: pr.html_url, prAuthor: pr.user.login }, since, round)
    if (pr.title) nameThread(ctx, repository, number, pr.title)
  }
  ctx.state.set(KV.github.cursor(repoKey(repository), number), cursorAt(round.started))
  ctx.threads.patch(githubThreadKey(repository, number), { pollError: undefined })
}
/** Reads and observes a PR at most once per polling round and repository. */
function pull(ctx: SourceContext, round: Round, repository: string, number: number): Promise<Pull> {
  const id = pullId(repository, number)
  let read = round.pulls.get(id)
  if (!read) {
    read = readPull(ctx, repository, number, round.signal).then(async pr => { await observePull(ctx, pr); return pr })
    round.pulls.set(id, read)
  }
  return read
}
async function intakeComments(ctx: SourceContext, ref: PullRef, since: string, round: Round): Promise<void> {
  const commands = ctx.commands.withSignal(round.signal).forRepository(ref.repository)
  const { login } = ctx.deployment.github
  const kinds = ref.isPr ? ['conversation', 'inline', 'review'] as const : ['conversation'] as const
  for (const kind of kinds) {
    const suffix = `&since=${encodeURIComponent(since)}`
    const path = kind === 'conversation' ? `issues/${ref.number}/comments?per_page=100${suffix}` : kind === 'inline' ? `pulls/${ref.number}/comments?per_page=100${suffix}` : `pulls/${ref.number}/reviews?per_page=100`
    const comments = await commands.pages(CommentSchema, path, round.tally)
    for (const comment of comments) {
      // Stopping mid-read throws so the thread's cursor stays where it was.
      if (stopped(ctx, round)) throw new Error('The GitHub Source stopped during the poll')
      const timestamp = Date.parse(comment.updated_at ?? comment.submitted_at ?? comment.created_at ?? '')
      if (!Number.isFinite(timestamp) || timestamp < Date.parse(since)) continue
      if (sameName(comment.user.login, login)) continue
      // A review decision without a body still reaches the ticket: a worker may be waiting for that approval.
      const trigger = commentTrigger(comment, ref, kind, login)
      if (trigger.text) await ctx.receive(trigger)
    }
  }
}
export async function pollTicketPulls(ctx: SourceContext, signal?: AbortSignal, round = newRound(signal)): Promise<void> {
  const targets = new Map<string, PullTarget>()
  for (const target of ctx.tickets.open().flatMap(ticket => pullsOf(ticket, true))) {
    const repository = ctx.deployment.repositories.find(name => sameName(name, target.repository))
    if (repository) targets.set(pullId(repository, target.number), { repository, number: target.number })
  }
  for (const { repository, number } of targets.values()) {
    if (stopped(ctx, round)) return
    try {
      const pr = await pull(ctx, round, repository, number)
      if (pr.state !== 'closed' && !pr.merged) await pollChecks(ctx, round, repository, number, pr)
    } catch (error) { if (!stopped(ctx, round)) failed(ctx, round, repository, number, error) }
  }
}
/** Polls a PR's CI checks; only changes after the first baseline observation become Triggers. */
async function pollChecks(ctx: SourceContext, round: Round, repository: string, number: number, pr: Pull): Promise<void> {
  const commands = ctx.commands.withSignal(round.signal).forRepository(repository)
  const snapshot = await pullChecks(commands, pr.head.sha, round.tally)
  const fingerprint = key(JSON.stringify(snapshot))
  const ciState = KV.github.ci(repoKey(repository), number)
  const previous = ctx.state.get(ciState)
  if (previous?.fingerprint === fingerprint) return
  const revision = previous ? previous.revision + 1 : 0
  if (previous) await ctx.receive(ciTrigger(pr, revision, ciSummary(snapshot, `PR #${number}`, `github/${repository}/pulls/${number}/checks`)))
  ctx.state.set(ciState, { fingerprint, revision })
  ctx.threads.describe(githubThreadKey(repository, number), { facts: { ci: ciFact(ciCounts(snapshot)) } })
}
function nameThread(ctx: SourceContext, repository: string, number: number, title: string): void {
  const thread = githubThreadKey(repository, number)
  ctx.threads.patch(thread, { repository, title })
  ctx.threads.describe(thread, { label: `#${number} ${title}`, facts: { number: { value: `#${number}` } } })
}
/** Polls subscribed Issue and PR Threads not already read in this round; a deleted (410) Issue is still polled within the horizon (costing one read) and does not fail the round. */
export async function pollThreads(ctx: SourceContext, signal?: AbortSignal, round = newRound(signal)): Promise<void> {
  await pollEach(ctx, SOURCE, () => stopped(ctx, round), async thread => {
    try { await pollThread(ctx, round, thread) }
    catch (error) {
      if (stopped(ctx, round)) throw error
      const parsed = parseGithubThreadId(thread.ref.id)
      if (deleted(error) && parsed?.number) round.dropped.push(pullLabel(parsed.repository, parsed.number))
      else if (!deleted(error)) round.failures.push(`${thread.key}: ${String(error)}`)
      throw error
    }
  }, thread => {
    const parsed = parseGithubThreadId(thread.ref.id)
    return !!parsed && parsed.number !== undefined && round.read.has(pullId(parsed.repository, parsed.number))
  })
}
async function pollThread(ctx: SourceContext, round: Round, thread: Thread): Promise<void> {
  const parsed = parseGithubThreadId(thread.ref.id)
  if (!parsed) throw new Error('Subscribed thread is not a GitHub issue, PR or CI thread')
  // The default branch's CI Thread has no Issue or PR to read; its CI arrives as Triggers.
  if (parsed.branch !== undefined) return
  // A repository removed from the Source configuration is left untouched.
  const repository = ctx.deployment.repositories.find(name => sameName(name, parsed.repository))
  if (!repository) return
  const number = parsed.number!
  round.read.add(pullId(repository, number))
  if (typeof thread.meta.isPr !== 'boolean' || typeof thread.meta.title !== 'string') {
    const issue = await ctx.commands.withSignal(round.signal).forRepository(repository).api(IssueSchema, `issues/${number}`)
    ctx.threads.patch(thread.key, { repository, number, isPr: !!issue.pull_request, url: issue.html_url })
    if (issue.title) nameThread(ctx, repository, number, issue.title)
    thread = ctx.threads.get(thread.key) ?? thread
  }
  const checkpoint = KV.github.cursor(repoKey(repository), number)
  const since = ctx.state.get(checkpoint) ?? thread.createdAt
  if (thread.meta.isPr === true) {
    const pr = await pull(ctx, round, repository, number)
    await intakeComments(ctx, { repository, number, isPr: true, url: pr.html_url, prAuthor: pr.user.login }, since, round)
  } else await intakeComments(ctx, { repository, number, isPr: false }, since, round)
  ctx.state.set(checkpoint, cursorAt(round.started))
}