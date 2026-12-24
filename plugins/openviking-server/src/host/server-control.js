/**
 * Own and control the local OpenViking server process.
 *
 * A server that already answers /health when the plugin loads is reused and
 * left alone on unload. Explicit Start/Restart from the settings page may
 * stop a matching pre-existing server, but only after verifying its command
 * line is the configured OpenViking executable.
 */
import { execFile, spawn } from 'node:child_process'
import { closeSync, mkdirSync, openSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { basename, dirname } from 'node:path'

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export function createServerControl({ command, configPath, url, startupTimeoutMs, logPath, log }) {
  let child = null
  let disposed = false

  async function healthInfo() {
    try {
      const response = await fetch(new URL('/health', url), { signal: AbortSignal.timeout(1500) })
      if (!response.ok) return null
      const body = await response.json().catch(() => null)
      return {
        version: typeof body?.version === 'string' ? body.version : null,
        authMode: typeof body?.auth_mode === 'string' ? body.auth_mode : null,
      }
    } catch {
      return null
    }
  }

  function spawnServer() {
    mkdirSync(dirname(logPath), { recursive: true })
    const args = configPath ? ['--config', configPath] : []
    const logFd = openSync(logPath, 'a')
    let proc
    try {
      proc = spawn(command, args, { stdio: ['ignore', logFd, logFd] })
    } finally {
      closeSync(logFd)
    }
    child = proc
    let spawnError = null

    proc.once('error', (error) => {
      spawnError = error
      if (child === proc) child = null
      log('warn', `failed to start ${command}: ${error.message}`)
    })
    proc.once('exit', (code, signal) => {
      if (child === proc) child = null
      if (!disposed) log('warn', `server exited (${signal ?? code})`)
    })
    return { proc, spawnError: () => spawnError }
  }

  async function start() {
    if (await healthInfo()) {
      log('info', `already running at ${url}`)
      return { started: false, alreadyRunning: true }
    }
    if (disposed) throw new Error('The OpenViking server plugin is unloading')
    const { proc, spawnError } = spawnServer()

    const deadline = Date.now() + startupTimeoutMs
    while (!disposed && !spawnError() && proc.exitCode === null && Date.now() < deadline) {
      if (await healthInfo()) {
        log('info', `started at ${url} (pid ${proc.pid})`)
        return { started: true, alreadyRunning: false }
      }
      await sleep(500)
    }
    if (spawnError()) throw new Error(`Failed to start ${command}: ${spawnError().message}`)
    if (proc.exitCode !== null) throw new Error(`Server exited during startup (${proc.exitCode}); see ${logPath}`)
    if (!disposed) log('warn', `not healthy after ${startupTimeoutMs}ms; see ${logPath}`)
    throw new Error(`Server did not become healthy within ${startupTimeoutMs}ms; see ${logPath}`)
  }

  async function waitDown(timeoutMs) {
    const deadline = Date.now() + timeoutMs
    while (Date.now() < deadline) {
      if (!(await healthInfo())) return true
      await sleep(300)
    }
    return !(await healthInfo())
  }

  async function stopOwned() {
    const proc = child
    if (!proc || proc.exitCode !== null) return false
    child = null
    const exited = new Promise((resolve) => proc.once('exit', resolve))
    try {
      proc.kill('SIGTERM')
    } catch {
      // Already gone.
    }
    const graceful = await Promise.race([exited.then(() => true), sleep(5000).then(() => false)])
    if (!graceful) {
      try {
        proc.kill('SIGKILL')
      } catch {
        // Already gone.
      }
      await Promise.race([exited, sleep(1000)])
    }
    await waitDown(3000)
    return true
  }

  function listenerPids(port) {
    return new Promise((resolve) => {
      execFile('lsof', ['-ti', `tcp:${port}`, '-sTCP:LISTEN'], { timeout: 2000 }, (error, stdout) => {
        const pids = error ? [] : String(stdout).split(/\s+/).map(Number).filter(Number.isInteger)
        if (pids.length > 0) return resolve([...new Set(pids)])
        execFile('ss', ['-ltnpH', `sport = :${port}`], { timeout: 2000 }, (err, out) => {
          if (err) return resolve([])
          const found = [...String(out).matchAll(/pid=(\d+)/g)].map((match) => Number(match[1]))
          resolve([...new Set(found)])
        })
      })
    })
  }

  async function processCommand(pid) {
    try {
      return (await readFile(`/proc/${pid}/cmdline`, 'utf8')).replace(/\0/g, ' ').trim()
    } catch {
      return ''
    }
  }

  async function stopUnowned() {
    if (!(await healthInfo())) return false
    const parsed = new URL(url)
    const port = Number(parsed.port || (parsed.protocol === 'https:' ? 443 : 80))
    const expected = basename(command)
    const matches = async () => {
      const pids = await listenerPids(port)
      const hit = []
      for (const pid of pids) {
        if ((await processCommand(pid)).includes(expected)) hit.push(pid)
      }
      return hit
    }

    const targets = await matches()
    if (targets.length === 0) {
      throw new Error(`A server answers ${url} but is not managed by this plugin and no '${expected}' process owns port ${port}`)
    }
    for (const pid of targets) {
      try {
        process.kill(pid, 'SIGTERM')
      } catch {
        // Already gone.
      }
    }
    if (await waitDown(6000)) return true
    for (const pid of await matches()) {
      try {
        process.kill(pid, 'SIGKILL')
      } catch {
        // Already gone.
      }
    }
    await waitDown(1500)
    return true
  }

  async function stop() {
    await stopOwned()
    if (await healthInfo()) await stopUnowned()
  }

  async function restart() {
    await stop()
    return start()
  }

  async function status() {
    const info = await healthInfo()
    const proc = child
    const alive = Boolean(proc && proc.exitCode === null)
    return {
      url,
      running: Boolean(info),
      managed: alive,
      pid: alive ? proc.pid : null,
      version: info?.version ?? null,
      authMode: info?.authMode ?? null,
    }
  }

  function dispose() {
    disposed = true
    const proc = child
    child = null
    if (!proc || proc.exitCode !== null) return
    try {
      proc.kill('SIGTERM')
    } catch {
      // Already gone.
    }
    const force = setTimeout(() => {
      if (proc.exitCode === null) proc.kill('SIGKILL')
    }, 5000)
    force.unref?.()
  }

  return { start, stop, restart, status, dispose }
}
