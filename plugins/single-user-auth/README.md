# Single-user login and remote MCP for DSH Web

`@local/dsh-single-user-auth` adds one browser account to a DSH Web profile and a Streamable HTTP MCP endpoint for sending tasks to Sessions.

## Login

- Open `/login`. When no account exists, the form creates the single account (username, password, confirmation). Later visits only sign in.
- After login a signed, HttpOnly session cookie frames an owner Peer; it expires after 30 days or when the Host restarts.
- `/account` changes the password (requires the current password; signs out every session) and logs out.
- The launch-token, QR and pairing providers remain available unless their profile rows are disabled. Disable `authentication-token` and `remote-connection` in the profile patch to make the account the only sign-in path.
- Account state lives at `$DSH_HOME/state/single-user-auth/account.json` by default; set `stateFile` in the row config to move it. Password hashes use scrypt.

## MCP

- Endpoint: `POST /mcp` (JSON-RPC 2.0, stateless Streamable HTTP).
- Authentication: HTTP Basic with the same username/password, or the browser session cookie.
- Tool `send_task` takes `prompt` and an optional `session_id`. Without `session_id` it creates a Session with the Host default working directory; the task runs asynchronously and the tool returns `{ session_id, accepted, created }`.
- Example client command (McpServer-style clients that accept headers):

```sh
# initialize
curl -sS https://your-host/mcp -u 'user:password' -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"1"}}}'
```

## Configuration

```yaml
- id: single-user-auth
  config:
    stateFile: /absolute/path/account.json   # optional
```

## Known limits

- Single owner account only; no per-user permissions.
- Sessions are in memory: restarting DSH requires signing in again.
- Reaching the Web UI over the network should use HTTPS and trusted hosts as DSH requires; the cookie is marked `Secure` when TLS or `x-forwarded-proto: https` is present.
- `/mcp` only accepts POST and uses a minimal MCP method set (`initialize`, `ping`, `tools/list`, `tools/call`, notifications ignored).