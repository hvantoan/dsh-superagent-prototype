/** Runnable self-check for the Host and HTTP behavior of the Telegram bundle. */
import assert from 'node:assert/strict'
import { Readable } from 'node:stream'
import { createHttpHandler } from './index.js'
import { createTelegramApp } from './src/host/app.js'
import { AppError, BOTS_KEY, readBotRecord } from './src/host/bots.js'
import { extractLatestResult, messageText, scheduleIdsFromReminder } from './src/host/results.js'
import { markdownToTelegramHtml, splitTelegramText } from './src/host/telegram.js'

const TOKEN = `123456:${'A'.repeat(24)}`
const TOKEN_2 = `654321:${'B'.repeat(24)}`
const FAIL_CHAT = '222222222'

function reply(payload, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    async json() {
      return payload
    },
  }
}

function telegramFetch(failingChats = new Map()) {
  const calls = []
  async function fetchImpl(url, init) {
    const [tokenPart, method] = /\/bot([^/]+)\/([^/]+)$/.exec(url).slice(1)
    const token = decodeURIComponent(tokenPart)
    const payload = JSON.parse(init.body)
    calls.push({ method, token, payload })
    if (method === 'getMe') return reply({ ok: true, result: { username: 'fake_bot' } })
    if (method === 'sendMessage') {
      const failing = failingChats.get(String(payload.chat_id))
      if (failing !== undefined) {
        const description = typeof failing === 'function' ? failing(token) : failing
        return reply({ ok: false, description }, 400)
      }
      return reply({ ok: true, result: { message_id: calls.length } })
    }
    return reply({ ok: false, description: 'Not Found' }, 404)
  }
  return { calls, fetchImpl }
}

function makeCredentials(initialRecord) {
  let record = initialRecord
  return {
    get record() {
      return record
    },
    async readRecord(key) {
      assert.equal(key, BOTS_KEY)
      return record === undefined ? undefined : structuredClone(record)
    },
    async modifyRecord(key, mutate) {
      assert.equal(key, BOTS_KEY)
      const next = await mutate(record === undefined ? undefined : structuredClone(record))
      if (next !== undefined) record = structuredClone(next)
    },
  }
}

const taskList = [
  {
    id: 'task-1',
    title: 'Morning report',
    status: 'active',
    lastDelivery: {
      scheduledAt: '2026-12-22T00:59:00Z',
      deliveredAt: '2026-12-22T01:00:00Z',
      targetSessionId: 'sess-manual',
      messageId: 'm-latest',
    },
  },
  { id: 'task-2', title: 'Inbox summary', status: 'paused' },
  {
    id: 'task-3',
    title: 'Broken session',
    status: 'ended',
    lastDelivery: { deliveredAt: '2026-12-22T01:00:00Z', targetSessionId: 'sess-gone', messageId: 'm-gone' },
  },
]

const manualEvents = [
  {
    type: 'user/message',
    data: {
      id: 'm-old',
      source: { kind: 'schedule' },
      content: [{ type: 'text', text: singleReminder('task-1') }],
    },
  },
  assistantEvent('Old result'),
  { type: 'turn/end', data: { reason: { kind: 'completed' } } },
  {
    type: 'user/message',
    data: {
      id: 'm-latest',
      source: { kind: 'schedule' },
      content: [{ type: 'text', text: singleReminder('task-1') }],
    },
  },
  assistantEvent('Draft result'),
  assistantEvent('Final result'),
  { type: 'turn/end', data: { reason: { kind: 'completed' } } },
]

function singleReminder(id) {
  return [
    '[SCHEDULE REMINDER]',
    'This is a scheduled message from the user',
    `schedule_id_json: ${JSON.stringify(id)}`,
    'occurrence_at: 2026-12-22T01:00:00Z',
    'reminder_prompt_json: "Do the thing"',
  ].join('\n')
}

function batchReminder(ids) {
  const reminders = ids.map((id, index) => ({
    schedule_id: id,
    occurrence_at: `2026-12-22T0${index + 1}:00:00Z`,
    reminder_prompt: 'Do the thing',
  }))
  return [
    '[SCHEDULE REMINDER BATCH]',
    'This is a scheduled message from the user',
    `reminders_json: ${JSON.stringify(reminders)}`,
  ].join('\n')
}

function assistantEvent(text) {
  return {
    type: 'assistant/message',
    data: { message: { content: [{ type: 'text', text }] } },
  }
}

