/** Execution status view (active Tickets and pause control) and Execution settings group (Executor capacity and workspace environment). */
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import type { DirectoryBrowserDialogProps } from '@deepseek-ai/dsh-client-ui-directory-picker-browse/client'
import type { PropsRenderFactories } from '@deepseek-ai/dsh-client-ui-slots/client'
import { TICKET_FILTERS, type TicketFilter } from '../app/api.ts'
import { LIMITS } from '../limits.ts'
import { usePoll, type SettingsView, type SourceView, type StateView, type TicketRow } from './api.ts'
import { Button, DisclosureRow, Icon, InfoTip, Input, Pill, Switch } from './controls.tsx'
import { SaveBar } from './draft.tsx'
import { useAction, usePanel } from './provider.tsx'
import { TicketLine } from './rows.tsx'
import { ConfigHistory, Field, Fields, ModelField, numberOf, useBlockDraft, useSettings } from './settings-kit.tsx'
import { localized } from './text.ts'
import { ConfirmButton, Hint, LabelValue, LoadMore, LoadState, Section, StatusHead } from './widgets.tsx'

/** A task form: the operator's title, brief, project and optional worktree name create an accepted Ticket directly. */
function NewTask({ reload }: { reload: () => Promise<void> }) {
  const { t, call, navigate } = usePanel()
  const [projects, setProjects] = useState<SettingsView['blocks']['projects']['value']>([])
  const [candidates, setCandidates] = useState<TicketRow[]>([])
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [brief, setBrief] = useState('')
  const [name, setName] = useState('')
  const [project, setProject] = useState('')
  const [deps, setDeps] = useState<string[]>([])
  // Reload the lists when the form opens, so Tickets created meanwhile appear as dependency choices.
  useEffect(() => {
    if (!open) return
    call('GET settings').then(view => setProjects(view.blocks.projects.value), () => {})
    call('GET tickets', { query: { state: 'open', limit: 200 } }).then(view => setCandidates(view.items), () => {})
  }, [call, open])
  const selected = projects.some(item => item.id === project) ? project : projects[0]?.id ?? ''
  const chosen = projects.find(item => item.id === selected)
  const create = useAction(async () => {
    const { id } = await call('POST tickets', { body: { title: title.trim(), brief: brief.trim(), project: selected,
      ...(name.trim() ? { name: name.trim() } : {}), ...(deps.length ? { deps } : {}) } })
    setTitle(''); setBrief(''); setName(''); setDeps([]); setOpen(false)
    navigate({ page: 'execution', id })
  }, { reload })
  return <>
    <div className="dt-row-meta">
      <Button variant="outline" size="sm" icon={<Icon name="plus" />} onClick={() => setOpen(!open)}>{t('newTask')}</Button>
    </div>
    {open && <form className="dt-form dt-block" onSubmit={event => { event.preventDefault(); void create.run() }}>
      <Field label={t('taskTitle')}>
        <Input required maxLength={LIMITS.taskTitle} value={title} onChange={event => setTitle(event.target.value)} />
      </Field>
      <Field label={t('taskBrief')} hint={t('taskBriefHint')}>
        <textarea required className="dt-textarea" rows={4} maxLength={LIMITS.taskBrief} value={brief}
          onChange={event => setBrief(event.target.value)} />
      </Field>
      <Field label={t('taskName')} hint={t('taskNameHint')}>
        <Input className="dt-mono" maxLength={LIMITS.taskName} placeholder={t('taskNamePlaceholder')} value={name}
          onChange={event => setName(event.target.value)} />
      </Field>
      <Field label={t('taskProject')} hint={t('taskProjectHint')}
        note={chosen && !chosen.enabled ? t('projectDisabledNote') : chosen && !chosen.testCommand.trim() ? t('projectTestCommandMissing')
        : undefined}>
        <select className="dt-select" value={selected} onChange={event => setProject(event.target.value)}>
          {projects.map(item => <option key={item.id} value={item.id}>{item.id}</option>)}
        </select>
      </Field>
      {candidates.length > 0 && <Field label={t('taskDeps')} hint={t('taskDepsHint')}>
        <div className="dt-check-list">{candidates.map(item => <label key={item.id} className="dt-check">
          <input type="checkbox" checked={deps.includes(item.id)}
            onChange={event => setDeps(event.target.checked ? [...deps, item.id] : deps.filter(id => id !== item.id))} />
          <span>{item.title}</span><span className="dt-hint">{item.id}</span>
        </label>)}</div>
      </Field>}
      <div className="dt-row-meta">
        <Button type="submit" variant="primary" size="sm" disabled={create.busy || !chosen?.enabled || !chosen.testCommand.trim()}>
          {t('createTask')}
        </Button>
      </div>
    </form>}
  </>
}

