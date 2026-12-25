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
   - Call `canvas_get_state({ projectId })` to inspect `revision`, tokens, `variables`, component sets, pages, screen summaries, and `flows` without loading huge raw trees.
   - Use `canvas_get_node` when you need the exact JSON of one screen, component set, or node before editing.

2. **Bootstrap with Starter Kit & semantic tokens**
   - For new UIs, call `canvas_apply_kit({ projectId, theme: 'clean-light' | 'slate-dark' | 'brand-saas' })` first to load 3 WCAG-AA themes and 15 linked `ComponentSet`s (`kit-button`, `kit-input`, `kit-select`, `kit-toggle`, `kit-badge`, `kit-avatar`, `kit-card`, `kit-stat-card`, `kit-table`, `kit-tabs`, `kit-modal`, `kit-toast`, `kit-navbar`, `kit-sidebar`, `kit-chart-svg`).
   - Call `canvas_set_tokens({ projectId, theme, tokens })` to customize or add project-specific semantic tokens (`$color.*`, `$radius.*`, `$space.*`, `$shadow.*`).

3. **Create or customize reusable component sets & variants**
   - Call `canvas_upsert_component({ projectId, component })` for domain-specific UI patterns.
   - Prefer `instance` nodes referencing `componentId` and `variant` inside screens instead of duplicating raw node subtrees. Use semantic primitives (`grid`, `control`, `table`, `vector`, `role: 'button' | 'card' | 'dialog' | 'heading' | 'tab' | 'nav'`) so compiled HTML renders real accessible elements with `:hover` / `:focus-visible` states.

4. **Stream or batch screens (`begin` → `upsert` or `canvas_apply_ops`)**
   - Call `canvas_begin_screen` before composing a screen to show a live skeleton on the canvas, then `canvas_upsert_screen`.
   - For multi-step edits, prefer `canvas_apply_ops({ projectId, expectedRevision?, summary?, dryRun?, ops })` so the whole batch validates and commits atomically (rolls back on any error).
   - Use `variables` + `bind` + `interactions[]` (`goto`, `openOverlay`, `closeOverlay`, `setVar`, `toggleVar`, `swapVariant`, `setTheme`) for interactive tabs/modals/forms/theme switches. Reserve inline `screen.script` strictly as an escape hatch for complex client-side logic (e.g. live table filtering/cart math).

5. **Self-verify & iterate safely**
   - Call `canvas_validate({ projectId })` before handing off to catch broken refs, undefined `$tokens`/`$vars`, duplicate IDs, unreachable screens, instance cycles, and WCAG `< 4.5:1` contrast issues.
   - Use `canvas_update_node` for surgical single-node edits and `canvas_history({ projectId, mode: 'list' | 'revert', rev? })` to inspect or roll back revisions.

## Tool Reference

| Tool | Purpose |
| --- | --- |
| `canvas_list_projects` | List all projects in `$DSH_HOME/state/vt-wireframe/` with current `revision`. |
| `canvas_get_state` | Compact project summary (`revision`, tokens, `variables`, components, pages, screens, `flows`). |
| `canvas_get_node` | Fetch one exact `screen`, `component`, or `node` (with resolved outline when applicable). |
| `canvas_apply_kit` | Load 3 starter themes + 15 linked `ComponentSet`s into a project (auto-creates if missing). |
| `canvas_set_tokens` | Validate and merge design tokens into a theme (auto-creates project if missing). |
| `canvas_upsert_component` | Validate and create/update a reusable component set with variants. |
| `canvas_begin_screen` | Start a screen with `status: "generating"` and auto-focus skeleton on canvas. |
| `canvas_upsert_screen` | Validate and publish a complete screen (`status: "ready"`) and focus it. |
| `canvas_update_node` | Patch, restyle, swap variant/component, override, replace slot, or append a child on one node. |
| `canvas_apply_ops` | Atomic multi-op transaction with `expectedRevision`, `dryRun`, rollback, and history snapshot. |
| `canvas_validate` | Static linter: schema, refs, tokens/vars, duplicates, reachability, cycles, WCAG contrast, script warnings. |
| `canvas_history` | List immutable revision snapshots or safely revert to a prior revision. |

## Persistence & Offline Export

- State lives globally under `$DSH_HOME/state/vt-wireframe/<projectId>/project.json` (atomic writes, owner-only API under `/wireframe/api/*`).
- All edits made via agent tools or the sidebar canvas sync immediately over SSE (`/wireframe/api/events`).
- Exporting (`GET /wireframe/api/projects/:id/export`, optional `?screen=<screenId>&download=1`) compiles a self-contained, zero-CDN offline HTML file with all design tokens, inline SVG icons, responsive layout CSS, and interactive `goto` navigation.
- Do **not** hand-write preview HTML, embed external CDN URLs, or inject raw `<script>` tags into screen JSON.

## Schema Details

Read [references/schema.md](references/schema.md) for v2 project, token, component set, screen, node, and `patch` shapes.
