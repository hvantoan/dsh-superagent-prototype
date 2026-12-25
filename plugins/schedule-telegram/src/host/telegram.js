/** Minimal Telegram Bot API client used for test messages and task results. */

const API_BASE = 'https://api.telegram.org'
const MESSAGE_LIMIT = 3900
const DEFAULT_TIMEOUT_MS = 15_000
const SAFE_MARKDOWN_LINK = /\[([^\]\n]+)\]\((https?:\/\/[^\s)"<]+)\)/g

/** A Telegram transport failure with a token-free message. */
export class TelegramError extends Error {
  /**
   * @param {string} code - stable failure code.
   * @param {string | undefined} detail - safe description from Telegram or the transport.
   */
  constructor(code, detail) {
    super(code)
    this.name = 'TelegramError'
    this.code = code
    this.detail = detail
  }
}

/**
 * Split text into Telegram-sized chunks without cutting a surrogate pair.
 * @param {unknown} input - message text.
 * @param {number} limit - maximum chunk length in UTF-16 code units.
 * @returns {string[]} non-empty chunks in order.
 */
export function splitTelegramText(input, limit = MESSAGE_LIMIT) {
  const text = String(input ?? '').replace(/\r\n/g, '\n').trim()
  if (text.length === 0) return []
  if (text.length <= limit) return [text]
  const chunks = []
  let rest = text
  while (rest.length > limit) {
    let cut = rest.lastIndexOf('\n', limit)
    if (cut < Math.floor(limit / 2)) cut = rest.lastIndexOf(' ', limit)
    if (cut < Math.floor(limit / 2)) cut = limit
    if (cut > 0 && rest.charCodeAt(cut - 1) >= 0xd800 && rest.charCodeAt(cut - 1) <= 0xdbff) cut -= 1
    if (cut <= 0) cut = limit
    const chunk = rest.slice(0, cut).trimEnd()
    if (chunk.length > 0) chunks.push(chunk)
    rest = rest.slice(cut).trimStart()
  }
  if (rest.length > 0) chunks.push(rest)
  return chunks
}

function mapTextNodes(html, transform) {
  return html.split(/(<[^>]+>)/g).map(part => part.startsWith('<') ? part : transform(part)).join('')
}

/**
 * Render changelog Markdown as Telegram-safe HTML.
 * Supports headings, bold, italic, and http(s) links; everything else is escaped.
 * @param {unknown} input - Markdown result.
 * @returns {string} HTML accepted by Telegram sendMessage with parse_mode HTML.
 */
export function markdownToTelegramHtml(input) {
  const text = String(input ?? '').replace(/\r\n/g, '\n')
  return text.split('\n').map(line => {
    let html = line
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
    html = html.replace(SAFE_MARKDOWN_LINK, '<a href="$2">$1</a>')
    html = mapTextNodes(html, part => part
      .replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>')
      .replace(/_([^_\n]+)_/g, '<i>$1</i>'))
    const heading = /^(#{1,6})\s+(.*)$/.exec(html)
    return heading === null ? html : `<b>${heading[2]}</b>`
  }).join('\n')
}

function visibleLength(html) {
  return html.replace(/<[^>]+>/g, '').length
}

function redact(value, token) {
  return typeof value === 'string' && value.length > 0 ? value.split(token).join('[redacted]') : undefined
}

async function callTelegram(token, method, payload, fetchImpl, timeoutMs) {
  const url = `${API_BASE}/bot${encodeURIComponent(token)}/${method}`
  let response
  try {
    response = await fetchImpl(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(timeoutMs),
    })
  } catch (error) {
    if (error instanceof Error && (error.name === 'TimeoutError' || error.name === 'AbortError')) {
      throw new TelegramError('timeout')
    }
    throw new TelegramError('network')
  }
  let result
  try {
    result = await response.json()
  } catch {
    throw new TelegramError('invalid-response', `HTTP ${String(response.status)}`)
  }
  if (!response.ok || result === null || typeof result !== 'object' || result.ok !== true) {
    const description = result !== null && typeof result === 'object' && typeof result.description === 'string'
      ? redact(result.description, token)
      : `HTTP ${String(response.status)}`
    throw new TelegramError('rejected', description)
  }
  return result.result
}

/**
 * Send one text result as one or more plain-text Telegram messages.
 * @param {string} token - bot token.
 * @param {string} chatId - target chat.
 * @param {string} text - message text.
 * @param {{ fetchImpl?: typeof fetch, timeoutMs?: number }} [options] - transport options.
 * @returns {Promise<number>} number of Telegram messages sent.
 */
export async function sendTelegramText(token, chatId, text, options = {}) {
  const fetchImpl = options.fetchImpl ?? globalThis.fetch
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS
  const raw = String(text ?? '').replace(/\r\n/g, '\n').trim()
  if (raw.length === 0) throw new TelegramError('empty-message')
  const html = markdownToTelegramHtml(raw)
  if (visibleLength(html) <= MESSAGE_LIMIT) {
    await callTelegram(token, 'sendMessage', {
      chat_id: chatId,
      text: html,
      parse_mode: 'HTML',
      link_preview_options: { is_disabled: true },
    }, fetchImpl, timeoutMs)
    return 1
  }
  const chunks = splitTelegramText(raw)
  if (chunks.length === 0) throw new TelegramError('empty-message')
  for (const chunk of chunks) {
    await callTelegram(token, 'sendMessage', {
      chat_id: chatId,
      text: chunk,
      link_preview_options: { is_disabled: true },
    }, fetchImpl, timeoutMs)
  }
  return chunks.length
}

/**
 * Verify a bot token and prove that it can post to the configured chat.
 * @param {string} token - bot token.
 * @param {string} chatId - target chat.
 * @param {{ fetchImpl?: typeof fetch, timeoutMs?: number }} [options] - transport options.
 * @returns {Promise<{ username: string | null }>} bot identity reported by getMe.
 */
export async function testTelegramBot(token, chatId, options = {}) {
  const fetchImpl = options.fetchImpl ?? globalThis.fetch
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS
  const me = await callTelegram(token, 'getMe', {}, fetchImpl, timeoutMs)
  await sendTelegramText(token, chatId, '✅ DeepSeek Harness · Telegram connection works.', { fetchImpl, timeoutMs })
  return { username: me !== null && typeof me === 'object' && typeof me.username === 'string' ? me.username : null }
}