function scheduleMessage(sessionId, messageId, text) {
  return {
    type: 'user/message',
    data: {
      id: messageId,
      source: { kind: 'schedule' },
      content: [{ type: 'text', text }],
    },
  }
}

function makeEnv({ fetchImpl, persisted = new Map(), live = new Map() } = {}) {
  const credentials = makeCredentials(undefined)
  const schedule = { async catalog() { return taskList } }
  const sessions = {
    get(id) {
      return live.has(id) ? { readEvents: async () => structuredClone(live.get(id)) } : undefined
    },
  }
  let opened = 0
  let closed = 0
  const sessionPersistence = {
    async open(id, mode) {
      assert.equal(mode, 'read')
      if (!persisted.has(id)) throw new Error('missing session')
      opened += 1
      let isClosed = false
      return {
        async read() {
          return { events: structuredClone(persisted.get(id)) }
        },
        async close() {
          if (!isClosed) {
            isClosed = true
            closed += 1
          }
        },
      }
    },
  }
  const app = createTelegramApp({
    credentials,
    schedule,
    sessions,
    sessionPersistence,
    fetchImpl,
    logger: { warn() {} },
  })
  return { app, credentials, sessionsOpened: () => opened, sessionsClosed: () => closed }
}

// --- Pure parsing and message splitting ---
{
  assert.deepEqual(scheduleIdsFromReminder(singleReminder('task-1')), ['task-1'])
  assert.deepEqual(scheduleIdsFromReminder(batchReminder(['task-1', 'task-2'])), ['task-1', 'task-2'])
  assert.deepEqual(scheduleIdsFromReminder('ordinary user message'), [])
  assert.deepEqual(scheduleIdsFromReminder('[SCHEDULE REMINDER]\nschedule_id_json: not-json'), [])

  assert.equal(messageText({ content: [{ type: 'text', text: 'one' }, { type: 'tool', text: 'skip' }, { type: 'text', text: 'two' }] }), 'one\ntwo')
  const events = manualEvents.slice(0, 3)
  assert.equal(extractLatestResult(events, 'm-old'), 'Old result')
  assert.equal(extractLatestResult(events, 'm-missing'), null)
  assert.equal(extractLatestResult(events.slice(0, 2), 'm-old'), null)

  assert.deepEqual(splitTelegramText(' \n '), [])
  assert.deepEqual(splitTelegramText('short'), ['short'])
  const chunks = splitTelegramText(`${'a'.repeat(5000)}\n${'b'.repeat(5000)}`, 3900)
  assert.ok(chunks.length >= 3)
  assert.ok(chunks.every(chunk => chunk.length <= 3900))
  assert.equal(chunks.join('').match(/a/g)?.length, 5000)
  assert.equal(chunks.join('').match(/b/g)?.length, 5000)
  const emojiChunks = splitTelegramText('😀'.repeat(3), 5)
  assert.deepEqual(emojiChunks, ['😀😀', '😀'])
  for (const chunk of emojiChunks) {
    for (const character of chunk) assert.ok(character.codePointAt(0) > 0xffff)
  }
  assert.equal(
    markdownToTelegramHtml('## [fms_application](https://github.com/FMS-Software-Team/fms_application)\n\n- **Đơn mua** < 5 & _Lưu ý_'),
    '<b><a href="https://github.com/FMS-Software-Team/fms_application">fms_application</a></b>\n\n- <b>Đơn mua</b> &lt; 5 &amp; <i>Lưu ý</i>',
  )
}

