/**
 * Extensible client-side Settings registry (`ctx.vtAgentsSettings`).
 *
 * Plugins register Settings tabs without modifying `vt-agents` core, and can
 * jump directly to their tab via `open(sectionId)`. Also mirrored onto
 * `globalThis.__vtAgentsSettings__` so sibling local plugins can connect
 * regardless of mount order or Cordis scope boundaries.
 */
import type { ReactNode } from 'react'

export const CORE_SETTINGS_IDS = ['source', 'eval', 'execution', 'prompts', 'deployment'] as const
export const PLUGIN_SECTION_ID_RE = /^[a-z0-9][a-z0-9-]{0,63}$/
const GLOBAL_KEY = '__vtAgentsSettings__'

export interface PluginSettingsSection {
  readonly id: string
  readonly label: string | (() => string)
  readonly order?: number
  readonly render: () => ReactNode
}

export interface VtAgentsSettingsRegistry {
  register(section: PluginSettingsSection): () => void
  open(sectionId: string): boolean
  list(): readonly PluginSettingsSection[]
  get(sectionId: string): PluginSettingsSection | undefined
  subscribe(listener: () => void): () => void
  onNavigate(listener: (sectionId: string) => void): () => void
  consumePendingNavigation(): string | undefined
}

const RESERVED_IDS = new Set<string>(CORE_SETTINGS_IDS)

/** Resolve a section label whether supplied as a string or lazy locale resolver. */
export function resolveSectionLabel(label: string | (() => string)): string {
  return typeof label === 'function' ? label() : label
}

/** Create an isolated settings registry bound to an optional host panel opener. */
export function createSettingsRegistry(options: { selectPanel?: () => void } = {}): VtAgentsSettingsRegistry & { dispose(): void } {
  const sections = new Map<string, PluginSettingsSection>()
  const subscribers = new Set<() => void>()
  const navListeners = new Set<(sectionId: string) => void>()
  let snapshot: readonly PluginSettingsSection[] = []
  let pendingNavigation: string | undefined

  const rebuildSnapshot = () => {
    snapshot = [...sections.values()].sort((a, b) => {
      const orderDiff = (a.order ?? 100) - (b.order ?? 100)
      return orderDiff !== 0 ? orderDiff : a.id.localeCompare(b.id)
    })
  }

  const notify = () => {
    for (const listener of subscribers) {
      try {
        listener()
      } catch {
        // Isolate failing UI subscribers so registry updates remain consistent.
      }
    }
  }

  return {
    register(section: PluginSettingsSection): () => void {
      if (!section || typeof section.id !== 'string' || !PLUGIN_SECTION_ID_RE.test(section.id)) {
        throw new Error(`Invalid plugin settings section id "${String(section?.id)}"`)
      }
      if (RESERVED_IDS.has(section.id)) {
        throw new Error(`Plugin settings section id "${section.id}" is reserved by vt-agents core`)
      }
      if (typeof section.label !== 'string' && typeof section.label !== 'function') {
        throw new Error(`Plugin settings section "${section.id}" must provide a string or function label`)
      }
      if (typeof section.render !== 'function') {
        throw new Error(`Plugin settings section "${section.id}" must provide a render function`)
      }
      const entry: PluginSettingsSection = { ...section }
      sections.set(entry.id, entry)
      rebuildSnapshot()
      notify()
      let disposed = false
      return () => {
        if (disposed) return
        disposed = true
        // Only remove if this registration is still the active entry for that id.
        if (sections.get(entry.id) === entry) {
          sections.delete(entry.id)
          rebuildSnapshot()
          notify()
        }
      }
    },

    open(sectionId: string): boolean {
      if (typeof sectionId !== 'string' || !PLUGIN_SECTION_ID_RE.test(sectionId)) return false
      if (!RESERVED_IDS.has(sectionId) && !sections.has(sectionId)) return false
      if (navListeners.size > 0) {
        pendingNavigation = undefined
        for (const listener of navListeners) {
          try {
            listener(sectionId)
          } catch {
            // Do not prevent panel selection if a listener throws.
          }
        }
      } else {
        pendingNavigation = sectionId
      }
      options.selectPanel?.()
      return true
    },

    list(): readonly PluginSettingsSection[] {
      return snapshot
    },

    get(sectionId: string): PluginSettingsSection | undefined {
      return sections.get(sectionId)
    },

    subscribe(listener: () => void): () => void {
      subscribers.add(listener)
      return () => { subscribers.delete(listener) }
    },

    onNavigate(listener: (sectionId: string) => void): () => void {
      navListeners.add(listener)
      return () => { navListeners.delete(listener) }
    },

    consumePendingNavigation(): string | undefined {
      const next = pendingNavigation
      pendingNavigation = undefined
      return next
    },

    dispose(): void {
      sections.clear()
      snapshot = []
      subscribers.clear()
      navListeners.clear()
      pendingNavigation = undefined
    },
  }
}

/** Expose the active registry on `globalThis` for sibling local plugins and return a cleanup disposer. */
export function attachGlobalSettingsRegistry(registry: VtAgentsSettingsRegistry): () => void {
  const host = globalThis as Record<string, unknown>
  host[GLOBAL_KEY] = registry
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(new CustomEvent('dsh:vt-agents-settings-ready'))
  }
  return () => {
    if (host[GLOBAL_KEY] === registry) delete host[GLOBAL_KEY]
  }
}
