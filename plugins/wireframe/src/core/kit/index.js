/**
 * Curated Starter Design System Kit for vt-wireframe v2:
 * - 3 WCAG-AA semantic themes (`clean-light`, `slate-dark`, `brand-saas`)
 * - 15 linked ComponentSets (Button, Input, Select, Toggle, Badge, Avatar, Card,
 *   StatCard, Table, Tabs, Modal, Toast, Navbar, Sidebar, ChartSvg)
 *
 * Pure ESM, zero dependencies, zero external CDN URLs, browser & Node safe.
 */

export const STARTER_THEMES = Object.freeze({
  'clean-light': Object.freeze({
    'color.bg': '#f8fafc',
    'color.surface': '#ffffff',
    'color.surfaceMuted': '#f1f5f9',
    'color.border': '#e2e8f0',
    'color.borderStrong': '#cbd5e1',
    'color.text': '#0f172a',
    'color.muted': '#475569',
    'color.primary': '#2563eb',
    'color.primaryHover': '#1d4ed8',
    'color.primaryText': '#ffffff',
    'color.primarySoft': '#eff6ff',
    'color.success': '#047857',
    'color.successSoft': '#ecfdf5',
    'color.warning': '#b45309',
    'color.warningSoft': '#fffbeb',
    'color.danger': '#b91c1c',
    'color.dangerText': '#ffffff',
    'color.dangerSoft': '#fef2f2',
    'radius.sm': '6px',
    'radius.md': '10px',
    'radius.lg': '14px',
    'radius.full': '9999px',
    'space.xs': '4px',
    'space.sm': '8px',
    'space.md': '16px',
    'space.lg': '24px',
    'space.xl': '32px',
    'shadow.sm': '0 1px 2px rgba(15, 23, 42, 0.06)',
    'shadow.md': '0 4px 14px rgba(15, 23, 42, 0.08)',
    'shadow.lg': '0 18px 40px rgba(15, 23, 42, 0.16)',
    'font.sans': 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    'font.mono': 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  }),
  'slate-dark': Object.freeze({
    'color.bg': '#0b1120',
    'color.surface': '#111827',
    'color.surfaceMuted': '#1e293b',
    'color.border': '#273449',
    'color.borderStrong': '#3b4b66',
    'color.text': '#f8fafc',
    'color.muted': '#94a3b8',
    'color.primary': '#60a5fa',
    'color.primaryHover': '#93c5fd',
    'color.primaryText': '#0b1120',
    'color.primarySoft': '#172554',
    'color.success': '#34d399',
    'color.successSoft': '#064e3b',
    'color.warning': '#fbbf24',
    'color.warningSoft': '#451a03',
    'color.danger': '#f87171',
    'color.dangerText': '#0b1120',
    'color.dangerSoft': '#450a0a',
    'radius.sm': '6px',
    'radius.md': '10px',
    'radius.lg': '14px',
    'radius.full': '9999px',
    'space.xs': '4px',
    'space.sm': '8px',
    'space.md': '16px',
    'space.lg': '24px',
    'space.xl': '32px',
    'shadow.sm': '0 1px 2px rgba(0, 0, 0, 0.35)',
    'shadow.md': '0 6px 18px rgba(0, 0, 0, 0.45)',
    'shadow.lg': '0 20px 44px rgba(0, 0, 0, 0.6)',
    'font.sans': 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    'font.mono': 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  }),
  'brand-saas': Object.freeze({
    'color.bg': '#fafaf9',
    'color.surface': '#ffffff',
    'color.surfaceMuted': '#f4f4f5',
    'color.border': '#e4e4e7',
    'color.borderStrong': '#d4d4d8',
    'color.text': '#18181b',
    'color.muted': '#52525b',
    'color.primary': '#4f46e5',
    'color.primaryHover': '#4338ca',
    'color.primaryText': '#ffffff',
    'color.primarySoft': '#eef2ff',
    'color.success': '#047857',
    'color.successSoft': '#ecfdf5',
    'color.warning': '#b45309',
    'color.warningSoft': '#fef3c7',
    'color.danger': '#be123c',
    'color.dangerText': '#ffffff',
    'color.dangerSoft': '#ffe4e6',
    'radius.sm': '8px',
    'radius.md': '12px',
    'radius.lg': '16px',
    'radius.full': '9999px',
    'space.xs': '4px',
    'space.sm': '8px',
    'space.md': '16px',
    'space.lg': '24px',
    'space.xl': '32px',
    'shadow.sm': '0 1px 3px rgba(24, 24, 27, 0.06)',
    'shadow.md': '0 6px 16px rgba(24, 24, 27, 0.08)',
    'shadow.lg': '0 22px 48px rgba(24, 24, 27, 0.16)',
    'font.sans': 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    'font.mono': 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  }),
});

