/** Execution environment variables exposed to prepare commands and documented in worker Session instructions; never contains credentials. */
import { join } from 'node:path'
import type { Ticket, Trigger } from '../core/index.ts'
import type { Deployment } from '../deployment.ts'
import type { Settings } from '../policy.ts'
import { type Project } from '../policy.ts'
import type { Localized, VariableSpec } from '../sources/kind.ts'
import type { SourceRegistry } from '../sources/registry.ts'

/** Variables registered by the Executor; `ticket` entries are populated only when a ticket is present. */
export const EXECUTOR_VARIABLES: readonly (VariableSpec & { ticket?: true })[] = [
  { key: 'VT_AGENTS_DIR', ticket: true, description: { vi: 'Thư mục thực thi của Phiếu việc này; Session thực thi làm việc trong đó', en: 'This ticket\'s directory; the executor Session works in it' } },
  { key: 'VT_AGENTS_NAME', ticket: true, description: { vi: 'Tên ngắn của Phiếu việc, cũng là tên thư mục thực thi', en: 'The ticket\'s short name, also its directory\'s name' } },
  { key: 'VT_AGENTS_TICKET', ticket: true, description: { vi: 'ID của Phiếu việc', en: 'The ticket id' } },
  { key: 'VT_AGENTS_REPO', ticket: true, description: { vi: 'Thư mục gốc kho mã của dự án thuộc Phiếu việc', en: 'The repository root of the ticket\'s project' } },
  { key: 'VT_AGENTS_BLOCKED_COMMANDS', description: { vi: 'Các lệnh bị cấm trong môi trường thực thi này, cách nhau bởi dấu cách; không bao giờ chạy chúng', en: 'Commands blocked in this execution environment, separated by spaces; never run them' } },
]
export interface Variable { key: string; value: string; description: Localized; owner: string }

/** A project's repository root: its own absolute path, else `<stateDir>/work`. */
export const repoRoot = (project: Pick<Project, 'repoRoot'>, stateDir: string): string => project.repoRoot || join(stateDir, 'work')
/** A project's ticket directory root: its own absolute path, else `<stateDir>/work/<id>`. */
export const executionRoot = (project: Pick<Project, 'id' | 'executionRoot'>, stateDir: string): string =>
  project.executionRoot || join(stateDir, 'work', project.id)

/** Lists all declared variables grouped by owner; `enabled` is false for Sources that are currently switched off. */
export function declaredVariables(sources: SourceRegistry, settings?: Settings): { owner: string; enabled: boolean; variables: readonly VariableSpec[] }[] {
  const on = new Set(sources.environments(settings).map(item => item.kind.kind))
  return [{ owner: 'executor', enabled: true, variables: EXECUTOR_VARIABLES },
    ...sources.declarations().map(({ kind, variables }) => ({ owner: kind, enabled: on.has(kind), variables }))]
}

export function environmentOf(input: { deployment: Deployment; sources: SourceRegistry; settings: Settings; ticket?: { id: string; name: string; directory: string; repo: string }; record?: Ticket; trigger?: Trigger; project?: Project }): Variable[] {
  const { deployment, sources, settings, ticket, record, trigger, project } = input
  const executor: Record<string, string> = { VT_AGENTS_BLOCKED_COMMANDS: settings.executor.blockedCommands.join(' '), ...ticket ? { VT_AGENTS_DIR: ticket.directory, VT_AGENTS_NAME: ticket.name, VT_AGENTS_TICKET: ticket.id, VT_AGENTS_REPO: ticket.repo } : {} }
  const result: Variable[] = EXECUTOR_VARIABLES.filter(spec => !spec.ticket || ticket).map(spec => ({ key: spec.key, value: executor[spec.key] ?? '', description: spec.description, owner: 'executor' }))
  for (const { kind, environment, config } of sources.environments(settings)) {
    const values = environment.values({ deployment, config, ...trigger ? { trigger } : {}, ...project ? { project } : {}, ...record ? { ticket: record } : {} })
    for (const spec of environment.variables) result.push({ key: spec.key, value: values[spec.key] ?? '', description: spec.description, owner: kind.kind })
  }
  return result
}

/** Combines a ticket's fixed directory, name, project root, and origin trigger with the deployment's current settings. */
export function ticketEnvironment(input: { deployment: Deployment; sources: SourceRegistry; settings: Settings; stateDir: string; ticket: Ticket; trigger?: Trigger }) {
  const { ticket, trigger, stateDir, ...rest } = input
  // A deleted Project keeps its ended Tickets readable; their execution data still names the directory they ran in.
  const project = input.settings.projects.find(item => item.id === ticket.project)
  const values = { id: ticket.id, name: ticket.execution?.name ?? '', directory: ticket.execution?.directory ?? '',
    repo: project ? repoRoot(project, stateDir) : '' }
  return environmentOf({ ...rest, ticket: values, record: ticket, ...trigger ? { trigger } : {}, ...project ? { project } : {} })
}
export function environmentLines(variables: Variable[]): string {
  return variables.map(variable => `- ${variable.key} = ${JSON.stringify(variable.value)}: ${variable.description.en}.`).join('\n')
}
