/**
 * Settings view rendered inside `vt-agents -> Settings`.
 * Server controls and model picks come from the host routes; no secrets here.
 */
import { useEffect, useState } from 'react'
import cssText from './styles.css?raw'

const API = '/openviking-server'

async function request(path, body) {
  const options = { cache: 'no-store' }
  if (body !== undefined) {
    options.method = 'POST'
    options.headers = { 'content-type': 'application/json' }
    options.body = JSON.stringify(body)
  }
  const response = await fetch(`${API}${path}`, options)
  const data = await response.json().catch(() => null)
  if (!response.ok) {
    const error = new Error(data?.error || `HTTP ${response.status}`)
    error.status = response.status
    error.code = data?.code
    throw error
  }
  return data || {}
}

function embeddingModels(provider) {
  const configured = Array.isArray(provider?.configuredModels) ? provider.configuredModels : []
  const catalog = Array.isArray(provider?.models) ? provider.models : []
  const fromCatalog = catalog.filter((model) => /embed/i.test(model.id))
  if (fromCatalog.length > 0) return fromCatalog
  return configured.filter((model) => /embed/i.test(model.id))
}

function chatModels(provider) {
  const configured = Array.isArray(provider?.configuredModels) ? provider.configuredModels : []
  const chat = configured.filter((model) => !/embed/i.test(model.id))
  if (chat.length > 0) return chat
  const catalog = Array.isArray(provider?.models) ? provider.models : []
  return catalog.filter((model) => !/embed/i.test(model.id))
}

function matchingProvider(providers, config) {
  const found = providers.find((provider) => provider.baseUrl === (config?.apiBase || ''))
  if (found) return found
  return providers.length === 1 ? providers[0] : null
}

function pickModel(models, wanted) {
  return models.some((model) => model.id === wanted) ? wanted : (models[0]?.id || '')
}

function formFrom(data) {
  const providers = Array.isArray(data?.providers) ? data.providers : []
  const embeddingProvider = matchingProvider(providers, data?.config?.embedding)
  const vlmProvider = matchingProvider(providers, data?.config?.vlm)
  const embedding = embeddingModels(embeddingProvider)
  const chat = chatModels(vlmProvider)
  return {
    embeddingProviderId: embeddingProvider?.id || '',
    embeddingModel: pickModel(embedding, data?.config?.embedding?.model || ''),
    vlmProviderId: vlmProvider?.id || '',
    vlmModel: pickModel(chat, data?.config?.vlm?.model || ''),
  }
}

function ModelPicker({ t, kind, providers, form, setForm, config }) {
  const isEmbedding = kind === 'embedding'
  const providerKey = isEmbedding ? 'embeddingProviderId' : 'vlmProviderId'
  const modelKey = isEmbedding ? 'embeddingModel' : 'vlmModel'
  const provider = providers.find((item) => item.id === form[providerKey])
  const models = isEmbedding ? embeddingModels(provider) : chatModels(provider)

  const selectProvider = (id) => {
    const nextProvider = providers.find((item) => item.id === id)
    const nextModels = isEmbedding ? embeddingModels(nextProvider) : chatModels(nextProvider)
    setForm((current) => ({ ...current, [providerKey]: id, [modelKey]: nextModels[0]?.id || '' }))
  }

  return (
    <div className="ovs-fieldset">
      <h4 className="ovs-fieldset-title">{t(isEmbedding ? 'models.embedding' : 'models.vlm')}</h4>
      <label className="ovs-field">
        <span className="ovs-label">{t('models.provider')}</span>
        <select
          className="ovs-select"
          value={form[providerKey]}
          onChange={(event) => selectProvider(event.target.value)}
        >
          <option value="">{t('models.selectProvider')}</option>
          {providers.map((item) => (
            <option key={item.id} value={item.id}>{item.displayName}</option>
          ))}
        </select>
      </label>
      <label className="ovs-field">
        <span className="ovs-label">{t('models.model')}</span>
        <select
          className="ovs-select"
          value={form[modelKey]}
          disabled={!provider || models.length === 0}
          onChange={(event) => setForm((current) => ({ ...current, [modelKey]: event.target.value }))}
        >
          {models.length === 0 && (
            <option value="">{t(isEmbedding ? 'models.noEmbedding' : 'models.noModels')}</option>
          )}
          {models.map((model) => (
            <option key={model.id} value={model.id}>{model.id}</option>
          ))}
        </select>
      </label>
      {provider && !provider.hasApiKey && <p className="ovs-hint ovs-error">{t('models.noKey')}</p>}
      {provider?.catalogError && <p className="ovs-hint">{provider.catalogError}</p>}
      {config && (
        <p className="ovs-hint">
          {t('models.current')}: {config.model || '—'}
          {config.dimension ? ` · dim ${config.dimension}` : ''}
          {config.apiBase ? ` · ${config.apiBase}` : ''}
        </p>
      )}
    </div>
  )
}