export const STARTER_THEME_NAMES = Object.freeze(Object.keys(STARTER_THEMES));

function buildButton() {
  const mk = (variant, size, bg, fg, border, pad, fs) => ({
    id: `${variant}-${size}`,
    props: { variant, size },
    root: {
      id: 'btn-root',
      type: 'stack',
      role: 'button',
      direction: 'row',
      gap: 6,
      align: 'center',
      justify: 'center',
      padding: pad,
      style: {
        background: bg,
        color: fg,
        border,
        borderRadius: '$radius.sm',
        fontSize: fs,
        fontWeight: 600,
        cursor: 'pointer',
      },
      children: [
        { id: 'btn-icon', type: 'slot', slotName: 'icon', children: [] },
        { id: 'btn-label', type: 'text', text: 'Button', style: { color: fg, fontSize: fs, fontWeight: 600 } },
      ],
    },
  });
  return {
    id: 'kit-button',
    name: 'Button',
    description: 'Interactive button with variant & size matrix plus optional leading icon slot.',
    pageId: 'components',
    x: 40,
    y: 40,
    variantAxes: { variant: ['primary', 'secondary', 'ghost', 'danger'], size: ['sm', 'md', 'lg'] },
    defaultVariant: { variant: 'primary', size: 'md' },
    slots: [{ name: 'icon', label: 'Leading icon' }],
    variants: [
      mk('primary', 'sm', '$color.primary', '$color.primaryText', '1px solid transparent', '6px 12px', '12px'),
      mk('primary', 'md', '$color.primary', '$color.primaryText', '1px solid transparent', '9px 16px', '13px'),
      mk('primary', 'lg', '$color.primary', '$color.primaryText', '1px solid transparent', '12px 22px', '15px'),
      mk('secondary', 'md', '$color.surface', '$color.text', '1px solid $color.borderStrong', '9px 16px', '13px'),
      mk('ghost', 'md', 'transparent', '$color.text', '1px solid transparent', '9px 16px', '13px'),
      mk('danger', 'md', '$color.danger', '$color.dangerText', '1px solid transparent', '9px 16px', '13px'),
    ],
  };
}

function buildInput() {
  const mk = (state, borderColor, helperColor, helperText, disabled = false) => ({
    id: `input-${state}`,
    props: { state },
    root: {
      id: 'input-root',
      type: 'stack',
      direction: 'column',
      gap: 6,
      children: [
        { id: 'input-label', type: 'text', text: 'Label', style: { fontSize: '12px', fontWeight: 600, color: '$color.text' } },
        {
          id: 'input-field',
          type: 'control',
          controlKind: 'input',
          placeholder: 'Enter value…',
          disabled,
          style: {
            width: '100%',
            padding: '9px 12px',
            borderRadius: '$radius.sm',
            border: `1px solid ${borderColor}`,
            background: disabled ? '$color.surfaceMuted' : '$color.surface',
            color: '$color.text',
            fontSize: '13px',
          },
        },
        { id: 'input-help', type: 'text', text: helperText, hidden: state === 'default', style: { fontSize: '11px', color: helperColor } },
      ],
    },
  });
  return {
    id: 'kit-input',
    name: 'Input',
    pageId: 'components',
    x: 480,
    y: 40,
    variantAxes: { state: ['default', 'error', 'disabled'] },
    defaultVariant: { state: 'default' },
    slots: [],
    variants: [
      mk('default', '$color.borderStrong', '$color.muted', 'Helper text'),
      mk('error', '$color.danger', '$color.danger', 'Please enter a valid value'),
      mk('disabled', '$color.border', '$color.muted', 'Disabled field', true),
    ],
  };
}

