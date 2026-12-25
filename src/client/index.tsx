/** Browser plugin entry point registering the sidebar icon, main management panel, and Plugin Manager config view. */
import { useCallback, useEffect, useMemo, useRef } from 'react'
import type { Context } from '@deepseek-ai/cordis'
import type { MainPanelId } from '@deepseek-ai/dsh-client-ui-layout/client'
import type { SidebarPanelIconOwnerProps } from '@deepseek-ai/dsh-client-ui-sidebar/client'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-ui-workspace/client'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import type { PluginConfigViewProps } from '@deepseek-ai/dsh-client-ui-plugin-manager/client'
import type { PropsRenderFactories } from '@deepseek-ai/dsh-client-ui-slots/client'
import type { ISessions } from '@deepseek-ai/dsh-api-session-controller/client'
import type { SessionId } from '@deepseek-ai/dsh-session/types'
import { openKnownSession, SessionNavigationError } from '../navigation.ts'
import { AGENT_PRESET_NS, agentPresetVi } from './agent-preset-locale.ts'
import { App } from './app.tsx'
import { PluginConfig, usePageForm } from './deployment.tsx'
import type { DirectoryPickerHost } from './execution.tsx'
import { en, vi } from './locales.ts'
import { attachGlobalSettingsRegistry, createSettingsRegistry, type VtAgentsSettingsRegistry } from './settings-registry.ts'
import type { T } from './text.ts'

declare module '@deepseek-ai/cordis' {
  interface Context {
    vtAgentsSettings: VtAgentsSettingsRegistry
  }
}

type ClientContext = Context & { sessions: ISessions }
const NS = 'vtAgents'
const PANEL_ID = 'vt-agents' as MainPanelId
const ENTRY = 'vt-agents'

function HammerIcon({ size }: SidebarPanelIconOwnerProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M6 3.5h9l3.5 1.75v2.5L15 9.5H6a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z" /><path d="M10 9.5v10.25a1.75 1.75 0 0 0 3.5 0V9.5" /><path d="M10 15.5h3.5" />
  </svg>
}

/** Mounted panel wrapper; cancels any pending Session navigation when a new one starts or the panel unmounts. */
function Mounted({ ctx, t, settingsRegistry, renderFactorySlot }: {
  ctx: ClientContext; t: T; settingsRegistry: VtAgentsSettingsRegistry
} & PropsRenderFactories) {
  const pending = useRef<AbortController | undefined>(undefined)
  useEffect(() => () => { pending.current?.abort() }, [])
  const openSession = useCallback(async (id: string) => {
    pending.current?.abort()
    const request = new AbortController(); pending.current = request
    try {
      await openKnownSession(ctx.sessions, id as SessionId, target => { ctx.uiWorkspace.openSession(target) }, request.signal)
    } catch (error) {
      if (error instanceof SessionNavigationError) throw new Error(t(error.code === 'not-ready' ? 'sessionListNotReady' : 'sessionNotListed'))
      throw error
    }
  }, [ctx, t])
  const form = usePageForm(ctx.get('configForms')?.get<Record<string, unknown>>(ENTRY))
  const directoryPicker = useMemo<DirectoryPickerHost>(() => ({
    render: renderFactorySlot,
    listDirectory: (path, signal) => ctx.uiWorkspace.listDirectory(path, signal),
    createDirectory: (path, name) => ctx.uiWorkspace.createDirectory(path, name),
  }), [ctx, renderFactorySlot])
  return <App t={t} openSession={openSession} deploymentForm={form} settingsRegistry={settingsRegistry}
    directoryPicker={directoryPicker} />
}

export const inject = ['slots', 'locale', 'sessions', 'uiWorkspace']
/** Registers the panel, sidebar icon, settings registry, and Plugin Manager config view; `configForms` and `layout` are optional. */
export function apply(ctx: ClientContext): void {
  const hasVi = () => ctx.locale.getLocale?.().locales.some(item => item.id.toLowerCase() === 'vi')
  if (typeof ctx.locale.addLanguage === 'function' && !hasVi()) {
    ctx.effect(() => ctx.locale.addLanguage({ id: 'vi', label: 'Tiếng Việt', fallback: 'en' }), 'vt-agents: vi language')
  }
  ctx.effect(() => {
    const offVi = ctx.locale.register(NS, 'vi', vi)
    const offEn = ctx.locale.register(NS, 'en', en)
    let offAgentPreset: (() => void) | undefined
    try {
      offAgentPreset = ctx.locale.register(AGENT_PRESET_NS, 'vi', agentPresetVi)
    } catch {
      // Ignore if another plugin already registered Vietnamese for settings.agentPreset.
    }
    return () => { offAgentPreset?.(); offVi(); offEn() }
  }, 'vt-agents: dictionaries')
  const localeForm = ctx.get('configForms')?.get<{ preference?: string }>('locale')
  if (localeForm && typeof ctx.locale.setLocale === 'function') {
    let settled = false
    const ensureDefaultLocale = () => {
      if (settled) return
      const snap = localeForm.getSnapshot()
      if (snap.status === 'loading') return
      settled = true
      const pref = snap.value?.preference?.toLowerCase()
      if (!pref || pref === 'zh' || pref.startsWith('zh-')) {
        ctx.locale.setLocale('vi')
      }
    }
    ctx.effect(() => {
      const off = localeForm.subscribe(ensureDefaultLocale)
      ensureDefaultLocale()
      return off
    }, 'vt-agents: default vi locale')
  }
  const settingsRegistry = createSettingsRegistry({
    selectPanel: () => {
      try {
        ctx.get('layout')?.selectPanel(PANEL_ID)
      } catch {
        // Ignore when layout service is absent or panel is not yet mounted.
      }
    },
  })
  ctx.effect(() => {
    const detachGlobal = attachGlobalSettingsRegistry(settingsRegistry)
    const provideHost = ctx as Context & {
      provide?: (name: string, value: unknown) => (() => void) | void
      set?: (name: string, value: unknown) => void
    }
    const disposeProvided = typeof provideHost.provide === 'function'
      ? provideHost.provide('vtAgentsSettings', settingsRegistry)
      : undefined
    return () => {
      if (typeof disposeProvided === 'function') disposeProvided()
      detachGlobal()
      settingsRegistry.dispose()
    }
  }, 'vt-agents: settings registry')
  const t = ctx.locale.bind(NS)
  ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: PANEL_ID, locale: NS, inject: () => ({}) },
    (props: { t: T } & PropsRenderFactories) => <Mounted ctx={ctx} t={props.t} settingsRegistry={settingsRegistry}
      renderFactorySlot={props.renderFactorySlot} />))
  ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({ name: 'sidebar.panellist', id: PANEL_ID, order: 10, label: () => t('panel'), locale: NS }, HammerIcon))
  ctx.slots.inject('plugins.row.config', () => ctx.slots.register({ name: 'plugins.row.config', key: `${ENTRY}#${ENTRY}`, locale: NS },
    (props: PluginConfigViewProps & { t: T }) => <PluginConfig t={props.t} view={props.view} form={props.form} />))
}
