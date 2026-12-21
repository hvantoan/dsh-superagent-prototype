/**
 * Host entry of `@local/dsh-context-voice-input`.
 *
 * Exposes owner-only, DSH-authenticated HTTP routes for context-aware voice
 * dictation through 9Router (Stage 1 STT) and DSH `ctx.llm` (Stage 2 fixer).
 */
import { createHash } from 'node:crypto'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import s from '@deepseek-ai/schemastery'
import {
  collectContextPacket,
  extractHotwords,
  formatSttPrompt,
  GIT_CACHE_TTL_MS,
  MAX_CACHE_ENTRIES,
  pruneCache,
} from './src/host/context.js'
import {
  DEFAULT_FIXER_MODEL,
  DEFAULT_FIXER_TIMEOUT_MS,
  fixTranscriptWithContext,
} from './src/host/fixer.js'
import {
  listDshFixerModels,
  listDshSttProviders,
  resolveDshSttProviderConnection,
} from './src/host/dsh-providers.js'
import {
  DEFAULT_CHAT_AUDIO_MODEL,
  DEFAULT_PROXY_BASE_URL,
  DEFAULT_STT_MODEL,
  listProviderModels,
  listSttModels,
  normalizeBaseUrl,
  SttError,
  transcribeAudio,
} from './src/host/stt-adapter.js'
import {
  AudioValidationError,
  decodeBase64Audio,
  DEFAULT_MAX_AUDIO_BYTES,
  DEFAULT_MAX_DURATION_SECONDS,
  validateWave,
} from './src/host/wav.js'
import { redactSecrets } from './src/host/redact.js'

export const name = '@local/dsh-context-voice-input'
export const inject = ['webServer']

const ROUTE = '/context-voice'
const MAX_SMALL_BODY_BYTES = 64 * 1024
const PREFETCH_CACHE_TTL_MS = 20_000
const MODEL_CACHE_TTL_MS = 60_000
const DEFAULT_GLOSSARY = ['DSH', 'Cordis', 'Vitest', '9Router', 'vt-agents', 'agent-browser-sidebar']
const STT_MODES = new Set(['auto', 'transcriptions', 'chat-audio'])
const STT_SOURCES = new Set(['custom', 'dsh-provider'])
const LANGUAGES = new Set(['vi', 'en', 'auto'])

export const Config = s.object({
  sttSource: s.union(['custom', 'dsh-provider']).default('custom').volatile(),
  sttProviderId: s.string().default('').volatile(),
  proxyBaseUrl: s.string().default(DEFAULT_PROXY_BASE_URL).volatile(),
  proxyApiKey: s.string().default('').volatile(),
  sttMode: s.union(['auto', 'transcriptions', 'chat-audio']).default('auto').volatile(),
  sttModel: s.string().default(DEFAULT_STT_MODEL).volatile(),
  chatAudioModel: s.string().default(DEFAULT_CHAT_AUDIO_MODEL).volatile(),
  language: s.union(['vi', 'en', 'auto']).default('vi').volatile(),
  autoFix: s.boolean().default(true).volatile(),
  sendContext: s.boolean().default(true).volatile(),
  fixerProvider: s.string().default('').volatile(),
  fixerModel: s.string().default(DEFAULT_FIXER_MODEL).volatile(),
  fixerTimeoutMs: s.natural().min(500).max(15_000).default(DEFAULT_FIXER_TIMEOUT_MS).volatile(),
  maxAudioBytes: s.natural().min(1024).max(16 * 1024 * 1024).default(DEFAULT_MAX_AUDIO_BYTES).volatile(),
  maxDurationSeconds: s.number().min(1).max(300).default(DEFAULT_MAX_DURATION_SECONDS).volatile(),
  glossary: s.array(s.string()).default(DEFAULT_GLOSSARY).volatile(),
  prefsPath: s.string().default('').volatile(),
})

class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

