# vt-wireframe (v0.2.0 — Scene Graph Canvas)

Figma/Pencil-style Scene Graph UI design tool embedded as a DeepSeek Harness right-sidebar tab (with DSH Fullscreen support).

## What it provides

- **Scene Graph Design System Core (`src/core/`):** Pure ESM engine with `frame`, `stack` (Auto-Layout flex), `text`, `rect`, `image`, `icon` (built-in SVG subset), `slot`, `componentSet` (multi-axis **Variant Matrix**), and `instance` (**nested instances**, **property overrides**, **slot children**, and **`swapInstance`**) with cycle detection and max-depth protection.
- **Design Tokens:** Global theme variables (`$color.*`, `$space.*`, `$radius.*`, `$font.*`, `$size.*`) compiled to CSS custom properties (`--wf-token-*`). Editing a token or Master Component updates every referencing instance live.
- **Infinite Canvas (`@xyflow/react` v13):** Pan/zoom, multi-artboard layout (`mobile`, `tablet`, `web`, `desktop`), `ComponentSet` variant matrices, `MiniMap`, **Auto-Arrange**, **Pages**, **Layers / Assets / Tokens** panel, and **Properties Inspector**.
- **Interactive Preview (Sandboxed):** Runs compiled HTML/CSS inside `<iframe sandbox="allow-scripts">` (never `allow-same-origin`) with per-artboard nonce + `event.source` validation for `data-wf-goto` navigation.
- **AI Agent Tools & SSE (`src/host/`):** Registers 8 tools (`canvas_list_projects`, `canvas_get_state`, `canvas_get_node`, `canvas_set_tokens`, `canvas_upsert_component`, `canvas_begin_screen`, `canvas_upsert_screen`, `canvas_update_node`) with live SSE push (Skeleton card + auto-camera focus when the agent starts a screen).
- **Offline HTML Export:** Exports one screen or the entire project to a self-contained `.html` file with zero external CDN URLs and offline `data-wf-goto` screen switching.
- **Global Storage:** Stores projects atomically under `$DSH_HOME/state/vt-wireframe/<project-id>/project.json` (mode `0o700`/`0o600`), never touching user repositories. On first run with an empty state directory, seeds **TaskFlow DS**.

## Layout

| Path | Role |
| --- | --- |
| `src/core/` | Pure ESM Scene Graph schema, token/instance resolver, icons, layout, HTML/CSS compiler, seed project |
| `src/host/` | Global atomic store, SSE event bus, owner-only `/wireframe/api/*` routes, 8 `canvas_*` tools |
| `src/client/` | React 19 + `@xyflow/react` right-sidebar workspace (`tsdown` bundles into `client.js`) |
| `skill/` | Updated v2 `wireframe` skill (`SKILL.md` + `references/schema.md`) |
| `check.mjs` | Unit, security, storage, SSE, agent tool lifecycle, and offline export self-check |

## Commands

```sh
pnpm run build      # bundles src/client/index.jsx -> client.js (React 19 externalized)
pnpm run typecheck  # tsc --noEmit -p tsconfig.json
node check.mjs      # full unit + host integration + security self-check
```

## Security notes

- All `/wireframe/api/*` routes require `auth: 'required'` and `peer.principal.kind === 'owner'`, enforcing strict ID validation and path containment.
- Preview iframes strictly use `sandbox="allow-scripts"` without `allow-same-origin`; `postMessage` requires `event.source === iframeRef.current.contentWindow` and a fresh per-screen cryptographic nonce.
- Token values are sanitized against CSS injection; image URLs block `javascript:` and `data:text/html`; inline preview scripts escape `</script`.
- Exported HTML contains zero external CDN URLs.

## Setup

The skill expects `~/.dsh/skills/wireframe` to point at `plugins/wireframe/skill`:

```sh
ln -s "$PWD/plugins/wireframe/skill" ~/.dsh/skills/wireframe
```

Note: In `vt-agents` orchestrated sessions where `src/app/sessions.ts` enforces a tool `restrict` allowlist, only allowlisted tools are visible to managed workers. Standard DSH chat sessions expose all tools registered via `ctx.tools.register`. Restart DSH after updating host code; client bundle changes load on page refresh.
