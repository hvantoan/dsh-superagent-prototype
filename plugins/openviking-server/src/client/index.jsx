/** Browser entry: registers the OpenViking settings tab inside `vt-agents -> Settings`. */
import { EN, NAMESPACE, VI } from './locales.js'
import { OpenVikingSettings } from './OpenVikingSettings.jsx'

export const inject = ['locale']

export function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NAMESPACE, { en: EN, vi: VI }), 'openviking-server: locale')
  const t = ctx.locale.bind(NAMESPACE)

  const registerIntoRegistry = (registry) => registry.register({
    id: 'openviking-server',
    label: () => t('panel.label'),
    order: 30,
    render: () => <OpenVikingSettings t={t} />,
  })

  if (typeof ctx.inject === 'function') {
    ctx.inject(['vtAgentsSettings'], (scope) => {
      scope.effect(() => registerIntoRegistry(scope.vtAgentsSettings), 'openviking-server: vt-agents settings')
    })
  } else if (globalThis.__vtAgentsSettings__) {
    ctx.effect(() => registerIntoRegistry(globalThis.__vtAgentsSettings__), 'openviking-server: vt-agents settings')
  }
}