function defaultPrefsPath() {
  return join(process.env.DSH_HOME || join(homedir(), '.dsh'), 'context-voice-input', 'prefs.json')
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
  })
  res.end(body)
}

async function readJson(req, maxBytes = MAX_SMALL_BODY_BYTES) {
  const chunks = []
  let total = 0
  for await (const chunk of req) {
    total += chunk.length
    if (total > maxBytes) {
      throw new HttpError(413, 'Request body is too large')
    }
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

function errorStatus(error) {
  if (error instanceof HttpError || error instanceof AudioValidationError || error instanceof SttError) {
    return error.status
  }
  return 500
}

function requireOwner(peer) {
  if (peer?.principal?.kind !== 'owner') {
    throw new HttpError(403, 'Only the local owner may use voice input')
  }
}

function originOf(baseUrl) {
  try {
    return new URL(normalizeBaseUrl(baseUrl)).origin
  } catch {
    return ''
  }
}

function unwrapVolatile(value) {
  return value && typeof value === 'object' && typeof value.get === 'function' ? value.get() : value
}

function strOr(value, fallback) {
  const unwrapped = unwrapVolatile(value)
  return typeof unwrapped === 'string' && unwrapped.length > 0 ? unwrapped : fallback
}

function strEmptyOr(value, fallback) {
  const unwrapped = unwrapVolatile(value)
  return typeof unwrapped === 'string' ? unwrapped : fallback
}

function boolOr(value, fallback) {
  const unwrapped = unwrapVolatile(value)
  return typeof unwrapped === 'boolean' ? unwrapped : fallback
}

function numOr(value, fallback) {
  const unwrapped = unwrapVolatile(value)
  return typeof unwrapped === 'number' && Number.isFinite(unwrapped) ? unwrapped : fallback
}

function resolveRawHostApiKey(rawConfig) {
  const cfgKey = unwrapVolatile(rawConfig.proxyApiKey)
  return (
    (typeof cfgKey === 'string' && cfgKey.trim()) ||
    (process.env.DSH_VOICE_API_KEY && process.env.DSH_VOICE_API_KEY.trim()) ||
    (process.env.NINEROUTER_API_KEY && process.env.NINEROUTER_API_KEY.trim()) ||
    ''
  )
}

/**
 * Only forward the Host API key when effectiveBaseUrl shares the configured origin.
 * Prevents exfiltrating Host secrets if proxyBaseUrl is changed via UI prefs.
 */
function resolveApiKeyForOrigin(effectiveBaseUrl, trustedBaseUrl, rawHostApiKey) {
  if (!rawHostApiKey) return { apiKey: '', restricted: false }
  const effectiveOrigin = originOf(effectiveBaseUrl)
  const trustedOrigin = originOf(trustedBaseUrl)
  if (!effectiveOrigin || !trustedOrigin || effectiveOrigin !== trustedOrigin) {
    return { apiKey: '', restricted: true }
  }
  return { apiKey: rawHostApiKey, restricted: false }
}

function sanitizeGlossary(input) {
  if (Array.isArray(input)) {
    return input
      .filter((item) => typeof item === 'string')
      .map((item) => item.trim())
      .filter((item) => item.length > 0 && item.length <= 80)
      .slice(0, 100)
  }
  if (typeof input === 'string') {
    return input
      .split(/[,\n]/)
      .map((item) => item.trim())
      .filter((item) => item.length > 0 && item.length <= 80)
      .slice(0, 100)
  }
  return undefined
}

function sanitizePrefsPatch(body) {
  const patch = {}
  if (body.sttSource !== undefined) {
    if (typeof body.sttSource !== 'string' || !STT_SOURCES.has(body.sttSource)) {
      throw new HttpError(400, 'sttSource must be custom or dsh-provider')
    }
    patch.sttSource = body.sttSource
  }
  if (body.sttProviderId !== undefined) {
    const val = String(body.sttProviderId).trim()
    if (val.length > 120) throw new HttpError(400, 'Invalid sttProviderId')
    patch.sttProviderId = val
  }
  if (body.proxyBaseUrl !== undefined) {
    patch.proxyBaseUrl = normalizeBaseUrl(String(body.proxyBaseUrl))
  }
  if (body.sttMode !== undefined) {
    if (typeof body.sttMode !== 'string' || !STT_MODES.has(body.sttMode)) {
      throw new HttpError(400, 'sttMode must be auto, transcriptions, or chat-audio')
    }
    patch.sttMode = body.sttMode
  }
  if (body.sttModel !== undefined) {
    const val = String(body.sttModel).trim()
    if (!val || val.length > 160) throw new HttpError(400, 'Invalid sttModel')
    patch.sttModel = val
  }
  if (body.chatAudioModel !== undefined) {
    const val = String(body.chatAudioModel).trim()
    if (!val || val.length > 160) throw new HttpError(400, 'Invalid chatAudioModel')
    patch.chatAudioModel = val
  }
  if (body.language !== undefined) {
    if (typeof body.language !== 'string' || !LANGUAGES.has(body.language)) {
      throw new HttpError(400, 'language must be vi, en, or auto')
    }
    patch.language = body.language
  }
  if (body.autoFix !== undefined) {
    if (typeof body.autoFix !== 'boolean') throw new HttpError(400, 'autoFix must be a boolean')
    patch.autoFix = body.autoFix
  }
  if (body.sendContext !== undefined) {
    if (typeof body.sendContext !== 'boolean') throw new HttpError(400, 'sendContext must be a boolean')
    patch.sendContext = body.sendContext
  }
  if (body.fixerProvider !== undefined) {
    const val = String(body.fixerProvider).trim()
    if (val.length > 120) throw new HttpError(400, 'Invalid fixerProvider')
    patch.fixerProvider = val
  }
  if (body.fixerModel !== undefined) {
    const val = String(body.fixerModel).trim()
    if (!val || val.length > 160) throw new HttpError(400, 'Invalid fixerModel')
    patch.fixerModel = val
  }
  if (body.fixerTimeoutMs !== undefined) {
    const num = Number(body.fixerTimeoutMs)
    if (!Number.isInteger(num) || num < 500 || num > 15_000) {
      throw new HttpError(400, 'fixerTimeoutMs must be between 500 and 15000')
    }
    patch.fixerTimeoutMs = num
  }
  if (body.glossary !== undefined) {
    const parsed = sanitizeGlossary(body.glossary)
    if (!parsed) throw new HttpError(400, 'glossary must be an array of strings or comma-separated string')
    patch.glossary = parsed
  }
  return patch
}

function publicConfigView(effective, conn) {
  return {
    sttSource: effective.sttSource,
    sttProviderId: effective.sttProviderId,
    proxyBaseUrl: effective.proxyBaseUrl,
    effectiveBaseUrl: conn.baseUrl,
    hasApiKey: Boolean(conn.apiKey),
    apiKeySource: conn.apiKeySource,
    apiKeyRestricted: Boolean(conn.restricted),
    sttMode: effective.sttMode,
    sttModel: effective.sttModel,
    chatAudioModel: effective.chatAudioModel,
    language: effective.language,
    autoFix: effective.autoFix,
    sendContext: effective.sendContext,
    fixerProvider: effective.fixerProvider,
    fixerModel: effective.fixerModel,
    fixerTimeoutMs: effective.fixerTimeoutMs,
    maxAudioBytes: effective.maxAudioBytes,
    maxDurationSeconds: effective.maxDurationSeconds,
    glossary: effective.glossary,
  }
}

async function loadPrefs(prefsPath) {
  try {
    const raw = await readFile(prefsPath, 'utf8')
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    // Validate per-field so one invalid entry never wipes all saved preferences.
    const valid = {}
    for (const [key, value] of Object.entries(parsed)) {
      try {
        Object.assign(valid, sanitizePrefsPatch({ [key]: value }))
      } catch {
        // Ignore single invalid persisted field.
      }
    }
    return valid
  } catch {
    return {}
  }
}

async function savePrefs(prefsPath, prefs) {
  const dir = dirname(prefsPath)
  await mkdir(dir, { recursive: true })
  const tmpPath = join(dir, `.prefs.${process.pid}.${Date.now()}.tmp`)
  await writeFile(tmpPath, JSON.stringify(prefs, null, 2), { encoding: 'utf8', mode: 0o600 })
  await rename(tmpPath, prefsPath)
}

function glossaryKey(glossary) {
  return Array.isArray(glossary) ? glossary.join('\0') : ''
}

function currentSessionSeq(ctx, sessionId) {
  if (!sessionId) return null
  try {
    const sessions = typeof ctx?.get === 'function' ? ctx.get('sessions') : ctx?.sessions
    const session = typeof sessions?.get === 'function' ? sessions.get(sessionId) : undefined
    return typeof session?.seq === 'number' ? session.seq : null
  } catch {
    return null
  }
}

export async function apply(ctx, rawConfig = {}) {
  const gitCache = new Map()
  const prefetchCache = new Map()
  const modelCache = new Map()
  let persistedPrefs = null
  let saveQueue = Promise.resolve()

  const getBaseConfig = () => {
    const rawGlossary = unwrapVolatile(rawConfig.glossary)
    return {
      sttSource: strOr(rawConfig.sttSource, 'custom'),
      sttProviderId: strEmptyOr(rawConfig.sttProviderId, ''),
      proxyBaseUrl: strOr(rawConfig.proxyBaseUrl, DEFAULT_PROXY_BASE_URL),
      proxyApiKey: strEmptyOr(rawConfig.proxyApiKey, ''),
      sttMode: strOr(rawConfig.sttMode, 'auto'),
      sttModel: strOr(rawConfig.sttModel, DEFAULT_STT_MODEL),
      chatAudioModel: strOr(rawConfig.chatAudioModel, DEFAULT_CHAT_AUDIO_MODEL),
      language: strOr(rawConfig.language, 'vi'),
      autoFix: boolOr(rawConfig.autoFix, true),
      sendContext: boolOr(rawConfig.sendContext, true),
      fixerProvider: strEmptyOr(rawConfig.fixerProvider, ''),
      fixerModel: strOr(rawConfig.fixerModel, DEFAULT_FIXER_MODEL),
      fixerTimeoutMs: numOr(rawConfig.fixerTimeoutMs, DEFAULT_FIXER_TIMEOUT_MS),
      maxAudioBytes: numOr(rawConfig.maxAudioBytes, DEFAULT_MAX_AUDIO_BYTES),
      maxDurationSeconds: numOr(rawConfig.maxDurationSeconds, DEFAULT_MAX_DURATION_SECONDS),
      glossary: Array.isArray(rawGlossary) ? rawGlossary : DEFAULT_GLOSSARY,
      prefsPath: strOr(rawConfig.prefsPath, defaultPrefsPath()),
    }
  }

  const getEffectiveConfig = async () => {
    const base = getBaseConfig()
    if (persistedPrefs === null) {
      persistedPrefs = await loadPrefs(base.prefsPath)
    }
    return { ...base, ...persistedPrefs }
  }

  const resolveSttConnection = async (effective, override = {}) => {
    const trustedBase = strOr(rawConfig.proxyBaseUrl, DEFAULT_PROXY_BASE_URL)
    const hostKey = resolveRawHostApiKey(rawConfig)
    const source = override.sttSource === undefined ? effective.sttSource : override.sttSource
    const providerId = override.sttProviderId === undefined ? effective.sttProviderId : override.sttProviderId
    if (source === 'dsh-provider' && providerId) {
      const conn = await resolveDshSttProviderConnection(ctx, providerId)
      if (conn) {
        if (conn.apiKey) {
          return { baseUrl: conn.baseUrl, apiKey: conn.apiKey, apiKeySource: conn.apiKeySource, restricted: false }
        }
        const hostFallback = resolveApiKeyForOrigin(conn.baseUrl, trustedBase, hostKey)
        return {
          baseUrl: conn.baseUrl,
          apiKey: hostFallback.apiKey,
          apiKeySource: hostFallback.apiKey ? 'host-env' : 'none',
          restricted: hostFallback.restricted,
        }
      }
      // Configured DSH provider no longer exists; surface cleanly without forwarding Host key elsewhere.
      return { baseUrl: effective.proxyBaseUrl, apiKey: '', apiKeySource: 'provider-missing', restricted: true }
    }
    const baseUrl = override.proxyBaseUrl ? normalizeBaseUrl(override.proxyBaseUrl) : effective.proxyBaseUrl
    const hostKeyState = resolveApiKeyForOrigin(baseUrl, trustedBase, hostKey)
    return {
      baseUrl,
      apiKey: hostKeyState.apiKey,
      apiKeySource: hostKeyState.apiKey ? 'host-env' : 'none',
      restricted: hostKeyState.restricted,
    }
  }

  const getAbortSignal = (req, res) => {
    const controller = new AbortController()
    const onClose = () => {
      if (!res.writableEnded) controller.abort(new Error('Client disconnected'))
    }
    req.once('aborted', onClose)
    res.once('close', onClose)
    return {
      signal: controller.signal,
      dispose() {
        req.removeListener('aborted', onClose)
        res.removeListener('close', onClose)
      },
    }
  }

  const handleError = (res, error, label) => {
    const status = errorStatus(error)
    if (status >= 500) {
      ctx.logger?.warn?.(`context-voice-input (${label}): ${error instanceof Error ? error.message : String(error)}`)
    }
    if (!res.headersSent) {
      sendJson(res, status, { error: error instanceof Error ? error.message : 'Unexpected error' })
    }
  }

  ctx.effect(() => {
    const disposeConfig = ctx.webServer.register({
      kind: 'exact',
      path: `${ROUTE}/config`,
      auth: 'required',
      handler: async (req, res, peer) => {
        try {
          requireOwner(peer)
          if (req.method === 'GET') {
            const effective = await getEffectiveConfig()
            const conn = await resolveSttConnection(effective)
            sendJson(res, 200, publicConfigView(effective, conn))
            return
          }
          if (req.method !== 'POST') {
            res.setHeader('allow', 'GET, POST')
            throw new HttpError(405, 'Method not allowed')
          }
          const body = await readJson(req, MAX_SMALL_BODY_BYTES)
          const patch = sanitizePrefsPatch(body)
          const updated = await new Promise((resolve, reject) => {
            saveQueue = saveQueue.then(async () => {
              const effective = await getEffectiveConfig()
              const nextPrefs = { ...(persistedPrefs || {}), ...patch }
              await savePrefs(effective.prefsPath, nextPrefs)
              persistedPrefs = nextPrefs
              resolve(await getEffectiveConfig())
            }).catch(reject)
          })
          const conn = await resolveSttConnection(updated)
          sendJson(res, 200, publicConfigView(updated, conn))
        } catch (error) {
          handleError(res, error, 'config')
        }
      },
    })
    return () => disposeConfig?.()
  }, 'context-voice-input: config')

  ctx.effect(() => {
    const disposeProviders = ctx.webServer.register({
      kind: 'exact',
      path: `${ROUTE}/providers`,
      auth: 'required',
      handler: async (req, res, peer) => {
        try {
          requireOwner(peer)
          if (req.method !== 'GET') {
            res.setHeader('allow', 'GET')
            throw new HttpError(405, 'Method not allowed')
          }
          sendJson(res, 200, { providers: await listDshSttProviders(ctx) })
        } catch (error) {
          handleError(res, error, 'providers')
        }
      },
    })
    return () => disposeProviders?.()
  }, 'context-voice-input: providers')

  ctx.effect(() => {
    const disposeFixerModels = ctx.webServer.register({
      kind: 'exact',
      path: `${ROUTE}/fixer-models`,
      auth: 'required',
      handler: async (req, res, peer) => {
        try {
          requireOwner(peer)
          if (req.method !== 'GET') {
            res.setHeader('allow', 'GET')
            throw new HttpError(405, 'Method not allowed')
          }
          sendJson(res, 200, { models: await listDshFixerModels(ctx) })
        } catch (error) {
          handleError(res, error, 'fixer-models')
        }
      },
    })
    return () => disposeFixerModels?.()
  }, 'context-voice-input: fixer-models')

  ctx.effect(() => {
    const disposeModels = ctx.webServer.register({
      kind: 'exact',
      path: `${ROUTE}/models`,
      auth: 'required',
      handler: async (req, res, peer) => {
        const abort = getAbortSignal(req, res)
        try {
          requireOwner(peer)
          if (req.method !== 'GET') {
            res.setHeader('allow', 'GET')
            throw new HttpError(405, 'Method not allowed')
          }
          const url = new URL(req.url || `${ROUTE}/models`, 'http://localhost')
          const sourceParam = url.searchParams.has('source') ? url.searchParams.get('source') : undefined
          const hasProviderId = url.searchParams.has('providerId')
          const providerIdParam = hasProviderId ? url.searchParams.get('providerId') : undefined
          const baseUrlParam = url.searchParams.has('baseUrl') ? url.searchParams.get('baseUrl') : undefined
          if (sourceParam && !STT_SOURCES.has(sourceParam)) {
            throw new HttpError(400, 'Invalid source parameter')
          }
          const effective = await getEffectiveConfig()
          const override = {}
          if (sourceParam !== undefined) override.sttSource = sourceParam
          if (hasProviderId) override.sttProviderId = providerIdParam
          if (baseUrlParam) override.proxyBaseUrl = baseUrlParam
          const conn = await resolveSttConnection(effective, override)
          const refresh = url.searchParams.get('refresh') === '1'
          const now = Date.now()
          for (const [key, entry] of modelCache) {
            const age = now - entry.at
            if (age < 0 || age >= MODEL_CACHE_TTL_MS) modelCache.delete(key)
          }
          const hash = createHash('sha256').update(conn.apiKey || '').digest('hex').slice(0, 12)
          const cacheKey = `${conn.baseUrl}|${hash}`
          const cached = refresh ? undefined : modelCache.get(cacheKey)
          if (cached) {
            const age = now - cached.at
            if (age >= 0 && age < MODEL_CACHE_TTL_MS) {
              sendJson(res, 200, { ...cached.payload, cached: true })
              return
            }
          }

          const [sttSettled, providerSettled] = await Promise.allSettled([
            listSttModels({ baseUrl: conn.baseUrl, apiKey: conn.apiKey, signal: abort.signal }),
            listProviderModels({ baseUrl: conn.baseUrl, apiKey: conn.apiKey, signal: abort.signal }),
          ])
          if (abort.signal.aborted) return

          const safeError = (value) => {
            let message = value instanceof Error ? value.message : String(value || '')
            if (conn.apiKey && conn.apiKey.length >= 4) message = message.split(conn.apiKey).join('[REDACTED]')
            return redactSecrets(message).slice(0, 300)
          }
          const normalize = (settled) => {
            if (settled.status === 'fulfilled' && settled.value && typeof settled.value === 'object') {
              const value = settled.value
              return {
                supported: Boolean(value.supported),
                models: Array.isArray(value.models) ? value.models : [],
                ...(value.error ? { error: safeError(value.error) } : {}),
              }
            }
            return { supported: false, models: [], error: safeError(settled.reason) }
          }
          const sttResult = normalize(sttSettled)
          const providerResult = normalize(providerSettled)
          const errors = [sttResult.error, providerResult.error].filter(Boolean)
          const payload = {
            proxyBaseUrl: conn.baseUrl,
            sttSupported: sttResult.supported,
            sttModels: sttResult.models,
            ...(sttResult.error ? { sttError: sttResult.error } : {}),
            modelsSupported: providerResult.supported,
            models: providerResult.models,
            ...(providerResult.error ? { modelsError: providerResult.error } : {}),
            cached: false,
            error: errors[0] || null,
          }
          if (errors.length === 0) {
            modelCache.set(cacheKey, { at: Date.now(), payload })
          } else {
            modelCache.delete(cacheKey)
          }
          sendJson(res, 200, payload)
        } catch (error) {
          if (!abort.signal.aborted) handleError(res, error, 'models')
        } finally {
          abort.dispose()
        }
      },
    })
    return () => disposeModels?.()
  }, 'context-voice-input: models')

  ctx.effect(() => {
    const disposePrefetch = ctx.webServer.register({
      kind: 'exact',
      path: `${ROUTE}/prefetch`,
      auth: 'required',
      handler: async (req, res, peer) => {
        const abort = getAbortSignal(req, res)
        try {
          requireOwner(peer)
          if (req.method !== 'POST') {
            res.setHeader('allow', 'POST')
            throw new HttpError(405, 'Method not allowed')
          }
          const body = await readJson(req, MAX_SMALL_BODY_BYTES)
          const sessionId = typeof body.sessionId === 'string' ? body.sessionId.trim() : ''
          if (!sessionId || sessionId.length > 256) throw new HttpError(400, 'Invalid sessionId')
          const effective = await getEffectiveConfig()
          const packet = await collectContextPacket({
            ctx,
            sessionId,
            draftBeforeCursor: typeof body.draftBeforeCursor === 'string' ? body.draftBeforeCursor : '',
            references: Array.isArray(body.references) ? body.references : [],
            glossary: effective.glossary,
            sendContext: effective.sendContext,
            gitCache,
          })
          if (abort.signal.aborted) return
          const now = Date.now()
          prefetchCache.set(sessionId, {
            at: now,
            glossaryKey: glossaryKey(effective.glossary),
            packet,
          })
          pruneCache(prefetchCache, MAX_CACHE_ENTRIES, PREFETCH_CACHE_TTL_MS, now)
          sendJson(res, 200, { ok: true, hotwordCount: packet.hotwords.length, contextIncluded: packet.contextIncluded })
        } catch (error) {
          if (!abort.signal.aborted) handleError(res, error, 'prefetch')
        } finally {
          abort.dispose()
        }
      },
    })
    return () => disposePrefetch?.()
  }, 'context-voice-input: prefetch')

  ctx.effect(() => {
    const disposeTranscribe = ctx.webServer.register({
      kind: 'exact',
      path: `${ROUTE}/transcribe`,
      auth: 'required',
      handler: async (req, res, peer) => {
        const abort = getAbortSignal(req, res)
        try {
          requireOwner(peer)
          if (req.method !== 'POST') {
            res.setHeader('allow', 'POST')
            throw new HttpError(405, 'Method not allowed')
          }
          const effective = await getEffectiveConfig()
          const maxBodyBytes = Math.ceil(effective.maxAudioBytes / 3) * 4 + MAX_SMALL_BODY_BYTES
          const body = await readJson(req, maxBodyBytes)
          const sessionId = typeof body.sessionId === 'string' ? body.sessionId.trim() : ''
          const wavBuffer = decodeBase64Audio(body.audioBase64, effective.maxAudioBytes)
          const wavInfo = validateWave(wavBuffer, effective.maxDurationSeconds)

          const draftBeforeCursor = typeof body.draftBeforeCursor === 'string' ? body.draftBeforeCursor : ''
          const references = Array.isArray(body.references) ? body.references : []

          const totalStart = Date.now()
          const currentGlossaryKey = glossaryKey(effective.glossary)
          const liveSeq = currentSessionSeq(ctx, sessionId)
          const cachedPrefetch = sessionId ? prefetchCache.get(sessionId) : undefined
          let packet
          if (
            cachedPrefetch &&
            totalStart - cachedPrefetch.at < PREFETCH_CACHE_TTL_MS &&
            cachedPrefetch.packet.contextIncluded === effective.sendContext &&
            cachedPrefetch.glossaryKey === currentGlossaryKey &&
            (liveSeq === null || cachedPrefetch.packet.lastSeq === liveSeq)
          ) {
            // Reuse prefetched conversation/git snapshot while merging live draft & references.
            const merged = {
              ...cachedPrefetch.packet,
              draftBeforeCursor: draftBeforeCursor ? draftBeforeCursor.slice(-300) : cachedPrefetch.packet.draftBeforeCursor,
              references: references.length > 0 ? references.slice(0, 20) : cachedPrefetch.packet.references,
            }
            packet = { ...merged, hotwords: extractHotwords(merged) }
          } else {
            packet = await collectContextPacket({
              ctx,
              sessionId,
              draftBeforeCursor,
              references,
              glossary: effective.glossary,
              sendContext: effective.sendContext,
              gitCache,
            })
            if (sessionId) {
              prefetchCache.set(sessionId, { at: totalStart, glossaryKey: currentGlossaryKey, packet })
              pruneCache(prefetchCache, MAX_CACHE_ENTRIES, PREFETCH_CACHE_TTL_MS, totalStart)
            }
          }

          const sttPrompt = formatSttPrompt(packet.hotwords)
          const conn = await resolveSttConnection(effective)
          if (effective.sttSource === 'dsh-provider' && conn.apiKeySource === 'provider-missing') {
            throw new SttError('Selected DSH provider is no longer available', { status: 400, code: 'provider-missing' })
          }
          const sttStart = Date.now()
          const sttResult = await transcribeAudio({
            wavBuffer,
            baseUrl: conn.baseUrl,
            apiKey: conn.apiKey,
            sttMode: effective.sttMode,
            sttModel: effective.sttModel,
            chatAudioModel: effective.chatAudioModel,
            language: effective.language,
            prompt: sttPrompt,
            signal: abort.signal,
          })
          const sttMs = Date.now() - sttStart

          const rawText = sttResult.text
          if (!rawText) {
            sendJson(res, 200, {
              text: '',
              rawText: '',
              fixed: false,
              fallbackReason: null,
              transport: sttResult.transport,
              sttModel: sttResult.model,
              fixerModel: null,
              audioSeconds: wavInfo.durationSeconds,
              timings: { sttMs, fixerMs: 0, totalMs: Date.now() - totalStart },
            })
            return
          }

          const fixerStart = Date.now()
          const fixResult = await fixTranscriptWithContext({
            ctx,
            rawText,
            packet,
            config: {
              autoFix: body.autoFix === undefined ? effective.autoFix : Boolean(body.autoFix),
              fixerProvider: effective.fixerProvider,
              fixerModel: effective.fixerModel,
              fixerTimeoutMs: effective.fixerTimeoutMs,
              proxyBaseUrl: conn.baseUrl,
              proxyApiKey: conn.apiKey,
            },
            signal: abort.signal,
          })
          const fixerMs = Date.now() - fixerStart

          sendJson(res, 200, {
            text: fixResult.text,
            rawText: fixResult.rawText,
            fixed: fixResult.fixed,
            fallbackReason: fixResult.fallbackReason,
            transport: sttResult.transport,
            sttModel: sttResult.model,
            fixerModel: fixResult.fixerModel,
            audioSeconds: wavInfo.durationSeconds,
            timings: { sttMs, fixerMs, totalMs: Date.now() - totalStart },
          })
        } catch (error) {
          if (!abort.signal.aborted) handleError(res, error, 'transcribe')
        } finally {
          abort.dispose()
        }
      },
    })
    return () => disposeTranscribe?.()
  }, 'context-voice-input: transcribe')

  ctx.effect(() => () => {
    gitCache.clear()
    prefetchCache.clear()
    modelCache.clear()
  }, 'context-voice-input: caches')
}

export { GIT_CACHE_TTL_MS }
