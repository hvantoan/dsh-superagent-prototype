/** Read schedule identity and completed turn text from Session events. */

function lineAfter(text, prefix) {
  const line = text.split('\n').find(item => item.startsWith(prefix))
  return line === undefined ? undefined : line.slice(prefix.length)
}

/**
 * Extract schedule ids from one delivered reminder message.
 * @param {string} text - reminder framing produced by the Host schedule plugin.
 * @returns {string[]} unique ids in delivery order.
 */
export function scheduleIdsFromReminder(text) {
  if (typeof text !== 'string') return []
  const ids = []
  if (text.startsWith('[SCHEDULE REMINDER]\n')) {
    const raw = lineAfter(text, 'schedule_id_json: ')
    if (raw !== undefined) {
      try {
        const id = JSON.parse(raw)
        if (typeof id === 'string' && id.length > 0) ids.push(id)
      } catch {
        // A malformed reminder is ignored instead of notifying the wrong task.
      }
    }
  } else if (text.startsWith('[SCHEDULE REMINDER BATCH]\n')) {
    const raw = lineAfter(text, 'reminders_json: ')
    if (raw !== undefined) {
      try {
        const batch = JSON.parse(raw)
        if (Array.isArray(batch)) {
          for (const item of batch) {
            if (item !== null && typeof item === 'object' && typeof item.schedule_id === 'string' && item.schedule_id.length > 0) {
              ids.push(item.schedule_id)
            }
          }
        }
      } catch {
        // See above: an unparsable batch belongs to no named task.
      }
    }
  }
  return [...new Set(ids)]
}

/**
 * Concatenate the text blocks of one model message.
 * @param {unknown} message - message with a content block array.
 * @returns {string} text, or an empty string for tool-only messages.
 */
export function messageText(message) {
  if (message === null || typeof message !== 'object') return ''
  const content = message.content
  if (typeof content === 'string') return content
  if (!Array.isArray(content)) return ''
  return content
    .filter(block => block !== null && typeof block === 'object' && block.type === 'text' && typeof block.text === 'string')
    .map(block => block.text)
    .join('\n')
}

/**
 * Find the final assistant text of the turn that consumed one scheduled delivery.
 * @param {readonly object[]} events - Session events in sequence order.
 * @param {string} messageId - delivered reminder's message id.
 * @returns {string | null} final text, or null until that turn has a recorded end.
 */
export function extractLatestResult(events, messageId) {
  if (!Array.isArray(events) || typeof messageId !== 'string') return null
  const start = events.findIndex(event => event?.type === 'user/message' && event.data?.id === messageId)
  if (start < 0) return null
  let end = -1
  for (let index = start + 1; index < events.length; index += 1) {
    if (events[index]?.type === 'turn/end') {
      end = index
      break
    }
  }
  if (end < 0) return null
  let result = ''
  for (let index = start + 1; index < end; index += 1) {
    const event = events[index]
    if (event?.type !== 'assistant/message') continue
    const text = messageText(event.data?.message).trim()
    if (text.length > 0) result = text
  }
  return result.length > 0 ? result : null
}
