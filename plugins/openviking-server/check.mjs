/** Runnable self-check for vt-openviking-server. */
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { apply, Config } from './index.js'
import { listDshProviders, probeEmbeddingDimension } from './src/host/dsh-providers.js'

const dir = mkdtempSync(join(tmpdir(), 'openviking-server-check-'))
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
const children = []
const harnesses = []
let providerServer = null

function freePort() {
  return new Promise((resolve, reject) => {
    const probe = createServer()
    probe.once('error', reject)
    probe.listen(0, '127.0.0.1', () => {
      const port = probe.address().port
      probe.close(error => (error ? reject(error) : resolve(port)))
    })
  })
}

async function reachable(port) {
  try {
    return (await fetch(`http://127.0.0.1:${port}/health`, { signal: AbortSignal.timeout(500) })).ok
  } catch {
    return false
  }
}

function makeHarness(options = {}) {
  const cleanups = []
  const messages = []
  const routes = []
  const scope = {
    effect(callback) {
      return callback()
    },
    webServer: {
      register(route) {
        routes.push(route)
        return () => {
          const index = routes.indexOf(route)
          if (index >= 0) routes.splice(index, 1)
        }
      },
    },
  }
  const ctx = {
    logger: {
      info: message => messages.push(['info', message]),
      warn: message => messages.push(['warn', message]),
    },
    effect(callback) {
      const cleanup = callback()
      if (typeof cleanup === 'function') cleanups.push(cleanup)
      return cleanup
    },
    inject(_names, callback) {
      callback(scope)
    },
    get(name) {
      return options.services?.[name]
    },
  }
  const harness = {
    ctx,
    messages,
    routes,
    dispose() {
      for (const cleanup of cleanups.splice(0).reverse()) cleanup()
    },
  }
  harnesses.push(harness)
  return harness
}

async function callRoute(routes, method, path, body, peer = { principal: { kind: 'owner' } }) {
  const route = routes.find(candidate => candidate.path === path)
  if (!route) throw new Error(`missing route ${path}`)
  const req = {
    method,
    async *[Symbol.asyncIterator]() {
      if (body !== undefined) yield Buffer.from(JSON.stringify(body))
    },
  }
  let status = 200
  let text = ''
  const res = {
    setHeader() {},
    writeHead(code) {
      status = code
      return this
    },
    end(chunk) {
      text += chunk ?? ''
    },
  }
  await route.handler(req, res, peer)
  return { status, body: text ? JSON.parse(text) : null }
}

function fakeServerScript(name, markerPath, port) {
  const script = join(dir, name)
  writeFileSync(
    script,
    `#!/usr/bin/env node
import { writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
writeFileSync(${JSON.stringify(markerPath)}, 'started')
createServer((req, res) => {
  res.writeHead(req.url === '/health' ? 200 : 404, { 'content-type': 'application/json' })
  res.end(req.url === '/health' ? '{"healthy":true}' : '{}')
}).listen(${port}, '127.0.0.1')
`,
  )
  chmodSync(script, 0o755)
  return script
}

