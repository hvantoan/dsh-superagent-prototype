/** Word counting and string formatting utilities for IM message limits and templates. */
const words = new Intl.Segmenter('vi', { granularity: 'word' })
export const IM_WORDS = 100
export const NOTE_WORDS = 30
/** Counts word-like segments across Vietnamese, English, and mixed text, ignoring punctuation. */
export function wordCount(text: string): number {
  let count = 0
  for (const segment of words.segment(text)) if (segment.isWordLike) count++
  return count
}
/** Validates that an outgoing IM Markdown message does not exceed `IM_WORDS` (link labels and URLs both count toward the limit). */
export function checkedImText(text: string): string {
  const count = wordCount(text)
  if (count > IM_WORDS) throw new Error(`IM message has ${count} words; maximum is ${IM_WORDS}. Rewrite as a short high-level update. Do not split it into multiple messages.`)
  return text
}
export const fill = (template: string, values: Record<string, string>): string => template.replace(/\{(\w+)\}/g, (_, name: string) => values[name] ?? '')
/** Case-insensitive comparison for GitHub logins and repository names. */
export const sameName = (a: string, b: string): boolean => a.toLowerCase() === b.toLowerCase()
/** Stable lowercase key for repository-qualified threads, triggers, and KV records. */
export const repoKey = (repository: string): string => repository.toLowerCase()
export const escapeRegExp = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const CREDENTIAL_VALUE = /\b(\w*(?:token|secret|password|passwd|api[_-]?key|credential)\w*)\s*[:=]\s*("[^"]*"|'[^']*'|[^\s,;]+)/gi
const BEARER = /\b(Bearer)\s+[\w.~+/=-]+/gi
const URL_USERINFO = /(\b[a-z][\w+.-]*:\/\/)[^\s/@]+@/gi
/**
 * Masks credential-shaped values, bearer tokens and URL userinfo in untrusted output before it is stored, shown or relayed.
 * This is defense in depth, not a guarantee: anything a command prints in an unexpected shape stays visible.
 */
export const redactSecrets = (text: string): string => text
  .replace(URL_USERINFO, '$1[redacted]@')
  .replace(BEARER, '$1 [redacted]')
  .replace(CREDENTIAL_VALUE, '$1=[redacted]')
