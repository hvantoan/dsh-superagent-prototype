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
const HISTORY_DIRNAME = 'history'
const HISTORY_INDEX_FILENAME = 'index.json'
const MAX_HISTORY_REVISIONS = 50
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

export class RevisionConflictError extends HttpError {
  constructor(projectId, expectedRevision, currentRevision) {
    super(
      409,
      `Revision conflict for project "${projectId}": expected revision ${expectedRevision}, but current revision is ${currentRevision}.`,
    )
    this.name = 'RevisionConflictError'
    this.expectedRevision = expectedRevision
    this.currentRevision = currentRevision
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
    revision: Number.isInteger(project.revision) ? project.revision : 0,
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
    const validated = assertValidProject(parsed)
    return {
      ...validated,
      revision: Number.isInteger(validated.revision) ? validated.revision : 0,
    }
  }

  async function writeFileAtomic(dir, filename, data) {
    await mkdir(dir, { recursive: true, mode: DIR_MODE })
    const targetFile = join(dir, filename)
    const tmpFile = join(dir, `.tmp-${process.pid}-${randomBytes(8).toString('hex')}`)
    const payload = JSON.stringify(data, null, 2) + '\n'
    try {
      await writeFile(tmpFile, payload, { encoding: 'utf8', mode: FILE_MODE })
      await rename(tmpFile, targetFile)
    } catch (error) {
      await unlink(tmpFile).catch(() => {})
      throw error
    }
  }

  async function readHistoryIndex(projectDir) {
    const indexPath = join(projectDir, HISTORY_DIRNAME, HISTORY_INDEX_FILENAME)
    try {
      const raw = await readFile(indexPath, 'utf8')
      const parsed = JSON.parse(raw)
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  }

  async function appendHistorySnapshot(projectDir, snapshot, meta = {}) {
    const historyDir = join(projectDir, HISTORY_DIRNAME)
    await mkdir(historyDir, { recursive: true, mode: DIR_MODE })
    const rev = Number.isInteger(snapshot.revision) ? snapshot.revision : 0
    const revFilename = `rev-${rev}.json`
    await writeFileAtomic(historyDir, revFilename, snapshot)

    const existing = await readHistoryIndex(projectDir)
    const entry = {
      rev,
      author: typeof meta.author === 'string' && meta.author ? meta.author : 'agent',
      summary: typeof meta.summary === 'string' && meta.summary ? meta.summary : `Revision ${rev}`,
      targets: Array.isArray(meta.targets) ? meta.targets : [],
      createdAt: snapshot.updatedAt || new Date().toISOString(),
    }
    const filtered = existing.filter((e) => e && e.rev !== rev)
    filtered.push(entry)
    filtered.sort((a, b) => a.rev - b.rev)

    // Keep ring buffer bounded to MAX_HISTORY_REVISIONS.
    while (filtered.length > MAX_HISTORY_REVISIONS) {
      const dropped = filtered.shift()
      if (dropped && Number.isInteger(dropped.rev)) {
        await unlink(join(historyDir, `rev-${dropped.rev}.json`)).catch(() => {})
      }
    }
    await writeFileAtomic(historyDir, HISTORY_INDEX_FILENAME, filtered)
    return entry
  }

  async function saveProject(project, options = {}) {
    if (!project || typeof project !== 'object') {
      throw new InputError('Project must be an object')
    }
    const safeProjectDir = await assertSafeProjectDir(project.id, { ensureRoot: true })
    const previous = await readProjectRaw(project.id).catch((err) => {
      if (err instanceof HttpError) throw err
      return null
    })
    const currentRev = previous ? (Number.isInteger(previous.revision) ? previous.revision : 0) : 0
    if (options.expectedRevision !== undefined && options.expectedRevision !== null) {
      if (!Number.isInteger(options.expectedRevision) || options.expectedRevision < 0) {
        throw new InputError('expectedRevision must be a non-negative integer')
      }
      if (previous && options.expectedRevision !== currentRev) {
        throw new RevisionConflictError(project.id, options.expectedRevision, currentRev)
      }
    }

    const nextRev = previous ? currentRev + 1 : (Number.isInteger(project.revision) && project.revision >= 0 ? project.revision : 0)
    const candidate = {
      ...project,
      revision: nextRev,
      updatedAt: new Date().toISOString(),
    }
    const validated = assertValidProject(candidate)
    const stamped = {
      ...validated,
      revision: nextRev,
      updatedAt: candidate.updatedAt,
    }
    await writeProjectAtomic(stamped.id, stamped)

    if (options.recordHistory !== false) {
      await appendHistorySnapshot(safeProjectDir, stamped, {
        author: options.author,
        summary: options.summary,
        targets: options.targets,
      }).catch(() => {})
    }
    return stamped
  }

  async function listHistory(projectId) {
    const safeProjectDir = await assertSafeProjectDir(projectId)
    const entries = await readHistoryIndex(safeProjectDir)
    return [...entries].sort((a, b) => b.rev - a.rev)
  }

  async function revertToRevision(projectId, rev, { author = 'agent', summary } = {}) {
    if (!Number.isInteger(rev) || rev < 0) {
      throw new InputError('rev must be a non-negative integer')
    }
    return applyProjectMutation(projectId, async () => {
      const safeProjectDir = await assertSafeProjectDir(projectId)
      const revFile = join(safeProjectDir, HISTORY_DIRNAME, `rev-${rev}.json`)
      let raw
      try {
        raw = await readFile(revFile, 'utf8')
      } catch (error) {
        if (error?.code === 'ENOENT') {
          throw new HttpError(404, `Revision ${rev} not found for project "${projectId}"`)
        }
        throw error
      }
      const snapshot = assertValidProject(JSON.parse(raw))
      return saveProject(
        { ...snapshot, id: projectId },
        {
          author,
          summary: summary || `Reverted to revision ${rev}`,
          targets: ['revert', `rev-${rev}`],
        },
      )
    })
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
    listHistory,
    revertToRevision,
    applyProjectMutation,
  }
}
