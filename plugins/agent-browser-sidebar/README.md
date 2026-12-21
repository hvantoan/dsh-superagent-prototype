# Local web sidebar (`@local/dsh-agent-browser-sidebar`)

Adds a right-sidebar **Local web** tab backed by `agent-browser`, keeping one isolated Chromium profile per Session under `~/.dsh/agent-browser-sidebar/profiles`. Settings are centralized inside **`vt-agents → Settings → Local Browser`**.

## Features

- Live WebSocket stream proxied through DSH authentication (`auth: 'required'`, owner-only).
- Quick **Viewport** preset/custom switcher kept directly in the sidebar toolbar.
- Multi-tab strip, live Console drawer, and manual takeover / hand-back lock.
- Agent tools (`local_browser_open`, `local_browser_snapshot`, `local_browser_act`, `local_browser_inspect`) and embedded `local-browser-testing` skill.
- Unified UI built with DSH's runtime `@deepseek-ai/dsh-client-ui-primitives/client` (0 KB bundled UI library overhead).

## Unified Settings & Host Config API

Click the gear icon in the sidebar toolbar to jump straight to **`vt-agents → Settings → Local Browser`**. Preferences persist atomically (`0o600`) to `~/.dsh/agent-browser-sidebar/prefs.json` and take effect immediately (live-broadcast via `dsh:browser-config-updated`):

- `theme`: `auto` | `graphite` | `paper`
- `defaultViewport`: `desktop` (1280×800) | `tablet` (768×1024) | `mobile` (390×844) | `custom` (240–3840 × 240–2400)
- `quickUrls`: up to 12 validated HTTP(S) URLs shown on the empty preview state
- `streamMaxFps`: integer `1–30` (default `12`)
- `maxActSteps`: integer `1–50` (default `15`) enforced by `local_browser_act`
- `profileRoot`: displayed read-only

Owner-only endpoints (`auth: 'required'`):
- `GET/POST /agent-browser-sidebar/config`
- `GET/POST /agent-browser-sidebar/api`
- `GET/POST /agent-browser-sidebar/pending`
- `GET/POST /agent-browser-sidebar/control`
- `WS /agent-browser-sidebar/stream`

## Development & Verification

```bash
pnpm --dir plugins/agent-browser-sidebar build
node plugins/agent-browser-sidebar/check.mjs
```