export function ExecutionStatus({ filter: current, state, reload }: {
  filter: TicketFilter; state: StateView; reload: () => Promise<void>
}) {
  const { t, call, navigate } = usePanel()
  const [limit, setLimit] = useState(20)
  const { data, error, reload: reloadTickets } = usePoll(() => call('GET tickets', { query: { state: current, limit } }), [current, limit])
  const { paused, load: { maxWorkers } } = state
  // Pausing uses its own block revision so toggling pause does not invalidate an open Execution settings draft.
  const pause = async () => { await call('POST executor/pause', { body: { paused: !paused } }); await reload() }
  const status = state.setup.problem ? { tone: 'warning', label: t('executorWaitingSetup') } : paused ? { tone: 'warning',
    label: t('processingPaused') }
    : { tone: 'ongoing', label: t('executorRunning') }
  const action = paused ? 'resumeProcessing' : 'pauseProcessing'
  return <>
    <StatusHead hint={t('executionStatusIntro')} settings="execution" />
    <NewTask reload={async () => { await reload(); await reloadTickets() }} />
    <div className="dt-row-meta dt-status-line">
      <span className="dt-status-text" data-state={status.tone}>{status.label}</span>
      {!state.setup.problem && <>
        <LabelValue label={t('executingLabel')}
          value={`${state.load.running} / ${maxWorkers}`} /><LabelValue label={t('queuedLabel')} value={state.load.queued} />
      </>}
      <ConfirmButton variant="outline" icon={paused ? 'play' : 'pause'} label={t(action)} title={t(action)} message={t(paused
        ? 'resumeProcessingConfirm' : 'pauseProcessingConfirm')}
        onConfirm={pause} />
    </div>
    <div className="dt-filters">
      {TICKET_FILTERS.map(value => <Pill key={value} active={current === value}
        onClick={() => { setLimit(20); navigate({ page: 'execution', query: value === 'open' ? {} : { filter: value } },
          true) }}>{t(`ticketFilter.${value}`)}</Pill>)}
    </div>
    {current === 'idle' && <Hint>{t('idleHint')}</Hint>}
    <LoadState error={error} loading={!data} />
    {data && (data.items.length ? <ul className="dt-list">{data.items.map(ticket => ticket.stage === 'person'
      ? <TicketLine key={ticket.id} ticket={ticket} question
        onChanged={reloadTickets} /> : <TicketLine key={ticket.id} ticket={ticket} />)}</ul> : <Hint>{t('none')}</Hint>)}
    {data?.next_offset != null && <LoadMore onMore={() => setLimit(limit + 20)} />}
  </>
}

