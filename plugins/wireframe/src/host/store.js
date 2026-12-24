// Global atomic filesystem store for vt-wireframe v2 projects.
import { AsyncLocalStorage } from 'node:async_hooks'
import { randomBytes } from 'node:crypto'
import { lstat, mkdir, readdir, readFile, realpath, rename, rm, unlink, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join, resolve, sep } from 'node:path'
import {
  SCHEMA_VERSION,
  createSeedProject,
  isValidId,
  sanitizeId,
  validateProject,
} from '../core/index.js'

const PROJECT_FILENAME = 'project.json'
const DIR_MODE = 0o700
const FILE_MODE = 0o600

export class InputError extends Error {
  constructor(message) {
    super(message)
    this.name = 'InputError'
  }
}

export class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.name = 'HttpError'
    this.status = status
  }
}

/**
 * Default global state directory for vt-wireframe projects.
 */
export function defaultStateDir(config) {
  if (typeof config?.stateDir === 'string' && config.stateDir.trim()) {
    return config.stateDir.trim()
  }
  return join(process.env.DSH_HOME || join(homedir(), '.dsh'), 'state', 'vt-wireframe')
}

function defaultStarterTokens() {
  return {
    activeTheme: 'default',
    themes: {
      default: {
        'color.bg': '#f8fafc',
        'color.surface': '#ffffff',
        'color.border': '#e2e8f0',
        'color.text': '#0f172a',
        'color.muted': '#64748b',
        'color.primary': '#2563eb',
        'color.primaryText': '#ffffff',
        'radius.sm': '6px',
        'radius.md': '10px',
        'space.sm': '8px',
        'space.md': '16px',
        'space.lg': '24px',
        'font.sans': 'system-ui, -apple-system, sans-serif',
      },
    },
  }
}

function buildEmptyProject(id, name, now) {
  return {
    schemaVersion: SCHEMA_VERSION,
    id,
    name,
    updatedAt: now,
    tokens: defaultStarterTokens(),
    pages: [
      { id: 'screens', name: 'Screens', mode: 'wireframe' },
      { id: 'components', name: 'Components', mode: 'wireframe' },
    ],
    components: {},
    screens: [],
  }
}

function summarizeRecord(project) {
  const activeTheme = project?.tokens?.activeTheme
  const activeMap = activeTheme && project?.tokens?.themes?.[activeTheme]
    ? project.tokens.themes[activeTheme]
    : (project?.tokens?.themes?.default || {})
  const screenCount = Array.isArray(project?.screens) ? project.screens.length : 0
  const componentCount = project?.components && typeof project.components === 'object'
    ? Object.keys(project.components).length
    : 0
  const tokenCount = activeMap && typeof activeMap === 'object'
    ? Object.keys(activeMap).length
    : 0

  return {
    id: project.id,
    name: project.name,
    updatedAt: project.updatedAt,
    screenCount,
    componentCount,
    tokenCount,
  }
}

/**
 * Create the global atomic wireframe store rooted at `stateDir`.
 */
