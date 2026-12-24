# vt-wireframe

Wireframe editor for DeepSeek Harness: a Figma-like right-sidebar tab (canvas, layers, coordinate panel, live JSON) that exports standalone HTML.

## What it provides

- **Wireframe tab** in the right sidebar (`+` → Wireframe). Canvas editing: select, drag, resize, add elements, edit x/y/w/h and type-specific fields, or edit the whole spec in the JSON tab. Open JSON / Save JSON work on a workspace file via the File System Access API, with download fallback; Export HTML downloads the static preview.
- **`wireframe` skill** in `skill/`, symlinked to `~/.dsh/skills/wireframe`: the agent writes `wireframes/<name>.json`, runs `node ~/.dsh/skills/wireframe/scripts/render.mjs wireframes/<name>.json`, and opens the HTML with `sidebar_open`.
- **Host route** `/wireframe/*` (owner-authenticated): serves `editor/` and `skill/` read-only.

## Layout

| Path | Role |
| --- | --- |
| `index.js` | Host plugin: registers the static route |
| `client.js` | Client plugin: registers the sidebar tab type and iframe pane |
| `editor/` | Editor page (vanilla JS, no build step) |
| `skill/scripts/core.mjs` | Shared renderer + validation, imports cleanly in Node and the browser |
| `skill/scripts/render.mjs` | CLI: JSON → static HTML |
| `skill/scripts/render.test.mjs` | `node --test render.test.mjs` |

## Setup

The skill expects `~/.dsh/skills/wireframe` to point at `plugins/wireframe/skill`:

```sh
ln -s "$PWD/plugins/wireframe/skill" ~/.dsh/skills/wireframe
```

Install the bundle into the active profile with `plugin_manager` (`link:<abs path>`) or add the link dependency and bundle name to the profile `package.json`. No build step; changing host code needs a DSH restart, client/editor files reload on page refresh.