function buildSelect() {
  const mk = (state, disabled = false) => ({
    id: `select-${state}`,
    props: { state },
    root: {
      id: 'select-root',
      type: 'stack',
      direction: 'column',
      gap: 6,
      children: [
        { id: 'select-label', type: 'text', text: 'Select option', style: { fontSize: '12px', fontWeight: 600, color: '$color.text' } },
        {
          id: 'select-field',
          type: 'control',
          controlKind: 'select',
          disabled,
          options: ['Option A', 'Option B', 'Option C'],
          style: {
            width: '100%',
            padding: '9px 12px',
            borderRadius: '$radius.sm',
            border: '1px solid $color.borderStrong',
            background: disabled ? '$color.surfaceMuted' : '$color.surface',
            color: '$color.text',
            fontSize: '13px',
          },
        },
      ],
    },
  });
  return {
    id: 'kit-select',
    name: 'Select',
    pageId: 'components',
    x: 920,
    y: 40,
    variantAxes: { state: ['default', 'disabled'] },
    defaultVariant: { state: 'default' },
    slots: [],
    variants: [mk('default', false), mk('disabled', true)],
  };
}

function buildToggle() {
  const mk = (kind, checked) => ({
    id: `${kind}-${checked ? 'on' : 'off'}`,
    props: { kind, checked: String(checked) },
    root: {
      id: 'toggle-root',
      type: 'control',
      controlKind: kind,
      label: kind === 'switch' ? 'Enable notifications' : 'Accept terms',
      checked,
      style: { color: '$color.text', fontSize: '13px' },
    },
  });
  return {
    id: 'kit-toggle',
    name: 'Toggle & Checkbox',
    pageId: 'components',
    x: 40,
    y: 280,
    variantAxes: { kind: ['toggle', 'checkbox'], checked: ['false', 'true'] },
    defaultVariant: { kind: 'toggle', checked: 'false' },
    slots: [],
    variants: [mk('toggle', false), mk('toggle', true), mk('checkbox', false), mk('checkbox', true)],
  };
}

function buildBadge() {
  const mk = (tone, bg, fg, label) => ({
    id: `badge-${tone}`,
    props: { tone },
    root: {
      id: 'badge-root',
      type: 'stack',
      role: 'badge',
      direction: 'row',
      align: 'center',
      padding: '3px 9px',
      style: { background: bg, borderRadius: '$radius.full', display: 'inline-flex', width: 'fit-content' },
      children: [{ id: 'badge-label', type: 'text', text: label, style: { color: fg, fontSize: '11px', fontWeight: 600 } }],
    },
  });
  return {
    id: 'kit-badge',
    name: 'Badge',
    pageId: 'components',
    x: 480,
    y: 280,
    variantAxes: { tone: ['neutral', 'primary', 'success', 'warning', 'danger'] },
    defaultVariant: { tone: 'neutral' },
    slots: [],
    variants: [
      mk('neutral', '$color.surfaceMuted', '$color.muted', 'Neutral'),
      mk('primary', '$color.primarySoft', '$color.primary', 'Active'),
      mk('success', '$color.successSoft', '$color.success', 'Completed'),
      mk('warning', '$color.warningSoft', '$color.warning', 'Pending'),
      mk('danger', '$color.dangerSoft', '$color.danger', 'Blocked'),
    ],
  };
}

function buildAvatar() {
  const mk = (size, dim, fs) => ({
    id: `avatar-${size}`,
    props: { size },
    root: {
      id: 'avatar-root',
      type: 'stack',
      direction: 'row',
      align: 'center',
      justify: 'center',
      width: dim,
      height: dim,
      style: { background: '$color.primarySoft', borderRadius: '$radius.full', border: '1px solid $color.border' },
      children: [{ id: 'avatar-initials', type: 'text', text: 'AV', style: { color: '$color.primary', fontSize: fs, fontWeight: 700 } }],
    },
  });
  return {
    id: 'kit-avatar',
    name: 'Avatar',
    pageId: 'components',
    x: 920,
    y: 280,
    variantAxes: { size: ['sm', 'md', 'lg'] },
    defaultVariant: { size: 'md' },
    slots: [],
    variants: [mk('sm', 28, '11px'), mk('md', 36, '13px'), mk('lg', 48, '16px')],
  };
}

