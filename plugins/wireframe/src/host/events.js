// In-process SSE event bus for real-time wireframe project updates.

export const EVENT_TYPES = Object.freeze([
  'project_updated',
  'project_deleted',
  'screen_generating',
  'screen_ready',
])

const EVENT_TYPE_SET = new Set(EVENT_TYPES)

/**
 * Create a lightweight publish/subscribe event bus for wireframe mutations.
 *
 * Event payload shape:
 * `{ type, projectId, screenId?, focus?, updatedAt }`
 */
export function createEventBus() {
  const listeners = new Set()

  function subscribe(fn) {
    if (typeof fn !== 'function') {
      throw new TypeError('Event subscriber must be a function')
    }
    listeners.add(fn)
    return () => {
      listeners.delete(fn)
    }
  }

  function publish(event) {
    if (!event || typeof event !== 'object') {
      throw new TypeError('Event payload must be an object')
    }
    if (!EVENT_TYPE_SET.has(event.type)) {
      throw new Error(`Unknown wireframe event type: ${String(event.type)}`)
    }
    if (typeof event.projectId !== 'string' || !event.projectId) {
      throw new Error('Wireframe event requires a non-empty projectId')
    }

    const payload = {
      type: event.type,
      projectId: event.projectId,
      ...(typeof event.screenId === 'string' && event.screenId ? { screenId: event.screenId } : {}),
      ...(typeof event.focus === 'boolean' ? { focus: event.focus } : {}),
      updatedAt: typeof event.updatedAt === 'string' && event.updatedAt
        ? event.updatedAt
        : new Date().toISOString(),
    }

    for (const listener of [...listeners]) {
      try {
        listener(payload)
      } catch {
        // Isolate subscriber errors so one faulty stream cannot stall others.
      }
    }
    return payload
  }

  function size() {
    return listeners.size
  }

  function clear() {
    listeners.clear()
  }

  return { subscribe, publish, size, clear }
}
