/**
 * Host entry of `vt-openviking-server`.
 *
 * Starts the local OpenViking server when DSH boots and exposes owner-only
 * routes for the settings page: server status, Start/Restart controls, and
 * model configuration written to ov.conf using models from DSH providers.
 */
import { homedir } from 'node:os'
import { join } from 'node:path'
import s from '@deepseek-ai/schemastery'
import { listDshProviders, probeEmbeddingDimension, resolveDshProvider } from './src/host/dsh-providers.js'
import { applyModelSelection, publicConfig, readConfig, writeConfig } from './src/host/ov-config.js'
import { createServerControl } from './src/host/server-control.js'
import { backupCollection, hasVectorCollection, reindexAll, restoreCollection } from './src/host/vector-index.js'

export const name = 'vt-openviking-server'

export const Config = s.object({
  command: s.string().default('openviking-server').description('OpenViking server executable; a bare name is resolved through PATH.'),
  configPath: s.string().default('').description('Server ov.conf passed with --config. Empty lets the server use its own default.'),
  url: s.string().default('http://127.0.0.1:1933').description('Server URL checked before starting.'),
  startupTimeoutMs: s.natural().min(1000).max(120000).default(30000).description('How long to wait for /health after spawning, in milliseconds.'),
  logPath: s.string().default('').description('Server stdout/stderr log file. Empty uses ~/.openviking/logs/server.log.'),
  cliCommand: s.string().default('openviking').description('OpenViking CLI used to reindex content after an embedding model change.'),
})

const ROUTE = '/openviking-server'
const MAX_BODY_BYTES = 4096

function expandHome(value) {
  if (value === '~') return homedir()
  if (value.startsWith('~/')) return join(homedir(), value.slice(2))
  return value
}

class HttpError extends Error {
  constructor(status, message, code) {
    super(message)
    this.status = status
    this.code = code
  }
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
  })
  res.end(JSON.stringify(payload))
}

async function readJson(req) {
  const chunks = []
  let total = 0
  for await (const chunk of req) {
    total += chunk.length
    if (total > MAX_BODY_BYTES) throw new HttpError(413, 'Request body is too large')
    chunks.push(chunk)
  }
  const text = Buffer.concat(chunks).toString('utf8')
  if (!text.trim()) return {}
  try {
    const parsed = JSON.parse(text)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new HttpError(400, 'Request body must be a JSON object')
    }
    return parsed
  } catch (error) {
    if (error instanceof HttpError) throw error
    throw new HttpError(400, 'Invalid JSON body')
  }
}

function requireOwner(peer) {
  if (peer?.principal?.kind !== 'owner') {
    throw new HttpError(403, 'Only the local owner may manage the OpenViking server')
  }
}

function readSelection(value, label) {
  const providerId = typeof value?.providerId === 'string' ? value.providerId.trim() : ''
  const model = typeof value?.model === 'string' ? value.model.trim() : ''
  if (!providerId || !model) throw new HttpError(400, `${label} provider and model are required`)
  if (providerId.length > 100 || model.length > 200) throw new HttpError(400, `${label} selection is too long`)
  return { providerId, model }
}

