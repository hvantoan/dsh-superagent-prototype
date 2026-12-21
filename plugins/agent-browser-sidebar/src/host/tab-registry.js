/**
 * Persistent tab-to-session registry for the single shared `agent-browser` backend.
 *
 * Maps live Chromium tabs (keyed by persistent CDP `targetId`, with `tabId`
 * fallback) to DSH `sessionId`s so one browser daemon + one shared profile can
 * serve every workspace/session without losing track of tab ownership.
 */
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'

const REGISTRY_VERSION = 1

export function defaultTabStatePath() {
  return join(process.env.DSH_HOME || join(homedir(), '.dsh'), 'agent-browser-sidebar', 'tab-sessions.json')
}

function emptyState() {
  return {
    version: REGISTRY_VERSION,
    tabs: [],
    activeTabBySession: {},
  }
}

function normalizeTabRecord(raw) {
  if (!raw || typeof raw !== 'object') return null
  const tabId = typeof raw.tabId === 'string' && raw.tabId.trim() ? raw.tabId.trim() : null
  const targetId = typeof raw.targetId === 'string' && raw.targetId.trim() ? raw.targetId.trim() : null
  if (!tabId && !targetId) return null
  const sessionId = typeof raw.sessionId === 'string' && raw.sessionId.trim() ? raw.sessionId.trim() : null
  return {
    ...(tabId ? { tabId } : {}),
    ...(targetId ? { targetId } : {}),
    sessionId,
    url: typeof raw.url === 'string' ? raw.url : '',
    title: typeof raw.title === 'string' ? raw.title : '',
    ...(typeof raw.label === 'string' && raw.label ? { label: raw.label } : {}),
    createdAt: typeof raw.createdAt === 'number' && Number.isFinite(raw.createdAt) ? raw.createdAt : Date.now(),
    lastActiveAt: typeof raw.lastActiveAt === 'number' && Number.isFinite(raw.lastActiveAt) ? raw.lastActiveAt : Date.now(),
  }
}

