// @vitest-environment jsdom
// The overview.
import { expect, it } from 'vitest'
import { en, vi } from '../src/client/locales.ts'
import { usePanel, mount, remount, all, find, tab, click, text } from './fixtures/panel.tsx'
import { server, droppedReply, threadSummary } from './fixtures/panel-server.ts'

usePanel()
it('leads the overview with the pending Tickets, then problems, the last day and the Executor, each linking to its stage', async () => {
  server.health = { github: { state: 'error', detail: 'socket closed' } }
  await mount()
  expect(tab(vi['tab.overview']).getAttribute('aria-selected')).toBe('true')
  expect(all('[role="tab"]').map(tab => tab.textContent)).toEqual(['Tổng quan', 'Nguồn', 'Kích hoạt', 'Đánh giá', 'Thực thi', 'Cài đặt'])
  expect(all('.dt-section-title').map(title => title.textContent)).toEqual([`${vi.pendingTickets}2`, `${vi.problems}2`, `${vi.lastDay}${vi.details}`, `${vi['term.executor']}${vi.details}`])
  expect(all('.dt-cards .dt-ticket-stage').map(item => item.textContent)).toEqual([vi['stage.answer'], vi['stage.failed']])
  expect(all('.dt-cards .dt-att-what').map(item => item.textContent)).toEqual(['Nguồn GitHub gặp lỗi', 'Đánh giá chưa hoàn tất: #42 Fix login'])
  // Actions sit below the title and Threads, apart from the stage, each with its icon.
  expect(all('.dt-ticket').every(row => row.querySelector('.dt-ticket-stage button, .dt-ticket-stage a') === null
    && [...row.querySelectorAll('.dt-ticket-actions button, .dt-ticket-actions a')].every(action => action.querySelector('svg')))).toBe(true)
  expect(text()).toContain(vi.sourceErrorHint)
  expect(text()).toContain('Cần xác nhận màu nút')
  expect(all('.dt-stat').map(stat => stat.textContent)).toEqual([`${vi.flowReceivedLabel}12`, `${vi.flowFilteredLabel}2`, `${vi.flowJudgedLabel}5`, `${vi.flowAcceptedLabel}1`, `${vi.executingLabel}2 / 3`, `${vi.queuedLabel}0`, `${vi.idleLabel}1`])
  expect(all('.dt-chip').map(chip => chip.textContent)[0]).toBe('GitHub#42CI lỗi1')
  expect(document.querySelector('.dt-chip-problem')?.textContent).toBe('CI lỗi1')
  expect(document.querySelector<HTMLAnchorElement>('a.dt-chip-link')?.href).toBe('https://github.com/acme/widgets/pull/42')
  await click(all('.dt-more-link').at(-1)!)
  expect(tab(vi['tab.execution']).getAttribute('aria-selected')).toBe('true')
})

it('re-evaluates or dismisses an unjudged Eval from the problem list', async () => {
  await mount()
  await click(vi.requeue)
  expect(server.requests.some(request => request.path === 'triggers/e3/requeue' && request.method === 'POST')).toBe(true)
  await click(vi.dismiss)
  expect(server.requests.some(request => request.path === 'decisions/u1/dismiss' && request.method === 'POST')).toBe(true)
  expect(server.requests.filter(request => request.path === 'overview').length).toBeGreaterThan(2)
})

it('opens the Thread of an unjudged Eval at its Trigger from the problem list', async () => {
  await mount()
  await click('Đánh giá chưa hoàn tất: #42 Fix login')
  expect(server.requests.some(request => request.path.startsWith('threads/github:acme/widgets:42'))).toBe(true)
  expect(document.querySelector('.dt-highlight')?.textContent).toContain('message e3')
})

it('follows the last day\'s counts to the status of each stage', async () => {
  await mount()
  // Arrived Triggers include filtered ones, which have no Thread, so no list has that count to link to.
  expect(all('.dt-stat button').map(button => button.textContent)).toEqual(['2', '1'])
  await click(all('.dt-stat button')[0]!)
  expect(tab(vi['tab.source']).getAttribute('aria-selected')).toBe('true')
  await click(vi.sourceFilteredTitle)
  expect(text()).toContain('looks wrong')
  expect(text()).toContain(vi['reason.source_disabled'])
})

it('offers each Ticket that needs a person its actions on the overview: answer in its Channel, retry or open a failed worker, and stop',
  async () => {
  await mount()
  expect(all('.dt-ticket-actions a').map(link => [link.textContent, link.getAttribute('href')])).toEqual([['Trả lời trên GitHub',
    'https://github.com/acme/widgets/pull/42']])
  expect(all('.dt-ticket-note').map(note => note.textContent)).toContain('LlmError: no adapter registered for provider "provider-a"')
  await click(vi.retry)
  await click(vi.confirm)
  expect(server.requests.some(request => request.path === 'tickets/t4/retry' && request.method === 'POST')).toBe(true)
  await click(all('.dt-ticket-actions button').find(button => button.textContent === vi.openSession)!)
  expect(server.opened).toEqual(['worker-t4'])
  await click(all('.dt-ticket-actions button').filter(button => button.textContent === vi.stop).at(-1)!)
  await click(vi.confirm)
  expect(server.requests.some(request => request.path === 'tickets/t4/stop' && request.method === 'POST')).toBe(true)
  expect(text()).not.toContain('Công cụ chụp màn hình')
})

