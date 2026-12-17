// @vitest-environment jsdom
// The Settings groups, drafts, save bars and history.
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { Fields } from '../src/client/settings-kit.tsx'
import { expect, it, onTestFinished } from 'vitest'
import { vi } from '../src/client/locales.ts'
import { usePanel, mount, remount, settle, all, find, tab, click, type, text, field } from './fixtures/panel.tsx'
import { server } from './fixtures/panel-server.ts'

usePanel()
it('keeps a person\'s own value where another save changed the same setting, and says so', async () => {
  await mount()
  await click(vi['tab.execution'])
  await click(find(vi['tab.settings'], '.dt-status-head button'))
  await type(field<HTMLInputElement>(vi.maxWorkers), '6')
  server.settings = { ...server.settings, executor: { ...server.settings.executor, maxWorkers: 4 } }
  server.revisions.executor = 1
  await click(vi.save)
  expect(document.querySelector('.dt-savebar [role="alert"]')?.textContent).toBe(vi.saveConflict)
  expect(field<HTMLInputElement>(vi.maxWorkers).value).toBe('6')
  await click(vi.save)
  expect(server.settings.executor.maxWorkers).toBe(6)
})

it('saves the Eval block on the Policy settings and the Executor with its execution environment on the Execution settings, each against its own revision', async () => {
  await mount()
  await click(vi['tab.eval'])
  await click(find(vi['tab.settings'], '.dt-status-head button'))
  await click(vi['mode.auto'])
  await type(field<HTMLInputElement>(vi.evalTimeout), '180')
  const [provider, model] = all('.dt-model input')
  await type(provider as HTMLInputElement, 'worker-provider'); await type(model as HTMLInputElement, 'worker-model')
  await click(vi.save)
  expect(server.settings.eval).toEqual({ mode: 'auto', timeoutSeconds: 180, model: { provider: 'worker-provider', model: 'worker-model' } })
  await click(find(vi['promptPart.runtime/work'], '.dt-settings-link'))
  await type(field<HTMLInputElement>(vi.maxWorkers), '5')
  // An empty root uses the default directory, which the project's hint names instead of looking set.
  expect(field<HTMLInputElement>(vi.projectExecutionRoot).closest('.dt-field')!.querySelector('small')?.textContent).toBe('Để trống sẽ dùng /srv/vt-agents/work')
  await type(field<HTMLInputElement>(vi.projectExecutionRoot), '/srv/work')
  // A variable picked from the list goes where the caret is in the prepare command.
  const prepare = field<HTMLTextAreaElement>(vi.prepareCommand)
  await type(prepare, 'git worktree add ')
  prepare.setSelectionRange(17, 17)
  await click(`${vi.environmentVariables} 3`)
  expect(all('.dt-table tbody tr').map(row => row.textContent)).toEqual(['VT_AGENTS_DIRThư mục thực thi của Phiếu việcBộ thực thi', 'VT_AGENTS_NAMETên ngắn Phiếu việcBộ thực thi',
    'VT_AGENTS_GITHUB_REPOSITORYKho mãGitHub · Đã tắt'])
  await click('VT_AGENTS_DIR')
  expect(field<HTMLTextAreaElement>(vi.prepareCommand).value).toBe('git worktree add "$VT_AGENTS_DIR"')
  await type(field<HTMLInputElement>(vi.blockedCommands), 'gh-personal  gh.other')
  const [workerProvider, workerModel, effort] = all('.dt-model input')
  await type(workerProvider as HTMLInputElement, 'worker-provider'); await type(workerModel as HTMLInputElement,
    'worker-model'); await type(effort as HTMLInputElement, 'high')
  expect([...document.querySelectorAll('#dt-worker-model-efforts option')].map(option => option.getAttribute('value'))).toEqual(['high'])
  await click(vi.save)
  await click(vi.save)
  expect(server.settings.executor).toEqual({ maxWorkers: 5, ramBudgetMb: 0, blockedCommands: ['gh-personal', 'gh.other'], model: { provider: 'worker-provider',
    model: 'worker-model', reasoningEffort: 'high' } })
  expect(server.settings.projects).toEqual([{ id: 'widgets', enabled: true, repoRoot: '', executionRoot: '/srv/work',
    prepare: 'git worktree add "$VT_AGENTS_DIR"', testCommand: 'pnpm test', ramP90Mb: 0, model: null, githubRepository: '' }])
  expect(server.requests.filter(request => request.method === 'PUT').map(request => request.path)).toEqual(['settings/eval',
    'settings/executor', 'settings/projects'])
})

