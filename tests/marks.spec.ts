import { expect, it } from 'vitest'
import { vi } from '../src/client/locales.ts'
import { decisionMark, reportDot, sourceMark, threadMark, ticketMark } from '../src/client/marks.ts'
import { translator } from './fixtures/panel.tsx'

const t = translator(vi)

it('marks each Ticket stage by whom it waits for, and an ended Ticket by its outcome', () => {
  const marks = [{ stage: 'person', action: 'answer' }, { stage: 'person', action: 'review' }, { stage: 'person', action: 'blocked' },
    { stage: 'person', action: 'failed' }, { stage: 'person', action: 'delivery' }, { stage: 'working', action: 'queued' },
    { stage: 'working' }, { stage: 'idle' }] as const
  expect(marks.map(stage => { const { label, tone, dot, icon } = ticketMark(t, { ...stage, ended: undefined }); return [label, tone, dot,
    icon] })).toEqual([
    ['Chờ trả lời', 'warning', 'warning', 'ask'], ['Chờ duyệt', 'warning', 'warning', 'review'], ['Đang bị chặn', 'warning', 'warning', 'blocked'],
    ['Thất bại', 'danger', 'error', 'alert'], ['Chưa gửi được đầu vào', 'warning', 'warning', 'inbox'], ['Đang chờ lượt', 'neutral', 'idle', 'queue'],
    ['Đang thực thi', 'info', 'ongoing', 'running'], ['Chờ kích hoạt mới', 'neutral', 'idle', 'clock']])
  const ended = (['completed', 'merged', 'closed', 'dropped', 'stopped'] as const).map(outcome => ticketMark(t, { stage: 'ended',
    ended: { at: '', by: outcome === 'stopped' ? 'human' : 'executor', outcome } }))
  expect(ended.map(mark => mark.label)).toEqual(['Đã hoàn tất', 'PR đã gộp', 'PR đã đóng (chưa gộp)', 'Không cần xử lý', 'Người dùng đã dừng'])
  expect(new Set(ended.map(({ tone, dot, icon }) => `${tone} ${dot} ${icon}`))).toEqual(new Set(['neutral idle stop']))
  expect(['failed', 'blocked', 'waiting', 'ready', 'progress', undefined].map(reportDot)).toEqual(['error', 'warning', 'warning', 'done',
    'ongoing', 'ongoing'])
})

it('marks each Thread stage, Source state and Decision outcome', () => {
  const threads = (['error', 'evaluating', 'queued', 'subscribed', 'dormant', 'unsubscribed'] as const).map(stage => threadMark(t,
    { stage, pending: 2 }))
  expect(threads.map(({ label, dot, icon }) => [label, dot, icon])).toEqual([['Hỏi thăm lỗi', 'error', 'alert'], ['Đang đánh giá', 'ongoing', 'running'],
    ['Chờ 2', 'warning', 'queue'], ['Đang theo dõi', 'done', 'inbox'], ['Phiếu việc đã kết thúc', 'idle', 'clock'], ['Chưa theo dõi', 'idle', 'hash']])
  const sources = (['missing', 'off', 'error', 'setup', 'starting', 'paused', 'ready'] as const).map(state => sourceMark(t, state))
  expect(sources.map(({ label, dot }) => [label, dot])).toEqual([['Chưa cài plugin', 'idle'], ['Đã tắt', 'idle'], ['Đang lỗi', 'error'],
    ['Chờ kiểm tra triển khai', 'idle'], ['Đang khởi động', 'ongoing'], ['Chờ xử lý', 'warning'], ['Đang chạy', 'done']])
  const decisions = (['accept', 'reopen', 'stop', 'ignore', 'unavailable', 'wouldAccept'] as const).map(outcome => decisionMark(t, outcome))
  expect(decisions.map(({ label, tone, dot, icon }) => [label, tone, dot, icon])).toEqual([['Nhận việc', 'success', 'done', 'decision'],
    ['Làm tiếp', 'success', 'done', 'refresh'], ['Dừng', 'danger', 'idle', 'stop'], ['Bỏ qua', 'neutral', 'idle', 'dismiss'],
    ['Chưa hoàn tất', 'warning', 'warning', 'alert'], ['Bỏ qua (sẽ nhận; chỉ quan sát)', 'warning', 'idle', 'dismiss']])
})