function buildCard() {
  const mk = (variant, bg, border, shadow) => ({
    id: `card-${variant}`,
    props: { variant },
    root: {
      id: 'card-root',
      type: 'stack',
      role: 'card',
      direction: 'column',
      gap: 12,
      padding: 20,
      style: { background: bg, border, borderRadius: '$radius.md', boxShadow: shadow },
      children: [
        { id: 'card-title', type: 'text', text: 'Card Title', style: { fontSize: '15px', fontWeight: 600, color: '$color.text' } },
        { id: 'card-body', type: 'slot', slotName: 'body', children: [{ id: 'card-desc', type: 'text', text: 'Card body content goes here.', style: { fontSize: '13px', color: '$color.muted' } }] },
        { id: 'card-footer', type: 'slot', slotName: 'footer', children: [] },
      ],
    },
  });
  return {
    id: 'kit-card',
    name: 'Card',
    pageId: 'components',
    x: 40,
    y: 520,
    variantAxes: { variant: ['elevated', 'outlined', 'subtle'] },
    defaultVariant: { variant: 'elevated' },
    slots: [
      { name: 'body', label: 'Card body' },
      { name: 'footer', label: 'Card footer' },
    ],
    variants: [
      mk('elevated', '$color.surface', '1px solid $color.border', '$shadow.md'),
      mk('outlined', '$color.surface', '1px solid $color.borderStrong', 'none'),
      mk('subtle', '$color.surfaceMuted', '1px solid transparent', 'none'),
    ],
  };
}

function buildStatCard() {
  const mk = (trend, badgeBg, badgeFg, delta) => ({
    id: `stat-${trend}`,
    props: { trend },
    root: {
      id: 'stat-root',
      type: 'stack',
      role: 'card',
      direction: 'column',
      gap: 8,
      padding: 18,
      style: { background: '$color.surface', border: '1px solid $color.border', borderRadius: '$radius.md', boxShadow: '$shadow.sm' },
      children: [
        { id: 'stat-label', type: 'text', text: 'Monthly Revenue', style: { fontSize: '12px', color: '$color.muted', fontWeight: 500 } },
        {
          id: 'stat-row',
          type: 'stack',
          direction: 'row',
          align: 'center',
          justify: 'space-between',
          gap: 8,
          children: [
            { id: 'stat-value', type: 'text', text: '$48,250', style: { fontSize: '24px', fontWeight: 700, color: '$color.text' } },
            {
              id: 'stat-delta-wrap',
              type: 'stack',
              direction: 'row',
              padding: '2px 8px',
              style: { background: badgeBg, borderRadius: '$radius.full' },
              children: [{ id: 'stat-delta', type: 'text', text: delta, style: { fontSize: '11px', fontWeight: 600, color: badgeFg } }],
            },
          ],
        },
      ],
    },
  });
  return {
    id: 'kit-stat-card',
    name: 'Stat Card',
    pageId: 'components',
    x: 480,
    y: 520,
    variantAxes: { trend: ['up', 'down', 'neutral'] },
    defaultVariant: { trend: 'up' },
    slots: [],
    variants: [
      mk('up', '$color.successSoft', '$color.success', '+14.2%'),
      mk('down', '$color.dangerSoft', '$color.danger', '-3.8%'),
      mk('neutral', '$color.surfaceMuted', '$color.muted', '0.0%'),
    ],
  };
}

