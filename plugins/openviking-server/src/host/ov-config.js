/**
 * Read and write ~/.openviking/ov.conf without touching storage or other keys.
 * Secrets stay in the file (mode 600) and are never part of public views.
 */
import { chmodSync, existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

export function readConfig(path) {
  if (!existsSync(path)) return {}
  const raw = readFileSync(path, 'utf8')
  if (!raw.trim()) return {}
  const parsed = JSON.parse(raw)
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('ov.conf must contain a JSON object')
  }
  return parsed
}

export function publicConfig(config) {
  const dense = config?.embedding?.dense ?? {}
  const vlm = config?.vlm ?? {}
  return {
    embedding: {
      provider: typeof dense.provider === 'string' ? dense.provider : '',
      apiBase: typeof dense.api_base === 'string' ? dense.api_base : '',
      model: typeof dense.model === 'string' ? dense.model : '',
      dimension: Number.isInteger(dense.dimension) ? dense.dimension : null,
      hasApiKey: Boolean(dense.api_key),
    },
    vlm: {
      provider: typeof vlm.provider === 'string' ? vlm.provider : '',
      apiBase: typeof vlm.api_base === 'string' ? vlm.api_base : '',
      model: typeof vlm.model === 'string' ? vlm.model : '',
      hasApiKey: Boolean(vlm.api_key),
    },
  }
}

export function applyModelSelection(current, { embedding, vlm }) {
  const dense = current.embedding?.dense && typeof current.embedding.dense === 'object' ? current.embedding.dense : {}
  return {
    ...current,
    embedding: {
      ...(current.embedding && typeof current.embedding === 'object' ? current.embedding : {}),
      dense: {
        ...dense,
        provider: 'openai',
        api_base: embedding.baseUrl,
        api_key: embedding.apiKey,
        model: embedding.model,
        dimension: embedding.dimension,
        // OpenAI SDK defaults to base64; gateways like 9Router only return float arrays.
        encoding_format: 'float',
      },
    },
    vlm: {
      ...(current.vlm && typeof current.vlm === 'object' ? current.vlm : {}),
      provider: 'openai',
      api_base: vlm.baseUrl,
      api_key: vlm.apiKey,
      model: vlm.model,
    },
  }
}

export function writeConfig(path, config) {
  mkdirSync(dirname(path), { recursive: true })
  const tmp = `${path}.tmp-${process.pid}`
  writeFileSync(tmp, `${JSON.stringify(config, null, 2)}\n`, { mode: 0o600 })
  chmodSync(tmp, 0o600)
  renameSync(tmp, path)
}
