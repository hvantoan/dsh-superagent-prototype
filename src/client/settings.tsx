/** Settings tab shell routing between core groups, Prompts, Deployment, and plugin-registered sections. */
import { Component, useSyncExternalStore, type ReactNode } from 'react'
import type { StateView } from './api.ts'
import { DeploymentPage, type DeploymentForm } from './deployment.tsx'
import { EvalSettings } from './eval.tsx'
import { ExecutionSettings, type DirectoryPickerHost } from './execution.tsx'
import { PromptsPage } from './prompts.tsx'
import { usePanel } from './provider.tsx'
import { SETTINGS_GROUPS, settingsRoute, type CoreSettingsGroup, type SettingsGroup } from './route.ts'
import { resolveSectionLabel, type PluginSettingsSection, type VtAgentsSettingsRegistry } from './settings-registry.ts'
import { SettingsProvider } from './settings-kit.tsx'
import { SourceSettings } from './source.tsx'

const STAGE_GROUPS: readonly SettingsGroup[] = ['source', 'eval', 'execution']
const EMPTY_SECTIONS: readonly PluginSettingsSection[] = []

function isCoreGroup(value: SettingsGroup): value is CoreSettingsGroup {
  return (SETTINGS_GROUPS as readonly string[]).includes(value)
}

/** Error boundary isolating crashes in plugin-registered settings tabs from the rest of the panel. */
class PluginSettingsBoundary extends Component<{ children: ReactNode }, { error: Error | undefined }> {
  override state: { error: Error | undefined } = { error: undefined }
  static getDerivedStateFromError(error: Error): { error: Error } {
    return { error }
  }
  override render(): ReactNode {
    if (this.state.error) {
      return <p className="dt-error" role="alert">{this.state.error.message}</p>
    }
    return this.props.children
  }
}

export function SettingsPage({ group, query, state, deploymentForm, settingsRegistry, directoryPicker }: {
  group: SettingsGroup
  query: { source?: string; version?: string }
  state: StateView
  deploymentForm: DeploymentForm
  settingsRegistry?: VtAgentsSettingsRegistry
  directoryPicker?: DirectoryPickerHost
}) {
  const { t, navigate } = usePanel()
  const pluginSections = useSyncExternalStore(
    settingsRegistry ? settingsRegistry.subscribe : () => () => {},
    settingsRegistry ? settingsRegistry.list : () => EMPTY_SECTIONS,
    () => EMPTY_SECTIONS,
  )
  const activePlugin = !isCoreGroup(group) ? pluginSections.find(section => section.id === group) : undefined
  const activeGroup: SettingsGroup = activePlugin ? activePlugin.id : isCoreGroup(group) ? group : 'source'
  const heading = activePlugin ? resolveSectionLabel(activePlugin.label) : t(`settingsGroup.${activeGroup as CoreSettingsGroup}`)

  const content = (() => {
    if (activePlugin) return <PluginSettingsBoundary key={activePlugin.id}>{activePlugin.render()}</PluginSettingsBoundary>
    switch (activeGroup as CoreSettingsGroup) {
      case 'source': return <SettingsProvider><SourceSettings {...query.source ? { focus: query.source } : {}} /></SettingsProvider>
      case 'eval': return <SettingsProvider><EvalSettings version={query.version} /></SettingsProvider>
      case 'execution': return <SettingsProvider><ExecutionSettings {...directoryPicker ? { directoryPicker } : {}} /></SettingsProvider>
      case 'prompts': return <PromptsPage />
      case 'deployment': return <DeploymentPage setup={state.setup} form={deploymentForm} />
    }
  })()

  return <div className="dt-settings">
    <nav className="dt-settings-nav" aria-label={t('tab.settings')}>
      {SETTINGS_GROUPS.map(value => <button key={value} type="button" className="dt-settings-link" data-stage={STAGE_GROUPS.includes(value)
        || undefined}
        aria-current={value === activeGroup ? 'page' : undefined} onClick={() => navigate(settingsRoute(value),
          true)}>{t(`settingsGroup.${value}`)}</button>)}
      {pluginSections.length > 0 && <>
        <div className="dt-settings-divider" role="separator" aria-hidden="true" />
        <div className="dt-settings-subhead">{t('settingsGroup.plugins')}</div>
        {pluginSections.map(section => <button key={section.id} type="button" className="dt-settings-link"
          aria-current={section.id === activeGroup ? 'page' : undefined}
          onClick={() => navigate(settingsRoute(section.id), true)}>{resolveSectionLabel(section.label)}</button>)}
      </>}
    </nav>
    <div className="dt-settings-body">
      <h2 className="dt-settings-title">{heading}</h2>
      {content}
    </div>
  </div>
}
