/** File-backed single-user account store: scrypt password hashes, atomic saves. */
import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { promisify } from 'node:util'

const scrypt = promisify(scryptCallback)
const PARAMS = { N: 16384, r: 8, p: 1, keylen: 64, maxmem: 64 * 1024 * 1024 }
const USERNAME = /^\S{1,64}$/u

/** @param {unknown} username @returns {string | undefined} */
export function normalizeUsername(username) {
  if (typeof username !== 'string') return undefined
  const trimmed = username.trim()
  return USERNAME.test(trimmed) ? trimmed : undefined
}

/** @param {unknown} password @returns {string | undefined} problem text, undefined when valid */
export function passwordProblem(password) {
  if (typeof password !== 'string') return 'Mật khẩu phải là chuỗi.'
  const length = [...password].length
  if (length < 8) return 'Mật khẩu cần ít nhất 8 ký tự.'
  if (length > 256) return 'Mật khẩu tối đa 256 ký tự.'
  return undefined
}

/** @param {string} password */
async function hashPassword(password) {
  const salt = randomBytes(16)
  const key = await scrypt(password, salt, PARAMS.keylen, { N: PARAMS.N, r: PARAMS.r, p: PARAMS.p, maxmem: PARAMS.maxmem })
  return {
    algorithm: 'scrypt',
    salt: salt.toString('base64'),
    hash: key.toString('base64'),
    N: PARAMS.N, r: PARAMS.r, p: PARAMS.p, keylen: PARAMS.keylen,
  }
}

/** @param {any} record @param {string} password */
async function matchesPassword(record, password) {
  if (!record || record.algorithm !== 'scrypt' || typeof record.salt !== 'string' || typeof record.hash !== 'string') return false
  const expected = Buffer.from(record.hash, 'base64')
  const key = await scrypt(password, Buffer.from(record.salt, 'base64'), expected.length, {
    N: record.N, r: record.r, p: record.p, maxmem: PARAMS.maxmem,
  })
  return key.length === expected.length && timingSafeEqual(key, expected)
}

export class AccountStore {
  /** @param {string} file absolute path to the JSON account file */
  constructor(file) {
    this.file = file
    /** @type {any | null | undefined} */
    this.cached = undefined
    /** @type {Promise<unknown>} */
    this.queue = Promise.resolve()
  }

  /** Serialize mutations so concurrent create/login requests cannot race. */
  lock(fn) {
    const next = this.queue.then(fn, fn)
    this.queue = next.then(() => undefined, () => undefined)
    return next
  }

  async load() {
    if (this.cached !== undefined) return this.cached
    let text
    try {
      text = await readFile(this.file, 'utf8')
    } catch (error) {
      if (/** @type {NodeJS.ErrnoException} */ (error).code === 'ENOENT') { this.cached = null; return null }
      throw error
    }
    const parsed = JSON.parse(text)
    if (parsed?.version !== 1 || typeof parsed.username !== 'string' || typeof parsed.password !== 'object') {
      throw new Error('single-user-auth: unsupported account file format')
    }
    this.cached = parsed
    return parsed
  }

  async save(account) {
    await mkdir(dirname(this.file), { recursive: true, mode: 0o700 })
    const temp = `${this.file}.${process.pid}.${randomBytes(6).toString('hex')}`
    await writeFile(temp, JSON.stringify(account, null, 2), { mode: 0o600 })
    await rename(temp, this.file)
    this.cached = account
  }

  /** @param {string} username @param {string} password @returns {Promise<boolean>} false when an account already exists */
  create(username, password) {
    const name = normalizeUsername(username)
    const problem = passwordProblem(password)
    if (name === undefined || problem !== undefined) throw new Error(problem ?? 'Tên đăng nhập 1–64 ký tự, không khoảng trắng.')
    return this.lock(async () => {
      if (await this.load() !== null) return false
      const now = new Date().toISOString()
      await this.save({ version: 1, username: name, password: await hashPassword(password), createdAt: now, updatedAt: now })
      return true
    })
  }

  /** @returns {Promise<boolean>} */
  verify(username, password) {
    return this.lock(async () => {
      const account = await this.load()
      if (account === null || typeof password !== 'string') return false
      const name = typeof username === 'string' ? username.trim() : ''
      const nameOk = name.length === account.username.length && timingSafeEqual(Buffer.from(name), Buffer.from(account.username))
      const passwordOk = await matchesPassword(account.password, password)
      return nameOk && passwordOk
    })
  }

  /** @returns {Promise<boolean>} false when the current password is wrong */
  changePassword(currentPassword, newPassword) {
    const problem = passwordProblem(newPassword)
    if (problem !== undefined) throw new Error(problem)
    return this.lock(async () => {
      const account = await this.load()
      if (account === null || typeof currentPassword !== 'string') return false
      if (!(await matchesPassword(account.password, currentPassword))) return false
      await this.save({ ...account, password: await hashPassword(newPassword), updatedAt: new Date().toISOString() })
      return true
    })
  }
}