function buildTable() {
  const mk = (density, compact) => ({
    id: `table-${density}`,
    props: { density },
    root: {
      id: 'table-root',
      type: 'table',
      striped: true,
      compact,
      columns: [
        { key: 'name', label: 'Project' },
        { key: 'owner', label: 'Owner' },
        { key: 'status', label: 'Status' },
        { key: 'budget', label: 'Budget', align: 'right' },
      ],
      rows: [
        { name: 'Portal Redesign', owner: 'Minh T.', status: { id: 'r1-b', type: 'instance', componentId: 'kit-badge', variant: { tone: 'success' }, overrides: { 'badge-label': { text: 'Active' } } }, budget: '$18,000' },
        { name: 'Mobile App v2', owner: 'Lan P.', status: { id: 'r2-b', type: 'instance', componentId: 'kit-badge', variant: { tone: 'warning' }, overrides: { 'badge-label': { text: 'Review' } } }, budget: '$32,500' },
        { name: 'API Gateway', owner: 'Khoa N.', status: { id: 'r3-b', type: 'instance', componentId: 'kit-badge', variant: { tone: 'primary' }, overrides: { 'badge-label': { text: 'In Progress' } } }, budget: '$12,400' },
      ],
      style: { width: '100%' },
    },
  });
  return {
    id: 'kit-table',
    name: 'Data Table',
    pageId: 'components',
    x: 920,
    y: 520,
    variantAxes: { density: ['comfortable', 'compact'] },
    defaultVariant: { density: 'comfortable' },
    slots: [],
    variants: [mk('comfortable', false), mk('compact', true)],
  };
}

function buildTabs() {
  const mk = (variant, activeBg, activeFg, borderBottom) => ({
    id: `tabs-${variant}`,
    props: { variant },
    root: {
      id: 'tabs-root',
      type: 'stack',
      role: 'nav',
      direction: 'row',
      gap: 6,
      padding: variant === 'pill' ? 4 : '0',
      style: {
        background: variant === 'pill' ? '$color.surfaceMuted' : 'transparent',
        borderRadius: variant === 'pill' ? '$radius.sm' : '0',
        borderBottom,
      },
      children: [
        { id: 'tab-1', type: 'text', role: 'tab', text: 'Overview', style: { padding: '8px 14px', fontSize: '13px', fontWeight: 600, color: activeFg, background: activeBg, borderRadius: '$radius.sm', borderBottom: variant === 'underline' ? '2px solid $color.primary' : 'none' } },
        { id: 'tab-2', type: 'text', role: 'tab', text: 'Activity', style: { padding: '8px 14px', fontSize: '13px', fontWeight: 500, color: '$color.muted', borderRadius: '$radius.sm' } },
        { id: 'tab-3', type: 'text', role: 'tab', text: 'Settings', style: { padding: '8px 14px', fontSize: '13px', fontWeight: 500, color: '$color.muted', borderRadius: '$radius.sm' } },
      ],
    },
  });
  return {
    id: 'kit-tabs',
    name: 'Tabs',
    pageId: 'components',
    x: 40,
    y: 780,
    variantAxes: { variant: ['underline', 'pill'] },
    defaultVariant: { variant: 'underline' },
    slots: [],
    variants: [
      mk('underline', 'transparent', '$color.primary', '1px solid $color.border'),
      mk('pill', '$color.surface', '$color.text', 'none'),
    ],
  };
}