// --- Bot store, validation, test route, and task result resend ---
{
  const tg = telegramFetch()
  const persisted = new Map([['sess-manual', manualEvents]])
  const env = makeEnv({ fetchImpl: tg.fetchImpl, persisted })

  await assert.rejects(
    env.app.saveBot({ name: '', token: TOKEN, chatId: '123456789' }),
    error => error instanceof AppError && error.code === 'name-invalid',
  )
  await assert.rejects(
    env.app.saveBot({ name: 'Ops', token: 'not-a-token', chatId: '123456789' }),
    error => error instanceof AppError && error.code === 'token-invalid',
  )
  await assert.rejects(
    env.app.saveBot({ name: 'Ops', token: TOKEN, chatId: 'not-a-chat' }),
    error => error instanceof AppError && error.code === 'chat-id-invalid',
  )
  await assert.rejects(
    env.app.saveBot({ name: 'Ops', chatId: '123456789' }),
    error => error instanceof AppError && error.code === 'token-required',
  )
  assert.equal(env.credentials.record, undefined)
  assert.deepEqual(await env.app.listBots(), [])

  let bots = await env.app.saveBot({ name: 'Ops', token: TOKEN, chatId: '123456789' })
  assert.equal(bots.length, 1)
  assert.equal(Object.hasOwn(bots[0], 'token'), false)
  assert.equal(readBotRecord(env.credentials.record)[0].token, TOKEN)
  const botId = bots[0].id

  bots = await env.app.saveBot({ id: botId, name: 'Ops 2', chatId: '123456789' })
  assert.equal(bots[0].name, 'Ops 2')
  assert.equal(readBotRecord(env.credentials.record)[0].token, TOKEN)
  assert.equal(Object.hasOwn((await env.app.listBots())[0], 'token'), false)

  tg.calls.length = 0
  assert.deepEqual(await env.app.testBot(botId), { ok: true })
  assert.deepEqual(tg.calls.map(call => call.method), ['getMe', 'sendMessage'])
  assert.equal(tg.calls[0].token, TOKEN)
  assert.match(tg.calls[1].payload.text, /Telegram connection works/)

  const listed = await env.app.listTasks()
  assert.deepEqual(listed.map(task => task.id), ['task-1', 'task-2', 'task-3'])
  assert.equal(listed[0].lastDeliveryAt, '2026-12-22T01:00:00Z')
  assert.equal(listed[1].lastDeliveryAt, null)
  assert.equal(Object.hasOwn(listed[0], 'prompt'), false)

  tg.calls.length = 0
  const report = await env.app.sendLatestResult('task-1')
  assert.deepEqual(report, { sent: 1, total: 1, failures: [] })
  assert.equal(tg.calls.length, 1)
  assert.equal(tg.calls[0].method, 'sendMessage')
  assert.equal(tg.calls[0].payload.chat_id, '123456789')
  assert.equal(tg.calls[0].payload.text, '📅 Morning report\n\nFinal result')
  assert.equal(tg.calls[0].payload.parse_mode, 'HTML')
  assert.equal(env.sessionsOpened(), 1)
  assert.equal(env.sessionsClosed(), 1)

  await assert.rejects(env.app.sendLatestResult('task-2'), error => error instanceof AppError && error.code === 'no-delivery')
  await assert.rejects(env.app.sendLatestResult('task-3'), error => error instanceof AppError && error.code === 'session-unavailable')
  await assert.rejects(env.app.sendLatestResult('missing'), error => error instanceof AppError && error.code === 'task-not-found')

  const session = { id: 'sess-live' }
  assert.equal(
    env.app.observe(session, { type: 'user/message', data: { id: 'm-human', source: { kind: 'user' }, content: [{ type: 'text', text: 'hi' }] } }),
    undefined,
  )
  assert.equal(env.app.observe(session, { type: 'turn/end', data: { reason: { kind: 'completed' } } }), undefined)

  tg.calls.length = 0
  env.app.observe(session, scheduleMessage('sess-live', 'm-live', singleReminder('task-1')))
  env.app.observe(session, { type: 'assistant/message', data: { message: { content: [{ type: 'tool', text: 'ignored' }] } } })
  env.app.observe(session, assistantEvent('Auto result'))
  const autoPromise = env.app.observe(session, { type: 'turn/end', data: { reason: { kind: 'completed' } } })
  assert.ok(autoPromise instanceof Promise)
  assert.equal((await autoPromise).sent, 1)
  assert.equal(tg.calls[0].payload.text, '📅 Morning report\n\nAuto result')
  assert.equal(env.app.observe(session, { type: 'turn/end', data: { reason: { kind: 'completed' } } }), undefined)

  tg.calls.length = 0
  env.app.observe(session, scheduleMessage('sess-live', 'm-batch', batchReminder(['task-1', 'task-2'])))
  env.app.observe(session, assistantEvent('Batch result'))
  const batchReport = await env.app.observe(session, { type: 'turn/end', data: { reason: { kind: 'completed' } } })
  assert.equal(batchReport.sent, 1)
  assert.equal(tg.calls[0].payload.text, '📅 Morning report · Inbox summary\n\nBatch result')

  tg.calls.length = 0
  env.app.observe(session, scheduleMessage('sess-live', 'm-fail', singleReminder('task-1')))
  const failReport = await env.app.observe(session, { type: 'turn/end', data: { reason: { kind: 'error' } } })
  assert.equal(failReport.sent, 1)
  assert.equal(tg.calls[0].payload.text, '⚠️ Morning report\n\nerror')

  // --- Authenticated-style request handler mechanics (auth is owned by webServer) ---
  const handler = createHttpHandler(env.app, { warn() {} })
  const getBots = await call(handler, 'GET', '/__dsh/schedule-telegram/bots')
  assert.equal(getBots.status, 200)
  assert.equal(getBots.headers['cache-control'], 'no-store')
  assert.equal(Object.hasOwn(getBots.json().bots[0], 'token'), false)

  const badJson = await call(handler, 'POST', '/__dsh/schedule-telegram/bots', '{bad')
  assert.equal(badJson.status, 400)
  assert.equal(badJson.json().error, 'invalid-body')

  const noType = await call(handler, 'POST', '/__dsh/schedule-telegram/bots', '{}', '')
  assert.equal(noType.status, 415)

  const badInput = await call(handler, 'POST', '/__dsh/schedule-telegram/bots', JSON.stringify({ name: '', chatId: '123456789', token: TOKEN }))
  assert.equal(badInput.status, 400)
  assert.equal(badInput.json().error, 'name-invalid')

  const noTypeSend = await call(handler, 'POST', '/__dsh/schedule-telegram/tasks/task-1/send', '{}', '')
  assert.equal(noTypeSend.status, 415)

  const sent = await call(handler, 'POST', '/__dsh/schedule-telegram/tasks/task-1/send', '{}')
  assert.equal(sent.status, 200)
  assert.equal(sent.json().sent, 1)

  const tested = await call(handler, 'POST', `/__dsh/schedule-telegram/bots/${botId}/test`, '{}')
  assert.equal(tested.status, 200)
  assert.deepEqual(tested.json(), { ok: true })

  const unknown = await call(handler, 'GET', '/__dsh/schedule-telegram/nope')
  assert.equal(unknown.status, 404)
}

