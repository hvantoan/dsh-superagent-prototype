// @vitest-environment jsdom
// The Execution status, a Ticket, and the Execution settings.
import { act } from 'react'
import { expect, it } from 'vitest'
import type { DirectoryBrowserDialogProps } from '@deepseek-ai/dsh-client-ui-directory-picker-browse/client'
import { en, vi } from '../src/client/locales.ts'
import type { DirectoryPickerHost } from '../src/client/execution.tsx'
import { usePanel, mount, remount, all, find, tab, click, type, text, field, at, settle } from './fixtures/panel.tsx'
import { MEMBER, server, ticketSummary, threadSummary } from './fixtures/panel-server.ts'

usePanel()
it('lists Tickets under Execution by who they wait on, with the Executor state and its pause as an action', async () => {
  server.tickets.open = [ticketSummary(), ticketSummary({ id: 't2', title: 'Phiếu đang thực thi', threads: [{ key: 'github:acme/widgets:7',
    source: 'github', title: '#7 x', facts: { number: { value: '#7' }, autoMerge: { label: { vi: 'Tự động gộp', en: 'Auto-merge' },
      value: { vi: 'đang bật', en: 'on' } } } }] })]
  await mount()
  await click(vi['tab.execution'])
  expect(document.querySelector('.dt-status-title')?.textContent).toBe(vi.statusTitle)
  expect(server.requests.some(request => request.path === 'tickets?state=open&limit=20')).toBe(true)
  expect(text()).toContain(vi.executorRunning)
  expect(all('.dt-chip').map(chip => chip.textContent)).toContain('GitHub#7Tự động gộpđang bật')
  await click(vi.idleLabel)
  expect(server.requests.some(request => request.path === 'tickets?state=idle&limit=20')).toBe(true)
  expect(text()).toContain('Bộ thực thi đã kết thúc lượt hiện tại')
  await click(vi['ticketFilter.ended'])
  expect(text()).toContain('Phiếu cũ')
  expect(text()).toContain(vi['outcome.stopped'])
  expect(all('.dt-status-line .dt-lv').map(item => item.textContent)).toEqual([`${vi.executingLabel} 2 / 3`, `${vi.queuedLabel} 0`])
  // The pause is its own action: an Execution settings draft started before it still saves.
  await click(find(vi['tab.settings'], '.dt-status-head button'))
  expect(tab(vi['tab.settings']).getAttribute('aria-selected')).toBe('true')
  expect(document.querySelector('.dt-settings-link[aria-current="page"]')?.textContent).toBe(vi['promptPart.runtime/work'])
  await type(field<HTMLInputElement>(vi.maxWorkers), '4')
  await click(tab(vi['tab.execution']))
  await click(vi.pauseProcessing)
  await click(vi.confirm)
  expect(server.requests.find(request => request.path === 'executor/pause')).toMatchObject({ method: 'POST', body: { paused: true } })
  expect(text()).toContain(vi.processingPaused)
  expect(find(vi.resumeProcessing).textContent).toBe(vi.resumeProcessing)
  await click(tab(vi['tab.settings']))
  await click(vi.save)
  expect(server.settings).toMatchObject({ paused: true, executor: { maxWorkers: 4 } })
})

it('creates a task from the Execution page and shows its Ticket', async () => {
  await mount()
  await click(vi['tab.execution'])
  await click(vi.newTask)
  await type(field<HTMLInputElement>(vi.taskTitle), 'Fix login')
  await type(field<HTMLTextAreaElement>(vi.taskBrief), 'Make the login button work')
  await click(vi.createTask)
  expect(server.requests.find(request => request.path === 'tickets' && request.method === 'POST'))
    .toMatchObject({ body: { title: 'Fix login', brief: 'Make the login button work' } })
  expect(document.querySelector('.dt-page-title h2')?.textContent).toBe('Sửa lỗi hồi quy')
})

it('stops an open Ticket from its page after confirmation', async () => {
  await mount()
  await click('Sửa lỗi hồi quy')
  await click(vi.stop)
  expect(server.requests.some(request => request.path.endsWith('/stop'))).toBe(false)
  expect(document.querySelector('[role="dialog"]')?.textContent).toContain('Dừng "Sửa lỗi hồi quy"')
  await click(vi.confirm)
  expect(server.requests.some(request => request.path === 'tickets/t1/stop' && request.method === 'POST')).toBe(true)
})

