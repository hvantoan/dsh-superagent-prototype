/**
 * Vector collection helpers for embedding-model changes. OpenViking refuses
 * to start when the configured embedding metadata disagrees with a non-empty
 * collection, so the index must be backed up and rebuilt after the model change.
 */
import { execFile } from 'node:child_process'
import { existsSync, renameSync, rmSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)
const REINDEX_TIMEOUT_MS = 30 * 60 * 1000

function expandHome(value) {
  if (value === '~') return homedir()
  if (value.startsWith('~/')) return join(homedir(), value.slice(2))
  return value
}

export function collectionDir(config) {
  const workspace = typeof config?.storage?.workspace === 'string' && config.storage.workspace
    ? expandHome(config.storage.workspace)
    : join(homedir(), '.openviking', 'data')
  const name = typeof config?.storage?.vectordb?.name === 'string' && config.storage.vectordb.name
    ? config.storage.vectordb.name
    : 'context'
  return join(workspace, 'vectordb', name)
}

export function hasVectorCollection(config) {
  return existsSync(join(collectionDir(config), 'collection_meta.json'))
}

export function backupCollection(config) {
  const dir = collectionDir(config)
  const backup = `${dir}.bak-${Date.now()}`
  renameSync(dir, backup)
  return backup
}

export function restoreCollection(config, backup) {
  const dir = collectionDir(config)
  rmSync(dir, { recursive: true, force: true })
  renameSync(backup, dir)
}

/** Rebuild vectors for all existing content with the configured embedding model. */
export async function reindexAll(cliCommand) {
  const { stdout } = await execFileAsync(
    cliCommand,
    ['reindex', 'viking://', '--mode', 'vectors_only', '--wait', 'true', '--output', 'json'],
    { timeout: REINDEX_TIMEOUT_MS, maxBuffer: 16 * 1024 * 1024 },
  )
  let parsed
  try {
    parsed = JSON.parse(stdout)
  } catch {
    throw new Error('Reindex command returned non-JSON output')
  }
  if (!parsed?.ok) {
    throw new Error(parsed?.error?.message || parsed?.error || 'Reindex command failed')
  }
  const result = parsed.result ?? {}
  return {
    rebuiltRecords: Number(result.rebuilt_records) || 0,
    failedRecords: Number(result.failed_records) || 0,
  }
}
