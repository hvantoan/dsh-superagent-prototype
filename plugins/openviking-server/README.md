# OpenViking server (`vt-openviking-server`)

A local DeepSeek Harness bundle that starts the local OpenViking server when DSH boots and adds an **OpenViking** page under `vt-agents -> Settings` to start/restart the server and pick its models from DSH providers.

## Behavior

- Before spawning, the plugin probes `GET <url>/health`. A server that already answers is reused and is not stopped when the plugin unloads.
- Otherwise it runs `openviking-server`, waits up to `startupTimeoutMs` for `/health`, and appends the server's stdout/stderr to `logPath`. Only a process this plugin started is stopped when the plugin unloads.
- The settings page calls the host routes below. Start and Restart are explicit actions; restarting stops the owned process, or — when another process owns the port — stops it only after confirming its command line is the configured `command`. Then it starts a fresh server.
- "Save and restart" reads the selected `llm-pi-ai` provider and model from DSH settings, resolves the provider API key through DSH credentials on the host, probes the embedding endpoint for its dimension, and merges `embedding.dense` and `vlm` into `ov.conf` (provider `openai`, `api_base`, `api_key`, `model`, `encoding_format: float`). Other keys in `ov.conf` are preserved and the file is written atomically with mode `600`.
- When the embedding model changes while a vector collection exists, OpenViking refuses to start with the old vectors. The save is first rejected with `409 EMBEDDING_REBUILD_REQUIRED`; confirming from the page stops the server, renames the old collection directory to `<name>.bak-<timestamp>`, writes the config, restarts, and runs `openviking reindex viking:// --mode vectors_only --wait true` to rebuild vectors. If startup fails, the previous config and collection are restored.
- API keys are never sent to the browser; responses include only model, base URL, dimension and key presence.
- It does not install OpenViking or create the client `~/.openviking/ovcli.conf`. The server executable must already be available (`uv tool install openviking`).

## Settings routes

Owner-only, DSH-authenticated routes registered under `/openviking-server`:

| Route | Method | Purpose |
| --- | --- | --- |
| `/openviking-server` | GET | Server status, public model config, providers and their model catalogs. |
| `/openviking-server/start` | POST | Start the server when it is down. |
| `/openviking-server/restart` | POST | Restart the server and wait for `/health`. |
| `/openviking-server/config` | POST | Validate `{ embedding: { providerId, model }, vlm: { providerId, model }, rebuildIndex? }`, write `ov.conf`, restart (and rebuild the vector index when an embedding change is confirmed). |

## Plugin configuration

Set these under the `openviking-server` row in the profile's `cordis.patch.yml`:

| Field | Default | Meaning |
| --- | --- | --- |
| `command` | `openviking-server` | Executable; a bare name resolves through `PATH`. Also the command name checked before stopping a process the plugin did not start. |
| `configPath` | empty | Passed as `--config`; empty uses the server's default `~/.openviking/ov.conf`. Also the file the settings page edits. |
| `url` | `http://127.0.0.1:1933` | Health URL prefix and port used to find a foreign listener on Restart. |
| `startupTimeoutMs` | `30000` | Health wait after spawning. |
| `logPath` | `~/.openviking/logs/server.log` | Server stdout/stderr log. |
| `cliCommand` | `openviking` | OpenViking CLI used to reindex content after an embedding model change. |

## Build and verification

```bash
pnpm --dir plugins/openviking-server build
node plugins/openviking-server/check.mjs
```

The check runs against fake servers, a fake reindex CLI and a temporary `ov.conf` only: it confirms autostart/stop, reuse of a healthy server, provider discovery without secret leaks, embedding dimension probing, model validation, config merging and permissions, the rebuild confirmation flow, and the settings routes including restart.
