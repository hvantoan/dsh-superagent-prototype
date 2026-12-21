/**
 * Context Packet collection, 15s git status caching, and hotword extraction.
 */
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { redactSecrets } from './redact.js'

const exec = promisify(execFile)

export const MAX_TURNS = 6
export const MAX_CONVERSATION_CHARS = 2000
export const MAX_DRAFT_CHARS = 300
export const MAX_GIT_FILES = 25
export const GIT_CACHE_TTL_MS = 15_000
export const GIT_TIMEOUT_MS = 1_500
export const MAX_CACHE_ENTRIES = 128

/**
 * Remove expired entries and enforce an upper entry count on a Map cache.
 */
export function pruneCache(cache, maxEntries = MAX_CACHE_ENTRIES, ttlMs = GIT_CACHE_TTL_MS, now = Date.now()) {
  if (!cache) return
  for (const [key, entry] of cache) {
    if (!entry || now - entry.at >= ttlMs) cache.delete(key)
  }
  while (cache.size > maxEntries) {
    const oldestKey = cache.keys().next().value
    if (oldestKey === undefined) break
    cache.delete(oldestKey)
  }
}

const IGNORED_PATH_RE = /(?:^|\/)(?:node_modules|dist|build|coverage|\.git|\.next|lib)\//
const FENCED_CODE_RE = /```[\s\S]*?```/g

const COMMON_STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'this', 'that', 'from', 'have', 'not', 'but', 'are', 'you',
  'your', 'will', 'can', 'use', 'file', 'code', 'true', 'false', 'null', 'undefined',
  'const', 'let', 'var', 'function', 'return', 'import', 'export', 'async', 'await',
  'REDACTED', 'USER', 'ASSISTANT', 'HTTP', 'JSON',
])

function trimTail(text, maxChars) {
  if (typeof text !== 'string') return ''
  const cleaned = text.trim()
  if (cleaned.length <= maxChars) return cleaned
  return cleaned.slice(cleaned.length - maxChars)
}

function collapseTextBlocks(content) {
  if (typeof content === 'string') return content
  if (!Array.isArray(content)) return ''
  const parts = []
  for (const block of content) {
    if (block && block.type === 'text' && typeof block.text === 'string' && block.text.trim()) {
      parts.push(block.text)
    }
  }
  return parts.join('\n')
}

function compactMessageText(raw) {
  if (!raw) return ''
  // Remove large fenced code dumps so recent turns preserve intent, paths, and identifiers.
  const withoutBigCode = raw.replace(FENCED_CODE_RE, (block) => (block.length > 260 ? ' [code omitted] ' : block))
  const singleSpaced = withoutBigCode.replace(/\s+/g, ' ').trim()
  if (singleSpaced.length <= 500) return singleSpaced
  return `${singleSpaced.slice(0, 497)}...`
}

function extractTurnsFromEvents(events, maxTurns = MAX_TURNS, maxChars = MAX_CONVERSATION_CHARS) {
  if (!Array.isArray(events) || events.length === 0) return []
  const collected = []
  for (let i = events.length - 1; i >= 0 && collected.length < maxTurns; i--) {
    const ev = events[i]
    if (!ev || typeof ev !== 'object') continue
    let role = null
    let text = ''
    if (ev.type === 'user/message' || ev.type === 'user') {
      role = 'user'
      text = collapseTextBlocks(ev.data?.content ?? ev.content)
    } else if (ev.type === 'assistant/message' || ev.type === 'assistant') {
      role = 'assistant'
      // DSH 0.3 stores assistant/message blocks at ev.data.message.content.
      text = collapseTextBlocks(ev.data?.message?.content ?? ev.data?.content ?? ev.content)
    }
    if (!role) continue
    const compacted = compactMessageText(text)
    if (!compacted) continue
    collected.push({ role, text: compacted })
  }
  collected.reverse()
  // Enforce total char budget from newest backwards.
  const kept = []
  let total = 0
  for (let i = collected.length - 1; i >= 0; i--) {
    const item = collected[i]
    const cost = item.role.length + 2 + item.text.length + 1
    if (kept.length > 0 && total + cost > maxChars) break
    kept.push(item)
    total += cost
  }
  kept.reverse()
  return kept
}

