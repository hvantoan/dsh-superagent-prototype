/**
 * RAM admission for worker processes, and the sampler that learns each Project's footprint. It is unrelated to Source
 * admission (`src/admission.ts`): this one decides whether one more worker fits in memory.
 */
import { readFile, readdir } from 'node:fs/promises'
import { readFileSync } from 'node:fs'
import { KV } from '../kv.ts'
import type { Store } from '../app/store.ts'

/** Samples needed before observed values replace a Project's declared estimate, and the samples kept per Project. */
export const SAMPLES_FOR_ESTIMATE = 5, SAMPLE_LIMIT = 200
/** How often the sampler looks, and how often it persists what it saw. */
const SAMPLE_INTERVAL_MS = 5000, PERSIST_INTERVAL_MS = 60_000

/** Nearest-rank p90 of `samples`, or 0 when there are none. */
export function p90(samples: readonly number[]): number {
  if (!samples.length) return 0
  const sorted = [...samples].sort((a, b) => a - b)
  return sorted[Math.max(0, Math.ceil(sorted.length * 0.9) - 1)]!
}
/** A Project's working-set estimate: the p90 of enough samples, else its declared value. A declared 0 disables it. */
export const estimateFor = (declaredMb: number, samples: readonly number[]): number =>
  declaredMb <= 0 ? 0 : samples.length >= SAMPLES_FOR_ESTIMATE ? p90(samples) : declaredMb

export interface RamState {
  /** The worker budget in MB; 0 disables the estimate. */
  budgetMb: number
  /** Memory available on the host now, in MB. */
  availableMb: number
  /** Workers that hold a slot now. */
  running: number
  /** The starting worker's Project estimate, in MB; 0 disables the estimate. */
  estimateMb: number
}
export type RamVerdict = { admitted: true } | { admitted: false; reason: string }

/**
 * Whether one more worker fits: it must stay under the budget with one estimate of headroom for the host, and available
 * memory must cover its estimate. The floor of one keeps a Project larger than the whole budget from deadlocking.
 */
export function ramAdmission({ budgetMb, availableMb, running, estimateMb }: RamState): RamVerdict {
  if (budgetMb <= 0 || estimateMb <= 0) return { admitted: true }
  const capacity = Math.max(1, Math.ceil(budgetMb / estimateMb) - 1)
  if (running >= capacity) {
    return { admitted: false, reason: `The ${budgetMb} MB RAM budget holds ${capacity} worker(s) at an estimate of ${estimateMb} MB` }
  }
  if (availableMb < estimateMb) return { admitted: false, reason: `Only ${availableMb} MB is available, below the ${estimateMb} MB estimate` }
  return { admitted: true }
}

/** Memory available on the host, in MB; a host without `/proc/meminfo` never blocks a launch on memory. */
export function availableMb(): number {
  try {
    const match = /^MemAvailable:\s+(\d+) kB/m.exec(readFileSync('/proc/meminfo', 'utf8'))
    return match ? Math.round(Number(match[1]) / 1024) : Number.MAX_SAFE_INTEGER
  } catch { return Number.MAX_SAFE_INTEGER }
}

/** Total resident memory of `root`'s process tree, in MB. */
export async function processTreeRssMb(root = process.pid): Promise<number> {
  const entries = await readdir('/proc').catch(() => [] as string[])
  const children = new Map<number, number[]>()
  for (const entry of entries) {
    if (!/^\d+$/.test(entry)) continue
    const stat = await readFile(`/proc/${entry}/stat`, 'utf8').catch(() => '')
    // The command name may contain spaces and parentheses; the fields after its closing parenthesis start with the state.
    const fields = stat.slice(stat.lastIndexOf(')') + 2).split(' ')
    const ppid = Number(fields[1])
    if (!Number.isInteger(ppid)) continue
    children.set(ppid, [...children.get(ppid) ?? [], Number(entry)])
  }
  let totalKb = 0
  const pending = [root]
  while (pending.length) {
    const pid = pending.pop()!
    const status = await readFile(`/proc/${pid}/status`, 'utf8').catch(() => '')
    totalKb += Number(/^VmRSS:\s+(\d+) kB/m.exec(status)?.[1] ?? 0)
    pending.push(...children.get(pid) ?? [])
  }
  return Math.round(totalKb / 1024)
}

interface SamplerOptions {
  store: Pick<Store, 'get' | 'set'>
  /** Projects of the workers that hold a slot now; empty while the estimate is disabled or nothing runs. */
  running(): string[]
  lifetime: AbortSignal
  intervalMs?: number
  /** Receives a failed sample tick; the host records it, because an unhandled rejection here would stop the host. */
  onError?: (error: unknown) => void
  /** Called after a tick succeeds, including one with nothing to read, so the host can clear a reported sample failure. */
  onSample?: () => void
  /** Reads the process tree's RSS in MB; replaced in tests. */
  rss?: () => Promise<number>
  now?: () => number
}

/**
 * Learns each Project's footprint while workers run: every few seconds it takes the host process tree's RSS and attributes
 * an equal share to each running Project. That share is conservative, since one worker's peak is charged to all.
 * `ponytail:` this is a share of one process tree, not per-worker accounting; a cgroup per worker is the upgrade.
 */
export class MemorySampler {
  private timer?: ReturnType<typeof setInterval>
  private readonly seen = new Map<string, number[]>()
  private persistedAt = 0
  constructor(private readonly options: SamplerOptions) {}
  /** Starts sampling until `stop`, `dispose` or the host's lifetime ends. */
  start(): void {
    if (this.timer) return
    this.timer = setInterval(() => { this.sample().catch(error => this.options.onError?.(error)) }, this.options.intervalMs ?? SAMPLE_INTERVAL_MS)
    this.timer.unref()
    this.options.lifetime.addEventListener('abort', () => { this.stop() }, { once: true })
  }
  stop(): void { if (this.timer) clearInterval(this.timer); this.timer = undefined }
  /** A Project's samples, loaded from the store on first use. */
  samplesOf(project: string): readonly number[] {
    const cached = this.seen.get(project)
    if (cached) return cached
    const loaded = this.options.store.get(KV.memory.samples(project)) ?? []
    this.seen.set(project, loaded)
    return loaded
  }
  private async sample(): Promise<void> {
    const projects = [...new Set(this.options.running())]
    // An idle host has nothing to read, so its tick succeeds and clears a failure reported while workers ran.
    if (!projects.length) { this.options.onSample?.(); return }
    const rss = await (this.options.rss ?? processTreeRssMb)()
    if (rss <= 0) { this.options.onSample?.(); return }
    const share = Math.round(rss / projects.length)
    for (const project of projects) {
      const samples = [...this.samplesOf(project), share].slice(-SAMPLE_LIMIT)
      this.seen.set(project, samples)
    }
    this.options.onSample?.()
    const at = this.options.now?.() ?? Date.now()
    if (at - this.persistedAt < PERSIST_INTERVAL_MS) return
    this.persistedAt = at
    for (const [project, samples] of this.seen) this.options.store.set(KV.memory.samples(project), [...samples])
  }
}