function buildModal() {
  const mk = (size, maxW) => ({
    id: `modal-${size}`,
    props: { size },
    root: {
      id: 'modal-root',
      type: 'stack',
      role: 'dialog',
      direction: 'column',
      gap: 16,
      padding: 24,
      style: {
        width: '100%',
        maxWidth: maxW,
        background: '$color.surface',
        border: '1px solid $color.border',
        borderRadius: '$radius.lg',
        boxShadow: '$shadow.lg',
      },
      children: [
        {
          id: 'modal-head',
          type: 'stack',
          direction: 'row',
          align: 'center',
          justify: 'space-between',
          children: [
            { id: 'modal-title', type: 'text', role: 'heading', text: 'Confirm Action', style: { fontSize: '17px', fontWeight: 700, color: '$color.text' } },
            { id: 'modal-close', type: 'icon', icon: 'x', size: 18, color: '$color.muted', role: 'button' },
          ],
        },
        { id: 'modal-body', type: 'slot', slotName: 'body', children: [{ id: 'modal-desc', type: 'text', text: 'Review your changes before saving.', style: { fontSize: '13px', color: '$color.muted' } }] },
        {
          id: 'modal-footer',
          type: 'slot',
          slotName: 'footer',
          children: [
            {
              id: 'modal-actions',
              type: 'stack',
              direction: 'row',
              justify: 'flex-end',
              gap: 8,
              children: [
                { id: 'modal-cancel', type: 'instance', componentId: 'kit-button', variant: { variant: 'secondary', size: 'md' }, overrides: { 'btn-label': { text: 'Cancel' } } },
                { id: 'modal-confirm', type: 'instance', componentId: 'kit-button', variant: { variant: 'primary', size: 'md' }, overrides: { 'btn-label': { text: 'Confirm' } } },
              ],
            },
          ],
        },
      ],
    },
  });
  return {
    id: 'kit-modal',
    name: 'Modal Dialog',
    pageId: 'components',
    x: 480,
    y: 780,
    variantAxes: { size: ['sm', 'md', 'lg'] },
    defaultVariant: { size: 'md' },
    slots: [
      { name: 'body', label: 'Modal body' },
      { name: 'footer', label: 'Modal footer' },
    ],
    variants: [mk('sm', '360px'), mk('md', '480px'), mk('lg', '640px')],
  };
}

function buildToast() {
  const mk = (tone, bg, fg, iconName, msg) => ({
    id: `toast-${tone}`,
    props: { tone },
    root: {
      id: 'toast-root',
      type: 'stack',
      direction: 'row',
      align: 'center',
      gap: 10,
      padding: '12px 16px',
      style: { background: bg, border: `1px solid ${fg}`, borderRadius: '$radius.md', boxShadow: '$shadow.md' },
      children: [
        { id: 'toast-icon', type: 'icon', icon: iconName, size: 16, color: fg },
        { id: 'toast-msg', type: 'text', text: msg, style: { fontSize: '13px', fontWeight: 500, color: '$color.text' } },
      ],
    },
  });
  return {
    id: 'kit-toast',
    name: 'Toast',
    pageId: 'components',
    x: 920,
    y: 780,
    variantAxes: { tone: ['info', 'success', 'warning', 'danger'] },
    defaultVariant: { tone: 'info' },
    slots: [],
    variants: [
      mk('info', '$color.primarySoft', '$color.primary', 'info', 'Changes synced automatically.'),
      mk('success', '$color.successSoft', '$color.success', 'check', 'Saved successfully.'),
      mk('warning', '$color.warningSoft', '$color.warning', 'alert', 'Review pending changes.'),
      mk('danger', '$color.dangerSoft', '$color.danger', 'alert', 'Action failed. Please retry.'),
    ],
  };
}

function buildNavbar() {
  const mk = (variant, bg, fg) => ({
    id: `navbar-${variant}`,
    props: { variant },
    root: {
      id: 'navbar-root',
      type: 'stack',
      role: 'header',
      direction: 'row',
      align: 'center',
      justify: 'space-between',
      padding: '12px 20px',
      style: { width: '100%', background: bg, borderBottom: '1px solid $color.border' },
      children: [
        {
          id: 'nav-brand',
          type: 'stack',
          direction: 'row',
          align: 'center',
          gap: 8,
          children: [
            { id: 'nav-logo', type: 'icon', icon: 'layers', size: 20, color: fg },
            { id: 'nav-title', type: 'text', text: 'AppName', style: { fontSize: '15px', fontWeight: 700, color: fg } },
          ],
        },
        { id: 'nav-actions', type: 'slot', slotName: 'actions', children: [] },
      ],
    },
  });
  return {
    id: 'kit-navbar',
    name: 'Navbar',
    pageId: 'components',
    x: 40,
    y: 1060,
    variantAxes: { variant: ['surface', 'primary'] },
    defaultVariant: { variant: 'surface' },
    slots: [{ name: 'actions', label: 'Right actions' }],
    variants: [
      mk('surface', '$color.surface', '$color.text'),
      mk('primary', '$color.primary', '$color.primaryText'),
    ],
  };
}

