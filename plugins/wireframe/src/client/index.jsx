/**
 * Browser entry for `vt-wireframe` v2.
 * Registers the right-sidebar Wireframe tab with React 19 + @xyflow/react canvas.
 */
import xyflowCss from '@xyflow/react/dist/style.css?raw'
import cssText from './styles.css?raw'
import { WireframePane } from './WireframePane.jsx'

const PACKAGE_ID = 'vt-wireframe'
const KIND = 'wireframe'

export const inject = ['slots', 'sidebarRightTabs']

function ensureStyle() {
  if (typeof document === 'undefined') return
  const combined = `${xyflowCss}\n${cssText}`
  const existing = document.getElementById('wf-style')
  if (existing) {
    existing.textContent = combined
    return
  }
  const style = document.createElement('style')
  style.id = 'wf-style'
  style.textContent = combined
  document.head.appendChild(style)
}

function GuideIcon(props) {
  const size = typeof props?.size === 'number' ? props.size : 16
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      aria-hidden="true"
      style={{ display: 'block' }}
    >
      <rect x={3} y={4} width={18} height={16} rx={2} />
      <rect x={7} y={8} width={10} height={3} rx={1} />
      <rect x={7} y={13} width={6} height={3} rx={1} />
    </svg>
  )
}

export function apply(ctx) {
  ensureStyle()

  ctx.effect(() => ctx.sidebarRightTabs.register({
    id: PACKAGE_ID,
    kind: KIND,
    multiple: false,
    title: () => 'Wireframe',
    guide: [{
      id: 'new',
      order: 36,
      title: () => 'Wireframe',
      description: () => 'Design screens, components, variants, tokens, and export offline HTML',
      icon: GuideIcon,
    }],
  }), 'wireframe: tab type')

  const Pane = (props) => {
    const tabInfo = typeof props?.useTabInfo === 'function' ? props.useTabInfo() : null
    const tabId = tabInfo?.tab?.contentId || ''
    return (
      <WireframePane
        key={`${props?.sessionId || 'default'}:${tabId}`}
        {...props}
        tabInfo={tabInfo}
      />
    )
  }

  ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
    name: 'sidebar.right.pane.tab',
    key: PACKAGE_ID,
  }, Pane)), 'wireframe: body')

  const TabTitle = () => (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', minWidth: 0 }}>
      <GuideIcon size={14} />
      <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        Wireframe
      </span>
    </span>
  )

  ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab.title', () => ctx.slots.register({
    name: 'sidebar.right.pane.tab.title',
    key: PACKAGE_ID,
  }, TabTitle)), 'wireframe: title')
}
