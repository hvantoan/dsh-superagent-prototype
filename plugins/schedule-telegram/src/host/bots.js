/** Bot configuration stored as one credential record; tokens never leave the Host. */
import { randomUUID } from 'node:crypto'

export const BOTS_KEY = 'schedule-telegram/bots'

const MAX_BOTS = 20
const TOKEN_PATTERN = /^\d{5,}:[A-Za-z0-9_-]{20,}$/
const CHAT_ID_PATTERN = /^(?:-?\d+|@[A-Za-z][A-Za-z0-9_]{3,})$/
const ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

/** An operation failure with a stable code for the Settings page. */
export class AppError extends Error {
  /**
   * @param {string} code - stable error code returned to the Client.
   * @param {number} status - HTTP status.
   * @param {string | undefined} detail - safe supplementary detail.
   */
  constructor(code, status = 400, detail) {
    super(code)
    this.name = 'AppError'
    this.code = code
    this.status = status
    this.detail = detail
  }
}

/**
 * Read the stored bots from one credential record.
 * @param {unknown} record - value from the credentials service.
 * @returns {Array<{ id: string, name: string, token: string, chatId: string }>}
 */
export function readBotRecord(record) {
  if (record === null || typeof record !== 'object' || record.kind !== 'grant') return []
  const payload = record.payload
  if (payload === null || typeof payload !== 'object' || payload.version !== 1 || !Array.isArray(payload.bots)) return []
  return payload.bots.filter(bot => (
    bot !== null && typeof bot === 'object'
    && typeof bot.id === 'string' && ID_PATTERN.test(bot.id)
    && typeof bot.name === 'string' && bot.name.length > 0
    && typeof bot.token === 'string' && bot.token.length > 0
    && typeof bot.chatId === 'string' && bot.chatId.length > 0
  )).map(bot => ({ id: bot.id, name: bot.name, token: bot.token, chatId: bot.chatId }))
}

/**
 * Shape bots for the Settings page, omitting tokens.
 * @param {readonly { id: string, name: string, chatId: string }[]} bots - stored bots.
 * @returns {Array<{ id: string, name: string, chatId: string }>}
 */
export function publicBots(bots) {
  return bots.map(({ id, name, chatId }) => ({ id, name, chatId }))
}

async function readStoredBots(credentials) {
  return readBotRecord(await credentials.readRecord(BOTS_KEY))
}

async function mutateStoredBots(credentials, mutate) {
  let next
  await credentials.modifyRecord(BOTS_KEY, async (current) => {
    next = mutate(readBotRecord(current))
    return { kind: 'grant', payload: { version: 1, bots: next } }
  })
  return next
}

/**
 * @param {string} inputId - requested bot id.
 * @returns {string} validated id.
 */
function validateId(inputId) {
  if (typeof inputId !== 'string' || !ID_PATTERN.test(inputId)) throw new AppError('bot-not-found', 404)
  return inputId
}

/**
 * Validate one create or update payload.
 * @param {Record<string, unknown>} input - request body.
 * @param {boolean} editing - whether an existing bot is updated.
 * @returns {{ id: string | null, name: string, token: string, chatId: string }}
 */
function validateInput(input, editing) {
  if (input === null || typeof input !== 'object' || Array.isArray(input)) throw new AppError('invalid-body', 400)
  const rawId = input.id
  if (editing && (typeof rawId !== 'string' || rawId.length === 0)) throw new AppError('bot-not-found', 404)
  if (rawId !== undefined && rawId !== null && rawId !== '' && typeof rawId !== 'string') throw new AppError('invalid-body', 400)
  const name = typeof input.name === 'string' ? input.name.trim() : ''
  if (name.length === 0 || name.length > 80) throw new AppError('name-invalid', 400)
  const chatId = typeof input.chatId === 'string' ? input.chatId.trim() : ''
  if (chatId.length === 0 || chatId.length > 64 || !CHAT_ID_PATTERN.test(chatId)) throw new AppError('chat-id-invalid', 400)
  if (input.token !== undefined && input.token !== null && typeof input.token !== 'string') throw new AppError('token-invalid', 400)
  const token = typeof input.token === 'string' ? input.token.trim() : ''
  if (token.length > 256 || (token.length > 0 && !TOKEN_PATTERN.test(token))) throw new AppError('token-invalid', 400)
  if (!editing && token.length === 0) throw new AppError('token-required', 400)
  return { id: editing ? rawId : null, name, token, chatId }
}

/**
 * @param {object} credentials - credential service.
 * @returns {Promise<Array<{ id: string, name: string, token: string, chatId: string }>>}
 */
export async function listStoredBots(credentials) {
  return readStoredBots(credentials)
}

/**
 * @param {object} credentials - credential service.
 * @param {string} id - bot id.
 * @returns {Promise<{ id: string, name: string, token: string, chatId: string }>}
 */
export async function findStoredBot(credentials, id) {
  const validated = validateId(id)
  const bot = (await readStoredBots(credentials)).find(item => item.id === validated)
  if (bot === undefined) throw new AppError('bot-not-found', 404)
  return bot
}

/**
 * Create or update one bot.
 * @param {object} credentials - credential service.
 * @param {Record<string, unknown>} input - request body.
 * @returns {Promise<Array<{ id: string, name: string, token: string, chatId: string }>>} updated bots.
 */
export async function saveStoredBot(credentials, input) {
  const editing = input !== null && typeof input === 'object' && typeof input.id === 'string' && input.id.length > 0
  const fields = validateInput(input, editing)
  return mutateStoredBots(credentials, bots => {
    if (fields.id !== null) {
      const id = validateId(fields.id)
      const index = bots.findIndex(bot => bot.id === id)
      if (index < 0) throw new AppError('bot-not-found', 404)
      const updated = bots.slice()
      updated[index] = {
        id,
        name: fields.name,
        chatId: fields.chatId,
        token: fields.token.length > 0 ? fields.token : bots[index].token,
      }
      return updated
    }
    if (bots.length >= MAX_BOTS) throw new AppError('too-many-bots', 409)
    return [...bots, { id: randomUUID(), name: fields.name, token: fields.token, chatId: fields.chatId }]
  })
}

/**
 * Remove one bot.
 * @param {object} credentials - credential service.
 * @param {string} id - bot id.
 * @returns {Promise<Array<{ id: string, name: string, token: string, chatId: string }>>} remaining bots.
 */
export async function deleteStoredBot(credentials, id) {
  const validated = validateId(id)
  return mutateStoredBots(credentials, bots => {
    if (!bots.some(bot => bot.id === validated)) throw new AppError('bot-not-found', 404)
    return bots.filter(bot => bot.id !== validated)
  })
}
