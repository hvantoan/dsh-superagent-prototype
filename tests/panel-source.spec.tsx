// @vitest-environment jsdom
// The Source status and settings.
import { act } from 'react'
import { expect, it, onTestFinished, vi } from 'vitest'
import { vi as viLocale } from '../src/client/locales.ts'
import { usePanel, mount, remount, settle, all, find, tab, click, type, text, field, at } from './fixtures/panel.tsx'
import { server, problemOf, droppedReply } from './fixtures/panel-server.ts'

usePanel()
it('shows each Source\'s state on the Source status and opens its settings from a setup problem', async () => {
  server.health = { github: { state: 'error', detail: 'socket closed' } }
  await mount()
  await click(viLocale['tab.source'])
  expect(document.querySelector('.dt-status-title')?.textContent).toBe(viLocale.statusTitle)
  expect(all('.dt-form > .dt-list > .dt-row .dt-row-name').map(title => title.textContent)).toEqual(['GitHub'])
  expect(all('.dt-form > .dt-list > .dt-row')[0]!.querySelector('.dt-row-meta')?.textContent).toBe(`${viLocale.sourceReceivedLabel} 12${viLocale.sourceFilteredLabel} 2${viLocale.sourceLatestLabel} ` + document.querySelector('.dt-row-meta time, .dt-row-meta .dt-lv:last-child .dt-lv-value')?.textContent)
  expect(text()).toContain(viLocale['sourceState.error'])
  expect(text()).toContain('socket closed')
  expect(all('.dt-card')).toHaveLength(0)
  server.setup = { ...server.setup, problem: problemOf('agentCliUnset') }
  await remount()
  await click(viLocale['tab.source'])
  await click(viLocale.sourceOpenSettings)
  expect(tab(viLocale['tab.settings']).getAttribute('aria-selected')).toBe('true')
  expect(document.querySelector('.dt-settings-link[aria-current="page"]')?.textContent).toBe(viLocale['term.source'])
  expect(all('.dt-card')[0]!.textContent).toContain('Kiểm tra triển khai thất bại: Chưa đặt GitHub CLI của agent.')
})

it('renders each Source\'s settings from its kind\'s fields and saves one Source against its own revision', async () => {
  await mount()
  await click(viLocale['tab.source'])
  await click(find(viLocale['tab.settings'], '.dt-status-head button'))
  const cards = all('.dt-card')
  expect(cards.map(card => card.querySelector('.dt-row-title')?.firstChild?.textContent)).toEqual(['GitHub'])
  const github = cards[0]!
  expect(github.textContent).toContain('Các kho theo dõi')
  await click('Chạy Nguồn: GitHub')
  server.revisions['source:github'] = 5
  await act(async () => { github.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })) }); await settle()
  // Another save changed nothing this draft changed, so the draft moves onto the newer revision and saves from there.
  expect(github.querySelector('.dt-savebar')?.textContent).toContain('Cài đặt đã thay đổi ở nơi khác; thay đổi của bạn đã được gộp vào phiên bản mới nhất')
  await act(async () => { github.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })) }); await settle()
  expect(server.settings.sources.github).toMatchObject({ enabled: false })
  expect(server.revisions['source:github']).toBe(6)
})

it('shows the account each CLI signs in as, and keeps a saved CLI on screen while vt-agents restarts', async () => {
  await mount()
  await click(tab(viLocale['tab.settings']))
  const github = all('.dt-card')[0]!
  expect(github.textContent).toContain('Tài khoản hiện tại @agent-bot')
  const labels = () => [...github.querySelectorAll('label')].map(label => label.textContent)
  expect(labels()).toEqual(['GitHub CLI của agent'])
  expect(github.querySelector('.dt-rows-item .dt-row-label')?.textContent).toBe('acme/widgets')
  // A fact describes the saved value, so an edited CLI shows none until it is saved.
  await type(field<HTMLInputElement>('GitHub CLI của agent'), 'gh-other')
  expect(github.textContent).not.toContain('Tài khoản hiện tại @agent-bot')
  await click(viLocale.discard)
  expect(github.textContent).toContain('Tài khoản hiện tại @agent-bot')
  await click([...github.querySelectorAll<HTMLElement>('[data-disclosure-row]')].find(row => row.textContent?.includes(viLocale.advanced))!)
  expect(labels()).toEqual(['GitHub CLI của agent', 'Chu kỳ hỏi thăm / giây', 'Số lần lỗi liên tiếp trước khi báo lỗi'])
  await type(field<HTMLInputElement>('GitHub CLI của agent'), '/opt/bin/gh-agent')
  expect(github.textContent).toContain('Lưu sẽ khởi động lại vt-agents: 2 Giao việc đang chạy sẽ dừng và bắt đầu lại kèm ghi chú khôi phục.')
  await act(async () => { github.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })) }); await settle()
  expect(server.settings.sources.github!.config).toMatchObject({ cli: '/opt/bin/gh-agent' })
  expect(text()).toContain(viLocale.savedRestarting)
  // The saved value stays, and the card's fields are disabled, until the saved revision returns with the restarted vt-agents.
  expect(field<HTMLInputElement>('GitHub CLI của agent').value).toBe('/opt/bin/gh-agent')
  expect(field('GitHub CLI của agent').matches(':disabled')).toBe(true)
  expect(sessionStorage.getItem('vt-agents/draft/master/source:github')).toBeNull()
})

