/**
 * Host-owned persistent configuration for `@local/dsh-agent-browser-sidebar`.
 * Writes atomically with mode 0o600 and validates per-field on load/update.
 */
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'

export const THEMES = new Set(['auto', 'graphite', 'paper'])
export const VIEWPORT_PRESETS = {
  desktop: { width: 1280, height: 800 },
  tablet: { width: 768, height: 1024 },
  mobile: { width: 390, height: 844 },
}
export const MIN_VIEWPORT = { width: 240, height: 240 }
export const MAX_VIEWPORT = { width: 3840, height: 2400 }

export const DEFAULT_BROWSER_CONFIG = Object.freeze({
  theme: 'auto',
  defaultViewport: Object.freeze({ preset: 'desktop', width: 1280, height: 800 }),
  quickUrls: Object.freeze(['localhost:3000', 'localhost:5173', 'localhost:8080']),
  streamMaxFps: 12,
  maxActSteps: 15,
})

export function defaultBrowserPrefsPath() {
  return join(process.env.DSH_HOME || join(homedir(), '.dsh'), 'agent-browser-sidebar', 'prefs.json')
}

export class ConfigValidationError extends Error {
  constructor(message) {
    super(message)
    this.status = 400
  }
}

function validateViewport(raw, parseViewportSize) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new ConfigValidationError('defaultViewport must be an object')
  }
  const preset = typeof raw.preset === 'string' ? raw.preset : 'custom'
  if (preset in VIEWPORT_PRESETS) {
    const dims = VIEWPORT_PRESETS[preset]
    return { preset, width: dims.width, height: dims.height }
  }
  if (preset !== 'custom') {
    throw new ConfigValidationError('defaultViewport.preset must be desktop, tablet, mobile, or custom')
  }
  let size
  try {
    size = parseViewportSize(raw.width, raw.height)
  } catch (error) {
    throw new ConfigValidationError(error instanceof Error ? error.message : 'Invalid viewport size')
  }
  return { preset: 'custom', width: size.width, height: size.height }
}

function sanitizeQuickUrls(raw, normalizeUrl) {
  const list = Array.isArray(raw)
    ? raw
    : typeof raw === 'string'
      ? raw.split(/[\n,]/)
      : null
  if (!list) throw new ConfigValidationError('quickUrls must be an array or comma/newline-separated string')
  const seen = new Set()
  const out = []
  for (const item of list) {
    if (typeof item !== 'string') throw new ConfigValidationError('quickUrls entries must be strings')
    const trimmed = item.trim()
    if (!trimmed) continue
    if (trimmed.length > 2048) throw new ConfigValidationError('quickUrls entry exceeds max length (2048)')
    try {
      normalizeUrl(trimmed)
    } catch {
      throw new ConfigValidationError(`Invalid quick URL: "${trimmed}"`)
    }
    if (!seen.has(trimmed)) {
      seen.add(trimmed)
      out.push(trimmed)
    }
    if (out.length >= 12) break
  }
  return out
}

export function sanitizeBrowserConfigPatch(body, { normalizeUrl, parseViewportSize }) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new ConfigValidationError('Config patch must be a JSON object')
  }
  const patch = {}
  if (body.theme !== undefined) {
    if (typeof body.theme !== 'string' || !THEMES.has(body.theme)) {
      throw new ConfigValidationError('theme must be auto, graphite, or paper')
    }
    patch.theme = body.theme
  }
  if (body.defaultViewport !== undefined) {
    patch.defaultViewport = validateViewport(body.defaultViewport, parseViewportSize)
  }
  if (body.quickUrls !== undefined) {
    patch.quickUrls = sanitizeQuickUrls(body.quickUrls, normalizeUrl)
  }
  if (body.streamMaxFps !== undefined) {
    const fps = Number(body.streamMaxFps)
    if (!Number.isInteger(fps) || fps < 1 || fps > 30) {
      throw new ConfigValidationError('streamMaxFps must be an integer between 1 and 30')
    }
    patch.streamMaxFps = fps
  }
  if (body.maxActSteps !== undefined) {
    const steps = Number(body.maxActSteps)
    if (!Number.isInteger(steps) || steps < 1 || steps > 50) {
      throw new ConfigValidationError('maxActSteps must be an integer between 1 and 50')
    }
    patch.maxActSteps = steps
  }
  return patch
}

export async function loadBrowserPrefs(prefsPath, validators) {
  try {
    const raw = await readFile(prefsPath, 'utf8')
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    const valid = {}
    for (const [key, value] of Object.entries(parsed)) {
      try {
        Object.assign(valid, sanitizeBrowserConfigPatch({ [key]: value }, validators))
      } catch {
        // Recover per-field so one bad entry never discards valid preferences.
      }
    }
    return valid
  } catch {
    return {}
  }
}

export async function saveBrowserPrefs(prefsPath, prefs) {
  const dir = dirname(prefsPath)
  await mkdir(dir, { recursive: true })
  const tmpPath = join(dir, `.prefs.${process.pid}.${Date.now()}.tmp`)
  await writeFile(tmpPath, JSON.stringify(prefs, null, 2), { encoding: 'utf8', mode: 0o600 })
  await rename(tmpPath, prefsPath)
}
