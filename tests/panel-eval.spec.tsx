// @vitest-environment jsdom
// The Eval status and settings.
import { act } from 'react'
import { expect, it } from 'vitest'
import { en, vi } from '../src/client/locales.ts'
import { usePanel, mount, remount, settle, all, find, tab, click, type, text, field } from './fixtures/panel.tsx'
import { server } from './fixtures/panel-server.ts'

usePanel()
it('opens the Decisions under Policy from the flow line with their reasons, Decisions that start work first, filterable by kind',
  async () => {
  await mount()
  await click(all('.dt-stat button')[1]!)
  expect(tab(vi['tab.eval']).getAttribute('aria-selected')).toBe('true')
  expect(server.requests.some(request => request.path === 'decisions?limit=30&kind=accept,reopen&window=24h')).toBe(true)
  expect(text()).toContain(vi['reason.explicitRouted'])
  await click(vi.stop)
  expect(server.requests.some(request => request.path === 'decisions?limit=30&kind=stop&window=24h')).toBe(true)
  expect(text()).toContain('fix it')
  await click(vi['decision.ignore'])
  expect(server.requests.some(request => request.path === 'decisions?limit=30&kind=ignore&window=24h')).toBe(true)
  expect(text()).toContain(vi.none)
  await click(vi.lastDayOnly)
  expect(server.requests.some(request => request.path === 'decisions?limit=30&kind=ignore')).toBe(true)
})

it('keeps a Policy draft across remounts, and merges another save into it sender by sender and rule by rule', async () => {
  const addUser = async () => {
    await click(all('.dt-part button').find(button => button.textContent === vi.addRow)!)
    const row = all('.dt-part .dt-rows-item').at(-1)!
    await type(row.querySelector<HTMLInputElement>('input[aria-label="Tài khoản"]')!, 'newperson')
  }
  await mount()
  await click(vi['tab.eval'])
  await click(find(vi['tab.settings'], '.dt-status-head button'))
  await addUser()
  expect(text()).toContain(vi.draftKept)
  await remount()
  expect(text()).toContain(vi.draftRestored)
  expect(all('.dt-part .dt-rows-item')).toHaveLength(2)
  // Someone else renames a rule and allows another sender meanwhile: the draft keeps its own sender and takes both of theirs.
  const { policy } = server.settings
  server.settings = { ...server.settings, policy: { ...policy, rules: [{ ...policy.rules[0]!, name: 'Câu chữ' }],
    sources: { ...policy.sources, github: { ...policy.sources.github!, allowed: [...policy.sources.github!.allowed, { id: 'bob' }] } } } }
  server.revisions.policy = 4
  await click(vi.save)
  expect(text()).toContain(vi.saveMerged)
  await click(vi.save)
  expect(server.settings.policy.sources.github!.allowed).toEqual([{ id: 'alice', name: 'Alice' }, { id: 'newperson' }, { id: 'bob' }])
  expect(server.settings.policy.rules.map(rule => rule.name)).toEqual(['Câu chữ'])
  expect(sessionStorage.getItem('vt-agents/draft/master/policy')).toBeNull()
})

it('keeps the Policy to its rules and each Source\'s part, in that Source\'s own identities', async () => {
  await mount()
  await click(tab(vi['tab.settings']))
  await click(find(vi['term.eval'], '.dt-settings-link'))
  // Auto-merge and its threshold are prompt text, and no Source's settings sit in the Policy core.
  for (const gone of ['Tự động gộp', 'Ngưỡng số dòng', 'Thành viên', 'Tính vào phiên bản chính sách']) expect(text()).not.toContain(gone)
  expect(all('.dt-lv').map(item => item.textContent)[0]).toBe(`${vi.policyVersion} abcdef12`)
  expect(text()).toContain('Tài khoản GitHub được phép khởi tạo công việc')
  expect(text()).toContain('Tài khoản trong danh sách @ nhắc đến tài khoản của agent trong Issue hoặc bình luận.')
  // A saved account shows as its id; only a row being added is a field.
  expect(all('.dt-part .dt-rows-item .dt-row-label').map(label => label.textContent)).toEqual(['alice'])
})