const firstSentence = (text: string): string => /^[^;.]*(?:;|\.(?=\s|$))?/.exec(text)?.[0] ?? text
function EnvironmentVariables({ groups, sources,
  onPick }: { groups: SettingsView['environment']['variables']; sources: SourceView[]; onPick: (key: string) => void }) {
  const { t } = usePanel()
  const [open, setOpen] = useState(false)
  const owner = (id: string) => id === 'executor' ? t('term.executor') : localized(t, sources.find(source => source.id === id)?.title ?? id)
  const count = groups.reduce((sum, group) => sum + group.variables.length, 0)
  return <DisclosureRow icon={<Icon name="hash" />} title={<>{t('environmentVariables')} <span className="dt-count">{count}</span></>}
    open={open} onToggle={() => setOpen(!open)}>
    <div className="dt-disclosure-body">
      <Hint>{t('environmentPick')}</Hint>
      <table className="dt-table">
        <thead><tr><th>{t('environmentKey')}</th><th>{t('environmentDescription')}</th><th>{t('environmentOwner')}</th></tr></thead>
        <tbody>{groups.flatMap(group => group.variables.map(variable => <tr key={variable.key}>
          <td><button type="button" className="dt-textlink dt-mono" onClick={() => onPick(variable.key)}>{variable.key}</button></td>
          <td title={localized(t, variable.description)}>{firstSentence(localized(t, variable.description))}</td>
          <td>{owner(group.owner)}{!group.enabled && <span className="dt-hint"> · {t('sourceOff')}</span>}</td>
        </tr>))}</tbody>
      </table>
    </div>
  </DisclosureRow>
}
type Project = SettingsView['blocks']['projects']['value'][number]

/** DSH's in-app workspace directory browser, supplied by the slot renderer of the panel entry. */
export interface DirectoryPickerHost {
  render: PropsRenderFactories['renderFactorySlot']
  listDirectory: DirectoryBrowserDialogProps['listDirectory']
  createDirectory: NonNullable<DirectoryBrowserDialogProps['createDirectory']>
}

/** Path field with a button opening DSH's Select Workspace Directory dialog, starting at the current path when readable. */
function ProjectPathField({ label, hint, note, value, placeholder, onChange, picker }: {
  label: string; hint: string; note?: string; value: string; placeholder: string
  onChange: (next: string) => void; picker: DirectoryPickerHost | undefined
}) {
  const { t } = usePanel()
  const id = useId()
  const [open, setOpen] = useState(false)
  const browse = useCallback<DirectoryBrowserDialogProps['listDirectory']>((path, signal) => {
    if (!picker) return Promise.reject(new Error('Directory picker is unavailable'))
    const start = path === undefined ? value.trim() : ''
    if (path !== undefined || !start) return picker.listDirectory(path, signal)
    return picker.listDirectory(start, signal).catch(error => {
      if (signal?.aborted) throw error
      return picker.listDirectory(undefined, signal)
    })
  }, [picker, value])
  return <div className="dt-field">
    <span className="dt-field-head"><label htmlFor={id}>{label}</label><InfoTip text={hint} /></span>
    <div className="dt-path-field">
      <Input id={id} className="dt-mono" value={value} placeholder={placeholder} pattern="/.*" spellCheck={false}
        onChange={event => onChange(event.target.value)} />
      {picker && <Button variant="outline" size="sm" icon={<Icon name="folder" />} onClick={() => setOpen(true)}>
        {t('chooseDirectory')}</Button>}
    </div>
    {note && <small>{note}</small>}
    {picker && open && picker.render('directory.browser.dialog', {
      open,
      busy: false,
      listDirectory: browse,
      createDirectory: picker.createDirectory,
      onOpen: path => { setOpen(false); onChange(path) },
      onClose: () => setOpen(false),
    }, { fallback: null })}
  </div>
}