function buildSidebar() {
  const mk = (collapsed) => ({
    id: collapsed ? 'sidebar-collapsed' : 'sidebar-expanded',
    props: { collapsed: String(collapsed) },
    root: {
      id: 'sidebar-root',
      type: 'stack',
      role: 'nav',
      direction: 'column',
      gap: 6,
      padding: 12,
      width: collapsed ? 64 : 220,
      style: { background: '$color.surface', borderRight: '1px solid $color.border', height: '100%' },
      children: [
        {
          id: 'sb-items',
          type: 'slot',
          slotName: 'items',
          children: [
            {
              id: 'sb-home',
              type: 'stack',
              role: 'link',
              direction: 'row',
              align: 'center',
              gap: 10,
              padding: '8px 10px',
              style: { background: '$color.primarySoft', borderRadius: '$radius.sm', color: '$color.primary' },
              children: [
                { id: 'sb-home-ic', type: 'icon', icon: 'home', size: 16, color: '$color.primary' },
                { id: 'sb-home-lbl', type: 'text', text: 'Overview', hidden: collapsed, style: { fontSize: '13px', fontWeight: 600, color: '$color.primary' } },
              ],
            },
            {
              id: 'sb-users',
              type: 'stack',
              role: 'link',
              direction: 'row',
              align: 'center',
              gap: 10,
              padding: '8px 10px',
              style: { borderRadius: '$radius.sm' },
              children: [
                { id: 'sb-users-ic', type: 'icon', icon: 'users', size: 16, color: '$color.muted' },
                { id: 'sb-users-lbl', type: 'text', text: 'Team', hidden: collapsed, style: { fontSize: '13px', fontWeight: 500, color: '$color.muted' } },
              ],
            },
          ],
        },
      ],
    },
  });
  return {
    id: 'kit-sidebar',
    name: 'Sidebar',
    pageId: 'components',
    x: 480,
    y: 1060,
    variantAxes: { collapsed: ['false', 'true'] },
    defaultVariant: { collapsed: 'false' },
    slots: [{ name: 'items', label: 'Navigation items' }],
    variants: [mk(false), mk(true)],
  };
}

