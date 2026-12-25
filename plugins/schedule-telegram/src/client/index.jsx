/** Browser entry: Settings -> Telegram section and its navigation icon. */
import { EN, NAMESPACE, VI } from './locales.js'
import { TelegramSettings } from './TelegramSettings.jsx'

export const inject = ['slots', 'locale']

function TelegramSectionIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M3.5 11 21 4.5 15.5 20.5 10.7 15.2Z" fill="currentColor" />
      <path d="M10.7 15.2 21 4.5 9.6 13Z" fill="currentColor" opacity="0.55" />
    </svg>
  )
}

export function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NAMESPACE, { en: EN, vi: VI }), 'schedule-telegram: locale')
  const t = ctx.locale.bind(NAMESPACE)

  ctx.effect(() => ctx.slots.inject('settings.section.icon', () =>
    ctx.slots.register({
      name: 'settings.section.icon',
      id: 'schedule-telegram',
    }, TelegramSectionIcon)), 'schedule-telegram: settings icon')

  ctx.effect(() => ctx.slots.inject('settings.section', () =>
    ctx.slots.register({
      name: 'settings.section',
      id: 'schedule-telegram',
      order: 35,
      label: () => t('nav'),
      locale: NAMESPACE,
    }, TelegramSettings)), 'schedule-telegram: settings section')
}
