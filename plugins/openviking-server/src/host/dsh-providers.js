/**
 * Read DSH `llm-pi-ai` providers, their model catalogs and credentials
 * without ever exposing secret values to the browser.
 */
const PI_AI_SCOPE = 'llm-pi-ai'
const ENV_NAME_RE = /^[A-Za-z_][A-Za-z0-9_]*$/
// Matches @deepseek-ai/dsh-credentials KEY_SEGMENT_PATTERN.
const KEY_SEG_RE = /^[a-z][a-z0-9-]*$/

function readService(ctx, name) {
  if (!ctx) return undefined
  return typeof ctx.get === 'function' ? ctx.get(name) : ctx[name]
}

function extractPiAiProfiles(ctx) {
  const settings = readService(ctx, 'settings')
  if (!settings || typeof settings.describe !== 'function') return new Map()
  let described
  try {
    described = settings.describe({ redactSecrets: true })
  } catch {
    return new Map()
  }
  const out = new Map()
  for (const entry of Array.isArray(described) ? described : []) {
    if (!entry || typeof entry !== 'object') continue
    const ns = String(entry.ns || '')
    const val = entry.value
    if (!val || typeof val !== 'object') continue
    if (ns === PI_AI_SCOPE && val.providers && typeof val.providers === 'object' && !Array.isArray(val.providers)) {
      for (const [providerId, profile] of Object.entries(val.providers)) {
        if (profile && typeof profile === 'object') out.set(providerId, profile)
      }
      continue
    }
    const isPiAiRow = ns === PI_AI_SCOPE || ns.startsWith(`${PI_AI_SCOPE}#`) || ns.startsWith(`${PI_AI_SCOPE}-`)
    if (isPiAiRow && typeof val.baseURL === 'string' && val.baseURL.trim()) {
      const routeId = typeof val.provider === 'string' && val.provider.trim()
        ? val.provider.trim()
        : typeof val.id === 'string' && val.id.trim()
          ? val.id.trim()
          : ns
      if (routeId && !out.has(routeId)) out.set(routeId, val)
    }
  }
  return out
}

export function normalizeBaseUrl(raw) {
  const url = new URL(String(raw || '').trim())
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error('Only http:// and https:// provider URLs are supported')
  }
  return url.toString().replace(/\/+$/, '')
}

function configuredModels(profile) {
  if (!Array.isArray(profile.models)) return []
  return profile.models
    .map((model) => {
      const id = typeof model?.id === 'string' ? model.id.trim() : ''
      return id ? { id, name: typeof model.name === 'string' && model.name.trim() ? model.name.trim() : id } : null
    })
    .filter(Boolean)
}

async function resolveProviderApiKey(ctx, providerId, profile) {
  const credentials = readService(ctx, 'credentials')
  const apiKeyEnv = typeof profile?.apiKeyEnv === 'string' && ENV_NAME_RE.test(profile.apiKeyEnv.trim())
    ? profile.apiKeyEnv.trim()
    : ''

  if (credentials && typeof credentials.readRecord === 'function' && KEY_SEG_RE.test(providerId)) {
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
    }
    const envValue = process.env[apiKeyEnv]
    if (typeof envValue === 'string' && envValue.trim()) return { apiKey: envValue.trim(), source: 'env' }
  }

  return { apiKey: '', source: 'none' }
}

async function fetchCatalog(baseUrl, apiKey) {
  const response = await fetch(`${baseUrl}/models`, {
    headers: apiKey ? { authorization: `Bearer ${apiKey}` } : {},
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error(`GET ${baseUrl}/models returned HTTP ${response.status}`)
  const body = await response.json()
  const rows = Array.isArray(body?.data) ? body.data : []
  return rows
    .map((model) => {
      const id = typeof model?.id === 'string' ? model.id.trim() : ''
      return id ? { id, name: id } : null
    })
    .filter(Boolean)
}

async function describeProvider(ctx, providerId, profile) {
  let baseUrl
  try {
    baseUrl = normalizeBaseUrl(profile.baseURL)
  } catch {
    return null
  }
  const { apiKey, source } = await resolveProviderApiKey(ctx, providerId, profile)
  const configured = configuredModels(profile)
  let catalog = []
  let catalogError = null
  try {
    catalog = await fetchCatalog(baseUrl, apiKey)
  } catch (error) {
    catalogError = error instanceof Error ? error.message : String(error)
  }
  return {
    id: providerId,
    displayName: typeof profile.displayName === 'string' && profile.displayName.trim() ? profile.displayName.trim() : providerId,
    baseUrl,
    apiKey,
    hasApiKey: Boolean(apiKey),
    apiKeySource: source,
    // Configured models are the everyday chat choices; the live catalog adds
    // models DSH does not list, such as embedding endpoints.
    configuredModels: configured,
    models: catalog.length > 0 ? catalog : configured,
    catalogError,
  }
}

/** Sanitized provider list for the settings page (never includes API keys). */
export async function listDshProviders(ctx) {
  const providers = []
  for (const [id, profile] of extractPiAiProfiles(ctx)) {
    const described = await describeProvider(ctx, id, profile)
    if (!described) continue
    const { apiKey: _secret, ...visible } = described
    providers.push(visible)
  }
  return providers.sort((a, b) => a.displayName.localeCompare(b.displayName))
}

/** Resolve one provider including its secret for host-side OpenViking config writes. */
export async function resolveDshProvider(ctx, providerId) {
  if (!providerId || typeof providerId !== 'string') return null
  const profile = extractPiAiProfiles(ctx).get(providerId)
  if (!profile) return null
  return describeProvider(ctx, providerId, profile)
}

/** Probe an OpenAI-compatible /embeddings endpoint for the vector dimension. */
export async function probeEmbeddingDimension({ baseUrl, apiKey }, model) {
  const response = await fetch(`${baseUrl}/embeddings`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      ...(apiKey ? { authorization: `Bearer ${apiKey}` } : {}),
    },
    body: JSON.stringify({ model, input: 'dimension probe' }),
    signal: AbortSignal.timeout(20000),
  })
  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    throw new Error(`Embedding endpoint returned HTTP ${response.status}${detail ? `: ${detail.slice(0, 200)}` : ''}`)
  }
  const body = await response.json()
  const vector = body?.data?.[0]?.embedding
  if (!Array.isArray(vector) || vector.length === 0) {
    throw new Error('Embedding endpoint returned no vector for this model')
  }
  return vector.length
}
