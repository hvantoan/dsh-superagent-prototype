# vt-wireframe v2 Schema Reference

Projects are stored globally at `$DSH_HOME/state/vt-wireframe/<projectId>/project.json` and validated by `src/core/schema.js` before every save.

## ID Rules

- All IDs (project, page, screen, component, variant, slot name, node) must match `^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$`.
- Token keys must match `^[a-zA-Z0-9][a-zA-Z0-9._-]{0,63}$` (dots allowed, e.g. `color.primary`, `radius.md`, `space.4`).
- Reference tokens in style values with leading `$` (e.g. `"$color.primary"`). Compiled HTML emits `var(--wf-token-color-primary, <fallback>)`.
- Unsafe CSS values (`;`, `{`, `}`, `<`, `>`, `@import`, `javascript:`, arbitrary `url(...)`) and unsafe image URLs are rejected.

## Project (`schemaVersion: 2`)

```json
{
  "schemaVersion": 2,
  "id": "taskflow-ds",
  "name": "TaskFlow Design System",
  "updatedAt": "2026-12-24T10:00:00.000Z",
  "tokens": {
    "activeTheme": "default",
    "themes": {
      "default": {
        "color.bg": "#f8fafc",
        "color.surface": "#ffffff",
        "color.border": "#e2e8f0",
        "color.text": "#0f172a",
        "color.muted": "#64748b",
        "color.primary": "#2563eb",
        "color.primaryText": "#ffffff",
        "radius.sm": "6px",
        "radius.md": "10px",
        "space.sm": "8px",
        "space.md": "16px",
        "font.sans": "system-ui, -apple-system, sans-serif"
      }
    }
  },
  "pages": [
    { "id": "screens", "name": "Screens", "mode": "wireframe" },
    { "id": "components", "name": "Components", "mode": "wireframe" }
  ],
  "components": {
    "btn": {
      "id": "btn",
      "name": "Button",
      "pageId": "components",
      "x": 0,
      "y": 0,
      "variantAxes": {
        "variant": ["primary", "secondary"],
        "size": ["sm", "md"]
      },
      "defaultVariant": { "variant": "primary", "size": "md" },
      "slots": [{ "name": "icon", "label": "Leading icon" }],
      "variants": [
        {
          "id": "primary-md",
          "props": { "variant": "primary", "size": "md" },
          "root": {
            "id": "btn-root",
            "type": "stack",
            "direction": "row",
            "gap": 8,
            "align": "center",
            "justify": "center",
            "padding": "10px 16px",
            "style": { "background": "$color.primary", "borderRadius": "$radius.sm" },
            "children": [
              { "id": "btn-label", "type": "text", "text": "Button", "style": { "color": "$color.primaryText" } }
            ]
          }
        }
      ]
    }
  },
  "screens": [
    {
      "id": "login",
      "name": "Login",
      "pageId": "screens",
      "device": "mobile",
      "x": 0,
      "y": 0,
      "width": 390,
      "height": 844,
      "status": "ready",
      "root": {
        "id": "login-root",
        "type": "frame",
        "width": 390,
        "height": 844,
        "style": { "background": "$color.surface" },
        "children": [
          {
            "id": "login-cta",
            "type": "instance",
            "componentId": "btn",
            "variant": { "variant": "primary", "size": "md" },
            "goto": "home",
            "overrides": {
              "btn-label": { "text": "Sign in" }
            }
          }
        ]
      }
    }
  ]
}
```

## Device Presets & Statuses

- `device`: `mobile` (`390×844`), `tablet` (`768×1024`), `web` (`1280×800`), `desktop` (`1440×900`), or `custom`.
- `page.mode`: `wireframe` | `architecture`.
- `screen.status`: `generating` | `ready` | `error`.
  - `canvas_begin_screen` sets `status: "generating"` and emits `screen_generating` (`focus: true`).
  - `canvas_upsert_screen` sets `status: "ready"` and emits `screen_ready` (`focus: true`).

## Additive Fields (`schemaVersion: 2`)

- **Project:** optional `revision` (non-negative integer, auto-incremented on save; legacy files default to `0`) and `variables` (`Record<varId, { type: 'boolean' | 'number' | 'string' | 'color', default, label? }>`).
- **Screen:** optional `isOverlay` (boolean — marks screen as a modal/drawer/toast overlay target).
- **Common Node Fields:** optional `role` (`button | link | heading | tab | tabpanel | nav | header | main | footer | dialog | card | badge`), `disabled`, `transition` (`{ kind: 'instant' | 'dissolve' | 'slide' | 'smart', durationMs?, easing? }`), `bind` (`{ text?, value?, hidden?, checked?, disabled?, style?, variant? }`), and `interactions[]` (`{ trigger: 'click' | 'change' | 'submit' | 'hover' | 'delay', delayMs?, actions: [{ type: 'goto' | 'openOverlay' | 'closeOverlay' | 'setVar' | 'toggleVar' | 'swapVariant' | 'setTheme', ... }] }`).

