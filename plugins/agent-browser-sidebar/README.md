# Sidebar Local Web

Adds a **Local web** tab to the right sidebar of DeepSeek Harness. The page runs in `agent-browser` with its own Chromium profile, and the tab streams the live viewport through agent-browser's built-in WebSocket stream, proxied behind DSH authentication.

## Use

1. Open the right sidebar and choose **Local web** from the tab guide.
2. Enter an address such as `localhost:3000`; `http://` is added when the scheme is missing.
3. Use **Back**, **Forward**, **Reload**, and **Go**. Click, scroll, type, or paste (`Ctrl+V` / `Cmd+V`) inside the viewport to control the page. Press `Esc` while the viewport has focus to return to the toolbar.
4. Use the size row to preview responsive layouts: pick **Desktop** (1280×800), **Tablet** (768×1024), or **Mobile** (390×844), or enter a custom width and height (240–3840 × 240–2400) and press **Apply**. The page reflows in the real browser viewport; the stream scales to fit the sidebar.

Each Session has one Local web tab, mapped to one agent-browser session and one
isolated profile under `~/.dsh/agent-browser-sidebar/profiles/<id>`. The browser does
not use your system browser profile. Closing the tab closes its agent-browser session
but keeps the profile, so reopening the tab in the same Session restores cookies and
logins.

## Agent tool

The plugin registers the `local_browser_open` tool. Call it with a URL to open that
page in the current Session's Local web; the sidebar tab is opened and revealed
while the Session is on screen.

```json
{ "url": "localhost:3000" }
```

The tool returns the normalized URL and whether the browser opened. It does not
return page content. A pending reveal is delivered to the next connected GUI that
shows the Session.

If a Local web is already running for the Session when the sidebar loads, its
tab is resumed automatically.

## Configuration

Defaults work without configuration. The bundle row accepts two optional fields:

```yaml
- id: agent-browser-sidebar
  name: '@local/dsh-agent-browser-sidebar'
  config:
    command: agent-browser            # executable name or absolute path
    profileRoot: /absolute/profile/dir
```

`profileRoot` defaults to `$DSH_HOME/agent-browser-sidebar/profiles` (or
`~/.dsh/agent-browser-sidebar/profiles`). `agent-browser` must be on the PATH of
the DSH host process.

## Limitations

- One Local web tab per Session; navigate inside it to view another site.
- The size presets change the CSS viewport only; touch input, mobile user agents, and device pixel ratio are not emulated.
- `local_browser_open` only shows the page to the user; it returns no page content to the agent.
- Keyboard input is forwarded as key events; IME composition is not supported, but pasting text into a focused field works through the clipboard.
- The page is streamed as an image on a canvas. Screen readers can reach the toolbar and the viewport control hint, but cannot read the remote page content.
- The tab must stay mounted to keep streaming; the browser stays running after switching tabs and restores when the tab is shown again.