export function OpenVikingSettings({ t }) {
  const [data, setData] = useState(null)
  const [form, setForm] = useState(null)
  const [loading, setLoading] = useState(true)
  const [reloadKey, setReloadKey] = useState(0)
  const [busy, setBusy] = useState('')
  const [notice, setNotice] = useState(null)
  const [needsRebuild, setNeedsRebuild] = useState(false)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setNotice(null)
    request('')
      .then((next) => {
        if (cancelled) return
        setData(next)
        setForm(formFrom(next))
      })
      .catch((error) => {
        if (!cancelled) setNotice({ tone: 'error', text: t('notice.load'), detail: error.message })
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [reloadKey])

  useEffect(() => {
    setNeedsRebuild(false)
  }, [form])

  const act = async (key, path, body) => {
    setBusy(key)
    setNotice(null)
    const before = data?.config?.embedding?.dimension
    try {
      const next = await request(path, body ?? {})
      const merged = { ...(data || {}), ...next }
      setData(merged)
      if (key === 'save') {
        setForm(formFrom(merged))
        if (next.restartError) {
          setNotice({
            tone: 'error',
            text: t('notice.savedRestartFailed'),
            detail: next.restartError,
          })
        } else if (next.reindexError) {
          setNotice({
            tone: 'error',
            text: t('notice.reindexFailed'),
            detail: next.reindexError,
          })
        } else if (next.reindex) {
          setNotice({ tone: 'ok', text: t('notice.rebuilt') })
        } else if (before && next.config?.embedding?.dimension && before !== next.config.embedding.dimension) {
          setNotice({ tone: 'warn', text: t('notice.dimensionChanged') })
        } else {
          setNotice({ tone: 'ok', text: t('notice.saved') })
        }
      } else {
        setNotice({ tone: 'ok', text: t(key === 'start' ? 'notice.started' : 'notice.restarted') })
      }
    } catch (error) {
      if (key === 'save' && error.code === 'EMBEDDING_REBUILD_REQUIRED') {
        setNeedsRebuild(true)
        setNotice({ tone: 'warn', text: t('notice.rebuildRequired'), detail: error.message })
      } else {
        setNotice({ tone: 'error', text: t('notice.failed'), detail: error.message })
      }
    } finally {
      setBusy('')
    }
  }

  const providers = Array.isArray(data?.providers) ? data.providers : []
  const server = data?.server
  const config = data?.config
  const canSave = Boolean(
    form &&
    form.embeddingProviderId && form.embeddingModel &&
    form.vlmProviderId && form.vlmModel,
  )

  return (
    <section className="ovs-section" aria-labelledby="openviking-settings-title">
      <style dangerouslySetInnerHTML={{ __html: cssText }} />
      <header className="ovs-header">
        <h2 id="openviking-settings-title" className="ovs-title">{t('title')}</h2>
        <p className="ovs-subtitle">{t('description')}</p>
      </header>

      {notice !== null && (
        <div
          className={`ovs-notice${notice.tone === 'error' ? ' ovs-notice-error' : notice.tone === 'warn' ? ' ovs-notice-warn' : ''}`}
          role={notice.tone === 'error' ? 'alert' : 'status'}
        >
          <div>{notice.text}</div>
          {notice.detail && <div className="ovs-notice-detail">{notice.detail}</div>}
        </div>
      )}

      {loading && <div className="ovs-loading" role="status">{t('loading')}</div>}

      {!loading && data === null && (
        <div className="ovs-actions">
          <button
            type="button"
            className="ovs-button ovs-button-secondary"
            onClick={() => setReloadKey((value) => value + 1)}
          >
            {t('retry')}
          </button>
        </div>
      )}

      {!loading && data !== null && server && form && (
        <>
          <section className="ovs-card" aria-labelledby="openviking-server-heading">
            <div className="ovs-card-head">
              <div>
                <h3 id="openviking-server-heading" className="ovs-card-title">{t('server.heading')}</h3>
                <p className="ovs-card-desc">{t('server.description')}</p>
              </div>
              <span className={`ovs-badge ${server.running ? 'ovs-badge-ok' : 'ovs-badge-off'}`}>
                {t(server.running ? 'server.running' : 'server.stopped')}
              </span>
            </div>
            <dl className="ovs-facts">
              <div><dt>{t('server.url')}</dt><dd>{server.url}</dd></div>
              <div><dt>{t('server.version')}</dt><dd>{server.version || '—'}</dd></div>
              <div><dt>{t('server.pid')}</dt><dd>{server.pid ?? '—'}</dd></div>
              <div><dt>{t('server.configPath')}</dt><dd>{data.configPath || '—'}</dd></div>
            </dl>
            <div className="ovs-actions">
              <button
                type="button"
                className="ovs-button ovs-button-primary"
                disabled={busy !== '' || server.running}
                onClick={() => act('start', '/start')}
              >
                {t(busy === 'start' ? 'server.starting' : 'server.start')}
              </button>
              <button
                type="button"
                className="ovs-button ovs-button-secondary"
                disabled={busy !== ''}
                onClick={() => act('restart', '/restart')}
              >
                {t(busy === 'restart' ? 'server.restarting' : 'server.restart')}
              </button>
            </div>
          </section>

          <section className="ovs-card" aria-labelledby="openviking-models-heading">
            <div className="ovs-card-head">
              <div>
                <h3 id="openviking-models-heading" className="ovs-card-title">{t('models.heading')}</h3>
                <p className="ovs-card-desc">{t('models.description')}</p>
              </div>
            </div>
            {data.configError && <p className="ovs-hint ovs-error">{data.configError}</p>}
            <div className="ovs-model-grid">
              <ModelPicker
                t={t}
                kind="embedding"
                providers={providers}
                form={form}
                setForm={setForm}
                config={config?.embedding}
              />
              <ModelPicker
                t={t}
                kind="vlm"
                providers={providers}
                form={form}
                setForm={setForm}
                config={config?.vlm}
              />
            </div>
            <div className="ovs-actions">
              <button
                type="button"
                className="ovs-button ovs-button-primary"
                disabled={busy !== '' || !canSave}
                onClick={() => act('save', '/config', {
                  embedding: { providerId: form.embeddingProviderId, model: form.embeddingModel },
                  vlm: { providerId: form.vlmProviderId, model: form.vlmModel },
                  ...(needsRebuild ? { rebuildIndex: true } : {}),
                })}
              >
                {t(busy === 'save'
                  ? (needsRebuild ? 'models.reindexing' : 'models.saving')
                  : (needsRebuild ? 'models.rebuild' : 'models.save'))}
              </button>
            </div>
          </section>
        </>
      )}
    </section>
  )
}