it('points a setup problem at the settings that fix it', async () => {
  server.setup = { ...server.setup, problem: problemOf('agentCliUnset'), accounts: null }
  // jsdom has no scrolling; mock scrollIntoView to record which card the link brings into view.
  const scroll = vi.fn()
  Element.prototype.scrollIntoView = scroll
  await mount()
  expect(text()).toContain(viLocale.problemSetup)
  expect(text()).toContain(viLocale['setup.agentCliUnset'])
  // Nothing runs while setup waits, so the Executor says so instead of counting.
  expect(text()).toContain(viLocale.executorWaitingSetup)
  expect(all('.dt-stat').map(stat => stat.textContent)).not.toContain(`${viLocale.executingLabel}2 / 3`)
  expect(text()).toContain('Sửa trong thẻ GitHub ở phần Cài đặt › Nguồn rồi lưu để kiểm tra lại')
  await click(find(viLocale.problemSetup, 'button, a, [role="button"]'))
  expect(tab(viLocale['tab.settings']).getAttribute('aria-selected')).toBe('true')
  expect(document.querySelector('.dt-settings-link[aria-current="page"]')?.textContent).toBe(viLocale['term.source'])
  expect(all('.dt-card')[0]!.textContent).toContain('Kiểm tra triển khai thất bại: Chưa đặt GitHub CLI của agent.')
  expect(scroll.mock.contexts).toContain(all('.dt-card')[0])
  delete (Element.prototype as Partial<Element>).scrollIntoView
  await click(find(viLocale['settingsGroup.deployment'], '.dt-settings-link'))
  expect(text()).toContain('Kiểm tra triển khai thất bại: Chưa đặt GitHub CLI của agent.')
  // After a fix outside vt-agents, a check runs setup again.
  await click(viLocale.setupCheck)
  expect(server.requests.filter(request => request.path === 'setup/check')).toEqual([{ path: 'setup/check', method: 'POST' }])
  expect(text()).toContain(viLocale.setupChecking)
  server.setup = { ...server.setup, problem: problemOf('gitTooOld') }
  await remount()
  await click(viLocale['tab.overview'])
  await click(find(viLocale.problemSetup, 'button, a, [role="button"]'))
  expect(document.querySelector('.dt-settings-link[aria-current="page"]')?.textContent).toBe(viLocale['settingsGroup.deployment'])
  expect(text()).toContain('Kiểm tra triển khai thất bại: git không đọc cấu hình thông tin xác thực mà vt-agents ghi cho github.com')
})

it('lists GitHub alone as the prompt preview target of a GitHub-only deployment', async () => {
  at({ page: 'settings', query: { group: 'prompts' } })
  await mount()
  await click(tab(viLocale.promptViewFull))
  expect([...field<HTMLSelectElement>(viLocale.promptPreviewTarget).options].map(option => option.textContent)).toEqual([viLocale['promptRole.orchestrator'],
    viLocale['promptRole.worker'], 'vt-agents-github'])
})

it('shows the problem on the Source that fixes it, with its link', async () => {
  server.setup = { ...server.setup, problem: problemOf('repositoryUnset'), accounts: null }
  await mount()
  await click(viLocale['tab.source'])
  const rows = all('.dt-form > .dt-list > .dt-row')
  // The GitHub Source is where the problem is fixed, so it shows the error.
  expect(rows.map(row => row.querySelector('.dt-status-text')?.textContent)).toEqual([viLocale['sourceState.error']])
  expect(text()).not.toContain('Waiting for setup')
  expect(rows[0]!.textContent).toContain('Kiểm tra triển khai thất bại: Nguồn GitHub chưa đặt kho theo dõi.')
  await click(find(viLocale.sourceOpenSettings, '.dt-row button'))
  expect(document.querySelector('.dt-settings-link[aria-current="page"]')?.textContent).toBe(viLocale['term.source'])
})

it('shows a Source\'s health in the interface language, and a diagnostic as reported', async () => {
  server.health = { github: { state: 'error', detail: '3 consecutive failed polls; last: EOF', code: 'pollFailures', values: { count: '3',
    error: 'EOF' } } }
  await mount()
  await click(viLocale['tab.source'])
  const github = all('.dt-form > .dt-list > .dt-row').find(row => row.querySelector('.dt-row-name')?.textContent === 'GitHub')!
  expect(github.textContent).toContain('Nguồn GitHub: Hỏi thăm lỗi 3 lần liên tiếp, gần nhất: EOF')
  expect(github.textContent).not.toContain('consecutive')
})