it('shows a Ticket with its stage, its Mandate details with the Trigger and Decision behind it, its Threads, and the rest behind disclosures', async () => {
  await mount()
  await click(all('.dt-open').find(button => button.textContent === 'Sửa lỗi hồi quy')!)
  expect(document.querySelector('.dt-page-title h2')?.textContent).toBe('Sửa lỗi hồi quy')
  // Progress is in the Channels and the Session, so the page has no report section.
  expect(all('.dt-section-title').map(title => title.querySelector('.dt-section-name')?.textContent)).toEqual([vi.mandateDetails, vi.undeliveredInputs, vi.subscribedThreads])
  expect(document.querySelector('.dt-status-line .dt-stage')?.textContent).toBe(vi.executingLabel)
  expect(document.querySelector('.dt-status-line .dt-stage .dt-spinner')).not.toBeNull()
  // A Thread this Ticket follows reads as subscribed on its page, though no other Ticket follows it.
  expect(all('.dt-list .dt-ticket .dt-stage').map(stage => stage.textContent)).toContain(vi.threadSubscribed)
  expect(all('.dt-list .dt-ticket .dt-stage').map(stage => stage.textContent)).not.toContain(vi.threadUnsubscribed)
  expect(all('.dt-status-line .dt-lv').map(item => item.textContent)).toEqual([`${vi.ticketMandateLabel} ${vi['strength.explicit']}`, `${vi.ticketActorLabel} GitHub · Alice`, expect.stringMatching(/^Cập nhật /)])
  for (const expected of ['Sửa lỗi hồi quy trang đăng nhập', `${vi['basis.addressed']}@ agent`, vi['reason.explicitRouted'], vi.inputWaitingHint,
    'Alice: Tiện thể sửa tiêu đề']) expect(text()).toContain(expected)
  expect(all('.dt-chip').map(chip => chip.textContent)).toContain('GitHub#42')
  await click(vi['term.channel'])
  expect(all('.dt-disclosure-body a').map(link => [link.textContent, link.getAttribute('href')])).toEqual([['GitHub #42', 'https://github.com/acme/widgets/issues/42']])
  await click(vi['term.environment'])
  expect(all('.dt-disclosure-body .dt-table tr').map(row => row.textContent)).toEqual(['VT_AGENTS_DIR/w/t1',
    'VT_AGENTS_GITHUB_NUMBER—'])
  await click(document.querySelector<HTMLElement>('.dt-trigger-link')!)
  expect(tab(vi['tab.trigger']).getAttribute('aria-selected')).toBe('true')
})

it('reports a missing Ticket instead of rendering an empty page', async () => {
  at({ page: 'execution', id: 'missing' })
  await mount()
  expect(document.querySelector('.dt-hint')?.textContent).toBe(vi.ticketNotFound)
})

