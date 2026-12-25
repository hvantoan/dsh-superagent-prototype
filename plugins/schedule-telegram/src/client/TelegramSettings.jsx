/** Settings -> Telegram page: manage bots and resend Automation task results. */
import { useEffect, useState } from 'react'
import cssText from './styles.css?raw'

const BASE = '/__dsh/schedule-telegram'
const EMPTY_FORM = { id: null, name: '', token: '', chatId: '' }
const STATUSES = new Set(['active', 'paused', 'ended'])

class ApiError extends Error {
  constructor(code, status, detail) {
    super(code)
    this.name = 'ApiError'
    this.code = code
    this.status = status
    this.detail = detail
  }
}

const ERROR_KEYS = {
  'name-invalid': 'error.nameInvalid',
  'token-required': 'error.tokenRequired',
  'token-invalid': 'error.tokenInvalid',
  'chat-id-invalid': 'error.chatIdInvalid',
  'too-many-bots': 'error.tooManyBots',
  'bot-not-found': 'error.botNotFound',
  'task-not-found': 'error.taskNotFound',
  'telegram-error': 'error.telegramError',
  'no-bots': 'error.noBots',
  'no-delivery': 'error.noDelivery',
  'no-result': 'error.noResult',
  'session-unavailable': 'error.sessionUnavailable',
  'schedule-unavailable': 'error.scheduleUnavailable',
}

async function request(path, init = {}) {
  const headers = { ...(init.headers ?? {}) }
  if (init.body !== undefined) headers['content-type'] = 'application/json'
  let response
  try {
    response = await fetch(`${BASE}${path}`, { credentials: 'same-origin', ...init, headers })
  } catch {
    throw new ApiError('network', 0)
  }
  let data = null
  try {
    data = await response.json()
  } catch {
    // Handled as an invalid response below.
  }
  if (!response.ok) {
    const code = data !== null && typeof data === 'object' && typeof data.error === 'string' ? data.error : 'http'
    const detail = data !== null && typeof data === 'object' && typeof data.detail === 'string' ? data.detail : undefined
    throw new ApiError(code, response.status, detail)
  }
  if (data === null || typeof data !== 'object') throw new ApiError('invalid-response', response.status)
  return data
}

function describeError(t, error) {
  if (!(error instanceof ApiError)) return { text: t('error.generic') }
  if (error.status === 401 || error.status === 403) return { text: t('error.unauthorized') }
  if (error.code === 'network') return { text: t('error.network') }
  const detail = typeof error.detail === 'string' && error.detail.trim() !== '' ? error.detail.trim() : undefined
  return { text: t(ERROR_KEYS[error.code] ?? 'error.generic'), detail }
}

function formatTime(value) {
  if (typeof value !== 'string') return ''
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString()
}

function PlaneIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M3.5 11 21 4.5 15.5 20.5 10.7 15.2Z" fill="currentColor" />
      <path d="M10.7 15.2 21 4.5 9.6 13Z" fill="currentColor" opacity="0.55" />
    </svg>
  )
}

/**
 * @param {{ t: (key: string, params?: Record<string, unknown>) => string }} props - slot locale props.
 */
