/**
 * REST + SSE client helpers for the vt-wireframe host API.
 */

const BASE = '/wireframe/api'

async function request(path, options = {}) {
  const response = await fetch(`${BASE}${path}`, {
    cache: 'no-store',
    ...options,
    headers: {
      ...(options.body ? { 'content-type': 'application/json' } : {}),
      ...(options.headers || {}),
    },
  })
  const text = await response.text()
  let payload = null
  if (text) {
    try {
      payload = JSON.parse(text)
    } catch {
      payload = { error: text }
    }
  }
  if (!response.ok) {
    const message = payload?.error || payload?.message || `HTTP ${response.status}`
    throw new Error(message)
  }
  return payload
}

export async function listProjects() {
  const data = await request('/projects')
  return Array.isArray(data?.projects) ? data.projects : []
}

export async function createProject({ name, id }) {
  const body = id ? { name, id } : { name }
  const data = await request('/projects', {
    method: 'POST',
    body: JSON.stringify(body),
  })
  return data?.project || data
}

export async function getProject(id) {
  const data = await request(`/projects/${encodeURIComponent(id)}`)
  return data?.project || data
}

export async function saveProject(project) {
  const data = await request(`/projects/${encodeURIComponent(project.id)}`, {
    method: 'PUT',
    body: JSON.stringify(project),
  })
  return data?.project || data
}

export async function deleteProject(id) {
  return request(`/projects/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
}

export async function autoArrangeProjectApi(id) {
  const data = await request(`/projects/${encodeURIComponent(id)}/auto-arrange`, {
    method: 'POST',
  })
  return data?.project || data
}

export function getExportUrl(id, { screenId, download = true } = {}) {
  const params = new URLSearchParams()
  if (screenId) params.set('screen', screenId)
  if (download) params.set('download', '1')
  const qs = params.toString()
  return `${BASE}/projects/${encodeURIComponent(id)}/export${qs ? `?${qs}` : ''}`
}

export function getPreviewUrl(id, { screenId, nonce } = {}) {
  const params = new URLSearchParams()
  if (screenId) params.set('screen', screenId)
  if (nonce) params.set('nonce', nonce)
  const qs = params.toString()
  return `${BASE}/projects/${encodeURIComponent(id)}/preview${qs ? `?${qs}` : ''}`
}

const SSE_EVENT_TYPES = [
  'project_updated',
  'project_deleted',
  'screen_generating',
  'screen_ready',
]

export function subscribeEvents(onEvent, onStatus) {
  if (typeof EventSource === 'undefined') return () => {}
  let source = null
  let closed = false

  const handleMessage = (event) => {
    if (!event?.data) return
    try {
      const parsed = JSON.parse(event.data)
      if (parsed && typeof parsed === 'object') onEvent(parsed)
    } catch {
      // Ignore malformed SSE heartbeats or non-JSON frames.
    }
  }

  try {
    source = new EventSource(`${BASE}/events`)
    source.onopen = () => {
      onStatus?.('open')
    }
    source.onerror = () => {
      if (!closed) onStatus?.('error')
    }
    source.onmessage = handleMessage
    for (const type of SSE_EVENT_TYPES) {
      source.addEventListener(type, handleMessage)
    }
  } catch {
    onStatus?.('error')
  }

  return () => {
    closed = true
    try {
      if (source) {
        for (const type of SSE_EVENT_TYPES) {
          source.removeEventListener(type, handleMessage)
        }
        source.close()
      }
    } catch {
      // Ignore close errors.
    }
  }
}