it('loads configuration history on demand with localized changes, Source field labels and notified Tickets', async () => {
  server.history = { current: 3, policyVersion: 'abcdef1234567890', items: [{ revision: 3, savedAt: '2026-09-22T00:00:00Z',
    source: 'sync', policyVersion: 'abcdef1234567890', policyChanged: true, notified: [{ id: 't1', title: 'Sửa lỗi hồi quy' }], block: 'policy',
    changes: [{ code: 'mode', from: 'off', to: 'observe' }, { code: 'sourceRowsAdded', source: 'github', field: 'allowed', items: ['Bob'],
      part: true }, { code: 'sourceField', source: 'github', field: 'pollSeconds', from: 60, to: 120 }] }] }
  await mount()
  await click(vi['tab.eval'])
  await click(find(vi['tab.settings'], '.dt-status-head button'))
  expect(server.requests.some(request => request.path === 'policy/history')).toBe(false)
  await click(vi.configHistory)
  for (const expected of ['Lần lưu 3 · Đồng bộ', 'Phiên bản chính sách mới abcdef12', 'Chế độ nhận việc: Tắt → Chỉ quan sát', 'GitHub · Tài khoản GitHub được phép khởi tạo công việc đã thêm: Bob', 'GitHub · Chu kỳ hỏi thăm / giây: 60 → 120',
    'Thay đổi Chính sách đã thông báo cho 1 Phiếu việc đang mở: Sửa lỗi hồi quy']) expect(text()).toContain(expected)
})

it('shows save and discard only while a settings block has edits, at the end of that block', async () => {
  await mount()
  await click(vi['tab.execution'])
  await click(find(vi['tab.settings'], '.dt-status-head button'))
  expect(all('.dt-savebar')).toHaveLength(0)
  await type(field<HTMLInputElement>(vi.maxWorkers), '6')
  expect(all('.dt-savebar')).toHaveLength(1)
  await type(field<HTMLInputElement>(vi.maxWorkers), '3')
  expect(all('.dt-savebar')).toHaveLength(0)
  await type(field<HTMLInputElement>(vi.maxWorkers), '6')
  await click(vi.discard)
  expect(all('.dt-savebar')).toHaveLength(0)
  // A save submitted from a field keeps the focus there; one from the bar hands it to the block when the bar closes.
  const workers = field<HTMLInputElement>(vi.maxWorkers)
  await type(workers, '5')
  workers.focus()
  await act(async () => { workers.form!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })) }); await settle()
  expect(server.settings.executor.maxWorkers).toBe(5)
  expect(document.activeElement).toBe(workers)
  await type(workers, '4')
  const save = find(vi.save)
  save.focus()
  await click(save)
  expect(all('.dt-savebar')).toHaveLength(0)
  expect(document.activeElement).toBe(workers.form)
  await click(find(vi['term.source'], '.dt-settings-link'))
  expect(all('.dt-savebar')).toHaveLength(0)
  const github = all('.dt-card').find(card => card.querySelector('.dt-card-title')?.textContent === 'GitHub')!
  await type(field<HTMLInputElement>('GitHub CLI của agent'), 'gh-other')
  expect(github.lastElementChild!.classList.contains('dt-savebar')).toBe(true)
  // The agent CLI is read by setup, so the bar warns that saving restarts vt-agents and interrupts running work.
  expect(github.lastElementChild!.textContent).toContain('2 Giao việc đang chạy sẽ dừng')
})

it('gives the focus back to the field that had it once a block\'s save ends', async () => {
  const container = document.createElement('div'); document.body.append(container)
  const root = createRoot(container)
  onTestFinished(() => { act(() => { root.unmount() }); container.remove() })
  const render = (disabled: boolean) => act(async () => { root.render(<Fields disabled={disabled}><input aria-label="value" /></Fields>) })
  await render(false)
  const input = container.querySelector('input')!
  input.focus()
  await render(true)
  // jsdom does not blur a control when it becomes disabled; move focus away manually.
  const elsewhere = document.createElement('button'); document.body.append(elsewhere); elsewhere.focus(); elsewhere.remove()
  expect(document.activeElement).toBe(document.body)
  await render(false)
  expect(document.activeElement).toBe(input)
})

it('lists the settings groups stages first, opens each stage\'s group from its status, and returns to the last group opened',
  async () => {
  await mount()
  await click(tab(vi['tab.settings']))
  expect(all('.dt-settings-link').map(link => link.textContent)).toEqual(['Nguồn', 'Đánh giá', 'Thực thi', 'Prompt', 'Triển khai'])
  expect(document.querySelector('.dt-settings-link[aria-current="page"]')?.textContent).toBe(vi['term.source'])
  for (const [tab, group] of [['Nguồn', 'Nguồn'], ['Đánh giá', 'Đánh giá'], ['Thực thi', 'Thực thi']] as const) {
    await click(find(tab, '[role="tab"]'))
    await click(find(vi['tab.settings'], '.dt-status-head button'))
    expect(document.querySelector('.dt-settings-link[aria-current="page"]')?.textContent).toBe(group)
  }
  // The Trigger stage has no settings, so its status offers none.
  await click(tab(vi['tab.trigger']))
  expect(all('.dt-status-head button').map(button => button.textContent)).not.toContain(vi['tab.settings'])
  await click(tab(vi['tab.settings']))
  expect(document.querySelector('.dt-settings-link[aria-current="page"]')?.textContent).toBe(vi['promptPart.runtime/work'])
  await click(tab(vi['tab.trigger']))
  await remount()
  await click(tab(vi['tab.settings']))
  expect(document.querySelector('.dt-settings-link[aria-current="page"]')?.textContent).toBe(vi['promptPart.runtime/work'])
})