export function apply(ctx, config = {}) {
  const url = (config.url || 'http://127.0.0.1:1933').replace(/\/+$/, '')
  const command = config.command || 'openviking-server'
  const explicitConfigPath = expandHome(config.configPath || '')
  const configFile = explicitConfigPath || join(homedir(), '.openviking', 'ov.conf')
  const logPath = expandHome(config.logPath || '') || join(homedir(), '.openviking', 'logs', 'server.log')
  const startupTimeoutMs = config.startupTimeoutMs ?? 30000
  const cliCommand = config.cliCommand || 'openviking'

  const log = (level, message) => {
    try {
      ctx.logger?.[level]?.(`openviking-server: ${message}`)
    } catch {
      // Logging must never break startup.
    }
  }

  const control = createServerControl({
    command,
    configPath: explicitConfigPath,
    url,
    startupTimeoutMs,
    logPath,
    log,
  })

  async function payload() {
    let view = null
    let configError = null
    try {
      view = publicConfig(readConfig(configFile))
    } catch (error) {
      configError = error instanceof Error ? error.message : String(error)
    }
    return { server: await control.status(), config: view, configError, configPath: configFile }
  }

  async function resolveSelection(label, selection) {
    const provider = await resolveDshProvider(ctx, selection.providerId)
    if (!provider) throw new HttpError(400, `Unknown DSH provider: ${selection.providerId}`)
    if (!provider.models.some((model) => model.id === selection.model)) {
      throw new HttpError(400, `Model "${selection.model}" is not offered by provider "${selection.providerId}"`)
    }
    if (!provider.apiKey) {
      throw new HttpError(400, `Provider "${selection.providerId}" has no API key available in DSH credentials`)
    }
    return provider
  }

  async function save(body) {
    const embeddingSelection = readSelection(body.embedding, 'Embedding')
    const vlmSelection = readSelection(body.vlm, 'VLM')
    const embedding = await resolveSelection('Embedding', embeddingSelection)
    const vlm = await resolveSelection('VLM', vlmSelection)

    let dimension
    try {
      dimension = await probeEmbeddingDimension(embedding, embeddingSelection.model)
    } catch (error) {
      throw new HttpError(400, error instanceof Error ? error.message : 'Embedding probe failed')
    }

    let current
    try {
      current = readConfig(configFile)
    } catch (error) {
      throw new HttpError(500, `Cannot read ${configFile}: ${error instanceof Error ? error.message : error}`)
    }

    const currentDense = current.embedding?.dense ?? {}
    const embeddingChanged =
      currentDense.provider !== 'openai' ||
      currentDense.api_base !== embedding.baseUrl ||
      currentDense.model !== embeddingSelection.model ||
      currentDense.dimension !== dimension
    const rebuild = embeddingChanged && hasVectorCollection(current)
    if (rebuild && body.rebuildIndex !== true) {
      throw new HttpError(
        409,
        'Changing the embedding model requires rebuilding the vector index. Confirm to back up the current index, apply the new model and reindex all content.',
        'EMBEDDING_REBUILD_REQUIRED',
      )
    }

    const next = applyModelSelection(current, {
      embedding: { baseUrl: embedding.baseUrl, apiKey: embedding.apiKey, model: embeddingSelection.model, dimension },
      vlm: { baseUrl: vlm.baseUrl, apiKey: vlm.apiKey, model: vlmSelection.model },
    })

    let backup = null
    if (rebuild) {
      try {
        await control.stop()
      } catch (error) {
        throw new HttpError(500, `Cannot stop the server before rebuilding the index: ${error instanceof Error ? error.message : error}`)
      }
      try {
        backup = backupCollection(current)
      } catch (error) {
        await control.start().catch(() => {})
        throw new HttpError(500, `Cannot back up the vector index: ${error instanceof Error ? error.message : error}`)
      }
    }

    try {
      writeConfig(configFile, next)
    } catch (error) {
      if (rebuild) {
        try {
          restoreCollection(current, backup)
        } catch {
          // Keep the backup on disk if it cannot be moved back.
        }
        await control.start().catch(() => {})
      }
      throw new HttpError(500, `Cannot write ${configFile}: ${error instanceof Error ? error.message : error}`)
    }

    let restartError = null
    try {
      if (rebuild) await control.start()
      else await control.restart()
    } catch (error) {
      if (rebuild) {
        try {
          writeConfig(configFile, current)
          restoreCollection(current, backup)
          await control.start()
          restartError = `Server failed to start with the new config; previous config and index were restored. ${error instanceof Error ? error.message : error}`
        } catch (rollbackError) {
          restartError = `Server failed to start and rollback failed: ${error instanceof Error ? error.message : error}; ${rollbackError instanceof Error ? rollbackError.message : rollbackError}`
        }
      } else {
        restartError = error instanceof Error ? error.message : String(error)
      }
    }

    let reindex = null
    let reindexError = null
    if (rebuild && !restartError) {
      try {
        reindex = await reindexAll(cliCommand)
      } catch (error) {
        reindexError = error instanceof Error ? error.message : String(error)
      }
    }

    return { ...(await payload()), restartError, reindex, reindexError, indexBackup: backup }
  }

  ctx.effect(() => {
    void control.start().catch((error) => {
      log('warn', `startup failed: ${error instanceof Error ? error.message : error}`)
    })
    return () => control.dispose()
  }, 'openviking-server: lifecycle')

  ctx.inject(['webServer'], (scope) => {
    if (!scope.webServer?.register) return
    const route = (path, methods, run) => {
      scope.effect(() => scope.webServer.register({
        kind: 'exact',
        path,
        auth: 'required',
        handler: async (req, res, peer) => {
          try {
            requireOwner(peer)
            if (!methods.includes(req.method)) {
              res.setHeader('allow', methods.join(', '))
              throw new HttpError(405, 'Method not allowed')
            }
            const body = req.method === 'POST' ? await readJson(req) : {}
            sendJson(res, 200, await run(body))
          } catch (error) {
            sendJson(res, error instanceof HttpError ? error.status : 500, {
              error: error instanceof Error ? error.message : 'Unexpected error',
              ...(error instanceof HttpError && error.code ? { code: error.code } : {}),
            })
          }
        },
      }), `openviking-server: route ${path}`)
    }

    route(ROUTE, ['GET'], async () => ({ ...(await payload()), providers: await listDshProviders(ctx) }))
    route(`${ROUTE}/start`, ['POST'], async () => {
      await control.start()
      return payload()
    })
    route(`${ROUTE}/restart`, ['POST'], async () => {
      await control.restart()
      return payload()
    })
    route(`${ROUTE}/config`, ['POST'], save)
  })
}