## Node Types (`NODE_TYPES`)

Every node requires `id` and `type`. Common optional fields: `name`, `hidden`, `goto` (target `screenId`), `role`, `disabled`, `bind`, `interactions`, `transition`, `style`.

| Type | Required / Key Fields |
| --- | --- |
| `frame` | `children[]`, optional `width`, `height` |
| `stack` | `direction` (`row` \| `column`), `children[]`, optional `width`, `height`, `gap`, `padding`, `align`, `justify`, `wrap`, `sizing: { w?, h? }` (`fixed` \| `hug` \| `fill`) |
| `grid` | `children[]`, optional `columns` (`1..24` or CSS grid-template), `rows`, `gap`, `padding`, `align`, `justify` |
| `text` | `text` (string) |
| `rect` | optional `width`, `height` |
| `image` | optional `width`, `height`, `label`, `src` (`http://`, `https://`, relative, or base64 raster data URI) |
| `icon` | `icon` (non-empty inline SVG icon name), optional `size`, `color` |
| `control` | `controlKind` (`input` \| `textarea` \| `select` \| `checkbox` \| `toggle`), optional `label`, `placeholder`, `value`, `checked`, `options`, `bindVar` |
| `table` | `columns[]` (`{ key, label, align? }`), `rows[]` (scalars or nested `SceneNode` cells), optional `striped`, `compact`, `caption` |
| `vector` | `paths[]` (`{ d, fill?, stroke?, strokeWidth?, opacity?, fillRule?, strokeLinecap?, strokeLinejoin? }`, strict SVG commands/numbers regex), optional `viewBox`, `width`, `height` |
| `slot` | `slotName` (valid ID), optional fallback `children[]` |
| `instance` | `componentId`, optional `variant` (`Record<string, string>`), `overrides` (`Record<path, NodeOverride>`), `slotChildren` (`Record<slotName, SceneNode[]>`), `width`, `height` |

## Starter Kit IDs (`canvas_apply_kit`)

- Themes: `clean-light`, `slate-dark`, `brand-saas`
- ComponentSets: `kit-button`, `kit-input`, `kit-select`, `kit-toggle`, `kit-badge`, `kit-avatar`, `kit-card`, `kit-stat-card`, `kit-table`, `kit-tabs`, `kit-modal`, `kit-toast`, `kit-navbar`, `kit-sidebar`, `kit-chart-svg`

## `canvas_apply_ops` Op Types

`set_tokens`, `apply_kit`, `upsert_component`, `upsert_screen`, `delete_screen`, `update_node`, `insert_node`, `delete_node`, `set_variable`, `auto_arrange`. All ops execute atomically with optional `expectedRevision` and `dryRun: true`.

## `canvas_update_node` Patch Shape

Target either a screen (`screenId`) OR a component variant (`componentId`, optional `variantId`).

Supported `patch` keys:
- Shallow fields: `name`, `text`, `hidden`, `icon`, `goto`, `variant`, `componentId`, `label`, `src`, `size`, `color`, `width`, `height`, `direction`, `gap`, `padding`, `align`, `justify`, `wrap`, `sizing`, `slotName` (set to `null` to delete optional field)
- `style`: shallow-merged onto `node.style` (set a key to `null` to delete it)
- `overrides`: merged onto `node.overrides` (deep-merges per override path when both are objects; set to `null` to delete)
- `slotChildren`: replaces `node.slotChildren` (`Record<slotName, SceneNode[]>`)
- `appendChild`: validates and appends one `SceneNode` to `node.children`

## Offline HTML Export & Preview

- `GET /wireframe/api/projects/:id/export` — full multi-screen standalone HTML (`?screen=<screenId>` for single screen, `&download=1` for attachment download). Inline view sends `Content-Security-Policy: sandbox`.
- `GET /wireframe/api/projects/:id/preview` — preview HTML with `previewBridge: true` (`?screen=<screenId>&nonce=<nonce>`), served with `Content-Security-Policy: sandbox allow-scripts` (no `allow-same-origin`).
- `GET /wireframe/api/events` — SSE stream emitting `project_updated`, `project_deleted`, `screen_generating`, `screen_ready`.
