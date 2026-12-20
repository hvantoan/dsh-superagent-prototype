/**
 * Best-effort secret redaction applied to Context Packets before any outbound call.
 */
const REDACTED = '[REDACTED]'

const PEM_BLOCK_RE = /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z0-9 ]*PRIVATE KEY-----/g
const BEARER_RE = /\b(Bearer\s+)[A-Za-z0-9._~+/=-]{8,}/gi
const BASIC_RE = /\b(Basic\s+)[A-Za-z0-9+/=]{8,}/gi
const JWT_RE = /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{8,}\b/g
const SK_TOKEN_RE = /\bsk-(?:proj-|or-|ant-|live-|test-)?[A-Za-z0-9_-]{12,}\b/g
const GROQ_TOKEN_RE = /\bgsk_[A-Za-z0-9]{20,}\b/g
const GITHUB_TOKEN_RE = /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}\b|\bgithub_pat_[A-Za-z0-9_]{20,}\b/g
const GOOGLE_KEY_RE = /\bAIza[0-9A-Za-z_-]{30,}\b/g
const AWS_KEY_RE = /\bAKIA[0-9A-Z]{16}\b/g
const ENV_SECRET_RE = /\b([A-Z0-9_]*(?:API_KEY|ACCESS_KEY|SECRET|TOKEN|PASSWORD|PASSWD|PRIVATE_KEY)[A-Z0-9_]*)\s*([:=])\s*(['"]?)([^\s'"\r\n,;}{]{6,})\3/gi

/**
 * Redact common credential patterns from arbitrary text.
 * @param {string} input
 * @returns {string}
 */
export function redactSecrets(input) {
  if (typeof input !== 'string' || input.length === 0) return ''
  return input
    .replace(PEM_BLOCK_RE, REDACTED)
    .replace(BEARER_RE, `$1${REDACTED}`)
    .replace(BASIC_RE, `$1${REDACTED}`)
    .replace(JWT_RE, REDACTED)
    .replace(GITHUB_TOKEN_RE, REDACTED)
    .replace(GOOGLE_KEY_RE, REDACTED)
    .replace(AWS_KEY_RE, REDACTED)
    .replace(GROQ_TOKEN_RE, REDACTED)
    .replace(SK_TOKEN_RE, REDACTED)
    .replace(ENV_SECRET_RE, (_match, name, sep, quote) => `${name}${sep}${quote}${REDACTED}${quote}`)
}
