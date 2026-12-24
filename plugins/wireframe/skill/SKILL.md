---
name: wireframe
description: Design and edit multi-screen UI wireframes and lightweight design systems using the live vt-wireframe v2 canvas and agent tools. Use when the user asks to design, sketch, wireframe, mock up, or iterate on web, mobile, or desktop screens, components, tokens, or interactive flows.
---

# Wireframe (v2 — Design-System-First)

`vt-wireframe` v2 stores projects globally in `$DSH_HOME/state/vt-wireframe/<projectId>/project.json`, streams live updates to the right-sidebar **Wireframe** canvas via SSE, and exports zero-CDN, single-file offline HTML prototypes.

## Design-System-First Workflow

Always build from tokens → reusable components → screens → fine-grained node edits:

1. **Inspect existing work**
   - Call `canvas_list_projects` to see available projects (a starter `taskflow-ds` project is auto-seeded when empty).
   - Call `canvas_get_state({ projectId })` to inspect tokens, component sets, pages, and screen summaries without loading huge raw trees.
   - Use `canvas_get_node` when you need the exact JSON of one screen, component set, or node before editing.

2. **Define semantic tokens first**
   - Call `canvas_set_tokens({ projectId, theme: 'default', tokens })` to define or merge flat semantic tokens (e.g. `color.primary`, `color.surface`, `radius.md`, `space.md`).
   - Auto-creates the project if `projectId` is a valid new ID.
   - Reference tokens inside style values with `$` syntax (e.g. `"$color.primary"`), which compiles to `var(--wf-token-color-primary, <fallback>)`. See [references/schema.md](references/schema.md).

3. **Create reusable component sets & variants**
   - Call `canvas_upsert_component({ projectId, component })` for repeated UI patterns (buttons, inputs, navbars, cards, badges, rows, empty states).
   - Prefer `instance` nodes referencing `componentId` and `variant` inside screens instead of duplicating raw node subtrees.

4. **Stream each screen live (`begin` → `upsert`)**
   - Call `canvas_begin_screen({ projectId, screenId, name, pageId?, device?, width?, height?, x?, y? })` before composing a screen. This marks the screen `generating` and emits a live focus event so the user's canvas zooms straight to a live skeleton placeholder.
   - Compose the full screen tree and call `canvas_upsert_screen({ projectId, screen })`. This validates the screen, flips `status` to `ready`, and focuses the finished artboard on the canvas.

5. **Iterate surgically**
   - For follow-up edits, use `canvas_update_node({ projectId, screenId? | componentId?, variantId?, nodeId, patch })` instead of rewriting entire screens.
   - Patches support shallow field updates (`text`, `hidden`, `icon`, `goto`, `variant`, `componentId`, layout props), `style` merge, `overrides` merge, `slotChildren` replace, and `appendChild`.

## Tool Reference

| Tool | Purpose |
| --- | --- |
| `canvas_list_projects` | List all projects in `$DSH_HOME/state/vt-wireframe/`. |
| `canvas_get_state` | Compact project summary (tokens, components, pages, screen metadata). |
| `canvas_get_node` | Fetch one exact `screen`, `component`, or `node` (with resolved outline when applicable). |
| `canvas_set_tokens` | Validate and merge design tokens into a theme (auto-creates project if missing). |
| `canvas_upsert_component` | Validate and create/update a reusable component set with variants. |
| `canvas_begin_screen` | Start a screen with `status: "generating"` and auto-focus skeleton on canvas. |
| `canvas_upsert_screen` | Validate and publish a complete screen (`status: "ready"`) and focus it. |
| `canvas_update_node` | Patch, restyle, swap variant/component, override, replace slot, or append a child on one node. |

## Persistence & Offline Export

- State lives globally under `$DSH_HOME/state/vt-wireframe/<projectId>/project.json` (atomic writes, owner-only API under `/wireframe/api/*`).
- All edits made via agent tools or the sidebar canvas sync immediately over SSE (`/wireframe/api/events`).
- Exporting (`GET /wireframe/api/projects/:id/export`, optional `?screen=<screenId>&download=1`) compiles a self-contained, zero-CDN offline HTML file with all design tokens, inline SVG icons, responsive layout CSS, and interactive `goto` navigation.
- Do **not** hand-write preview HTML, embed external CDN URLs, or inject raw `<script>` tags into screen JSON.

## Schema Details

Read [references/schema.md](references/schema.md) for v2 project, token, component set, screen, node, and `patch` shapes.