export function ExecutionSettings({ directoryPicker }: { directoryPicker?: DirectoryPickerHost }) {
  const { t } = usePanel()
  const { blocks, environment, sources } = useSettings().settings
  // Keep raw user text (such as separators between blocked commands) in the draft and parse only on save.
  const executor = blocks.executor.value
  const saved = { ...executor, maxWorkers: String(executor.maxWorkers), ramBudgetMb: String(executor.ramBudgetMb),
    blockedCommands: executor.blockedCommands.join(' ') }
  const draft = useBlockDraft('executor', saved, blocks.executor.revision,
    value => ({ ...value, maxWorkers: numberOf(value.maxWorkers), ramBudgetMb: numberOf(value.ramBudgetMb),
      blockedCommands: value.blockedCommands.split(/[\s,]+/).filter(Boolean) }))
  const value = draft.value
  const edit = (next: Partial<typeof value>) => draft.edit({ ...value, ...next })
  const projectsDraft = useBlockDraft('projects', blocks.projects.value, blocks.projects.revision,
    value => value.map(project => ({ ...project, id: project.id.trim(), repoRoot: project.repoRoot.trim(),
      executionRoot: project.executionRoot.trim(), githubRepository: project.githubRepository.trim() })))
  const projects = projectsDraft.value
  const editProjects = (next: Project[]) => projectsDraft.edit(next)
  const setProject = (index: number, next: Partial<Project>) => editProjects(projects.map((project,
    at) => at === index ? { ...project, ...next } : project))
  const addProject = () => {
    let number = projects.length + 1
    while (projects.some(project => project.id === `project-${number}`)) number++
    editProjects([...projects, { id: `project-${number}`, enabled: true, githubRepository: '', repoRoot: '', executionRoot: '', prepare: '', testCommand: '',
      ramP90Mb: 0, model: null }])
  }
  // Insert a registered variable into the focused project's prepare command, else the first project's, at its caret.
  const prepareFields = useRef(new Map<number, HTMLTextAreaElement>())
  const insert = (key: string) => {
    const fields = [...prepareFields.current.entries()]
    const [index, field] = fields.find(([, element]) => element === document.activeElement) ?? fields[0] ?? []
    if (index === undefined || !field) return
    const project = projects[index]!
    const at = field.selectionStart ?? project.prepare.length, to = field.selectionEnd ?? at
    setProject(index, { prepare: `${project.prepare.slice(0, at)}"$${key}"${project.prepare.slice(to)}` })
    requestAnimationFrame(() => { field.focus(); const caret = at + key.length + 3; field.setSelectionRange(caret, caret) })
  }
  return <div className="dt-form">
    <form className="dt-form" onSubmit={event => { void draft.submit(event) }}>
      <Fields disabled={draft.busy}>
        <div className="dt-form dt-block">
          <h2 className="dt-block-title">{t('term.executor')}<InfoTip text={t('executorIntro')} /></h2>
          <Section title={t('executorModel')} hint={t('executorModelHint')}><ModelField id="dt-worker-model" value={value.model}
            onChange={model => edit({ model })} /></Section>
          <Field label={t('maxWorkers')} hint={t('maxWorkersHint')}>
            <Input type="number" min={LIMITS.maxWorkers.min} max={LIMITS.maxWorkers.max} required value={value.maxWorkers}
              onChange={event => edit({ maxWorkers: event.target.value })} />
          </Field>
          <Field label={t('ramBudget')} hint={t('ramBudgetHint')}>
            <Input type="number" min={LIMITS.ramBudgetMb.min} max={LIMITS.ramBudgetMb.max} required value={value.ramBudgetMb}
              onChange={event => edit({ ramBudgetMb: event.target.value })} />
          </Field>
          <Field label={t('blockedCommands')} hint={t('blockedCommandsHint')}>
            <Input className="dt-mono" value={value.blockedCommands} placeholder={t('blockedCommandsNone')} spellCheck={false}
              onChange={event => edit({ blockedCommands: event.target.value })} />
          </Field>
        </div>
      </Fields>
      <SaveBar {...draft} onDiscard={draft.discard} />
    </form>
    <form className="dt-form" onSubmit={event => { void projectsDraft.submit(event) }}>
      <Fields disabled={projectsDraft.busy}>
        <div className="dt-form dt-block">
          <h2 className="dt-block-title">{t('term.environment')}<InfoTip text={t('environmentIntro')} /></h2>
          {projects.map((project, index) => <Section key={index} title={project.id || t('projectNew')}
            action={projects.length > 1 && <Button variant="ghost" size="sm" icon={<Icon name="trash" />}
              onClick={() => editProjects(projects.filter((_, at) => at !== index))}>{t('remove')}</Button>}>
            <Field label={t('projectEnabled')} hint={t('projectEnabledHint')}>
              <Switch checked={project.enabled} label={t('projectEnabled')} onChange={enabled => setProject(index, { enabled })} />
            </Field>
            <Field label={t('projectId')} hint={t('projectIdHint')}>
              <Input className="dt-mono" required maxLength={LIMITS.taskName} spellCheck={false} value={project.id}
                pattern="[a-z][a-z0-9-]*" onChange={event => setProject(index, { id: event.target.value })} />
            </Field>
            <Field label={t('projectGithubRepository')} hint={t('projectGithubRepositoryHint')}>
              <Input className="dt-mono" value={project.githubRepository} placeholder={t('projectGithubRepositoryEmpty')}
                pattern="([A-Za-z0-9_.\-]+/[A-Za-z0-9_.\-]+)?" spellCheck={false}
                onChange={event => setProject(index, { githubRepository: event.target.value })} />
            </Field>
            <ProjectPathField label={t('projectRepoRoot')} hint={t('projectRepoRootHint')} value={project.repoRoot}
              placeholder={t('projectRepoRootEmpty')} picker={directoryPicker}
              onChange={repoRoot => setProject(index, { repoRoot })} />
            <ProjectPathField label={t('projectExecutionRoot')} hint={t('projectExecutionRootHint')}
              note={index === 0 ? t('projectExecutionRootDefault', { root: environment.root }) : undefined}
              value={project.executionRoot} placeholder={t('projectExecutionRootEmpty')} picker={directoryPicker}
              onChange={executionRoot => setProject(index, { executionRoot })} />
            <Field label={t('prepareCommand')} hint={t('prepareCommandHint')}>
              <textarea ref={field => { if (field) prepareFields.current.set(index, field); else prepareFields.current.delete(index) }}
                className="dt-textarea dt-mono" rows={3} maxLength={LIMITS.prepareCommand} spellCheck={false}
                placeholder={t('prepareCommandEmpty')} value={project.prepare}
                onChange={event => setProject(index, { prepare: event.target.value })} />
            </Field>
            <Field label={t('projectTestCommand')} hint={t('projectTestCommandHint')}
              note={project.testCommand.trim() ? undefined : t('projectTestCommandMissing')}>
              <Input className="dt-mono" value={project.testCommand} placeholder={t('projectTestCommandEmpty')}
                spellCheck={false} onChange={event => setProject(index, { testCommand: event.target.value })} />
            </Field>
            <Field label={t('projectRam')} hint={t('projectRamHint')}>
              <Input type="number" min={LIMITS.ramBudgetMb.min} max={LIMITS.ramBudgetMb.max} placeholder={t('projectRamEmpty')}
                value={project.ramP90Mb} onChange={event => setProject(index, { ramP90Mb: Number(event.target.value) || 0 })} />
            </Field>
            <Section title={t('projectModel')} hint={t('projectModelHint')}>
              <ModelField id={`dt-project-model-${index}`} value={project.model}
                onChange={model => setProject(index, { model })} />
            </Section>
          </Section>)}
          <Button variant="outline" size="sm" icon={<Icon name="plus" />} onClick={addProject}>{t('addProject')}</Button>
          <EnvironmentVariables groups={environment.variables} sources={sources} onPick={insert} />
        </div>
      </Fields>
      <SaveBar {...projectsDraft} onDiscard={projectsDraft.discard} />
    </form>
    <ConfigHistory blocks={['executor', 'projects', 'pause']} />
  </div>
}
