import { expect, it, vi } from 'vitest'
import { admissionContext, threadWindow } from '../src/sources/admission-context.ts'
import { Commands } from '../src/infra/commands.ts'
import { githubKind } from '../src/sources/github.ts'
import type { ContextMessage } from '../src/sources/kind.ts'
import { SourceRegistry } from '../src/sources/registry.ts'
import { SettingsSchema } from '../src/policy.ts'
import { testDeployment } from './fixtures/deployment.ts'
import type { Trigger } from '../src/core/index.ts'
const message = (index: number): ContextMessage => ({ id: `comment-${index}`, from: 'alice', at: String(index), text: `Message ${index}` })
const REPOSITORY = 'acme/widgets'
const trigger: Trigger = { id: 'github-comment-42-999', source: 'github', threads: [{ source: 'github', id: 'acme/widgets:42' }],
  actor: { source: 'github', id: 'alice' }, human: true, at: '2026-09-09T00:00:00Z', text: 'Trigger',
  url: `https://github.com/${REPOSITORY}/issues/42#issuecomment-999`, meta: { repository: REPOSITORY, number: 42, isPr: false, kind: 'issue' } }
const issue = { id: 420, number: 42, title: 'Login fails', body: '', state: 'open', created_at: '2026-09-09T00:00:00Z',
  html_url: `https://github.com/${REPOSITORY}/issues/42`, user: { login: 'alice', type: 'User' } }
const comment = (id: number) => ({ id, body: `Message ${id}`, user: { login: 'alice', type: 'User' },
  created_at: new Date(Date.parse('2026-09-09T00:00:00Z') + id * 1000).toISOString(),
  html_url: `https://github.com/${REPOSITORY}/issues/42#issuecomment-${id}` })
const sources = new SourceRegistry(() => SettingsSchema.parse({ sources: { github: { enabled: true,
  config: { repositories: [{ repository: REPOSITORY }] } } } }))
sources.register(githubKind)
it('returns the thread opening and trigger neighbors with exact internal and trailing gaps', () => {
  const result = threadWindow(Array.from({ length: 40 }, (_, i) => message(i)), 'comment-25')
  expect(result.entries.map((item: { position: number }) => item.position)).toEqual([1, 2, 3, 4, 5, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31])
  expect(result.entries[5]?.omitted_before).toBe(15)
  expect(result.omitted_after).toBe(9)
  expect(result.source_found).toBe(true)
})
it('deduplicates overlapping windows and reports an absent source without inventing neighbors', () => {
  const messages = Array.from({ length: 12 }, (_, i) => message(i))
  expect(threadWindow(messages, 'comment-3').entries.map((item: { position: number }) => item.position)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9])
  expect(threadWindow(messages, 'comment-absent')).toMatchObject({ source_found: false, loaded_messages: 12, omitted_after: 7 })
})
it('retains pagination limits and exact loaded counts rather than claiming complete history', async () => {
  const commands = new Commands(() => testDeployment(), {}, new AbortController().signal)
  const api = vi.spyOn(Commands.prototype, 'api')
  api.mockImplementation((async (_schema: unknown, path: string) => path === 'issues/42' ? issue
    : path.startsWith('issues/42/comments') ? Array.from({ length: 100 }, (_, index) => comment(index + 1)) : {}) as never)
  const result = await admissionContext(sources.threadContext(trigger)!, commands, 1)
  expect(result).toMatchObject({ complete: false, next: '2', window: { loaded_messages: 101, source_found: false } })
  expect(api).toHaveBeenCalledTimes(2)
  expect(api.mock.calls[1]![1]).toBe('issues/42/comments?per_page=100&page=1')
  api.mockRestore()
})
it('reads the next page while the limit allows, and stops at a short page', async () => {
  const commands = new Commands(() => testDeployment(), {}, new AbortController().signal)
  const api = vi.spyOn(Commands.prototype, 'api')
  api.mockImplementation((async (_schema: unknown, path: string) => path === 'issues/42' ? issue
    : path.includes('page=2') ? [comment(101), comment(102)] : Array.from({ length: 100 }, (_, index) => comment(index + 1))) as never)
  const result = await admissionContext(sources.threadContext(trigger)!, commands, 2)
  expect(result).toMatchObject({ complete: true, next: null, window: { loaded_messages: 103 } })
  expect(api.mock.calls.at(-1)![1]).toBe('issues/42/comments?per_page=100&page=2')
  api.mockRestore()
})