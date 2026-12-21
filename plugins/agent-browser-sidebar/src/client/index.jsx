/**
 * Browser entry for `@local/dsh-agent-browser-sidebar`.
 * Registers the right-sidebar Local web tab, pending URL poller, and the
 * `Local Browser` Settings section inside `vt-agents -> Settings`.
 */
import cssText from './styles.css?raw'
import { EN, NAMESPACE, VI } from './locales.js'
import { BrowserPane } from './BrowserPane.jsx'
import { BrowserSettings } from './BrowserSettings.jsx'
import { CanvasIcon } from './canvas-icons.jsx'

const PACKAGE_ID = '@local/dsh-agent-browser-sidebar'
const KIND = 'agent-browser'
const API = '/agent-browser-sidebar/api'
const PENDING = '/agent-browser-sidebar/pending'
const CONTENT_ID = 'sidebar://agent-browser'

export const inject = ['slots', 'locale', 'sidebarRight', 'sidebarRightTabs']

function ensureStyle() {
  if (typeof document === 'undefined') return
  const existing = document.getElementById('abs-style')
  if (existing) {
    existing.textContent = cssText
    return
  }
  const style = document.createElement('style')
  style.id = 'abs-style'
  style.textContent = cssText
  document.head.appendChild(style)
}

function getRegistry(ctx) {
  const fromCtx = typeof ctx.get === 'function' ? ctx.get('vtAgentsSettings') : ctx.vtAgentsSettings
  return fromCtx || globalThis.__vtAgentsSettings__
}

function GuideIcon(props) {
  const size = typeof props?.size === 'number' ? props.size : 16
  return <CanvasIcon name="globe" size={size} />
}

export function apply(ctx) {
  ensureStyle()
  const t = ctx.locale.bind(NAMESPACE)
  ctx.effect(() => ctx.locale.register(NAMESPACE, { en: EN, vi: VI }), 'agent-browser-sidebar: copy')

  ctx.effect(() => ctx.sidebarRightTabs.register({
    id: PACKAGE_ID,
    kind: KIND,
    multiple: false,
    title: () => t('type.label'),
    guide: [{
      id: 'new',
      order: 35,
      title: () => t('guide.title'),
      description: () => t('guide.description'),
      icon: GuideIcon,
    }],
  }), 'agent-browser-sidebar: type')

  ctx.effect(() => ctx.sidebarRight.registerCloseHandler(KIND, (sessionId, tab) => {
    void fetch(API, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ sessionId, tabId: tab.contentId, action: 'close' }),
      keepalive: true,
    }).catch(() => {})
  }), 'agent-browser-sidebar: close')

  const Pane = (props) => {
    const tabId = props.useTabInfo?.()?.tab?.contentId || ''
    return (
      <BrowserPane
        key={`${props.sessionId}:${tabId}`}
        {...props}
        canOpenSettings={() => Boolean(getRegistry(ctx))}
        onOpenSettings={() => { getRegistry(ctx)?.open('browser') }}
      />
    )
  }

  ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
    name: 'sidebar.right.pane.tab',
    key: PACKAGE_ID,
    locale: NAMESPACE,
  }, Pane)), 'agent-browser-sidebar: body')

  const TabTitle = ({ t: translate }) => (
    <span className="abs-sidebar-title">
      <CanvasIcon name="emptyBrowser" size={14} />
      <span className="abs-sidebar-title-text">{(translate || t)('type.label')}</span>
    </span>
  )

  ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab.title', () => ctx.slots.register({
    name: 'sidebar.right.pane.tab.title',
    key: PACKAGE_ID,
    locale: NAMESPACE,
  }, TabTitle)), 'agent-browser-sidebar: title')

  const registerIntoRegistry = (registry) => registry.register({
    id: 'browser',
    label: () => t('panel.label'),
    order: 20,
    render: () => <BrowserSettings t={t} />,
  })

  if (typeof ctx.inject === 'function') {
    ctx.inject(['vtAgentsSettings'], (scope) => {
      scope.effect(() => registerIntoRegistry(scope.vtAgentsSettings), 'agent-browser-sidebar: vt-agents settings')
    })
  } else if (globalThis.__vtAgentsSettings__) {
    ctx.effect(() => registerIntoRegistry(globalThis.__vtAgentsSettings__), 'agent-browser-sidebar: vt-agents settings')
  }

  ctx.effect(() => {
    let disposed = false
    let busy = false
    const checked = new Set()
    const tick = async () => {
      if (disposed || busy) return
      const sessionId = ctx.sidebarRight.mounted.getSnapshot()
      if (!sessionId) return
      busy = true
      try {
        const response = await fetch(`${PENDING}?${new URLSearchParams({ session: sessionId })}`, { cache: 'no-store' })
        if (!response.ok) return
        const payload = await response.json()
        if (disposed) return
        if (typeof payload?.url === 'string') {
          if (ctx.sidebarRight.mounted.getSnapshot() !== sessionId) return
          ctx.sidebarRight.openTab(KIND, { params: { url: payload.url }, revealIfOpened: true })
          await fetch(PENDING, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ sessionId }),
          })
          return
        }
        if (checked.has(sessionId)) return
        const statusResponse = await fetch(`${API}?${new URLSearchParams({ session: sessionId, tab: CONTENT_ID })}`, { cache: 'no-store' })
        if (!statusResponse.ok || disposed) return
        const status = await statusResponse.json()
        if (!status?.opened) { checked.add(sessionId); return }
        if (ctx.sidebarRight.mounted.getSnapshot() !== sessionId) return
        if (ctx.sidebarRight.openTabs.getSnapshot().some((tab) => tab.sessionId === sessionId && tab.kind === KIND)) {
          checked.add(sessionId)
          return
        }
        ctx.sidebarRight.openTab(KIND, { revealIfOpened: true })
        checked.add(sessionId)
      } catch {
        // Retry on the next tick.
      } finally {
        busy = false
      }
    }
    const timer = window.setInterval(() => { void tick() }, 1000)
    const unsubscribe = ctx.sidebarRight.mounted.subscribe(() => { void tick() })
    void tick()
    return () => { disposed = true; window.clearInterval(timer); unsubscribe() }
  }, 'agent-browser-sidebar: tool opens')
}