it('links a question to its Channel, folds consecutive automated messages among Inputs, and shows field explanations in a hover tooltip',
  async () => {
  const ci = (id: string, at: string, failed: number) => ({ id, kind: 'trigger' as const, triggerId: `c${id}`, at, delivered: true,
    trigger: { id: `c${id}`, actor: { source: 'github', id: '' }, human: false,
      preview: `CI of PR #42 at abc1234: 10 checks, ${failed} failed, 0 running.`, thread: 'github:acme/widgets:42' } })
  const t1 = server.ticketDetails.t1!
  server.ticketDetails.t1 = { ...t1, stage: 'person', action: 'answer', attention: { id: 'q1', question: 'Cần xác nhận màu nút' }, inputs: [ci('i3',
    '2026-09-22T00:06:00Z', 1), ci('i2', '2026-09-22T00:05:00Z', 0)] }
  await mount()
  await click(all('.dt-open').find(button => button.textContent === 'Sửa lỗi hồi quy')!)
  expect(all('.dt-banner a').map(link => [link.textContent, link.getAttribute('href')])).toEqual([['Trả lời trên GitHub',
    'https://github.com/acme/widgets/issues/42']])
  await click(vi.deliveredInputs.replace('{count}', '2'))
  expect(all('.dt-disclosure-body .dt-row-title').map(title => title.textContent)).toEqual([`${vi.automatedNotice}: CI of PR #42 at abc1234: 10 checks, 1 failed, 0 running.`])
  await click(vi.automatedEarlier.replace('{count}', '1'))
  expect(text()).toContain('CI of PR #42 at abc1234: 10 checks, 0 failed, 0 running.')
  await click(vi['tab.eval'])
  await click(find(vi['tab.settings'], '.dt-status-head button'))
  expect(text()).not.toContain('Khi hết giờ, lượt Đánh giá được ghi là chưa hoàn tất')
  const tip = field(vi.evalTimeout).closest('.dt-field')!.querySelector<HTMLElement>('.dt-info')!
  await act(async () => { tip.dispatchEvent(new MouseEvent('mouseover', { bubbles: true })) })
  expect(document.querySelector('[role="tooltip"]')?.textContent).toContain('Khi hết giờ, lượt Đánh giá được ghi là chưa hoàn tất')
  expect(tip.closest('.dt-field')!.textContent).not.toContain('Khi hết giờ, lượt Đánh giá được ghi là chưa hoàn tất')
  await act(async () => { tip.dispatchEvent(new MouseEvent('mouseout', { bubbles: true })) })
  expect(document.querySelector('[role="tooltip"]')).toBeNull()
})

it('offers a Ticket awaiting review its review place and Session in the page head', async () => {
  const t1 = server.ticketDetails.t1!
  server.ticketDetails.t1 = { ...t1, stage: 'person', action: 'review', threads: [threadSummary(),
    { ...threadSummary({ key: 'github:acme/widgets:42', source: 'github', title: '#42 Fix login' }), url: 'https://github.com/acme/widgets/pull/42' }] }
  at({ page: 'execution', id: 't1' })
  await mount()
  expect(document.querySelector('.dt-status-line .dt-stage')?.textContent).toBe(vi['stage.review'])
  expect(all('.dt-page-head a').map(link => [link.textContent, link.getAttribute('href')])).toEqual([[vi.openThread.replace('{source}', 'GitHub'),
    'https://github.com/acme/widgets/pull/42']])
})

it('keeps what a person types in the Execution settings, converting it once on save', async () => {
  await mount()
  await click(vi['tab.execution'])
  await click(find(vi['tab.settings'], '.dt-status-head button'))
  const blocked = () => field<HTMLInputElement>(vi.blockedCommands), root = () => field<HTMLInputElement>(vi.projectExecutionRoot),
    workers = () => field<HTMLInputElement>(vi.maxWorkers)
  // A separator typed before the next command, a space inside a path and a cleared number stay as typed.
  await type(blocked(), 'gh-personal ')
  expect(blocked().value).toBe('gh-personal ')
  await type(blocked(), 'gh-personal, gh-other')
  await type(root(), '/srv/my work ')
  expect(root().value).toBe('/srv/my work ')
  await type(workers(), '')
  expect(workers().value).toBe('')
  await type(workers(), '2')
  await click(vi.save)
  await click(vi.save)
  expect(server.requests.find(request => request.path === 'settings/executor')?.body)
    .toMatchObject({ value: { blockedCommands: ['gh-personal', 'gh-other'], maxWorkers: 2 } })
  expect(server.requests.find(request => request.path === 'settings/projects')?.body)
    .toMatchObject({ value: [{ executionRoot: '/srv/my work' }] })
  expect(server.settings.executor).toMatchObject({ blockedCommands: ['gh-personal', 'gh-other'], maxWorkers: 2 })
  expect(server.settings.projects[0]!.executionRoot).toBe('/srv/my work')
})

