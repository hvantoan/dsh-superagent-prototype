/**
 * Browser entry for `@local/dsh-context-voice-input`.
 * Mounts the compact mic trigger into `conversation.input.activity`, the mobile-first
 * voice dock into `conversation.input.dock` (order 30, below todo/queue), and registers
 * `VoiceSettings` inside `vt-agents -> Settings`.
 */
import cssText from './styles.css?raw'
import { EN, NAMESPACE, VI } from './locales.js'
import { createVoiceActivity } from './VoiceActivity.jsx'
import { createVoiceDock } from './VoiceDock.jsx'
import { VoiceSettings } from './VoiceSettings.jsx'

export const inject = ['slots', 'locale']

function ensureStyle() {
  if (typeof document === 'undefined') return
  const existing = document.getElementById('cvi-style')
  if (existing) {
    existing.textContent = cssText
    return
  }
  const style = document.createElement('style')
  style.id = 'cvi-style'
  style.textContent = cssText
  document.head.appendChild(style)
}

export function apply(ctx) {
  ensureStyle()
  ctx.effect(() => ctx.locale.register(NAMESPACE, { en: EN, vi: VI }), 'context-voice-input: locale')
  const t = ctx.locale.bind(NAMESPACE)

  const VoiceActivity = createVoiceActivity()
  const VoiceDock = createVoiceDock()

  ctx.effect(
    () => ctx.slots.inject('conversation.input.activity', () =>
      ctx.slots.register({ name: 'conversation.input.activity', locale: NAMESPACE }, VoiceActivity)),
    'context-voice-input: activity slot',
  )

  ctx.effect(
    () => ctx.slots.inject('conversation.input.dock', () =>
      ctx.slots.register({ name: 'conversation.input.dock', id: 'context-voice', order: 30, locale: NAMESPACE }, VoiceDock)),
    'context-voice-input: dock slot',
  )

  const registerIntoRegistry = (registry) => registry.register({
    id: 'voice',
    label: () => t('panel.label'),
    order: 10,
    render: () => <VoiceSettings t={t} />,
  })

  if (typeof ctx.inject === 'function') {
    ctx.inject(['vtAgentsSettings'], (scope) => {
      scope.effect(() => registerIntoRegistry(scope.vtAgentsSettings), 'context-voice-input: vt-agents settings')
    })
  } else if (globalThis.__vtAgentsSettings__) {
    ctx.effect(() => registerIntoRegistry(globalThis.__vtAgentsSettings__), 'context-voice-input: vt-agents settings')
  }
}