it('shows paused processing as a system problem with its resume action, and says so on the Policy records', async () => {
  server.settings = { ...server.settings, paused: true }
  await mount()
  expect(text()).toContain(vi.problemPaused)
  await click(vi['tab.eval'])
  expect(text()).toContain(vi.evalRecordsPaused)
  await click(vi.resumeWhere)
  expect(tab(vi['tab.execution']).getAttribute('aria-selected')).toBe('true')
  await click(vi['tab.overview'])
  await click(find(vi.resumeProcessing, '.dt-att button'))
  await click(vi.confirm)
  expect(server.requests.find(request => request.path === 'executor/pause')).toMatchObject({ method: 'POST', body: { paused: false } })
})

it('offers the step that fixes a settings problem as a button on the overview', async () => {
  server.settings = { ...server.settings, policy: { ...server.settings.policy, sources: { github: { allowed: [], admission: {} } } } }
  await mount()
  expect(text()).toContain(vi.problemNoAllowed)
  await click(vi.actionAddAllowed)
  expect(tab(vi['tab.settings']).getAttribute('aria-selected')).toBe('true')
  expect(document.querySelector('.dt-settings-link[aria-current="page"]')?.textContent).toBe(vi['term.eval'])
})

it('counts the messages not sent in the last day, linking to the Source status, and shows nothing when there are none', async () => {
  await mount()
  expect(all('.dt-stat-label').map(label => label.textContent)).not.toContain(vi.flowDroppedLabel)
  server.dropped = [droppedReply('m2', 1, 'channelGone'), droppedReply('m1', 2, 'channelIgnored'), droppedReply('m0',
    30, 'channelGone')]
  await remount()
  const stat = all('.dt-stat').find(item => item.querySelector('.dt-stat-label')?.textContent === vi.flowDroppedLabel)!
  expect(stat.textContent).toBe(`${vi.flowDroppedLabel}2`)
  await click(stat.querySelector('button')!)
  expect(tab(vi['tab.source'])?.getAttribute('aria-selected')).toBe('true')
})

it('names a failing part of vt-agents itself by its label', async () => {
  server.health = { launch: { state: 'error', detail: 'spawn failed' }, relay: { state: 'ready', detail: 'Nothing waiting' } }
  await mount()
  expect(all('.dt-cards .dt-att-what').map(item => item.textContent)).toContain(vi.problemRuntime.replace('{name}', vi['health.launch']))
  expect(text()).toContain('spawn failed')
})

it('words a refused retry in the interface language by its code', async () => {
  await mount()
  // Simulate another user retrying the ticket after the overview loaded.
  server.person = server.person.map(ticket => ticket.id === 't4' ? { ...ticket, actions: { ...ticket.actions, retry: false } } : ticket)
  await click(find(vi.retry, '.dt-ticket-actions button'))
  await click(vi.confirm)
  expect(document.querySelector('.dt-toast')?.textContent).toBe(vi['userError.notRetryable'])
  expect(text()).not.toContain('Only an open ticket can be retried, and only when its worker last reported failed or blocked and no person has sent a message since, or when delivering an Input to its worker failed')
})

it('shows the overview in English', async () => {
  await mount(en)
  expect(all('.dt-section-title').map(title => title.textContent)).toEqual([`${en.pendingTickets}2`, `${en.problems}1`,
    `${en.lastDay}${en.details}`, `${en['term.executor']}${en.details}`])
  expect(all('.dt-cards .dt-ticket-stage').map(item => item.textContent)).toEqual([en['stage.answer'], en['stage.failed']])
  expect(all('.dt-stat-label').map(label => label.textContent)).toEqual([en.flowReceivedLabel, en.flowFilteredLabel, en.flowJudgedLabel,
    en.flowAcceptedLabel, en.executingLabel, en.queuedLabel, en.idleLabel])
})

it('lists the unavailable Evals one by one, without the health entry that counts them as a failure of vt-agents', async () => {
  server.health.evals = { state: 'error', detail: '1 Eval(s) unavailable in the last hour without a later judgement' }
  await mount()
  expect(all('.dt-cards .dt-att-what').map(item => item.textContent)).toEqual(['Đánh giá chưa hoàn tất: #42 Fix login'])
  expect(text()).not.toContain(vi['health.evals'])
})

it('says when no Source is on, an Eval is past its deadline or a message keeps failing, each with the way to it', async () => {
  for (const kind of ['github']) server.settings.sources[kind] = { ...server.settings.sources[kind]!, enabled: false }
  server.threads = [threadSummary({ key: 'github:acme/widgets:9', title: '#9 Chưa quyết định', stage: 'evaluating',
    evaluating: { id: 'v9', triggers: 1, strength: 'inferred', startedAt: '2026-08-31T23:58:00Z', deadline: '2026-09-01T00:00:00Z' } })]
  server.failing = [{ id: 'm1', channel: { source: 'github', thread: 'github:acme/widgets:42', address: { number: '42' } },
    text: 'Đã sửa', attempts: 4,
    error: 'HTTP 502 from GitHub' }]
  await mount()
  const titles = () => all('.dt-cards .dt-att-what').map(item => item.textContent)
  // The GitHub Source is off, so its error is no problem any more.
  expect(titles()).toEqual([vi.problemNoSource, 'Đánh giá quá hạn: #9 Chưa quyết định', 'Đánh giá chưa hoàn tất: #42 Fix login', 'Gửi phản hồi GitHub thất bại (đã thử lại 4 lần)'])
  expect(text()).toContain('HTTP 502 from GitHub')
  await click(vi.actionOpenSources)
  expect(document.querySelector('.dt-settings-link[aria-current="page"]')?.textContent).toBe(vi['settingsGroup.source'])
  await click(tab(vi['tab.overview']))
  await click('Đánh giá quá hạn: #9 Chưa quyết định')
  expect(server.requests.some(request => request.path.startsWith('threads/github:acme/widgets:9'))).toBe(true)
})