it('opens the workspace directory picker at the current path and saves the chosen folder', async () => {
  const listed: (string | undefined)[] = []
  let dialog: DirectoryBrowserDialogProps | undefined
  const picker: DirectoryPickerHost = {
    render: ((name, props) => {
      if (name !== 'directory.browser.dialog') return null
      const opened = props as DirectoryBrowserDialogProps
      if (!opened.open) return null
      dialog = opened
      return <button type="button" onClick={() => opened.onOpen('/home/vif/src/booking')}>pick-folder</button>
    }) as DirectoryPickerHost['render'],
    listDirectory: async path => {
      listed.push(path)
      if (path === '/srv/unreadable') throw new Error('unreadable')
      return { path: path ?? '/home/vif', home: '/home/vif', crumbs: [], entries: [], truncated: false }
    },
    createDirectory: async path => path,
  }
  at({ page: 'settings', query: { group: 'execution' } })
  await mount(vi, picker)
  const repoRoot = () => field<HTMLInputElement>(vi.projectRepoRoot)
  expect(all('button').filter(button => button.textContent === vi.chooseDirectory)).toHaveLength(2)
  await type(repoRoot(), '/home/vif/src/booking')
  await click(vi.chooseDirectory)
  expect(dialog?.open).toBe(true)
  // The picker starts at the current path when it is readable.
  const started = await dialog!.listDirectory(undefined, new AbortController().signal)
  expect(listed).toEqual(['/home/vif/src/booking'])
  expect(started.path).toBe('/home/vif/src/booking')
  // An unreadable current path falls back to the host home.
  await act(async () => { dialog!.onClose() })
  await settle()
  await type(repoRoot(), '/srv/unreadable')
  await click(vi.chooseDirectory)
  const fallback = await dialog!.listDirectory(undefined, new AbortController().signal)
  expect(listed).toEqual(['/home/vif/src/booking', '/srv/unreadable', undefined])
  expect(fallback.path).toBe('/home/vif')
  await click('pick-folder')
  expect(repoRoot().value).toBe('/home/vif/src/booking')
  expect(field<HTMLInputElement>(vi.projectExecutionRoot).value).toBe('')
  await click(vi.save)
  expect(server.requests.find(request => request.path === 'settings/projects')?.body)
    .toMatchObject({ value: [{ repoRoot: '/home/vif/src/booking' }] })
  expect(server.settings.projects[0]!.repoRoot).toBe('/home/vif/src/booking')
})

it('says why an Input was not delivered on its Ticket\'s page, in either language', async () => {
  const t1 = server.ticketDetails.t1!
  server.ticketDetails.t1 = { ...t1, stage: 'person', action: 'delivery', deliveryError: 'github: comment failed' }
  at({ page: 'execution', id: 't1' })
  await mount()
  expect(document.querySelector('.dt-status-line .dt-stage')?.textContent).toBe(vi['stage.delivery'])
  expect(document.querySelector('.dt-banner.dt-danger')?.textContent).toBe(`${vi.deliveryFailedPrefix}github: comment failed`)
  expect(text()).toContain(vi.inputRetryHint)
  expect(text()).not.toContain(vi.inputWaitingHint)
  expect(document.querySelector('.dt-status-line')?.textContent).toMatch(/\d+ thg 9/)
  await remount(en)
  expect(document.querySelector('.dt-status-line')?.textContent).toMatch(/Sep \d+/)
  expect(document.querySelector('.dt-status-line .dt-stage')?.textContent).toBe(en['stage.delivery'])
  expect(document.querySelector('.dt-banner.dt-danger')?.textContent).toBe(`${en.deliveryFailedPrefix}github: comment failed`)
  expect(text()).toContain(en.inputRetryHint)
})

it('tells a Ticket or Thread that does not exist from a vt-agents that is not answering', async () => {
  at({ page: 'execution', id: 't9' })
  await mount()
  expect(text()).toContain(vi.ticketNotFound)
  // While vt-agents restarts, DSH's web server answers every route with an empty 404.
  at({ page: 'execution', id: 't1' })
  server.down = true
  await remount()
  expect(text()).not.toContain(vi.ticketNotFound)
  expect(text()).toContain(vi.hostNotRunning)
  at({ page: 'trigger', id: 'github:acme/widgets:42' })
  await remount()
  expect(text()).not.toContain(vi.threadNotFound)
  expect(text()).toContain(vi.hostNotRunning)
})

