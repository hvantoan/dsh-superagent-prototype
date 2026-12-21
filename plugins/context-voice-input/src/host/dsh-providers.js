/**
 * Reuse DSH `llm-pi-ai` provider endpoints, `ctx.credentials`, and `ctx.llm`
 * model catalogs without ever exposing secret values to clients.
 */
import { normalizeBaseUrl } from './stt-adapter.js'

const PI_AI_SCOPE = 'llm-pi-ai'
const ENV_NAME_RE = /^[A-Za-z_][A-Za-z0-9_]*$/
// Match @deepseek-ai/dsh-credentials KEY_SEGMENT_PATTERN (must start with a lowercase letter).
const KEY_SEG_RE = /^[a-z][a-z0-9-]*$/

function readService(ctx, name) {
  if (!ctx) return undefined
  return typeof ctx.get === 'function' ? ctx.get(name) : ctx[name]
}

function describeSettingsEntries(ctx) {
  const settings = readService(ctx, 'settings')
  if (!settings || typeof settings.describe !== 'function') return []
  try {
    const described = settings.describe({ redactSecrets: true })
    return Array.isArray(described) ? described : []
  } catch {
    return []
  }
}

function extractPiAiProfiles(ctx) {
  const out = new Map()
  for (const entry of describeSettingsEntries(ctx)) {
    if (!entry || typeof entry !== 'object') continue
    const ns = String(entry.ns || '')
    const val = entry.value
    if (!val || typeof val !== 'object') continue

    // Primary DSH layout: namespace `llm-pi-ai` with `providers` dictionary.
    if (ns === PI_AI_SCOPE && val.providers && typeof val.providers === 'object' && !Array.isArray(val.providers)) {
      for (const [providerId, profile] of Object.entries(val.providers)) {
        if (!profile || typeof profile !== 'object') continue
        out.set(providerId, profile)
      }
      continue
    }

    // Secondary DSH layout: flat provider rows belonging specifically to `llm-pi-ai`.
    const isPiAiRow = ns === PI_AI_SCOPE || ns.startsWith(`${PI_AI_SCOPE}#`) || ns.startsWith(`${PI_AI_SCOPE}-`)
    if (isPiAiRow && typeof val.baseURL === 'string' && val.baseURL.trim()) {
      const routeId = typeof val.provider === 'string' && val.provider.trim()
        ? val.provider.trim()
        : typeof val.id === 'string' && val.id.trim()
          ? val.id.trim()
          : ns
      if (routeId && !out.has(routeId)) {
        out.set(routeId, val)
      }
    }
  }
  return out
}

/**
 * Resolve one DSH provider's API key per-request via `ctx.credentials` (record
 * first, then ref, then launch env). Never caches or returns the key to UI.
 * @returns {Promise<{ apiKey: string, source: 'credentials-record' | 'credentials-ref' | 'env' | 'none' }>}
 */
export async function resolveDshProviderApiKey(ctx, providerId, profile) {
  const credentials = readService(ctx, 'credentials')
  const apiKeyEnv = typeof profile?.apiKeyEnv === 'string' && ENV_NAME_RE.test(profile.apiKeyEnv.trim())
    ? profile.apiKeyEnv.trim()
    : ''

  if (credentials && typeof credentials.readRecord === 'function' && KEY_SEG_RE.test(String(providerId || ''))) {
    try {
      const record = await credentials.readRecord(`${PI_AI_SCOPE}/${providerId}`)
      if (record && record.kind === 'api-key') {
        if (typeof record.key === 'string' && record.key.trim()) {
          return { apiKey: record.key.trim(), source: 'credentials-record' }
        }
        if (apiKeyEnv && record.env && typeof record.env[apiKeyEnv] === 'string' && record.env[apiKeyEnv].trim()) {
          return { apiKey: record.env[apiKeyEnv].trim(), source: 'credentials-record' }
        }
      }
    } catch {
      // Fall through to credential ref / env.
    }
  }

  if (apiKeyEnv) {
    if (credentials && typeof credentials.resolve === 'function') {
      try {
        const resolved = await credentials.resolve(apiKeyEnv)
        if (typeof resolved?.value === 'string' && resolved.value.trim()) {
          return { apiKey: resolved.value.trim(), source: 'credentials-ref' }
        }
      } catch {
        // Fall through to process.env.
      }
    } else if (typeof process.env[apiKeyEnv] === 'string' && process.env[apiKeyEnv].trim()) {
      return { apiKey: process.env[apiKeyEnv].trim(), source: 'env' }
    }
  }

  return { apiKey: '', source: 'none' }
}

/**
 * List sanitized DSH `llm-pi-ai` providers suitable as Stage 1 STT proxies.
 * Secret values are strictly withheld from the returned objects.
 */
export async function listDshSttProviders(ctx) {
  const profiles = extractPiAiProfiles(ctx)
  const providers = []
  for (const [id, profile] of profiles) {
    if (typeof profile.baseURL !== 'string' || !profile.baseURL.trim()) continue
    let baseUrl
    try {
      baseUrl = normalizeBaseUrl(profile.baseURL)
    } catch {
      // Skip providers with blocked or malformed URLs.
      continue
    }
    const keyInfo = await resolveDshProviderApiKey(ctx, id, profile)
    providers.push({
      id,
      displayName: typeof profile.displayName === 'string' && profile.displayName.trim() ? profile.displayName.trim() : id,
      baseUrl,
      hasApiKey: Boolean(keyInfo.apiKey),
      apiKeySource: keyInfo.source,
    })
  }
  return providers.sort((a, b) => a.displayName.localeCompare(b.displayName))
}

/**
 * Resolve one live DSH provider's endpoint and API key for a Host STT request.
 */
export async function resolveDshSttProviderConnection(ctx, providerId) {
  if (!providerId) return null
  const profiles = extractPiAiProfiles(ctx)
  const profile = profiles.get(providerId)
  if (!profile || typeof profile.baseURL !== 'string' || !profile.baseURL.trim()) return null
  const baseUrl = normalizeBaseUrl(profile.baseURL)
  const keyInfo = await resolveDshProviderApiKey(ctx, providerId, profile)
  return {
    id: providerId,
    baseUrl,
    apiKey: keyInfo.apiKey,
    apiKeySource: keyInfo.source,
  }
}

/**
 * Enumerate models registered in DSH `ctx.llm` for Stage 2 context fixing.
 */
export async function listDshFixerModels(ctx) {
  const llm = readService(ctx, 'llm')
  if (!llm || typeof llm.listProviders !== 'function' || typeof llm.listModels !== 'function') {
    return []
  }
  let providers
  try {
    providers = llm.listProviders()
  } catch {
    return []
  }
  if (!Array.isArray(providers) || providers.length === 0) return []

  const settled = await Promise.allSettled(
    providers.map(async (entry) => {
      const pid = typeof entry === 'string' ? entry : entry?.id
      if (!pid) return []
      const models = await llm.listModels(pid)
      if (!Array.isArray(models)) return []
      return models.map((m) => {
        const provider = m.provider || pid
        const id = m.id ?? m.model ?? ''
        return id ? { provider, id, name: m.name || id, key: `${provider}/${id}` } : null
      }).filter(Boolean)
    }),
  )
  const seen = new Set()
  const out = []
  for (const item of settled) {
    if (item.status !== 'fulfilled') continue
    for (const model of item.value) {
      if (seen.has(model.key)) continue
      seen.add(model.key)
      out.push(model)
    }
  }
  return out
}