async function readSessionEvents(session) {
  if (!session) return []
  try {
    if (typeof session.readEvents === 'function') {
      const result = await session.readEvents()
      if (Array.isArray(result)) return result
    }
    if (typeof session.snapshotEvents === 'function') {
      const result = session.snapshotEvents()
      if (Array.isArray(result)) return result
    }
  } catch {
    // Session history is best-effort; never fail dictation if reading fails.
  }
  return []
}

async function readGitWorkspace(cwd, gitCache, nowFn = Date.now) {
  if (typeof cwd !== 'string' || !cwd.trim()) return { branch: '', files: [] }
  const cache = gitCache || new Map()
  const cached = cache.get(cwd)
  const now = nowFn()
  if (cached && now - cached.at < GIT_CACHE_TTL_MS) {
    return cached.value
  }
  let branch = ''
  let files = []
  try {
    const branchOut = await exec('git', ['branch', '--show-current'], { cwd, timeout: GIT_TIMEOUT_MS, maxBuffer: 64 * 1024 })
    branch = String(branchOut.stdout || '').trim()
  } catch {
    // Not a git repo or git unavailable; fail open.
    const empty = { branch: '', files: [] }
    cache.set(cwd, { at: now, value: empty })
    return empty
  }
  try {
    const statusOut = await exec('git', ['status', '--short'], { cwd, timeout: GIT_TIMEOUT_MS, maxBuffer: 128 * 1024 })
    const lines = String(statusOut.stdout || '').split('\n')
    const seen = new Set()
    for (const line of lines) {
      if (files.length >= MAX_GIT_FILES) break
      if (line.length < 4) continue
      const rawPath = line.slice(3).trim()
      const pathPart = rawPath.includes(' -> ') ? rawPath.split(' -> ').pop().trim() : rawPath
      const unquoted = pathPart.replace(/^"|"$/g, '')
      if (!unquoted || IGNORED_PATH_RE.test(unquoted) || seen.has(unquoted)) continue
      seen.add(unquoted)
      files.push(unquoted)
    }
  } catch {
    files = []
  }
  const value = { branch, files }
  cache.set(cwd, { at: now, value })
  pruneCache(cache, MAX_CACHE_ENTRIES, GIT_CACHE_TTL_MS, now)
  return value
}

function normalizeGlossary(glossary) {
  if (!Array.isArray(glossary)) return []
  const seen = new Set()
  const out = []
  for (const item of glossary) {
    if (typeof item !== 'string') continue
    const trimmed = item.trim()
    if (!trimmed || trimmed.length > 80) continue
    const key = trimmed.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    out.push(trimmed)
    if (out.length >= 100) break
  }
  return out
}

function normalizeReferences(references) {
  if (!Array.isArray(references)) return []
  const seen = new Set()
  const out = []
  for (const item of references) {
    if (typeof item !== 'string') continue
    const trimmed = item.trim()
    if (!trimmed || trimmed.length > 160 || seen.has(trimmed)) continue
    seen.add(trimmed)
    out.push(trimmed)
    if (out.length >= 20) break
  }
  return out
}

/**
 * Extract unique technical hotwords (paths, camelCase, snake_case, kebab-case, acronyms, glossary)
 * to bias Stage 1 STT transcription prompts.
 * @param {{ glossary?: string[], branch?: string, files?: string[], references?: string[], turns?: Array<{role: string, text: string}>, draftBeforeCursor?: string }} packet
 * @param {number} [maxCount]
 * @returns {string[]}
 */