it('shows a refused Source save with the output of the tool that failed on its own line', async () => {
  await mount()
  await click(viLocale['tab.source'])
  await click(find(viLocale['tab.settings'], '.dt-status-head button'))
  const github = all('.dt-card')[0]!
  await type(field<HTMLInputElement>('GitHub CLI của agent'), 'gh-broken')
  await act(async () => { github.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })) }); await settle()
  expect(github.querySelector('.dt-savebar [role="alert"]')?.textContent).toBe('GitHub CLI của agent không đọc được tài khoản của nó.\ngh: not signed in')
})

it('shows a setup problem on its Source card within one read of the settings, which the settings groups share', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  onTestFinished(() => { vi.useRealTimers() })
  at({ page: 'settings', query: { group: 'source' } })
  await mount()
  const card = () => document.getElementById('dt-source-github')!
  expect(card().textContent).not.toContain(viLocale['setup.agentCliUnset'])
  server.setup = { ...server.setup, problem: problemOf('agentCliUnset') }
  // The settings are read every five seconds, as the state is; the Source settings do not read the Source status.
  await act(async () => { await vi.advanceTimersByTimeAsync(5000) }); await settle()
  expect(server.requests.filter(request => request.path === 'settings')).toHaveLength(2)
  expect(server.requests.some(request => request.path === 'sources')).toBe(false)
  expect(card().textContent).toContain(viLocale['setup.agentCliUnset'])
})

it('lists the messages a Source did not send in the last day under it, newest first, with why and where they belong', async () => {
  // Include a drop older than 24h (m0) and one with a missing thread (m1).
  server.dropped = [droppedReply('m3', 1, 'channelGone', { ticket: { id: 't1', title: 'Sửa lỗi hồi quy' } }),
    droppedReply('g0', 2, 'channelGone'), droppedReply('m2', 3, 'channelIgnored'),
    droppedReply('m1', 4, 'channelGone', { thread: false }), droppedReply('m0', 30, 'channelGone')]
  await mount()
  await click(viLocale['tab.source'])
  const [github] = all('.dt-form > .dt-list > .dt-row')
  const disclosure = (scope: Element) =>
    [...scope.querySelectorAll<HTMLElement>('[data-disclosure-row]')].find(row => row.textContent?.includes(viLocale.sourceDroppedTitle))!
  await click(disclosure(github!))
  const rows = [...github!.querySelectorAll('.dt-disclosure-body .dt-row')].map(row => [row.querySelector('.dt-row-title')?.textContent,
    row.querySelector('.dt-tag')?.textContent, row.querySelector('button')?.textContent])
  expect(rows).toEqual([['Reply m3', viLocale['reason.channelGone'], 'Sửa lỗi hồi quy'],
    ['Reply g0', viLocale['reason.channelGone'], viLocale['term.thread']], ['Reply m2', viLocale['reason.channelIgnored'], viLocale['term.thread']],
    ['Reply m1', viLocale['reason.channelGone'], undefined]])
  await click(find('Sửa lỗi hồi quy', '.dt-disclosure-body button'))
  expect(tab(viLocale['tab.execution']).getAttribute('aria-selected')).toBe('true')
  await remount()
  await click(viLocale['tab.source'])
  await click(disclosure(document.body))
  // The link opens the Thread of the message it answers, which the host found.
  await click(find(viLocale['term.thread'], '.dt-disclosure-body button'))
  expect(server.requests.some(request => request.path.startsWith('threads/github:acme/widgets:42'))).toBe(true)
  expect(text()).not.toContain(viLocale.threadNotFound)
})

it('takes no space for messages that were all sent', async () => {
  await mount()
  await click(viLocale['tab.source'])
  expect(text()).not.toContain(viLocale.sourceDroppedTitle)
})

it('reads the settings again as soon as vt-agents answers after a save restarted it', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  onTestFinished(() => { vi.useRealTimers() })
  at({ page: 'settings', query: { group: 'source' } })
  await mount()
  await type(field<HTMLInputElement>('GitHub CLI của agent'), '/opt/bin/gh-agent')
  const github = all('.dt-card')[0]!
  await act(async () => { github.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })) }); await settle()
  expect(field('GitHub CLI của agent').matches(':disabled')).toBe(true)
  // vt-agents restarts: DSH answers with empty 404s, then it answers again.
  server.down = true
  await act(async () => { await vi.advanceTimersByTimeAsync(1000) }); await settle()
  server.down = false
  const reads = server.requests.filter(request => request.path === 'settings').length
  await act(async () => { await vi.advanceTimersByTimeAsync(1000) }); await settle()
  expect(server.requests.filter(request => request.path === 'settings').length).toBeGreaterThan(reads)
  expect(field('GitHub CLI của agent').matches(':disabled')).toBe(false)
  expect(field<HTMLInputElement>('GitHub CLI của agent').value).toBe('/opt/bin/gh-agent')
})
