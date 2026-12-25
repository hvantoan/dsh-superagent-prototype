/**
 * Built-in seed project (`taskflow-ds` — "TaskFlow DS") demonstrating all
 * Scene Graph v2 capabilities: multi-theme tokens, component sets, variant axes,
 * slots, nested instances, multi-level overrides, and screen navigation (`goto`).
 *
 * Pure ESM, zero dependencies, browser & Node safe.
 */

import { autoArrangeProject } from './layout.js';
import { DEVICE_PRESETS, SCHEMA_VERSION } from './schema.js';

/**
 * Build all 9 button variants (`variant` x `size`).
 *
 * @returns {Array<object>}
 */
function buildButtonVariants() {
  const variantStyles = {
    primary: {
      background: '$color.primary',
      color: '$color.text.inverse',
      border: '1px solid transparent',
    },
    secondary: {
      background: '$color.bg.surface',
      color: '$color.text.primary',
      border: '1px solid $color.border.strong',
    },
    ghost: {
      background: 'transparent',
      color: '$color.text.secondary',
      border: '1px solid transparent',
    },
  };
  const sizeStyles = {
    sm: {
      padding: '6px 12px',
      fontSize: '$font.size.xs',
      borderRadius: '$radius.sm',
    },
    md: {
      padding: '10px 16px',
      fontSize: '$font.size.sm',
      borderRadius: '$radius.md',
    },
    lg: {
      padding: '12px 22px',
      fontSize: '$font.size.md',
      borderRadius: '$radius.md',
    },
  };

  const variants = [];
  for (const variant of ['primary', 'secondary', 'ghost']) {
    for (const size of ['sm', 'md', 'lg']) {
      variants.push({
        id: `btn-${variant}-${size}`,
        props: { variant, size },
        root: {
          id: `btn-root-${variant}-${size}`,
          type: 'stack',
          name: `Button (${variant}/${size})`,
          direction: 'row',
          gap: '$space.xs',
          align: 'center',
          justify: 'center',
          style: {
            fontWeight: '600',
            lineHeight: '1.2',
            whiteSpace: 'nowrap',
            userSelect: 'none',
            ...variantStyles[variant],
            ...sizeStyles[size],
          },
          children: [
            {
              id: 'icon-slot',
              type: 'slot',
              name: 'Leading Icon',
              slotName: 'icon',
              children: [],
            },
            {
              id: 'label',
              type: 'text',
              name: 'Label',
              text: 'Button',
              style: {
                fontWeight: '600',
              },
            },
          ],
        },
      });
    }
  }
  return variants;
}

/**
 * Build input-field variants (`default`, `focus`, `error`).
 *
 * @returns {Array<object>}
 */
function buildInputVariants() {
  const configs = {
    default: {
      border: '1px solid $color.border.strong',
      helperColor: '$color.text.muted',
      helperText: 'We will never share your information.',
      boxShadow: 'none',
    },
    focus: {
      border: '1px solid $color.primary',
      helperColor: '$color.primary',
      helperText: 'Active input state',
      boxShadow: '0 0 0 3px rgba(37, 99, 235, 0.14)',
    },
    error: {
      border: '1px solid $color.danger',
      helperColor: '$color.danger',
      helperText: 'Please enter a valid value.',
      boxShadow: '0 0 0 3px rgba(220, 38, 38, 0.12)',
    },
  };

  return ['default', 'focus', 'error'].map((state) => {
    const cfg = configs[state];
    return {
      id: `input-${state}`,
      props: { state },
      root: {
        id: `input-root-${state}`,
        type: 'stack',
        name: `Input (${state})`,
        direction: 'column',
        gap: '6px',
        sizing: { w: 'fill' },
        children: [
          {
            id: 'field-label',
            type: 'text',
            name: 'Label',
            text: 'Field Label',
            style: {
              fontSize: '$font.size.xs',
              fontWeight: '600',
              color: '$color.text.primary',
            },
          },
          {
            id: 'field-box',
            type: 'stack',
            name: 'Input Box',
            direction: 'row',
            align: 'center',
            padding: '10px 12px',
            style: {
              background: '$color.bg.surface',
              border: cfg.border,
              borderRadius: '$radius.md',
              boxShadow: cfg.boxShadow,
              minHeight: '40px',
            },
            children: [
              {
                id: 'placeholder',
                type: 'text',
                name: 'Placeholder',
                text: 'Enter value...',
                style: {
                  fontSize: '$font.size.sm',
                  color: '$color.text.muted',
                },
              },
            ],
          },
          {
            id: 'helper',
            type: 'text',
            name: 'Helper Text',
            text: cfg.helperText,
            style: {
              fontSize: '11px',
              color: cfg.helperColor,
            },
          },
        ],
      },
    };
  });
}