export function TelegramSettings({ t }) {
  const [bots, setBots] = useState([])
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)
  const [notice, setNotice] = useState(null)
  const [busy, setBusy] = useState(null)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setLoadError(null)
    Promise.all([request('/bots'), request('/tasks')])
      .then(([botData, taskData]) => {
        if (cancelled) return
        setBots(Array.isArray(botData.bots) ? botData.bots : [])
        setTasks(Array.isArray(taskData.tasks) ? taskData.tasks : [])
      })
      .catch(error => {
        if (!cancelled) setLoadError(error)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [reloadKey])

  const loadInfo = !loading && loadError !== null ? describeError(t, loadError) : null

  return (
    <section className="stg-section" aria-labelledby="schedule-telegram-title">
      <style dangerouslySetInnerHTML={{ __html: cssText }} />
      <header className="stg-header">
        <div className="stg-title-row">
          <span className="stg-title-icon" aria-hidden="true"><PlaneIcon /></span>
          <h2 id="schedule-telegram-title" className="stg-title">{t('title')}</h2>
        </div>
        <p className="stg-subtitle">{t('description')}</p>
      </header>

      {notice !== null && (
        <div
          className={`stg-notice${notice.tone === 'error' ? ' stg-notice-error' : ''}`}
          role={notice.tone === 'error' ? 'alert' : 'status'}
        >
          <div>{notice.text}</div>
          {notice.detail !== undefined && <div className="stg-notice-detail">{notice.detail}</div>}
        </div>
      )}

      {loading && <div className="stg-loading" role="status">{t('loading')}</div>}

      {loadInfo !== null && (
        <>
          <div className="stg-notice stg-notice-error" role="alert">
            <div>{loadInfo.text}</div>
            {loadInfo.detail !== undefined && <div className="stg-notice-detail">{loadInfo.detail}</div>}
          </div>
          <div className="stg-actions">
            <button
              type="button"
              className="stg-button stg-button-secondary"
              onClick={() => setReloadKey(value => value + 1)}
            >
              {t('retry')}
            </button>
          </div>
        </>
      )}

      {!loading && loadError === null && (
        <>
          <section className="stg-card" aria-labelledby="schedule-telegram-bots">
            <div className="stg-card-head">
              <div>
                <h3 id="schedule-telegram-bots" className="stg-card-title">{t('bots.heading')}</h3>
                <p className="stg-card-desc">{t('bots.description')}</p>
              </div>
              {bots.length > 0 && <span className="stg-count">{bots.length}</span>}
            </div>

            {bots.length === 0
              ? <p className="stg-empty">{t('bots.empty')}</p>
              : (
                <ul className="stg-list">
                  {bots.map(bot => (
                    <li className="stg-row" key={bot.id}>
                      <div className="stg-row-main">
                        <div className="stg-row-title">{bot.name}</div>
                        <div className="stg-row-sub">
                          <span>{t('bots.chatId')}:</span>
                          <code className="stg-code">{bot.chatId}</code>
                        </div>
                      </div>
                      <div className="stg-actions">
                        <button
                          type="button"
                          className="stg-button stg-button-secondary"
                          disabled={busy !== null || saving}
                          onClick={() => void testBot(bot)}
                        >
                          {busy === `test:${bot.id}` ? t('bots.testing') : t('bots.test')}
                        </button>
                        <button
                          type="button"
                          className="stg-button stg-button-secondary"
                          disabled={busy !== null || saving}
                          onClick={() => startEdit(bot)}
                        >
                          {t('bots.edit')}
                        </button>
                        <button
                          type="button"
                          className="stg-button stg-button-danger"
                          disabled={busy !== null || saving}
                          onClick={() => void deleteBot(bot)}
                        >
                          {busy === `delete:${bot.id}` ? t('bots.deleting') : t('bots.delete')}
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

            <form className="stg-form" aria-labelledby="schedule-telegram-bot-form" onSubmit={submitBot}>
              <h4 id="schedule-telegram-bot-form" className="stg-form-title">
                {form.id === null ? t('bots.formAddTitle') : t('bots.formEditTitle')}
              </h4>
              <div className="stg-grid">
                <label className="stg-field">
                  <span className="stg-field-label">{t('bots.name')}</span>
                  <input
                    className="stg-input"
                    value={form.name}
                    maxLength={80}
                    autoComplete="off"
                    placeholder={t('bots.namePlaceholder')}
                    onChange={event => setForm(current => ({ ...current, name: event.target.value }))}
                  />
                </label>
                <label className="stg-field">
                  <span className="stg-field-label">{t('bots.chatId')}</span>
                  <input
                    className="stg-input"
                    value={form.chatId}
                    maxLength={64}
                    autoComplete="off"
                    placeholder={t('bots.chatIdPlaceholder')}
                    onChange={event => setForm(current => ({ ...current, chatId: event.target.value }))}
                  />
                </label>
                <label className="stg-field stg-field-wide">
                  <span className="stg-field-label">{t('bots.token')}</span>
                  <input
                    className="stg-input"
                    type="password"
                    value={form.token}
                    maxLength={256}
                    autoComplete="off"
                    spellCheck={false}
                    aria-describedby="schedule-telegram-token-hint"
                    placeholder={form.id === null ? t('bots.tokenAddPlaceholder') : t('bots.tokenEditPlaceholder')}
                    onChange={event => setForm(current => ({ ...current, token: event.target.value }))}
                  />
                </label>
              </div>
              <p id="schedule-telegram-token-hint" className="stg-hint">
                {form.id === null ? t('bots.tokenAddHint') : t('bots.tokenEditHint')}
              </p>
              <div className="stg-actions">
                <button
                  type="submit"
                  className="stg-button stg-button-primary"
                  disabled={saving || busy !== null}
                >
                  {saving
                    ? t('bots.saving')
                    : form.id === null ? t('bots.add') : t('bots.save')}
                </button>
                {form.id !== null && (
                  <button
                    type="button"
                    className="stg-button stg-button-secondary"
                    disabled={saving || busy !== null}
                    onClick={() => setForm(EMPTY_FORM)}
                  >
                    {t('bots.cancel')}
                  </button>
                )}
              </div>
            </form>
          </section>

          <section className="stg-card" aria-labelledby="schedule-telegram-tasks">
            <div className="stg-card-head">
              <div>
                <h3 id="schedule-telegram-tasks" className="stg-card-title">{t('tasks.heading')}</h3>
                <p className="stg-card-desc">{t('tasks.description')}</p>
                {bots.length === 0 && <p className="stg-hint">{t('error.noBots')}</p>}
              </div>
              {tasks.length > 0 && <span className="stg-count">{tasks.length}</span>}
            </div>

            {tasks.length === 0
              ? <p className="stg-empty">{t('tasks.empty')}</p>
              : (
                <ul className="stg-list">
                  {tasks.map(task => {
                    const status = STATUSES.has(task.status) ? task.status : 'unknown'
                    return (
                      <li className="stg-row" key={task.id}>
                        <div className="stg-row-main">
                          <div className="stg-row-title">{task.title}</div>
                          <div className="stg-row-sub">
                            <span className={`stg-badge stg-badge-${status}`}>{t(`status.${status}`)}</span>
                            <span>
                              {task.lastDeliveryAt
                                ? t('tasks.lastDelivery', { time: formatTime(task.lastDeliveryAt) })
                                : t('tasks.never')}
                            </span>
                          </div>
                        </div>
                        <div className="stg-actions">
                          <button
                            type="button"
                            className="stg-button stg-button-secondary"
                            disabled={busy !== null || saving || bots.length === 0}
                            onClick={() => void sendTask(task)}
                          >
                            {busy === `send:${task.id}` ? t('tasks.sending') : t('tasks.send')}
                          </button>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              )}
          </section>
        </>
      )}
    </section>
  )

  async function submitBot(event) {
    event.preventDefault()
    if (saving || busy !== null) return
    const name = form.name.trim()
    const chatId = form.chatId.trim()
    const token = form.token.trim()
    if (name.length === 0 || name.length > 80) {
      setNotice({ tone: 'error', text: t('error.nameInvalid') })
      return
    }
    if (chatId.length === 0) {
      setNotice({ tone: 'error', text: t('error.chatIdInvalid') })
      return
    }
    if (form.id === null && token.length === 0) {
      setNotice({ tone: 'error', text: t('error.tokenRequired') })
      return
    }
    setSaving(true)
    setNotice(null)
    try {
      const payload = { name, chatId }
      if (form.id !== null) payload.id = form.id
      if (token.length > 0) payload.token = token
      const data = await request('/bots', { method: 'POST', body: JSON.stringify(payload) })
      setBots(Array.isArray(data.bots) ? data.bots : [])
      setNotice({
        tone: 'success',
        text: t(form.id === null ? 'notice.botAdded' : 'notice.botSaved'),
      })
      setForm(EMPTY_FORM)
    } catch (error) {
      setNotice({ tone: 'error', ...describeError(t, error) })
    } finally {
      setSaving(false)
    }
  }

  async function testBot(bot) {
    if (busy !== null || saving) return
    setBusy(`test:${bot.id}`)
    setNotice(null)
    try {
      await request(`/bots/${encodeURIComponent(bot.id)}/test`, { method: 'POST', body: '{}' })
      setNotice({ tone: 'success', text: t('notice.testOk', { name: bot.name }) })
    } catch (error) {
      setNotice({ tone: 'error', ...describeError(t, error) })
    } finally {
      setBusy(null)
    }
  }

  async function deleteBot(bot) {
    if (busy !== null || saving) return
    if (typeof window !== 'undefined' && !window.confirm(t('bots.confirmDelete', { name: bot.name }))) return
    setBusy(`delete:${bot.id}`)
    setNotice(null)
    try {
      const data = await request(`/bots/${encodeURIComponent(bot.id)}`, { method: 'DELETE' })
      setBots(Array.isArray(data.bots) ? data.bots : [])
      if (form.id === bot.id) setForm(EMPTY_FORM)
      setNotice({ tone: 'success', text: t('notice.botDeleted') })
    } catch (error) {
      setNotice({ tone: 'error', ...describeError(t, error) })
    } finally {
      setBusy(null)
    }
  }

  function startEdit(bot) {
    if (busy !== null || saving) return
    setForm({ id: bot.id, name: bot.name, token: '', chatId: bot.chatId })
    setNotice(null)
  }

  async function sendTask(task) {
    if (busy !== null || saving) return
    setBusy(`send:${task.id}`)
    setNotice(null)
    try {
      const data = await request(`/tasks/${encodeURIComponent(task.id)}/send`, { method: 'POST', body: '{}' })
      const sent = Number.isFinite(data.sent) ? data.sent : 0
      const total = Number.isFinite(data.total) ? data.total : 0
      const failures = Array.isArray(data.failures) ? data.failures : []
      const firstDetail = failures
        .map(item => (item !== null && typeof item === 'object' && typeof item.detail === 'string' ? item.detail.trim() : ''))
        .find(detail => detail !== '')
      const failureText = failures.length > 0
        ? `${t('notice.partial', { count: failures.length })}${firstDetail ? ` (${firstDetail})` : ''}`
        : undefined
      if (sent > 0) {
        setNotice({
          tone: 'success',
          text: t('notice.sent', { sent, total }),
          detail: failureText,
        })
      } else {
        setNotice({
          tone: 'error',
          text: t('notice.sentNone'),
          detail: failureText,
        })
      }
    } catch (error) {
      setNotice({ tone: 'error', ...describeError(t, error) })
    } finally {
      setBusy(null)
    }
  }
}
