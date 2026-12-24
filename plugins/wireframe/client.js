// Client half of the wireframe bundle: registers the right-sidebar Wireframe tab.
window.__ModuleLoader__.load({
  id: 'vt-wireframe',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const PACKAGE_ID = 'vt-wireframe'
    const KIND = 'wireframe'
    const SRC = '/wireframe/editor/index.html'

    function GuideIcon(props) {
      const size = typeof props?.size === 'number' ? props.size : 16
      return h('svg', {
        viewBox: '0 0 24 24', width: size, height: size, fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.6, 'aria-hidden': true,
        style: { display: 'block' },
      },
      h('rect', { x: 3, y: 4, width: 18, height: 16, rx: 2 }),
      h('rect', { x: 7, y: 8, width: 10, height: 3, rx: 1 }),
      h('rect', { x: 7, y: 13, width: 6, height: 3, rx: 1 }))
    }

    function Pane() {
      return h('div', { style: { width: '100%', height: '100%', minHeight: 0, display: 'flex', background: '#fff' } },
        h('iframe', {
          src: SRC,
          title: 'Wireframe editor',
          style: { flex: '1 1 auto', width: '100%', height: '100%', border: 0, display: 'block' },
        }))
    }

    const TabTitle = () => h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '5px', minWidth: 0 } },
      h(GuideIcon, { size: 14 }),
      h('span', { style: { minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, 'Wireframe'))

    const inject = ['slots', 'sidebarRightTabs']

    function apply(ctx) {
      ctx.effect(() => ctx.sidebarRightTabs.register({
        id: PACKAGE_ID,
        kind: KIND,
        multiple: false,
        title: () => 'Wireframe',
        guide: [{
          id: 'new',
          order: 36,
          title: () => 'Wireframe',
          description: () => 'Draw and edit wireframes on a canvas, then export HTML',
          icon: GuideIcon,
        }],
      }), 'wireframe: tab type')

      ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
        name: 'sidebar.right.pane.tab',
        key: PACKAGE_ID,
      }, Pane)), 'wireframe: body')

      ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab.title', () => ctx.slots.register({
        name: 'sidebar.right.pane.tab.title',
        key: PACKAGE_ID,
      }, TabTitle)), 'wireframe: title')
    }

    return { inject, apply }
  },
})