/**
 * Build badge variants (`neutral`, `primary`, `success`, `danger`).
 *
 * @returns {Array<object>}
 */
function buildBadgeVariants() {
  const tones = {
    neutral: { background: '$color.bg.subtle', color: '$color.text.secondary' },
    primary: { background: '$color.primary.soft', color: '$color.primary' },
    success: { background: '$color.success.soft', color: '$color.success' },
    danger: { background: '$color.danger.soft', color: '$color.danger' },
  };

  return ['neutral', 'primary', 'success', 'danger'].map((tone) => ({
    id: `badge-${tone}`,
    props: { tone },
    root: {
      id: `badge-root-${tone}`,
      type: 'stack',
      name: `Badge (${tone})`,
      direction: 'row',
      align: 'center',
      justify: 'center',
      padding: '3px 9px',
      sizing: { w: 'hug' },
      style: {
        borderRadius: '$radius.pill',
        fontSize: '11px',
        fontWeight: '600',
        lineHeight: '1.2',
        whiteSpace: 'nowrap',
        ...tones[tone],
      },
      children: [
        {
          id: 'badge-label',
          type: 'text',
          name: 'Badge Text',
          text: 'Status',
          style: {
            fontSize: '11px',
            fontWeight: '600',
          },
        },
      ],
    },
  }));
}

/**
 * Build card variants (`elevated`, `outlined`), each embedding nested instances
 * of `badge` and `button` plus `content` and `footer` slots.
 *
 * @returns {Array<object>}
 */