export function createWireframeStore({ stateDir = defaultStateDir() } = {}) {
  const rootDir = resolve(stateDir)
  const queues = new Map()
  const activeMutation = new AsyncLocalStorage()

  async function ensureRootDir() {
    await mkdir(rootDir, { recursive: true, mode: DIR_MODE })
  }

  function resolveProjectDir(projectId) {
    if (typeof projectId !== 'string' || !isValidId(projectId)) {
      throw new InputError(`Invalid project id: ${String(projectId)}`)
    }
    const projectDir = resolve(rootDir, projectId)
    if (!projectDir.startsWith(rootDir + sep)) {
      throw new HttpError(400, `Project id escapes state directory: ${projectId}`)
    }
    return projectDir
  }

  async function assertSafeProjectDir(projectId, { ensureRoot = false } = {}) {
    const projectDir = resolveProjectDir(projectId)
    if (ensureRoot) await ensureRootDir()
    let realRoot
    try {
      realRoot = await realpath(rootDir)
    } catch (error) {
      if (error?.code === 'ENOENT') return projectDir
      throw error
    }
    let stat
    try {
      stat = await lstat(projectDir)
    } catch (error) {
      if (error?.code === 'ENOENT' || error?.code === 'ENOTDIR') return projectDir
      throw error
    }
    if (stat.isSymbolicLink()) {
      throw new HttpError(400, 'Invalid project path')
    }
    const realProjectDir = await realpath(projectDir)
    if (!realProjectDir.startsWith(realRoot + sep)) {
      throw new HttpError(400, 'Invalid project path')
    }
    return realProjectDir
  }

  async function assertSafeProjectFile(projectDir) {
    const targetFile = join(projectDir, PROJECT_FILENAME)
    let stat
    try {
      stat = await lstat(targetFile)
    } catch (error) {
      if (error?.code === 'ENOENT' || error?.code === 'ENOTDIR') return targetFile
      throw error
    }
    if (stat.isSymbolicLink()) {
      throw new HttpError(400, 'Invalid project path')
    }
    const realFile = await realpath(targetFile)
    if (!realFile.startsWith(projectDir + sep)) {
      throw new HttpError(400, 'Invalid project path')
    }
    return realFile
  }

  function resolveProjectFile(projectId) {
    return join(resolveProjectDir(projectId), PROJECT_FILENAME)
  }

  function assertValidProject(project) {
    const validated = validateProject(project)
    if (!validated?.ok) {
      const msg = Array.isArray(validated?.errors) && validated.errors.length > 0
        ? validated.errors.join('; ')
        : 'Invalid project'
      throw new InputError(msg)
    }
    return validated.value
  }

  async function writeProjectAtomic(projectId, data) {
    const projectDir = await assertSafeProjectDir(projectId, { ensureRoot: true })
    await mkdir(projectDir, { recursive: true, mode: DIR_MODE })
    const safeProjectDir = await assertSafeProjectDir(projectId)
    const targetFile = await assertSafeProjectFile(safeProjectDir)
    const tmpName = `.tmp-${process.pid}-${randomBytes(8).toString('hex')}`
    const tmpFile = join(safeProjectDir, tmpName)
    const payload = JSON.stringify(data, null, 2) + '\n'
    try {
      await writeFile(tmpFile, payload, { encoding: 'utf8', mode: FILE_MODE })
      await rename(tmpFile, targetFile)
    } catch (error) {
      await unlink(tmpFile).catch(() => {})
      throw error
    }
  }

  async function readProjectRaw(projectId) {
    const safeProjectDir = await assertSafeProjectDir(projectId)
    const file = await assertSafeProjectFile(safeProjectDir)
    let raw
    try {
      raw = await readFile(file, 'utf8')
    } catch (error) {
      if (error?.code === 'ENOENT' || error?.code === 'ENOTDIR') return null
      throw error
    }
    let parsed
    try {
      parsed = JSON.parse(raw)
    } catch {
      throw new Error(`Corrupt project JSON for "${projectId}"`)
    }
    return assertValidProject(parsed)
  }

  async function saveProject(project) {
    if (!project || typeof project !== 'object') {
      throw new InputError('Project must be an object')
    }
    await assertSafeProjectDir(project.id)
    const candidate = {
      ...project,
      updatedAt: new Date().toISOString(),
    }
    const validated = assertValidProject(candidate)
    const stamped = {
      ...validated,
      updatedAt: candidate.updatedAt,
    }
    await writeProjectAtomic(stamped.id, stamped)
    return stamped
  }

  async function getProject(projectId) {
    await assertSafeProjectDir(projectId)
    return readProjectRaw(projectId)
  }

  async function listProjects() {
    await ensureRootDir()
    let entries
    try {
      entries = await readdir(rootDir, { withFileTypes: true })
    } catch (error) {
      if (error?.code === 'ENOENT') return []
      throw error
    }
    const projects = []
    for (const entry of entries) {
      if (!entry.isDirectory() || !isValidId(entry.name)) continue
      try {
        const project = await readProjectRaw(entry.name)
        if (project) projects.push(summarizeRecord(project))
      } catch {
        // Skip corrupt or unreadable project folders when listing.
      }
    }
    projects.sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')))
    return projects
  }

  async function createProject({ id, name } = {}) {
    const cleanName = typeof name === 'string' && name.trim() ? name.trim() : 'Untitled Project'
    let projectId = typeof id === 'string' && id.trim() ? id.trim() : sanitizeId(cleanName)
    if (!projectId) projectId = `project-${randomBytes(3).toString('hex')}`
    resolveProjectDir(projectId)

    return applyProjectMutation(projectId, async () => {
      await assertSafeProjectDir(projectId)
      const existing = await readProjectRaw(projectId).catch((error) => {
        if (error instanceof HttpError) throw error
        return null
      })
      if (existing) {
        throw new HttpError(409, `Project "${projectId}" already exists`)
      }

      const now = new Date().toISOString()
      const starter = buildEmptyProject(projectId, cleanName, now)
      return saveProject(starter)
    })
  }

  async function deleteProject(projectId) {
    const projectDir = await assertSafeProjectDir(projectId)
    const existing = await readProjectRaw(projectId).catch((error) => {
      if (error instanceof HttpError) throw error
      if (error?.code === 'ENOENT') return null
      // Still allow deleting corrupt project directories.
      return { id: projectId }
    })
    if (!existing) return false
    await rm(projectDir, { recursive: true, force: true })
    return true
  }

  async function ensureSeeded() {
    await ensureRootDir()
    const existing = await listProjects()
    if (existing.length > 0) return { seeded: false, project: null }
    const seed = createSeedProject()
    const saved = await saveProject(seed)
    return { seeded: true, project: saved }
  }

  /**
   * Serialize mutations for a single project ID so concurrent tool calls
   * or UI saves never overwrite each other's changes.
   */
  function applyProjectMutation(projectId, mutatorFn) {
    resolveProjectDir(projectId)
    if (typeof mutatorFn !== 'function') {
      throw new TypeError('mutatorFn must be a function')
    }
    const active = activeMutation.getStore()
    if (active && active.has(projectId)) {
      return Promise.resolve().then(() => mutatorFn())
    }
    const nextActive = new Set(active)
    nextActive.add(projectId)
    const runInContext = () => activeMutation.run(nextActive, mutatorFn)
    const prev = queues.get(projectId) || Promise.resolve()
    const run = prev.then(runInContext, runInContext)
    const tail = run.then(
      () => {
        if (queues.get(projectId) === tail) queues.delete(projectId)
      },
      () => {
        if (queues.get(projectId) === tail) queues.delete(projectId)
      },
    )
    queues.set(projectId, tail)
    return run
  }

  return {
    stateDir: rootDir,
    resolveProjectDir,
    ensureSeeded,
    listProjects,
    getProject,
    createProject,
    saveProject,
    deleteProject,
    applyProjectMutation,
  }
}
