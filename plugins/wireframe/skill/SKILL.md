---
name: wireframe
description: Draw low-fidelity UI wireframes as JSON and open the rendered preview in the DSH right sidebar. Use when the user asks to sketch, wireframe, or mock up a screen or product interface for web, mobile, or desktop.
---

# Wireframe

Wireframing for DSH: the JSON file is the source of truth, a renderer turns it into a static HTML preview, and a Figma-like editor tab edits the same JSON on a canvas.

## Workflow

1. Pick the device: `mobile` (390×844), `web` (1280×800), or `desktop` (1440×900). If the user did not say, infer from the product or ask once. A screen may override `width`/`height`.
2. Pick the JSON file. For a new wireframe use `wireframes/<kebab-name>.json` in the current workspace (create the folder). To change an existing wireframe, edit its JSON in place.
3. Write or edit the JSON. Element fields and defaults are in [references/schema.md](references/schema.md). Keep it low-fidelity and grayscale; use only the built-in element types.
4. Render: `node ~/.dsh/skills/wireframe/scripts/render.mjs wireframes/<name>.json`. It writes `wireframes/<name>.html` next to the JSON and prints the path.
5. Show it: call `sidebar_open` on the HTML file. On later edits, re-run the renderer; the preview reloads itself. If it does not, open the file again.
6. Reply briefly with what changed and the file path. Iterate from user feedback by editing the JSON and rendering again.

## Editor tab

The user can also edit visually: open the right sidebar, click `+`, and pick **Wireframe**. The editor has:

- a canvas: click to select, drag to move, drag handles to resize, Delete/arrows on the keyboard;
- an Add palette and Layers list for the active screen;
- a Design panel with the selected element's x/y/w/h and type-specific fields, plus screen size/background;
- a JSON tab with the whole spec, validated live;
- Open JSON / Save JSON for a workspace file (or download when the browser has no file picker), and Export HTML for the standalone preview.

The editor autosaves to browser storage; it only writes the workspace JSON when the user clicks Save JSON. Use the rendered HTML + `sidebar_open` for chat-driven previews, or point the user to the editor tab for manual work.

## Rules

- Every element needs `type`, `x`, `y`, `w`, `h` in px from the screen's top-left corner.
- Array order is draw order: earlier elements sit underneath later ones.
- Use one screen per state or page; use several screens for a flow (e.g. Login, Home, Detail).
- One renderer call after each batch of edits. If it reports errors, fix the JSON and re-run.
- Never hand-write the preview HTML, and never add scripts, links, or external assets to the JSON.
- Keep the JSON and HTML files together in the same folder.