function buildCardVariants() {
  const styles = {
    elevated: {
      background: '$color.bg.surface',
      border: '1px solid $color.border',
      boxShadow: '$shadow.md',
    },
    outlined: {
      background: '$color.bg.surface',
      border: '1px solid $color.border.strong',
      boxShadow: 'none',
    },
  };

  return ['elevated', 'outlined'].map((variant) => ({
    id: `card-${variant}`,
    props: { variant },
    root: {
      id: `card-root-${variant}`,
      type: 'stack',
      name: `Card (${variant})`,
      direction: 'column',
      gap: '$space.md',
      padding: '$space.lg',
      style: {
        borderRadius: '$radius.lg',
        ...styles[variant],
      },
      children: [
        {
          id: 'card-header',
          type: 'stack',
          name: 'Header',
          direction: 'row',
          align: 'center',
          justify: 'space-between',
          gap: '$space.sm',
          children: [
            {
              id: 'card-title',
              type: 'text',
              name: 'Title',
              text: 'Card Title',
              style: {
                fontSize: '$font.size.lg',
                fontWeight: '700',
                color: '$color.text.primary',
              },
            },
            {
              id: 'card-badge',
              type: 'instance',
              name: 'Status Badge',
              componentId: 'badge',
              variant: { tone: 'primary' },
              overrides: {
                'badge-label': { text: 'New' },
              },
            },
          ],
        },
        {
          id: 'card-content-slot',
          type: 'slot',
          name: 'Content Slot',
          slotName: 'content',
          children: [
            {
              id: 'card-default-body',
              type: 'text',
              name: 'Default Body',
              text: 'Replace this slot with custom card content.',
              style: {
                fontSize: '$font.size.sm',
                color: '$color.text.secondary',
                lineHeight: '1.5',
              },
            },
          ],
        },
        {
          id: 'card-footer-slot',
          type: 'slot',
          name: 'Footer Slot',
          slotName: 'footer',
          children: [
            {
              id: 'card-footer-row',
              type: 'stack',
              name: 'Footer Actions',
              direction: 'row',
              align: 'center',
              justify: 'flex-end',
              gap: '$space.sm',
              children: [
                {
                  id: 'card-action',
                  type: 'instance',
                  name: 'Primary Action',
                  componentId: 'button',
                  variant: { variant: 'primary', size: 'md' },
                  overrides: {
                    label: { text: 'Continue' },
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  }));
}

/**
 * Helper to create a compact metric card node for the Dashboard screen.
 *
 * @param {string} id
 * @param {string} label
 * @param {string} value
 * @param {string} delta
 * @param {'neutral'|'primary'|'success'|'danger'} tone
 * @param {string} iconName
 * @returns {object}
 */
function buildMetricTile(id, label, value, delta, tone, iconName) {
  return {
    id,
    type: 'stack',
    name: label,
    direction: 'column',
    gap: '$space.sm',
    padding: '$space.md',
    sizing: { w: 'fill' },
    style: {
      background: '$color.bg.surface',
      border: '1px solid $color.border',
      borderRadius: '$radius.lg',
      boxShadow: '$shadow.sm',
      minWidth: '0',
    },
    children: [
      {
        id: `${id}-top`,
        type: 'stack',
        direction: 'row',
        align: 'center',
        justify: 'space-between',
        children: [
          {
            id: `${id}-label`,
            type: 'text',
            text: label,
            style: { fontSize: '$font.size.xs', color: '$color.text.secondary', fontWeight: '500' },
          },
          {
            id: `${id}-icon`,
            type: 'icon',
            icon: iconName,
            size: 16,
            color: '$color.text.muted',
          },
        ],
      },
      {
        id: `${id}-bottom`,
        type: 'stack',
        direction: 'row',
        align: 'baseline',
        justify: 'space-between',
        gap: '$space.sm',
        children: [
          {
            id: `${id}-val`,
            type: 'text',
            text: value,
            style: { fontSize: '$font.size.xl', fontWeight: '700', color: '$color.text.primary' },
          },
          {
            id: `${id}-badge`,
            type: 'instance',
            componentId: 'badge',
            variant: { tone },
            overrides: {
              'badge-label': { text: delta },
            },
          },
        ],
      },
    ],
  };
}

/**
 * Helper to create a sidebar nav item row.
 *
 * @param {string} id
 * @param {string} label
 * @param {string} icon
 * @param {boolean} active
 * @returns {object}
 */
function buildNavItem(id, label, icon, active) {
  return {
    id,
    type: 'stack',
    direction: 'row',
    align: 'center',
    gap: '$space.sm',
    padding: '9px 12px',
    style: {
      borderRadius: '$radius.md',
      background: active ? '$color.primary.soft' : 'transparent',
      color: active ? '$color.primary' : '$color.text.secondary',
      fontSize: '$font.size.sm',
      fontWeight: active ? '600' : '500',
    },
    children: [
      { id: `${id}-icon`, type: 'icon', icon, size: 16, color: active ? '$color.primary' : '$color.text.muted' },
      { id: `${id}-text`, type: 'text', text: label },
    ],
  };
}

/**
 * Create the complete seed project (`taskflow-ds`, "TaskFlow DS").
 *
 * @returns {object}
 */
export function createSeedProject() {
  const project = {
    schemaVersion: SCHEMA_VERSION,
    id: 'taskflow-ds',
    name: 'TaskFlow DS',
    updatedAt: '2026-01-01T00:00:00.000Z',
    tokens: {
      activeTheme: 'default',
      themes: {
        default: {
          'color.bg.canvas': '#F1F5F9',
          'color.bg.surface': '#FFFFFF',
          'color.bg.subtle': '#F8FAFC',
          'color.border': '#E2E8F0',
          'color.border.strong': '#CBD5E1',
          'color.text.primary': '#0F172A',
          'color.text.secondary': '#475569',
          'color.text.muted': '#64748B',
          'color.text.inverse': '#FFFFFF',
          'color.primary': '#2563EB',
          'color.primary.hover': '#1D4ED8',
          'color.primary.soft': '#EFF6FF',
          'color.success': '#059669',
          'color.success.soft': '#ECFDF5',
          'color.danger': '#DC2626',
          'color.danger.soft': '#FEF2F2',
          'color.warning': '#D97706',
          'space.xs': '6px',
          'space.sm': '10px',
          'space.md': '16px',
          'space.lg': '24px',
          'space.xl': '32px',
          'radius.sm': '6px',
          'radius.md': '8px',
          'radius.lg': '12px',
          'radius.pill': '999px',
          'font.sans': '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          'font.size.xs': '12px',
          'font.size.sm': '14px',
          'font.size.md': '16px',
          'font.size.lg': '18px',
          'font.size.xl': '24px',
          'shadow.sm': '0 1px 2px rgba(15, 23, 42, 0.06)',
          'shadow.md': '0 8px 24px rgba(15, 23, 42, 0.08)',
        },
        dark: {
          'color.bg.canvas': '#020617',
          'color.bg.surface': '#0F172A',
          'color.bg.subtle': '#1E293B',
          'color.border': '#1E293B',
          'color.border.strong': '#334155',
          'color.text.primary': '#F8FAFC',
          'color.text.secondary': '#CBD5E1',
          'color.text.muted': '#94A3B8',
          'color.text.inverse': '#FFFFFF',
          'color.primary': '#3B82F6',
          'color.primary.hover': '#2563EB',
          'color.primary.soft': 'rgba(59, 130, 246, 0.16)',
          'color.success': '#10B981',
          'color.success.soft': 'rgba(16, 185, 129, 0.16)',
          'color.danger': '#F87171',
          'color.danger.soft': 'rgba(248, 113, 113, 0.16)',
          'color.warning': '#FBBF24',
          'space.xs': '6px',
          'space.sm': '10px',
          'space.md': '16px',
          'space.lg': '24px',
          'space.xl': '32px',
          'radius.sm': '6px',
          'radius.md': '8px',
          'radius.lg': '12px',
          'radius.pill': '999px',
          'font.sans': '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          'font.size.xs': '12px',
          'font.size.sm': '14px',
          'font.size.md': '16px',
          'font.size.lg': '18px',
          'font.size.xl': '24px',
          'shadow.sm': '0 1px 2px rgba(0, 0, 0, 0.35)',
          'shadow.md': '0 10px 28px rgba(0, 0, 0, 0.45)',
        },
      },
    },
    pages: [
      { id: 'screens', name: 'Screens', mode: 'wireframe' },
      { id: 'components', name: 'Components', mode: 'wireframe' },
    ],
    components: {
      button: {
        id: 'button',
        name: 'Button',
        description: 'Interactive button with variant, size, and optional leading icon slot.',
        pageId: 'components',
        x: 80,
        y: 80,
        variantAxes: {
          variant: ['primary', 'secondary', 'ghost'],
          size: ['sm', 'md', 'lg'],
        },
        defaultVariant: { variant: 'primary', size: 'md' },
        slots: [{ name: 'icon', label: 'Leading Icon' }],
        variants: buildButtonVariants(),
      },
      'input-field': {
        id: 'input-field',
        name: 'Input Field',
        description: 'Labeled text input with validation states.',
        pageId: 'components',
        x: 680,
        y: 80,
        variantAxes: {
          state: ['default', 'focus', 'error'],
        },
        defaultVariant: { state: 'default' },
        slots: [],
        variants: buildInputVariants(),
      },
      badge: {
        id: 'badge',
        name: 'Badge',
        description: 'Compact semantic status pill.',
        pageId: 'components',
        x: 80,
        y: 480,
        variantAxes: {
          tone: ['neutral', 'primary', 'success', 'danger'],
        },
        defaultVariant: { tone: 'neutral' },
        slots: [],
        variants: buildBadgeVariants(),
      },
      card: {
        id: 'card',
        name: 'Card',
        description: 'Container with nested Badge + Button instances and content/footer slots.',
        pageId: 'components',
        x: 680,
        y: 480,
        variantAxes: {
          variant: ['elevated', 'outlined'],
        },
        defaultVariant: { variant: 'elevated' },
        slots: [
          { name: 'content', label: 'Content' },
          { name: 'footer', label: 'Footer' },
        ],
        variants: buildCardVariants(),
      },
    },
    screens: [
      {
        id: 'login',
        name: 'Login',
        pageId: 'screens',
        device: 'mobile',
        x: 80,
        y: 80,
        width: DEVICE_PRESETS.mobile.width,
        height: DEVICE_PRESETS.mobile.height,
        status: 'ready',
        root: {
          id: 'login-root',
          type: 'stack',
          name: 'Login Screen',
          direction: 'column',
          align: 'stretch',
          justify: 'center',
          gap: '$space.lg',
          padding: '$space.lg',
          style: {
            minHeight: '844px',
            background: '$color.bg.canvas',
          },
          children: [
            {
              id: 'login-brand',
              type: 'stack',
              name: 'Brand Header',
              direction: 'row',
              align: 'center',
              justify: 'center',
              gap: '$space.sm',
              children: [
                {
                  id: 'brand-mark',
                  type: 'stack',
                  direction: 'row',
                  align: 'center',
                  justify: 'center',
                  style: {
                    width: '36px',
                    height: '36px',
                    borderRadius: '$radius.md',
                    background: '$color.primary',
                    color: '$color.text.inverse',
                  },
                  children: [
                    { id: 'brand-icon', type: 'icon', icon: 'zap', size: 18, color: '$color.text.inverse' },
                  ],
                },
                {
                  id: 'brand-name',
                  type: 'text',
                  text: 'TaskFlow',
                  style: {
                    fontSize: '$font.size.xl',
                    fontWeight: '700',
                    color: '$color.text.primary',
                  },
                },
              ],
            },
            {
              id: 'login-card',
              type: 'instance',
              name: 'Sign In Card',
              componentId: 'card',
              variant: { variant: 'elevated' },
              overrides: {
                'card-title': { text: 'Sign in' },
                'card-badge': { variant: { tone: 'success' } },
                'card-badge/badge-label': { text: 'v2 DS' },
              },
              slotChildren: {
                content: [
                  {
                    id: 'login-fields',
                    type: 'stack',
                    direction: 'column',
                    gap: '$space.md',
                    children: [
                      {
                        id: 'email-input',
                        type: 'instance',
                        name: 'Email Input',
                        componentId: 'input-field',
                        variant: { state: 'focus' },
                        overrides: {
                          'field-label': { text: 'Work Email' },
                          placeholder: { text: 'alex@taskflow.io' },
                          helper: { text: 'Use your company workspace email.' },
                        },
                      },
                      {
                        id: 'password-input',
                        type: 'instance',
                        name: 'Password Input',
                        componentId: 'input-field',
                        variant: { state: 'default' },
                        overrides: {
                          'field-label': { text: 'Password' },
                          placeholder: { text: '••••••••••••' },
                          helper: { text: 'Minimum 8 characters.' },
                        },
                      },
                    ],
                  },
                ],
                footer: [
                  {
                    id: 'login-footer',
                    type: 'stack',
                    direction: 'column',
                    gap: '$space.sm',
                    children: [
                      {
                        id: 'btn-login',
                        type: 'instance',
                        name: 'Sign In Button',
                        componentId: 'button',
                        variant: { variant: 'primary', size: 'lg' },
                        goto: 'dashboard',
                        style: { width: '100%' },
                        overrides: {
                          label: { text: 'Sign in to workspace' },
                        },
                        slotChildren: {
                          icon: [
                            { id: 'login-arrow', type: 'icon', icon: 'arrow-right', size: 16, color: '$color.text.inverse' },
                          ],
                        },
                      },
                      {
                        id: 'login-hint',
                        type: 'text',
                        text: 'Click button to preview Dashboard navigation.',
                        style: {
                          fontSize: '12px',
                          color: '$color.text.muted',
                          textAlign: 'center',
                        },
                      },
                    ],
                  },
                ],
              },
            },
          ],
        },
      },
      {
        id: 'dashboard',
        name: 'Dashboard',
        pageId: 'screens',
        device: 'web',
        x: 534,
        y: 80,
        width: DEVICE_PRESETS.web.width,
        height: DEVICE_PRESETS.web.height,
        status: 'ready',
        root: {
          id: 'dash-root',
          type: 'stack',
          name: 'Dashboard Shell',
          direction: 'row',
          align: 'stretch',
          style: {
            minHeight: '800px',
            background: '$color.bg.canvas',
          },
          children: [
            {
              id: 'dash-sidebar',
              type: 'stack',
              name: 'Sidebar',
              direction: 'column',
              justify: 'space-between',
              padding: '$space.md',
              style: {
                width: '232px',
                flexShrink: '0',
                background: '$color.bg.surface',
                borderRight: '1px solid $color.border',
              },
              children: [
                {
                  id: 'sidebar-top',
                  type: 'stack',
                  direction: 'column',
                  gap: '$space.lg',
                  children: [
                    {
                      id: 'sidebar-brand',
                      type: 'stack',
                      direction: 'row',
                      align: 'center',
                      gap: '$space.sm',
                      padding: '4px 6px',
                      children: [
                        { id: 'sb-logo', type: 'icon', icon: 'zap', size: 18, color: '$color.primary' },
                        {
                          id: 'sb-title',
                          type: 'text',
                          text: 'TaskFlow DS',
                          style: { fontSize: '$font.size.md', fontWeight: '700', color: '$color.text.primary' },
                        },
                      ],
                    },
                    {
                      id: 'sidebar-nav',
                      type: 'stack',
                      direction: 'column',
                      gap: '4px',
                      children: [
                        buildNavItem('nav-overview', 'Overview', 'home', true),
                        buildNavItem('nav-projects', 'Projects', 'layers', false),
                        buildNavItem('nav-analytics', 'Analytics', 'chart', false),
                        buildNavItem('nav-team', 'Team', 'users', false),
                        buildNavItem('nav-settings', 'Settings', 'settings', false),
                      ],
                    },
                  ],
                },
                {
                  id: 'btn-signout',
                  type: 'instance',
                  name: 'Sign Out Button',
                  componentId: 'button',
                  variant: { variant: 'ghost', size: 'sm' },
                  goto: 'login',
                  style: { justifyContent: 'flex-start', width: '100%' },
                  overrides: {
                    label: { text: 'Back to Login' },
                  },
                  slotChildren: {
                    icon: [
                      { id: 'signout-icon', type: 'icon', icon: 'arrow-left', size: 15, color: '$color.text.secondary' },
                    ],
                  },
                },
              ],
            },
            {
              id: 'dash-main',
              type: 'stack',
              name: 'Main Content',
              direction: 'column',
              gap: '$space.lg',
              padding: '$space.lg',
              sizing: { w: 'fill' },
              style: { minWidth: '0' },
              children: [
                {
                  id: 'dash-header',
                  type: 'stack',
                  name: 'Top Header',
                  direction: 'row',
                  align: 'center',
                  justify: 'space-between',
                  gap: '$space.md',
                  children: [
                    {
                      id: 'dash-heading-group',
                      type: 'stack',
                      direction: 'column',
                      gap: '2px',
                      children: [
                        {
                          id: 'dash-title',
                          type: 'text',
                          text: 'Workspace Overview',
                          style: { fontSize: '$font.size.xl', fontWeight: '700', color: '$color.text.primary' },
                        },
                        {
                          id: 'dash-subtitle',
                          type: 'text',
                          text: 'Active sprint progress powered by reusable Scene Graph v2 components.',
                          style: { fontSize: '$font.size.sm', color: '$color.text.secondary' },
                        },
                      ],
                    },
                    {
                      id: 'dash-actions',
                      type: 'stack',
                      direction: 'row',
                      align: 'center',
                      gap: '$space.sm',
                      children: [
                        {
                          id: 'search-box',
                          type: 'stack',
                          direction: 'row',
                          align: 'center',
                          gap: '$space.xs',
                          padding: '8px 12px',
                          style: {
                            width: '220px',
                            background: '$color.bg.surface',
                            border: '1px solid $color.border',
                            borderRadius: '$radius.md',
                            color: '$color.text.muted',
                            fontSize: '$font.size.xs',
                          },
                          children: [
                            { id: 'search-icon', type: 'icon', icon: 'search', size: 14, color: '$color.text.muted' },
                            { id: 'search-text', type: 'text', text: 'Search tasks...' },
                          ],
                        },
                        {
                          id: 'notif-btn',
                          type: 'stack',
                          direction: 'row',
                          align: 'center',
                          justify: 'center',
                          style: {
                            width: '36px',
                            height: '36px',
                            background: '$color.bg.surface',
                            border: '1px solid $color.border',
                            borderRadius: '$radius.md',
                          },
                          children: [
                            { id: 'notif-icon', type: 'icon', icon: 'bell', size: 16, color: '$color.text.secondary' },
                          ],
                        },
                        {
                          id: 'user-avatar',
                          type: 'stack',
                          direction: 'row',
                          align: 'center',
                          justify: 'center',
                          style: {
                            width: '36px',
                            height: '36px',
                            background: '$color.primary.soft',
                            borderRadius: '$radius.pill',
                          },
                          children: [
                            { id: 'user-icon', type: 'icon', icon: 'user', size: 16, color: '$color.primary' },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  id: 'metrics-row',
                  type: 'stack',
                  name: 'Metrics Row',
                  direction: 'row',
                  gap: '$space.md',
                  children: [
                    buildMetricTile('metric-active', 'Active Tasks', '24', '+12%', 'primary', 'layers'),
                    buildMetricTile('metric-done', 'Completed', '142', '94%', 'success', 'check'),
                    buildMetricTile('metric-risk', 'Blocked', '2', '-1', 'danger', 'alert'),
                  ],
                },
                {
                  id: 'cards-grid',
                  type: 'stack',
                  name: 'Cards Grid',
                  direction: 'row',
                  gap: '$space.md',
                  align: 'stretch',
                  children: [
                    {
                      id: 'sprint-card',
                      type: 'instance',
                      name: 'Sprint Card',
                      componentId: 'card',
                      variant: { variant: 'elevated' },
                      style: { flex: '1 1 0%', minWidth: '0' },
                      overrides: {
                        'card-title': { text: 'Sprint 14 — Core Engine' },
                        'card-badge': { variant: { tone: 'primary' } },
                        'card-badge/badge-label': { text: 'In Progress' },
                        'card-action': {
                          variant: { variant: 'secondary', size: 'sm' },
                          goto: 'login',
                        },
                        'card-action/label': { text: 'Switch Account' },
                      },
                      slotChildren: {
                        content: [
                          {
                            id: 'sprint-items',
                            type: 'stack',
                            direction: 'column',
                            gap: '$space.sm',
                            children: [
                              {
                                id: 'task-row-1',
                                type: 'stack',
                                direction: 'row',
                                align: 'center',
                                justify: 'space-between',
                                padding: '10px 12px',
                                style: {
                                  background: '$color.bg.subtle',
                                  borderRadius: '$radius.md',
                                  border: '1px solid $color.border',
                                },
                                children: [
                                  {
                                    id: 'task-1-text',
                                    type: 'text',
                                    text: 'Token CSS custom properties',
                                    style: { fontSize: '$font.size.sm', color: '$color.text.primary', fontWeight: '500' },
                                  },
                                  {
                                    id: 'task-1-badge',
                                    type: 'instance',
                                    componentId: 'badge',
                                    variant: { tone: 'success' },
                                    overrides: { 'badge-label': { text: 'Done' } },
                                  },
                                ],
                              },
                              {
                                id: 'task-row-2',
                                type: 'stack',
                                direction: 'row',
                                align: 'center',
                                justify: 'space-between',
                                padding: '10px 12px',
                                style: {
                                  background: '$color.bg.subtle',
                                  borderRadius: '$radius.md',
                                  border: '1px solid $color.border',
                                },
                                children: [
                                  {
                                    id: 'task-2-text',
                                    type: 'text',
                                    text: 'Nested instance override resolver',
                                    style: { fontSize: '$font.size.sm', color: '$color.text.primary', fontWeight: '500' },
                                  },
                                  {
                                    id: 'task-2-badge',
                                    type: 'instance',
                                    componentId: 'badge',
                                    variant: { tone: 'primary' },
                                    overrides: { 'badge-label': { text: 'Review' } },
                                  },
                                ],
                              },
                              {
                                id: 'task-row-3',
                                type: 'stack',
                                direction: 'row',
                                align: 'center',
                                justify: 'space-between',
                                padding: '10px 12px',
                                style: {
                                  background: '$color.bg.subtle',
                                  borderRadius: '$radius.md',
                                  border: '1px solid $color.border',
                                },
                                children: [
                                  {
                                    id: 'task-3-text',
                                    type: 'text',
                                    text: 'Offline multi-screen HTML exporter',
                                    style: { fontSize: '$font.size.sm', color: '$color.text.primary', fontWeight: '500' },
                                  },
                                  {
                                    id: 'task-3-badge',
                                    type: 'instance',
                                    componentId: 'badge',
                                    variant: { tone: 'neutral' },
                                    overrides: { 'badge-label': { text: 'Queued' } },
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    },
                    {
                      id: 'system-card',
                      type: 'instance',
                      name: 'Design System Card',
                      componentId: 'card',
                      variant: { variant: 'outlined' },
                      style: { flex: '1 1 0%', minWidth: '0' },
                      overrides: {
                        'card-title': { text: 'Design System Health' },
                        'card-badge': { variant: { tone: 'success' } },
                        'card-badge/badge-label': { text: 'Synced' },
                        'card-action': { variant: { variant: 'primary', size: 'sm' } },
                        'card-action/label': { text: 'Export HTML' },
                      },
                      slotChildren: {
                        content: [
                          {
                            id: 'ds-body',
                            type: 'stack',
                            direction: 'column',
                            gap: '$space.sm',
                            children: [
                              {
                                id: 'ds-desc',
                                type: 'text',
                                text: 'All 4 component sets and 2 themes (default, dark) are validated with zero external CDN dependencies.',
                                style: {
                                  fontSize: '$font.size.sm',
                                  color: '$color.text.secondary',
                                  lineHeight: '1.5',
                                },
                              },
                              {
                                id: 'ds-preview-img',
                                type: 'image',
                                name: 'Token Graph Preview',
                                label: 'Theme Token Matrix',
                                height: 112,
                                style: {
                                  width: '100%',
                                  borderRadius: '$radius.md',
                                },
                              },
                            ],
                          },
                        ],
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      },
    ],
  };

  return autoArrangeProject(project);
}