export function extractHotwords(packet, maxCount = 60) {
  const seen = new Set()
  const result = []
  const push = (word) => {
    if (result.length >= maxCount || typeof word !== 'string') return
    const cleaned = word.trim().replace(/^[`'"([{]+|[`'")\]}.,:;!?]+$/g, '')
    if (cleaned.length < 2 || cleaned.length > 64) return
    const lower = cleaned.toLowerCase()
    if (seen.has(lower) || COMMON_STOP_WORDS.has(cleaned) || COMMON_STOP_WORDS.has(lower)) return
    if (/^\d+$/.test(cleaned)) return
    seen.add(lower)
    result.push(cleaned)
  }

  // Highest priority: explicit glossary terms and @file references.
  for (const term of packet?.glossary || []) push(term)
  for (const ref of packet?.references || []) {
    push(ref)
    const base = ref.split('/').pop()
    if (base) push(base)
  }

  // Workspace branch & recent modified file names.
  if (packet?.branch) {
    for (const seg of packet.branch.split(/[/_\s]+/)) {
      if (seg.length >= 3 && !['feat', 'fix', 'chore', 'docs', 'main', 'dev', 'master'].includes(seg.toLowerCase())) {
        push(seg)
      }
    }
  }
  for (const file of packet?.files || []) {
    const base = file.split('/').pop()
    if (base) push(base)
  }

  // Technical tokens from recent conversation and draft tail.
  const textPool = [
    packet?.draftBeforeCursor || '',
    ...((packet?.turns || []).slice().reverse().map((t) => t.text || '')),
  ].join('\n')

  const tokenRe = /\b(?:[A-Za-z0-9._-]+\/[A-Za-z0-9._/-]+|[a-z]+(?:[A-Z][a-z0-9]+)+|[a-z0-9]+(?:_[a-z0-9]+)+|[a-z0-9]+(?:-[a-z0-9]+)+|[A-Z]{2,}[A-Z0-9]*|[A-Za-z0-9_-]+\.(?:ts|tsx|js|jsx|mjs|cjs|json|yml|yaml|md|py|go|rs))\b/g
  let match
  while ((match = tokenRe.exec(textPool)) !== null && result.length < maxCount) {
    push(match[0])
  }

  return result
}

/**
 * Collect and redact a bounded Context Packet for one session.
 * @param {object} options
 * @returns {Promise<{ turns: Array<{role: string, text: string}>, branch: string, files: string[], references: string[], draftBeforeCursor: string, glossary: string[], hotwords: string[], contextIncluded: boolean }>}
 */
export async function collectContextPacket({
  ctx,
  sessionId,
  draftBeforeCursor = '',
  references = [],
  glossary = [],
  sendContext = true,
  gitCache = new Map(),
  nowFn = Date.now,
}) {
  const safeGlossary = normalizeGlossary(glossary).map((item) => redactSecrets(item))
  const safeDraft = redactSecrets(trimTail(draftBeforeCursor, MAX_DRAFT_CHARS))
  const safeRefs = normalizeReferences(references).map((item) => redactSecrets(item))

  let turns = []
  let branch = ''
  let files = []
  let lastSeq = null

  if (sendContext && sessionId) {
    const sessions = typeof ctx?.get === 'function' ? ctx.get('sessions') : ctx?.sessions
    const session = typeof sessions?.get === 'function' ? sessions.get(sessionId) : undefined
    if (session) {
      if (typeof session.seq === 'number') lastSeq = session.seq
      const [events, git] = await Promise.all([
        readSessionEvents(session),
        readGitWorkspace(session.header?.cwd, gitCache, nowFn),
      ])
      if (lastSeq === null && events.length > 0) {
        const tail = events[events.length - 1]
        if (typeof tail?.seq === 'number') lastSeq = tail.seq
      }
      turns = extractTurnsFromEvents(events).map((turn) => ({
        role: turn.role,
        text: redactSecrets(turn.text),
      }))
      branch = redactSecrets(git.branch)
      files = git.files.map((f) => redactSecrets(f))
    }
  }

  const packet = {
    turns,
    branch,
    files,
    references: safeRefs,
    draftBeforeCursor: safeDraft,
    glossary: safeGlossary,
    contextIncluded: Boolean(sendContext),
    lastSeq,
  }
  return {
    ...packet,
    hotwords: extractHotwords(packet),
  }
}

/**
 * Render a compact text hint suitable for Whisper/STT `prompt` parameter.
 * @param {string[]} hotwords
 * @returns {string}
 */
export function formatSttPrompt(hotwords) {
  if (!Array.isArray(hotwords) || hotwords.length === 0) return ''
  // Keep STT prompt short to stay well within Whisper's ~224 token prompt window.
  const joined = hotwords.slice(0, 45).join(', ')
  return joined.length > 420 ? joined.slice(0, 420) : joined
}