function buildChartSvg() {
  return {
    id: 'kit-chart-svg',
    name: 'Chart (SVG)',
    description: 'Zero-dependency inline SVG vector charts (bar, line, donut).',
    pageId: 'components',
    x: 920,
    y: 1060,
    variantAxes: { kind: ['bar', 'line', 'donut'] },
    defaultVariant: { kind: 'bar' },
    slots: [],
    variants: [
      {
        id: 'chart-bar',
        props: { kind: 'bar' },
        root: {
          id: 'chart-bar-root',
          type: 'vector',
          width: 280,
          height: 140,
          viewBox: '0 0 280 140',
          paths: [
            { d: 'M16 120 H264', stroke: '$color.borderStrong', strokeWidth: 1, fill: 'none' },
            { d: 'M28 120 V74 H58 V120 Z', fill: '$color.primarySoft', stroke: '$color.primary', strokeWidth: 1 },
            { d: 'M72 120 V52 H102 V120 Z', fill: '$color.primary' },
            { d: 'M116 120 V86 H146 V120 Z', fill: '$color.primarySoft', stroke: '$color.primary', strokeWidth: 1 },
            { d: 'M160 120 V30 H190 V120 Z', fill: '$color.primary' },
            { d: 'M204 120 V44 H234 V120 Z', fill: '$color.primary', opacity: 0.78 },
          ],
        },
      },
      {
        id: 'chart-line',
        props: { kind: 'line' },
        root: {
          id: 'chart-line-root',
          type: 'vector',
          width: 280,
          height: 140,
          viewBox: '0 0 280 140',
          paths: [
            { d: 'M16 120 H264', stroke: '$color.borderStrong', strokeWidth: 1, fill: 'none' },
            { d: 'M16 96 L64 78 L112 88 L160 46 L208 58 L264 24 L264 120 L16 120 Z', fill: '$color.primarySoft', opacity: 0.7 },
            { d: 'M16 96 L64 78 L112 88 L160 46 L208 58 L264 24', stroke: '$color.primary', strokeWidth: 3, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' },
          ],
        },
      },
      {
        id: 'chart-donut',
        props: { kind: 'donut' },
        root: {
          id: 'chart-donut-root',
          type: 'vector',
          width: 140,
          height: 140,
          viewBox: '0 0 140 140',
          paths: [
            { d: 'M70 18 A52 52 0 1 1 69.9 18', stroke: '$color.surfaceMuted', strokeWidth: 18, fill: 'none' },
            { d: 'M70 18 A52 52 0 1 1 22 90', stroke: '$color.primary', strokeWidth: 18, fill: 'none', strokeLinecap: 'round' },
            { d: 'M22 90 A52 52 0 0 1 40 28', stroke: '$color.success', strokeWidth: 18, fill: 'none', strokeLinecap: 'round' },
          ],
        },
      },
    ],
  };
}

/**
 * Return a fresh deep-cloned array/map of the 15 curated starter ComponentSets.
 *
 * @returns {Record<string, object>}
 */
export function getStarterComponents() {
  const list = [
    buildButton(),
    buildInput(),
    buildSelect(),
    buildToggle(),
    buildBadge(),
    buildAvatar(),
    buildCard(),
    buildStatCard(),
    buildTable(),
    buildTabs(),
    buildModal(),
    buildToast(),
    buildNavbar(),
    buildSidebar(),
    buildChartSvg(),
  ];
  const map = {};
  for (const cs of list) map[cs.id] = cs;
  return structuredClone(map);
}

export const STARTER_COMPONENT_IDS = Object.freeze([
  'kit-button',
  'kit-input',
  'kit-select',
  'kit-toggle',
  'kit-badge',
  'kit-avatar',
  'kit-card',
  'kit-stat-card',
  'kit-table',
  'kit-tabs',
  'kit-modal',
  'kit-toast',
  'kit-navbar',
  'kit-sidebar',
  'kit-chart-svg',
]);

/**
 * Merge curated starter themes & ComponentSets into an existing project copy.
 *
 * @param {object} project
 * @param {{ theme?: string, includeAllThemes?: boolean, componentIds?: string[], overwrite?: boolean }} [options={}]
 * @returns {{ project: object, addedThemes: string[], addedComponents: string[] }}
 */
export function applyStarterKit(project, options = {}) {
  const {
    theme = 'clean-light',
    includeAllThemes = true,
    componentIds,
    overwrite = false,
  } = options;

  const chosenTheme = STARTER_THEME_NAMES.includes(theme) ? theme : 'clean-light';
  const nextThemes = { ...(project.tokens?.themes || {}) };
  const addedThemes = [];

  const themeKeys = includeAllThemes ? STARTER_THEME_NAMES : [chosenTheme];
  for (const name of themeKeys) {
    if (!nextThemes[name] || overwrite) {
      nextThemes[name] = { ...STARTER_THEMES[name] };
      addedThemes.push(name);
    } else {
      nextThemes[name] = { ...STARTER_THEMES[name], ...nextThemes[name] };
    }
  }

  const starterMap = getStarterComponents();
  const wanted = Array.isArray(componentIds) && componentIds.length > 0
    ? componentIds.filter((id) => Object.prototype.hasOwnProperty.call(starterMap, id))
    : Object.keys(starterMap);

  const nextComponents = { ...(project.components || {}) };
  const addedComponents = [];
  for (const id of wanted) {
    if (!nextComponents[id] || overwrite) {
      nextComponents[id] = starterMap[id];
      addedComponents.push(id);
    }
  }

  const hasComponentsPage = (project.pages || []).some((p) => p && p.id === 'components');
  const nextPages = hasComponentsPage
    ? [...project.pages]
    : [...(project.pages || []), { id: 'components', name: 'Components', mode: 'wireframe' }];

  return {
    project: {
      ...project,
      tokens: {
        activeTheme: options.theme ? chosenTheme : (project.tokens?.activeTheme || chosenTheme),
        themes: nextThemes,
      },
      pages: nextPages,
      components: nextComponents,
    },
    addedThemes,
    addedComponents,
  };
}
