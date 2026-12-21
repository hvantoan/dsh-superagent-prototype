import { describe, expect, it, vi } from 'vitest'
import { parseRoute, settingsRoute, SETTINGS_GROUPS } from '../src/client/route.ts'
import { attachGlobalSettingsRegistry, createSettingsRegistry, resolveSectionLabel } from '../src/client/settings-registry.ts'

describe('vtAgentsSettings registry', () => {
  it('registers, sorts by order then id, and disposes sections idempotently', () => {
    const registry = createSettingsRegistry()
    const notify = vi.fn()
    const unsub = registry.subscribe(notify)

    const disposeBrowser = registry.register({ id: 'browser', label: 'Local Browser', order: 20, render: () => null })
    const disposeVoice = registry.register({ id: 'voice', label: () => 'Voice Input', order: 10, render: () => null })
    const disposeAlpha = registry.register({ id: 'alpha', label: 'Alpha', order: 20, render: () => null })

    expect(registry.list().map(s => s.id)).toEqual(['voice', 'alpha', 'browser'])
    expect(resolveSectionLabel(registry.get('voice')!.label)).toBe('Voice Input')
    expect(notify).toHaveBeenCalledTimes(3)

    disposeBrowser()
    disposeBrowser() // idempotent
    expect(registry.list().map(s => s.id)).toEqual(['voice', 'alpha'])
    expect(notify).toHaveBeenCalledTimes(4)

    disposeVoice()
    disposeAlpha()
    unsub()
    expect(registry.list()).toEqual([])
  })

  it('rejects reserved core ids and invalid slugs', () => {
    const registry = createSettingsRegistry()
    for (const coreId of SETTINGS_GROUPS) {
      expect(() => registry.register({ id: coreId, label: coreId, render: () => null })).toThrow(/reserved/)
    }
    expect(() => registry.register({ id: 'Bad_Id', label: 'Bad', render: () => null })).toThrow(/Invalid/)
    expect(() => registry.register({ id: '', label: 'Empty', render: () => null })).toThrow(/Invalid/)
  })

  it('stores pending navigation before mount and emits live navigation after mount', () => {
    const selectPanel = vi.fn()
    const registry = createSettingsRegistry({ selectPanel })
    registry.register({ id: 'voice', label: 'Voice', render: () => null })

    expect(registry.open('unregistered')).toBe(false)
    expect(selectPanel).not.toHaveBeenCalled()

    expect(registry.open('voice')).toBe(true)
    expect(selectPanel).toHaveBeenCalledTimes(1)
    expect(registry.consumePendingNavigation()).toBe('voice')
    expect(registry.consumePendingNavigation()).toBeUndefined()

    const onNav = vi.fn()
    const unsub = registry.onNavigate(onNav)
    expect(registry.open('voice')).toBe(true)
    expect(onNav).toHaveBeenCalledWith('voice')
    expect(registry.consumePendingNavigation()).toBeUndefined()
    unsub()
  })

  it('parses registered plugin settings routes while preserving core fallback', () => {
    const registry = createSettingsRegistry()
    registry.register({ id: 'voice', label: 'Voice', render: () => null })
    registry.register({ id: 'browser', label: 'Browser', render: () => null })
    const detach = attachGlobalSettingsRegistry(registry)
    try {
      expect(parseRoute(settingsRoute('voice'))).toEqual({ page: 'settings', query: { group: 'voice' } })
      expect(parseRoute(settingsRoute('browser'))).toEqual({ page: 'settings', query: { group: 'browser' } })
      expect(parseRoute({ page: 'settings', query: { group: 'policy' } })).toEqual({ page: 'settings', query: { group: 'source' } })
      expect(parseRoute({ page: 'settings', query: { group: 'INVALID!' } })).toEqual({ page: 'settings', query: { group: 'source' } })
    } finally {
      detach()
    }
  })
})