export function createTabRegistry({ statePath = defaultTabStatePath() } = {}) {
  let state = emptyState()
  let loaded = false
  let saveQueue = Promise.resolve()

  async function load() {
    if (loaded) return state
    loaded = true
    try {
      const raw = await readFile(statePath, 'utf8')
      const parsed = JSON.parse(raw)
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return state
      const tabs = Array.isArray(parsed.tabs) ? parsed.tabs.map(normalizeTabRecord).filter(Boolean) : []
      const activeTabBySession = {}
      if (parsed.activeTabBySession && typeof parsed.activeTabBySession === 'object' && !Array.isArray(parsed.activeTabBySession)) {
        for (const [sid, ref] of Object.entries(parsed.activeTabBySession)) {
          if (typeof sid === 'string' && sid && typeof ref === 'string' && ref) {
            activeTabBySession[sid] = ref
          }
        }
      }
      state = { version: REGISTRY_VERSION, tabs, activeTabBySession }
    } catch {
      state = emptyState()
    }
    return state
  }

  function scheduleSave() {
    const snapshot = JSON.stringify(state, null, 2)
    saveQueue = saveQueue.then(async () => {
      const dir = dirname(statePath)
      await mkdir(dir, { recursive: true })
      const tmpPath = join(dir, `.tab-sessions.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2)}.tmp`)
      await writeFile(tmpPath, snapshot, { encoding: 'utf8', mode: 0o600 })
      await rename(tmpPath, statePath)
    }).catch(() => {
      // Best effort persistence; keep in-memory state consistent.
    })
    return saveQueue
  }

  function findIndexByLiveTab(live) {
    if (live.targetId) {
      const byTarget = state.tabs.findIndex((item) => item.targetId === live.targetId)
      if (byTarget !== -1) return byTarget
    }
    if (live.tabId) {
      return state.tabs.findIndex((item) => item.tabId === live.tabId)
    }
    return -1
  }

  function tabKey(tab) {
    return tab.targetId || tab.tabId
  }

  function matchesRef(item, ref) {
    return Boolean(ref) && (item.targetId === ref || item.tabId === ref || (item.label && item.label === ref))
  }

  async function reconcile(liveTabs, fallbackSessionId = null) {
    await load()
    const now = Date.now()
    const nextTabs = []
    const usedOld = new Set()
    let changed = false

    for (const live of liveTabs) {
      if (!live || typeof live.tabId !== 'string') continue
      const idx = findIndexByLiveTab(live)
      const prev = idx !== -1 && !usedOld.has(idx) ? state.tabs[idx] : null
      if (prev) usedOld.add(idx)

      const sessionId = prev?.sessionId || fallbackSessionId || null
      const record = {
        tabId: live.tabId,
        ...(live.targetId ? { targetId: live.targetId } : (prev?.targetId ? { targetId: prev.targetId } : {})),
        sessionId,
        url: typeof live.url === 'string' ? live.url : (prev?.url || ''),
        title: typeof live.title === 'string' ? live.title : (prev?.title || ''),
        ...(typeof live.label === 'string' && live.label ? { label: live.label } : {}),
        createdAt: prev?.createdAt ?? now,
        lastActiveAt: live.active ? now : (prev?.lastActiveAt ?? now),
      }
      if (
        !prev
        || prev.tabId !== record.tabId
        || prev.targetId !== record.targetId
        || prev.sessionId !== record.sessionId
        || prev.url !== record.url
        || prev.title !== record.title
        || prev.label !== record.label
      ) {
        changed = true
      }
      nextTabs.push(record)
    }

    if (nextTabs.length !== state.tabs.length) changed = true
    state.tabs = nextTabs

    // Keep activeTabBySession pointing at live tabs (preferring targetId).
    const nextActive = {}
    for (const [sid, ref] of Object.entries(state.activeTabBySession)) {
      const match = state.tabs.find((item) => item.sessionId === sid && matchesRef(item, ref))
        || state.tabs.find((item) => item.sessionId === sid)
      if (match) {
        nextActive[sid] = tabKey(match)
        if (nextActive[sid] !== ref) changed = true
      } else {
        changed = true
      }
    }
    state.activeTabBySession = nextActive

    if (changed) await scheduleSave()
    return state.tabs
  }

  async function bindTab(live, sessionId, { makeActive = true } = {}) {
    await load()
    const now = Date.now()
    const idx = findIndexByLiveTab(live)
    const prev = idx !== -1 ? state.tabs[idx] : null
    const record = {
      tabId: live.tabId,
      ...(live.targetId ? { targetId: live.targetId } : (prev?.targetId ? { targetId: prev.targetId } : {})),
      sessionId: sessionId || prev?.sessionId || null,
      url: typeof live.url === 'string' ? live.url : (prev?.url || ''),
      title: typeof live.title === 'string' ? live.title : (prev?.title || ''),
      ...(typeof live.label === 'string' && live.label ? { label: live.label } : {}),
      createdAt: prev?.createdAt ?? now,
      lastActiveAt: now,
    }
    if (idx !== -1) state.tabs[idx] = record
    else state.tabs.push(record)

    if (makeActive && record.sessionId) {
      state.activeTabBySession[record.sessionId] = tabKey(record)
    }
    await scheduleSave()
    return record
  }

  async function setActiveForSession(sessionId, ref) {
    await load()
    if (!sessionId || !ref) return null
    const match = state.tabs.find((item) => matchesRef(item, ref))
    if (!match) {
      state.activeTabBySession[sessionId] = ref
      await scheduleSave()
      return null
    }
    match.lastActiveAt = Date.now()
    state.activeTabBySession[sessionId] = tabKey(match)
    await scheduleSave()
    return match
  }

  async function getActiveForSession(sessionId, liveTabs = null) {
    await load()
    const list = Array.isArray(liveTabs) ? liveTabs : state.tabs
    const remembered = state.activeTabBySession[sessionId]
    if (remembered) {
      const exact = state.tabs.find((item) => item.sessionId === sessionId && matchesRef(item, remembered))
      if (exact) {
        const live = list.find((item) => (exact.targetId && item.targetId === exact.targetId) || item.tabId === exact.tabId)
        if (live) return { ...exact, ...live, sessionId }
      }
    }
    const owned = state.tabs
      .filter((item) => item.sessionId === sessionId)
      .sort((a, b) => (b.lastActiveAt || 0) - (a.lastActiveAt || 0))
    for (const candidate of owned) {
      const live = list.find((item) => (candidate.targetId && item.targetId === candidate.targetId) || item.tabId === candidate.tabId)
      if (live) return { ...candidate, ...live, sessionId }
    }
    return null
  }

  async function getSessionTabs(sessionId, liveTabs = null) {
    await load()
    const owned = state.tabs.filter((item) => item.sessionId === sessionId)
    if (!Array.isArray(liveTabs)) return owned
    return owned
      .map((rec) => {
        const live = liveTabs.find((item) => (rec.targetId && item.targetId === rec.targetId) || item.tabId === rec.tabId)
        return live ? { ...rec, ...live, sessionId } : null
      })
      .filter(Boolean)
  }

  async function removeTab(ref) {
    await load()
    const idx = state.tabs.findIndex((item) => matchesRef(item, ref))
    if (idx === -1) return null
    const [removed] = state.tabs.splice(idx, 1)
    if (removed.sessionId && matchesRef(removed, state.activeTabBySession[removed.sessionId])) {
      const next = state.tabs
        .filter((item) => item.sessionId === removed.sessionId)
        .sort((a, b) => (b.lastActiveAt || 0) - (a.lastActiveAt || 0))[0]
      if (next) state.activeTabBySession[removed.sessionId] = tabKey(next)
      else delete state.activeTabBySession[removed.sessionId]
    }
    await scheduleSave()
    return removed
  }

  async function clearSession(sessionId) {
    await load()
    const before = state.tabs.length
    state.tabs = state.tabs.filter((item) => item.sessionId !== sessionId)
    const hadActive = sessionId in state.activeTabBySession
    delete state.activeTabBySession[sessionId]
    if (before !== state.tabs.length || hadActive) await scheduleSave()
  }

  async function enrichTabs(liveTabs, currentSessionId) {
    await reconcile(liveTabs, null)
    const byTarget = new Map()
    const byTabId = new Map()
    for (const rec of state.tabs) {
      if (rec.targetId) byTarget.set(rec.targetId, rec)
      if (rec.tabId) byTabId.set(rec.tabId, rec)
    }
    return liveTabs
      .filter((item) => item && typeof item.tabId === 'string')
      .map((item) => {
        const rec = (item.targetId && byTarget.get(item.targetId)) || byTabId.get(item.tabId)
        const sessionId = rec?.sessionId || null
        return {
          tabId: item.tabId,
          ...(item.targetId ? { targetId: item.targetId } : {}),
          active: Boolean(item.active),
          title: typeof item.title === 'string' ? item.title : '',
          url: typeof item.url === 'string' ? item.url : '',
          ...(typeof item.label === 'string' && item.label ? { label: item.label } : {}),
          sessionId,
          isCurrentSession: Boolean(currentSessionId && sessionId === currentSessionId),
        }
      })
  }

  async function flush() {
    await saveQueue
  }

  async function getSnapshot() {
    await load()
    return {
      version: state.version,
      tabs: state.tabs.map((item) => ({ ...item })),
      activeTabBySession: { ...state.activeTabBySession },
    }
  }

  return {
    statePath,
    load,
    reconcile,
    bindTab,
    setActiveForSession,
    getActiveForSession,
    getSessionTabs,
    removeTab,
    clearSession,
    enrichTabs,
    flush,
    getSnapshot,
  }
}