it('opens the rule list for an invalid field inside it only', async () => {
  await mount()
  await click(vi['tab.eval'])
  await click(find(vi['tab.settings'], '.dt-status-head button'))
  const openRows = () => all('.dt-disclosure[data-open]').length
  await act(async () => { field(vi.evalTimeout).dispatchEvent(new Event('invalid', { bubbles: false })) })
  expect(openRows()).toBe(0)
  await click(all('.dt-rule [data-disclosure-row]')[0]!)
  await act(async () => { all('.dt-rule input')[0]!.dispatchEvent(new Event('invalid')) })
  expect(openRows()).toBe(all('.dt-rule').length)
})

it('adds, copies, renames, disables and deletes rules in Policy without touching Eval', async () => {
  await mount()
  await click(vi['tab.eval'])
  await click(find(vi['tab.settings'], '.dt-status-head button'))
  await click(vi.addRule)
  await type(field<HTMLInputElement>(vi.ruleName), 'Tài liệu')
  await type(field<HTMLTextAreaElement>(vi.ruleInstruction), 'Sửa liên kết hỏng')
  await click(vi.duplicate)
  expect(all('.dt-rule').map(rule => rule.querySelector('[data-disclosure-row]')!.textContent)).toEqual(expect.arrayContaining([expect.stringContaining('Tài liệu bản sao')]))
  await click('Bật quy tắc: Sửa nội dung')
  const removeButtons = all('button').filter(button => button.textContent === vi.remove)
  await click(removeButtons.at(-1)!)
  await click(vi.save)
  expect(server.settings.policy.rules.map(rule => [rule.name, rule.enabled])).toEqual([['Sửa nội dung', false], ['Tài liệu', true]])
  expect(server.requests.filter(request => request.method === 'PUT').map(request => request.path)).toEqual(['settings/policy'])
})

it('shows the current Policy version once, explains what makes it up, and opens a Mandate\'s version in the Policy history', async () => {
  await mount()
  await click(vi['tab.eval'])
  await click(find(vi['tab.settings'], '.dt-status-head button'))
  await settle()
  expect(all('.dt-lv')[0]!.textContent).toBe(`${vi.policyVersion} abcdef12`)
  expect(all('.dt-info').map(tip => tip.getAttribute('aria-label')).join('\n')).toContain('Quy tắc nhận việc, Chính sách trên từng Nguồn và chế độ nhận việc của Đánh giá tạo thành Phiên bản chính sách')
  expect(all('.dt-tag').filter(tag => tag.textContent === 'Tính vào phiên bản chính sách')).toHaveLength(0)
  await click(tab(vi['tab.execution']))
  await click('Sửa lỗi hồi quy')
  await click('abcdef12')
  expect(tab(vi['tab.settings']).getAttribute('aria-selected')).toBe('true')
  expect(document.querySelector('.dt-settings-link[aria-current="page"]')?.textContent).toBe(vi['term.eval'])
  await settle()
  // The history opens at the save that made the version, and lists versions that Source saves made too.
  expect(document.querySelector('.dt-highlight')?.textContent).toContain('Phiên bản chính sách mới abcdef12')
  expect(text()).toContain('Phiên bản chính sách mới 98765432')
})