// --- Multiple bots: one failure does not block the other; Telegram errors stay redacted ---
{
  const tg = telegramFetch(new Map([[FAIL_CHAT, token => `Bad Request: chat not found ${token}`]]))
  const env = makeEnv({ fetchImpl: tg.fetchImpl })
  await env.app.saveBot({ name: 'Good', token: TOKEN, chatId: '123456789' })
  const bots = await env.app.saveBot({ name: 'Bad', token: TOKEN_2, chatId: FAIL_CHAT })
  const badBot = bots.find(bot => bot.name === 'Bad')

  await assert.rejects(env.app.testBot(badBot.id), error => {
    assert.ok(error instanceof AppError)
    assert.equal(error.code, 'telegram-error')
    assert.equal(error.status, 502)
    assert.match(error.detail, /\[redacted\]/)
    assert.equal(error.detail.includes(TOKEN_2), false)
    return true
  })

  tg.calls.length = 0
  const session = { id: 'sess-two' }
  env.app.observe(session, scheduleMessage('sess-two', 'm-two', singleReminder('task-1')))
  env.app.observe(session, assistantEvent('Partial result'))
  const partial = await env.app.observe(session, { type: 'turn/end', data: { reason: { kind: 'completed' } } })
  assert.equal(partial.sent, 1)
  assert.equal(partial.total, 2)
  assert.equal(partial.failures.length, 1)
  assert.equal(partial.failures[0].name, 'Bad')
  assert.equal(partial.failures[0].code, 'rejected')
  assert.equal(partial.failures[0].detail.includes(TOKEN_2), false)
  assert.equal(tg.calls.filter(call => call.method === 'sendMessage').length, 2)
}

function mockRequest(method, path, body, contentType = 'application/json') {
  const req = Readable.from(body === undefined ? [] : [Buffer.from(body)])
  req.method = method
  req.url = path
  req.headers = {}
  if (contentType !== undefined) req.headers['content-type'] = contentType
  if (body !== undefined) req.headers['content-length'] = String(Buffer.byteLength(body))
  return req
}

function mockResponse() {
  const res = {
    statusCode: 0,
    headers: {},
    body: '',
    writeHead(status, headers) {
      res.statusCode = status
      res.headers = headers
    },
    end(chunk) {
      if (chunk !== undefined) res.body += chunk.toString()
    },
  }
  return res
}

async function call(handler, method, path, body, contentType = 'application/json') {
  const req = mockRequest(method, path, body, contentType)
  const res = mockResponse()
  await handler(req, res)
  return {
    status: res.statusCode,
    headers: res.headers,
    body: res.body,
    json: () => JSON.parse(res.body),
  }
}

console.log('schedule-telegram checks passed')
