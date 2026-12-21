#!/usr/bin/env node
/**
 * Build and pack every DSH package in this repository into installable tarballs.
 *
 * A DSH package is an npm package whose package.json carries a `dsh` manifest
 * (`manifestVersion`, optional `bundle.patch` and `client`). DSH installs it with
 * `dsh plugin --profile <name> add <tarball or URL>`, which forwards to pnpm, so the
 * standard artifact is the `pnpm pack` tarball.
 *
 * Usage: node scripts/pack-packages.mjs [--out dist/packages] [--no-build]
 * Writes one .tgz per package plus `packages.json` (name, version, file, sha256).
 */
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const outIndex = args.indexOf('--out')
const out = resolve(root, outIndex >= 0 ? args[outIndex + 1] : 'dist/packages')
const build = !args.includes('--no-build')

const run = (cmd, cmdArgs, cwd) => execFileSync(cmd, cmdArgs, { cwd, stdio: ['ignore', 'pipe', 'inherit'], encoding: 'utf8' })

const packageDirs = [
  root,
  ...readdirSync(join(root, 'plugins'), { withFileTypes: true })
    .filter(entry => entry.isDirectory() && existsSync(join(root, 'plugins', entry.name, 'package.json')))
    .map(entry => join(root, 'plugins', entry.name)),
]

/** Every path a DSH loader may resolve must ship in the tarball. */
function requiredFiles(pkg) {
  const files = new Set()
  if (pkg.main) files.add(pkg.main)
  if (pkg.dsh?.bundle?.patch) files.add(pkg.dsh.bundle.patch)
  for (const target of Object.values(pkg.exports ?? {})) {
    const values = typeof target === 'string' ? [target] : Object.values(target ?? {})
    for (const value of values) if (typeof value === 'string' && !value.includes('*')) files.add(value)
  }
  if (pkg.dsh?.client) files.add(pkg.exports?.['./client'] ?? './lib/client.js')
  return [...files].map(file => file.replace(/^\.\//, ''))
}

function validateManifest(dir, pkg) {
  const where = relative(root, dir) || '.'
  const problems = []
  if (!pkg.name || !pkg.version) problems.push('missing name or version')
  if (pkg.dsh?.manifestVersion !== 1) problems.push('dsh.manifestVersion must be 1')
  if (!pkg.engines?.dsh) problems.push('engines.dsh is required')
  if (pkg.dsh?.bundle?.patch && !existsSync(join(dir, pkg.dsh.bundle.patch))) problems.push(`bundle patch ${pkg.dsh.bundle.patch} not found`)
  if (problems.length) throw new Error(`${where}: ${problems.join('; ')}`)
}

function tarballEntries(file) {
  return run('tar', ['-tzf', file], root).split('\n').filter(Boolean).map(entry => entry.replace(/^package\//, ''))
}

rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })

const results = []
for (const dir of packageDirs) {
  const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'))
  const where = relative(root, dir) || '.'
  validateManifest(dir, pkg)

  if (build && pkg.scripts?.build) {
    console.log(`build ${pkg.name} (${where})`)
    run('pnpm', ['run', '--silent', 'build'], dir)
  }

  const before = new Set(readdirSync(out))
  run('pnpm', ['pack', '--pack-destination', out], dir)
  const file = readdirSync(out).find(name => name.endsWith('.tgz') && !before.has(name))
  if (!file) throw new Error(`${where}: pnpm pack produced no tarball`)

  const entries = new Set(tarballEntries(join(out, file)))
  const missing = requiredFiles(pkg).filter(path => !entries.has(path))
  if (missing.length) throw new Error(`${where}: tarball ${file} is missing ${missing.join(', ')}`)

  const sha256 = createHash('sha256').update(readFileSync(join(out, file))).digest('hex')
  results.push({ name: pkg.name, version: pkg.version, dir: where, file, sha256, dsh: pkg.engines.dsh })
  console.log(`packed ${pkg.name}@${pkg.version} -> ${file}`)
}

writeFileSync(join(out, 'packages.json'), JSON.stringify(results, null, 2) + '\n')
console.log(`\n${results.length} packages in ${relative(root, out)}`)