try {
  const parsed = Config({})
  assert.equal(parsed.url, 'http://127.0.0.1:1933')
  assert.equal(parsed.startupTimeoutMs, 30000)

  // 1. Spawns the server when none is running, then stops the process it started.
  const spawnedPort = await freePort()
  const marker = join(dir, 'spawned.marker')
  const script = fakeServerScript('fake-server.mjs', marker, spawnedPort)
  const first = makeHarness()
  apply(first.ctx, { command: script, url: `http://127.0.0.1:${spawnedPort}`, startupTimeoutMs: 10000, logPath: join(dir, 'server.log') })

  for (let i = 0; i < 60 && !(await reachable(spawnedPort)); i++) await wait(100)
  assert.equal(await reachable(spawnedPort), true, 'plugin spawned the fake server')
  assert.equal(existsSync(marker), true, 'fake server started once')
  for (let i = 0; i < 20 && !first.messages.some(([, message]) => message.includes('started at')); i++) await wait(100)
  assert.ok(first.messages.some(([, message]) => message.includes('started at')), 'startup is logged')

  first.dispose()
  for (let i = 0; i < 60 && (await reachable(spawnedPort)); i++) await wait(100)
  assert.equal(await reachable(spawnedPort), false, 'plugin stopped the process it started')

  // 2. Reuses an already healthy server and leaves it running after unload.
  const existingPort = await freePort()
  const existingMarker = join(dir, 'existing.marker')
  const existingScript = fakeServerScript('existing-server.mjs', existingMarker, existingPort)
  const existingProc = spawn(process.execPath, [existingScript], { stdio: 'ignore' })
  children.push(existingProc)
  for (let i = 0; i < 60 && !(await reachable(existingPort)); i++) await wait(100)
  assert.equal(await reachable(existingPort), true, 'pre-existing server answers health')

  const unusedMarker = join(dir, 'not-spawned.marker')
  const unusedScript = fakeServerScript('unused-server.mjs', unusedMarker, existingPort)
  const second = makeHarness()
  apply(second.ctx, { command: unusedScript, url: `http://127.0.0.1:${existingPort}`, startupTimeoutMs: 3000, logPath: join(dir, 'second.log') })
  await wait(800)
  assert.equal(existsSync(unusedMarker), false, 'plugin did not spawn over a healthy server')
  assert.ok(second.messages.some(([, message]) => message.includes('already running')), 'reuse is logged')
  second.dispose()
  await wait(200)
  assert.equal(await reachable(existingPort), true, 'plugin leaves a pre-existing server running')
  existingProc.kill('SIGTERM')
  await wait(100)

  // 2b. Restart takes over a healthy server this plugin reused but did not start.
  const takePort = await freePort()
  const takeMarker = join(dir, 'take.marker')
  const takeScript = fakeServerScript('take-server.mjs', takeMarker, takePort)
  const foreign = spawn(takeScript, [], { stdio: 'ignore' })
  children.push(foreign)
  for (let i = 0; i < 60 && !(await reachable(takePort)); i++) await wait(100)
  assert.equal(await reachable(takePort), true, 'foreign server is up')

  const takeover = makeHarness()
  apply(takeover.ctx, { command: takeScript, url: `http://127.0.0.1:${takePort}`, startupTimeoutMs: 10000, logPath: join(dir, 'take.log') })
  await wait(400)
  let taken = await callRoute(takeover.routes, 'POST', '/openviking-server/restart', {})
  assert.equal(taken.status, 200, 'restart route accepts a reused server')
  assert.equal(taken.body.server.running, true)
  assert.equal(taken.body.server.managed, true, 'restarted server is owned by the plugin')
  await new Promise(resolve => {
    if (foreign.exitCode !== null || foreign.signalCode !== null) return resolve()
    foreign.once('exit', resolve)
    setTimeout(resolve, 2000)
  })
  assert.ok(foreign.exitCode !== null || foreign.signalCode !== null, 'pre-existing matching server was stopped on restart')
  takeover.dispose()
  for (let i = 0; i < 60 && (await reachable(takePort)); i++) await wait(100)
  assert.equal(await reachable(takePort), false, 'plugin stops the server it took over')

  // 3. Provider discovery, embedding probe, and config persistence through routes.
  const providerPort = await freePort()
  const providerKey = 'secret-test-key'
  providerServer = createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/v1/models') {
      res.writeHead(200, { 'content-type': 'application/json' })
      res.end(JSON.stringify({ data: [{ id: 'chat-model' }, { id: 'embed-model' }, { id: 'embed-model-b' }] }))
      return
    }
    if (req.method === 'POST' && req.url === '/v1/embeddings') {
      let raw = ''
      req.on('data', chunk => { raw += chunk })
      req.on('end', () => {
        if (req.headers.authorization !== `Bearer ${providerKey}`) {
          res.writeHead(401)
          res.end('{"error":"unauthorized"}')
          return
        }
        const body = JSON.parse(raw || '{}')
        const dimensions = { 'embed-model': 8, 'embed-model-b': 16 }
        if (!(body.model in dimensions)) {
          res.writeHead(400)
          res.end('{"error":"unknown model"}')
          return
        }
        res.writeHead(200, { 'content-type': 'application/json' })
        res.end(JSON.stringify({ data: [{ embedding: new Array(dimensions[body.model]).fill(0.1) }] }))
      })
      return
    }
    res.writeHead(404)
    res.end()
  })
  await new Promise((resolve, reject) => {
    providerServer.once('error', reject)
    providerServer.listen(providerPort, '127.0.0.1', resolve)
  })

  const providerBaseUrl = `http://127.0.0.1:${providerPort}/v1`
  const services = {
    settings: {
      describe: () => [{
        ns: 'llm-pi-ai',
        value: {
          providers: {
            fake: {
              displayName: 'Fake Provider',
              apiKeyEnv: 'FAKE_KEY',
              baseURL: providerBaseUrl,
              api: 'openai-completions',
              models: [{ id: 'chat-model' }],
            },
          },
        },
      }],
    },
    credentials: {
      async readRecord() { return null },
      async resolve(name) { return name === 'FAKE_KEY' ? { value: providerKey } : null },
    },
  }

  const providers = await listDshProviders({ get: name => services[name] })
  assert.equal(providers.length, 1)
  assert.equal(providers[0].id, 'fake')
  assert.equal(providers[0].hasApiKey, true)
  assert.deepEqual(providers[0].models.map(model => model.id).sort(), ['chat-model', 'embed-model', 'embed-model-b'])
  assert.equal(JSON.stringify(providers).includes(providerKey), false, 'provider list does not expose the API key')
  assert.equal(await probeEmbeddingDimension({ baseUrl: providerBaseUrl, apiKey: providerKey }, 'embed-model'), 8)
  assert.equal(await probeEmbeddingDimension({ baseUrl: providerBaseUrl, apiKey: providerKey }, 'embed-model-b'), 16)

  const configPath = join(dir, 'ov.conf')
  writeFileSync(configPath, JSON.stringify({
    storage: { workspace: join(dir, 'data'), agfs: { backend: 'local' }, vectordb: { name: 'context', backend: 'local' } },
    embedding: { dense: { provider: 'ollama', model: 'old-embed', dimension: 768 } },
    vlm: { provider: 'openai-codex', model: 'old-vlm' },
  }))

  const cliMarker = join(dir, 'cli.marker')
  const cliScript = join(dir, 'fake-cli.mjs')
  writeFileSync(
    cliScript,
    `#!/usr/bin/env node
import { writeFileSync } from 'node:fs'
writeFileSync(${JSON.stringify(cliMarker)}, JSON.stringify(process.argv.slice(2)))
console.log(JSON.stringify({ ok: true, result: { rebuilt_records: 2, failed_records: 0 } }))
`,
  )
  chmodSync(cliScript, 0o755)

  const openvikingPort = await freePort()
  const ovMarker = join(dir, 'ov.marker')
  const ovScript = fakeServerScript('ov-server.mjs', ovMarker, openvikingPort)
  const harness = makeHarness({ services })
  apply(harness.ctx, {
    command: ovScript,
    configPath,
    cliCommand: cliScript,
    url: `http://127.0.0.1:${openvikingPort}`,
    startupTimeoutMs: 10000,
    logPath: join(dir, 'ov.log'),
  })
  for (let i = 0; i < 60 && !(await reachable(openvikingPort)); i++) await wait(100)
  assert.equal(await reachable(openvikingPort), true, 'fake OpenViking server is up')

  let result = await callRoute(harness.routes, 'GET', '/openviking-server')
  assert.equal(result.status, 200)
  assert.equal(result.body.server.running, true)
  assert.equal(result.body.config.embedding.model, 'old-embed')
  assert.equal(JSON.stringify(result.body).includes(providerKey), false, 'status payload has no secret')

  result = await callRoute(harness.routes, 'GET', '/openviking-server', undefined, {})
  assert.equal(result.status, 403, 'non-owner is rejected')

  result = await callRoute(harness.routes, 'POST', '/openviking-server/config', {
    embedding: { providerId: 'fake', model: 'missing-model' },
    vlm: { providerId: 'fake', model: 'chat-model' },
  })
  assert.equal(result.status, 400, 'unknown model is rejected')
  assert.equal(JSON.parse(readFileSync(configPath, 'utf8')).embedding.dense.model, 'old-embed', 'rejected save leaves config untouched')

  result = await callRoute(harness.routes, 'POST', '/openviking-server/config', {
    embedding: { providerId: 'fake', model: 'embed-model' },
    vlm: { providerId: 'fake', model: 'chat-model' },
  })
  assert.equal(result.status, 200)
  assert.equal(result.body.restartError, null)
  assert.equal(result.body.server.running, true, 'server is healthy after save restarts it')
  assert.equal(result.body.config.embedding.provider, 'openai')
  assert.equal(result.body.config.embedding.dimension, 8)
  assert.equal(result.body.config.vlm.model, 'chat-model')
  assert.equal(JSON.stringify(result.body).includes(providerKey), false, 'save response has no secret')

  const saved = JSON.parse(readFileSync(configPath, 'utf8'))
  assert.equal(saved.embedding.dense.provider, 'openai')
  assert.equal(saved.embedding.dense.api_base, providerBaseUrl)
  assert.equal(saved.embedding.dense.api_key, providerKey)
  assert.equal(saved.embedding.dense.dimension, 8)
  assert.equal(saved.embedding.dense.encoding_format, 'float')
  assert.equal(saved.vlm.provider, 'openai')
  assert.equal(saved.vlm.api_base, providerBaseUrl)
  assert.equal(saved.vlm.model, 'chat-model')
  assert.deepEqual(saved.storage, {
    workspace: join(dir, 'data'),
    agfs: { backend: 'local' },
    vectordb: { name: 'context', backend: 'local' },
  }, 'unrelated config is preserved')
  assert.equal(statSync(configPath).mode & 0o777, 0o600, 'ov.conf keeps owner-only permissions')

  // 4. An embedding change over an existing collection requires confirmation,
  // then backs up the collection and reindexes content through the CLI.
  const collectionPath = join(dir, 'data', 'vectordb', 'context')
  mkdirSync(collectionPath, { recursive: true })
  writeFileSync(join(collectionPath, 'collection_meta.json'), '{"Dimension": 8}')

  result = await callRoute(harness.routes, 'POST', '/openviking-server/config', {
    embedding: { providerId: 'fake', model: 'embed-model-b' },
    vlm: { providerId: 'fake', model: 'chat-model' },
  })
  assert.equal(result.status, 409, 'embedding change over existing vectors asks for confirmation')
  assert.equal(result.body.code, 'EMBEDDING_REBUILD_REQUIRED')
  assert.equal(JSON.parse(readFileSync(configPath, 'utf8')).embedding.dense.model, 'embed-model', 'unconfirmed change leaves config untouched')
  assert.equal(existsSync(cliMarker), false, 'reindex does not run before confirmation')

  result = await callRoute(harness.routes, 'POST', '/openviking-server/config', {
    embedding: { providerId: 'fake', model: 'embed-model-b' },
    vlm: { providerId: 'fake', model: 'chat-model' },
    rebuildIndex: true,
  })
  assert.equal(result.status, 200)
  assert.equal(result.body.restartError, null)
  assert.equal(result.body.reindexError, null)
  assert.deepEqual(result.body.reindex, { rebuiltRecords: 2, failedRecords: 0 })
  assert.equal(result.body.config.embedding.model, 'embed-model-b')
  assert.equal(result.body.config.embedding.dimension, 16)
  assert.equal(result.body.server.running, true, 'server is healthy after rebuild')
  assert.ok(result.body.indexBackup && existsSync(join(result.body.indexBackup, 'collection_meta.json')), 'old collection is kept as a backup')
  assert.equal(existsSync(collectionPath), false, 'old collection directory was moved away')
  assert.equal(existsSync(cliMarker), true, 'reindex CLI ran')
  assert.ok(JSON.parse(readFileSync(cliMarker, 'utf8')).includes('vectors_only'), 'reindex used vectors_only')
  assert.equal(JSON.stringify(result.body).includes(providerKey), false, 'rebuild response has no secret')
  assert.equal(JSON.parse(readFileSync(configPath, 'utf8')).embedding.dense.dimension, 16)

  result = await callRoute(harness.routes, 'POST', '/openviking-server/restart', {})
  assert.equal(result.status, 200)
  assert.equal(result.body.server.running, true, 'restart route brings the server back')

  harness.dispose()
  for (let i = 0; i < 60 && (await reachable(openvikingPort)); i++) await wait(100)
  assert.equal(await reachable(openvikingPort), false, 'unload stops the owned server')
} finally {
  for (const harness of harnesses) {
    try {
      harness.dispose()
    } catch {
      // Best-effort cleanup after a failed assertion.
    }
  }
  for (const child of children) {
    if (child.exitCode === null) child.kill('SIGKILL')
  }
  if (providerServer?.listening) await new Promise(resolve => providerServer.close(resolve))
  rmSync(dir, { recursive: true, force: true })
}

console.log('openviking-server check passed')