it('gives a Ticket a bot\'s message started its basis, marks a Thread it follows for context, and an Input it handed back', async () => {
  const t1 = server.ticketDetails.t1!
  server.ticketDetails.t1 = { ...t1, mandate: { ...t1.mandate, strength: 'inferred', basis: { via: 'bot', sender: 'review-bot',
    observation: { mode: 'auto' } } },
  basis: { facts: [{ name: 'sender', value: 'review-bot' }, { name: 'bot' }, { name: 'mode', value: 'auto' }], legacy: false },
  threads: [threadSummary(), { ...threadSummary({ key: 'github:acme/widgets:7', title: '#7 Related Issue' }), context: true }],
  inputs: [{ id: 'i1', kind: 'trigger', triggerId: 'e2', at: '2026-09-22T00:03:00Z', delivered: true, trigger: { id: 'e2',
    actor: { source: 'github', id: MEMBER, name: { vi: 'Alice', en: 'Alice' } }, human: true, preview: 'Tiện thể thêm một trang',
    thread: 'github:acme/widgets:42', handback: { reason: 'Asks for a new page', at: '2026-09-22T00:05:00Z' } } }] }
  at({ page: 'execution', id: 't1' })
  await mount()
  const facts = () => all('.dt-kv > div').map(row => [row.querySelector('dt')?.textContent, row.querySelector('dd')?.textContent])
  expect(facts()).toEqual(expect.arrayContaining([[vi['basis.sender'], 'review-bot'], [vi['basis.bot'], vi.yes], [vi['basis.mode'], vi['mode.auto']]]))
  expect(all('.dt-list .dt-ticket').map(row => row.querySelector('.dt-tag')?.textContent)).toEqual([undefined, vi.contextOnly])
  await click(vi.deliveredInputs.replace('{count}', '1'))
  expect(text()).toContain('Đã chuyển trả để đánh giá: Asks for a new page')
  await remount(en)
  expect(facts()).toEqual(expect.arrayContaining([[en['basis.bot'], en.yes]]))
  expect(all('.dt-list .dt-ticket').map(row => row.querySelector('.dt-tag')?.textContent)).toEqual([undefined, en.contextOnly])
  await click(en.deliveredInputs.replace('{count}', '1'))
  expect(text()).toContain('Handed back for an Eval: Asks for a new page')
})

it('words an ended Ticket by its outcome, on its row and its page, with a person\'s reason after it', async () => {
  const fields = { id: 't3', title: 'Phiếu đã gộp', state: 'ended' as const, actions: { retry: false, stop: false },
    ended: { at: '2026-09-21T00:00:00Z', by: 'executor' as const, outcome: 'merged' as const } }
  server.tickets.ended = [ticketSummary(fields, { stage: 'ended' }), ...server.tickets.ended]
  server.ticketDetails.t3 = { ...server.ticketDetails.t1!, ...fields, stage: 'ended' }
  await mount()
  await click(vi['tab.execution'])
  await click(vi['ticketFilter.ended'])
  expect(all('.dt-ticket-stage').map(stage => stage.textContent)).toEqual([vi['outcome.merged'], vi['outcome.stopped']])
  await click('Phiếu đã gộp')
  expect(document.querySelector('.dt-status-line .dt-stage')?.textContent).toBe(vi['outcome.merged'])
  expect(text()).toContain(vi['outcome.merged'])
  expect(text()).not.toContain('Bộ thực thi kết thúc')
  server.ticketDetails.t3 = { ...server.ticketDetails.t3, ended: { at: '2026-09-21T00:00:00Z', by: 'human', outcome: 'stopped',
    reason: 'Không cần nữa' } }
  await remount(en)
  expect(all('.dt-hint').map(hint => hint.textContent).find(line => line?.includes(en['outcome.stopped']))).toMatch(/Stopped by a person: Không cần nữa$/)
})

it('sends one stop for a double click on Confirm', async () => {
  at({ page: 'execution', id: 't1' })
  await mount()
  await click(vi.stop)
  const confirm = find(vi.confirm)
  await act(async () => { confirm.click(); confirm.click() })
  expect(server.requests.filter(request => request.path === 'tickets/t1/stop')).toHaveLength(1)
})