it('lists each Source\'s bots next to its people and saves them, with the admission table by receiving scope', async () => {
  await mount()
  await click(tab(vi['tab.settings']))
  // The GitHub Source receives only what is addressed to the agent until a switch opens a scope of the repository.
  const github = all('.dt-card').find(card => card.querySelector('.dt-card-title')?.textContent === 'GitHub')!
  const repository = github.querySelector('.dt-rows-item')!
  expect(repository.querySelector('.dt-row-label')?.textContent).toBe('acme/widgets')
  expect([...repository.querySelectorAll('[role="switch"]')].map(item => [item.getAttribute('aria-label'),
    item.getAttribute('aria-checked')])).toEqual([['Issue mới', 'false'], ['PR mới', 'false'], ['Bình luận', 'false'], ['CI', 'false']])
  await click(find(vi['term.eval'], '.dt-settings-link'))
  const lists = () => all('.dt-part > .dt-field .dt-subhead .dt-field-head').map(head => head.firstChild?.textContent)
  const list = (label: string) => all('.dt-part > .dt-field').find(item => item.textContent?.startsWith(label))!
  const add = async (label: string) => {
    await click([...list(label).querySelectorAll('button')].find(button => button.textContent === vi.addRow)!)
    return [...list(label).querySelectorAll('.dt-rows-item')].at(-1)!
  }
  expect(lists()).toEqual(['Tài khoản GitHub được phép khởi tạo công việc', 'Bot có bình luận được phép làm ứng viên'])
  await type((await add('Bot có bình luận được phép làm ứng viên')).querySelector<HTMLInputElement>('input[aria-label="Tài khoản"]')!, 'dependabot[bot]')
  // Until the GitHub Source receives the repository's Issues, pull requests, comments or CI, only messages that mention the agent arrive.
  const rows = () => all('.dt-admission tbody tr').map(row => [row.querySelector('.dt-admission-scope')!.firstChild?.textContent,
    row.querySelector('.dt-admission-scope small')?.textContent, row.querySelectorAll('select').length])
  expect(rows()).toEqual([['acme/widgets Issue mới', 'Chỉ @', 1], ['acme/widgets PR mới', 'Chỉ @', 1], ['acme/widgets Bình luận', 'Chỉ @', 1],
    ['acme/widgets CI nhánh mặc định', 'Không nhận', 0]])
  expect(field<HTMLSelectElement>('acme/widgets Issue mới · Ngoài danh sách · Nhắc đến agent').value).toBe('ignore')
  await click(vi.save)
  expect(server.settings.policy.sources.github!.bots).toEqual([{ id: 'dependabot[bot]' }])
})

it('shows the GitHub Source\'s switches for what it receives across the repository, and the admission rows they open, in English', async () => {
  const config = server.settings.sources.github!.config as { repositories: Record<string, unknown>[] }
  server.settings.sources.github = { ...server.settings.sources.github!, config: { ...config,
    repositories: config.repositories.map(row => ({ ...row, observeIssues: true, observeCi: true })) } }
  await mount(en)
  await click(tab(en['tab.settings']))
  const github = all('.dt-card').find(card => card.querySelector('.dt-card-title')?.textContent === 'GitHub')!
  const repository = github.querySelector('.dt-rows-item')!
  expect([...repository.querySelectorAll('[role="switch"]')].map(item => [item.getAttribute('aria-label'),
    item.getAttribute('aria-checked')])).toEqual([['Issues', 'true'], ['PRs', 'false'], ['Comments', 'false'], ['CI', 'true']])
  await click(repository.querySelectorAll('[role="switch"]')[2] as HTMLElement)
  await act(async () => { github.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })) }); await settle()
  expect(server.settings.sources.github!.config).toMatchObject({ repositories: [{ repository: 'acme/widgets', observeIssues: true,
    observeComments: true, observeCi: true }] })
  await click(find(en['term.eval'], '.dt-settings-link'))
  const rows = all('.dt-admission tbody tr').map(row => [row.querySelector('.dt-admission-scope')!.firstChild?.textContent,
    row.querySelectorAll('select').length])
  expect(rows).toEqual([['acme/widgets new Issues', 3], ['acme/widgets new pull requests', 1], ['acme/widgets Comments', 3],
    ['acme/widgets default branch CI', 1]])
  // CI has no sender: its one cell is that of a message off the list that does not mention the agent.
  expect(field('acme/widgets default branch CI · Not on the list · no mention')).toBeTruthy()
  expect(all('.dt-admission thead th').map(cell => cell.textContent)).toContain(en.admissionAddressed)
})
