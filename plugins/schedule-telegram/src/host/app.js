/** Host-side operations shared by scheduled-result delivery and the Settings page. */
import {
  AppError,
  deleteStoredBot,
  findStoredBot,
  listStoredBots,
  publicBots,
  saveStoredBot,
} from './bots.js'
import { extractLatestResult, messageText, scheduleIdsFromReminder } from './results.js'
import { sendTelegramText, testTelegramBot, TelegramError } from './telegram.js'

function warn(logger, message) {
  if (typeof logger?.warn !== 'function') return
  try {
    logger.warn(new Error(`[schedule-telegram] ${message}`))
  } catch {
    // Logging must never break delivery or the Settings page.
  }
}

function composeTurnMessage(title, text, kind) {
  const clean = typeof text === 'string' ? text.trim() : ''
  if (kind === 'completed') return `📅 ${title}\n\n${clean.length > 0 ? clean : '✅ Done'}`
  return clean.length > 0 ? `⚠️ ${title}\n\n${clean}\n\n(${kind})` : `⚠️ ${title}\n\n${kind}`
}

/**
 * Create the Telegram operations for one Host plugin instance.
 * @param {{
 *   credentials: object,
 *   schedule: object,
 *   sessions: object,
 *   sessionPersistence: object,
 *   fetchImpl?: typeof fetch,
 *   logger?: object,
 * }} deps - Host services and transport options.
 */
export function createTelegramApp({ credentials, schedule, sessions, sessionPersistence, fetchImpl = globalThis.fetch, logger }) {
  /** @type {Map<string, { scheduleIds: string[], lastText: string }>} */
  const pending = new Map()

  async function readCatalog() {
    try {
      const items = await schedule.catalog()
      if (!Array.isArray(items)) throw new Error('invalid catalog')
      return items
    } catch (error) {
      warn(logger, `schedule catalog unavailable (${error instanceof Error ? error.name : 'unknown'})`)
      throw new AppError('schedule-unavailable', 503)
    }
  }

  async function titlesFor(ids) {
    try {
      const byId = new Map()
      for (const task of await schedule.catalog()) {
        if (task !== null && typeof task === 'object' && typeof task.id === 'string' && typeof task.title === 'string') {
          byId.set(task.id, task.title)
        }
      }
      return ids.map(id => byId.get(id)).filter(title => typeof title === 'string' && title.length > 0)
    } catch {
      return []
    }
  }

  async function readBots() {
    return listStoredBots(credentials)
  }

  async function loadSessionEvents(sessionId) {
    try {
      const live = sessions.get(sessionId)
      if (live !== undefined && live !== null) return await live.readEvents()
      const handle = await sessionPersistence.open(sessionId, 'read')
      if (handle === undefined || handle === null) throw new Error('session unavailable')
      try {
        const { events } = await handle.read()
        if (!Array.isArray(events)) throw new Error('invalid session read')
        return events
      } finally {
        await handle.close()
      }
    } catch {
      throw new AppError('session-unavailable', 409)
    }
  }

  async function sendToBots(bots, text) {
    const outcomes = await Promise.all(bots.map(async bot => {
      try {
        await sendTelegramText(bot.token, bot.chatId, text, { fetchImpl })
        return { ok: true }
      } catch (error) {
        if (error instanceof TelegramError) return { ok: false, name: bot.name, code: error.code, detail: error.detail }
        warn(logger, `unexpected Telegram send failure for bot "${bot.name}"`)
        return { ok: false, name: bot.name, code: 'internal' }
      }
    }))
    const failures = outcomes.filter(outcome => !outcome.ok).map(({ name, code, detail }) => ({ name, code, detail }))
    return { sent: outcomes.length - failures.length, total: bots.length, failures }
  }

  async function deliverTurn(session, entry, reason) {
    try {
      const bots = await readBots()
      if (bots.length === 0) return { sent: 0, total: 0, failures: [] }
      const titles = await titlesFor(entry.scheduleIds)
      const title = titles.length > 0 ? titles.join(' · ') : 'Automation task'
      const kind = typeof reason?.kind === 'string' ? reason.kind : 'completed'
      const report = await sendToBots(bots, composeTurnMessage(title, entry.lastText, kind))
      for (const failure of report.failures) warn(logger, `send to bot "${failure.name}" failed (${failure.code})`)
      return report
    } catch (error) {
      warn(logger, `scheduled result delivery failed (${error instanceof Error ? error.name : 'unknown'})`)
      return null
    }
  }

  return {
    async listBots() {
      return publicBots(await readBots())
    },

    async saveBot(input) {
      return publicBots(await saveStoredBot(credentials, input))
    },

    async deleteBot(id) {
      return publicBots(await deleteStoredBot(credentials, id))
    },

    async testBot(id) {
      const bot = await findStoredBot(credentials, id)
      try {
        await testTelegramBot(bot.token, bot.chatId, { fetchImpl })
        return { ok: true }
      } catch (error) {
        if (error instanceof TelegramError) throw new AppError('telegram-error', 502, error.detail ?? error.code)
        throw error
      }
    },

    async listTasks() {
      const items = await readCatalog()
      return items
        .filter(task => task !== null && typeof task === 'object' && typeof task.id === 'string')
        .map(task => ({
          id: task.id,
          title: typeof task.title === 'string' ? task.title : task.id,
          status: task.status,
          lastDeliveryAt: typeof task.lastDelivery?.deliveredAt === 'string' ? task.lastDelivery.deliveredAt : null,
        }))
    },

    async sendLatestResult(taskId) {
      const task = (await readCatalog()).find(item => item !== null && typeof item === 'object' && item.id === taskId)
      if (task === undefined) throw new AppError('task-not-found', 404)
      if (!task.lastDelivery) throw new AppError('no-delivery', 409)
      const bots = await readBots()
      if (bots.length === 0) throw new AppError('no-bots', 409)
      const delivery = task.lastDelivery
      if (typeof delivery.targetSessionId !== 'string' || typeof delivery.messageId !== 'string') {
        throw new AppError('no-delivery', 409)
      }
      const events = await loadSessionEvents(delivery.targetSessionId)
      const result = extractLatestResult(events, delivery.messageId)
      if (result === null) throw new AppError('no-result', 409)
      const title = typeof task.title === 'string' ? task.title : task.id
      return sendToBots(bots, composeTurnMessage(title, result, 'completed'))
    },

    /**
     * Observe one Session event. Returns a delivery promise only for a turn end.
     * @param {{ id: string }} session - source session.
     * @param {{ type: string, data?: Record<string, unknown> }} event - committed session event.
     * @returns {Promise<object | null> | undefined} delivery outcome when a turn ends.
     */
    observe(session, event) {
      if (event?.type === 'user/message') {
        const message = event.data
        if (message?.source?.kind !== 'schedule') return
        const ids = scheduleIdsFromReminder(messageText(message))
        if (ids.length === 0) return
        const entry = pending.get(session.id) ?? { scheduleIds: [], lastText: '' }
        for (const id of ids) {
          if (!entry.scheduleIds.includes(id)) entry.scheduleIds.push(id)
        }
        pending.set(session.id, entry)
        return
      }
      if (event?.type === 'assistant/message') {
        const entry = pending.get(session.id)
        if (entry === undefined) return
        const text = messageText(event.data?.message).trim()
        if (text.length > 0) entry.lastText = text
        return
      }
      if (event?.type === 'turn/end') {
        const entry = pending.get(session.id)
        if (entry === undefined) return
        pending.delete(session.id)
        return deliverTurn(session, entry, event.data?.reason)
      }
    },
  }
}
