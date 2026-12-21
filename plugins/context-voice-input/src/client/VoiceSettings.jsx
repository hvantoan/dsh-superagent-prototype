/**
 * Unified Voice Input Settings view rendered inside `vt-agents -> Settings`.
 * Uses `@deepseek-ai/dsh-client-ui-primitives/client` and reuses DSH providers.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Button, Input, SegmentedControl, Switch, Tag } from '@deepseek-ai/dsh-client-ui-primitives/client'

const API_BASE = '/context-voice'

function asStr(value, fallback) {
  return typeof value === 'string' && value.length > 0 ? value : fallback
}

function asOptStr(value) {
  return typeof value === 'string' ? value : ''
}

function toFormState(cfg) {
  const safe = cfg && typeof cfg === 'object' ? cfg : {}
  return {
    sttSource: safe.sttSource === 'dsh-provider' ? 'dsh-provider' : 'custom',
    sttProviderId: asOptStr(safe.sttProviderId),
    proxyBaseUrl: asStr(safe.proxyBaseUrl, 'https://9router.henmio.com/v1'),
    sttMode: asStr(safe.sttMode, 'auto'),
    sttModel: asStr(safe.sttModel, 'groq/whisper-large-v3-turbo'),
    chatAudioModel: asStr(safe.chatAudioModel, 'google/gemini-2.5-flash-lite'),
    fixerModel: asStr(safe.fixerModel, 'flash'),
    language: asStr(safe.language, 'vi'),
    autoFix: typeof safe.autoFix === 'boolean' ? safe.autoFix : true,
    sendContext: typeof safe.sendContext === 'boolean' ? safe.sendContext : true,
    glossaryText: Array.isArray(safe.glossary) ? safe.glossary.filter((x) => typeof x === 'string').join(', ') : '',
  }
}

export function VoiceSettings({ t }) {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [err, setErr] = useState('')
  const [savedNotice, setSavedNotice] = useState(false)
  const [providers, setProviders] = useState([])
  const [sttModels, setSttModels] = useState([])
  const [fixerModels, setFixerModels] = useState([])
  const [keyMeta, setKeyMeta] = useState({ hasApiKey: false, apiKeySource: 'none', apiKeyRestricted: false })
  const [baseline, setBaseline] = useState(null)
  const [form, setForm] = useState(() => toFormState({}))

  const dirty = useMemo(() => baseline !== null && JSON.stringify(form) !== JSON.stringify(baseline), [form, baseline])
  const modelsReqRef = useRef(0)
  const modelsAbortRef = useRef(null)

  const loadSttModels = useCallback(async (targetForm, outerSignal) => {
    const reqId = ++modelsReqRef.current
    modelsAbortRef.current?.abort()
    if (targetForm.sttSource === 'dsh-provider' && !targetForm.sttProviderId) {
      setSttModels([])
      return
    }
    const controller = new AbortController()
    modelsAbortRef.current = controller
    const onOuterAbort = () => controller.abort()
    outerSignal?.addEventListener('abort', onOuterAbort, { once: true })
    try {
      const params = new URLSearchParams({ source: targetForm.sttSource })
      if (targetForm.sttSource === 'dsh-provider') {
        params.set('providerId', targetForm.sttProviderId)
      } else if (targetForm.proxyBaseUrl) {
        params.set('baseUrl', targetForm.proxyBaseUrl)
      }
      const res = await fetch(`${API_BASE}/models?${params.toString()}`, { cache: 'no-store', signal: controller.signal })
      if (!res.ok || reqId !== modelsReqRef.current) return
      const data = await res.json().catch(() => null)
      if (reqId === modelsReqRef.current && Array.isArray(data?.models)) setSttModels(data.models)
    } catch {
      // Manual model input remains available when discovery is unsupported.
    } finally {
      outerSignal?.removeEventListener('abort', onOuterAbort)
      if (modelsAbortRef.current === controller) modelsAbortRef.current = null
    }
  }, [])

  useEffect(() => () => { modelsAbortRef.current?.abort() }, [])

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setErr('')
    Promise.all([
      fetch(`${API_BASE}/config`, { cache: 'no-store', signal: controller.signal }).then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`)))),
      fetch(`${API_BASE}/providers`, { cache: 'no-store', signal: controller.signal }).then((r) => (r.ok ? r.json() : { providers: [] })).catch(() => ({ providers: [] })),
      fetch(`${API_BASE}/fixer-models`, { cache: 'no-store', signal: controller.signal }).then((r) => (r.ok ? r.json() : { models: [] })).catch(() => ({ models: [] })),
    ])
      .then(([cfg, provData, fixerData]) => {
        if (controller.signal.aborted) return
        const nextForm = toFormState(cfg)
        setForm(nextForm)
        setBaseline(nextForm)
        setKeyMeta({
          hasApiKey: Boolean(cfg.hasApiKey),
          apiKeySource: cfg.apiKeySource || 'none',
          apiKeyRestricted: Boolean(cfg.apiKeyRestricted),
        })
        setProviders(Array.isArray(provData?.providers) ? provData.providers : [])
        setFixerModels(Array.isArray(fixerData?.models) ? fixerData.models : [])
        void loadSttModels(nextForm, controller.signal)
      })
      .catch((error) => {
        if (!controller.signal.aborted) setErr(error instanceof Error ? error.message : String(error))
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [loadSttModels])

  const selectedProvider = providers.find((p) => p.id === form.sttProviderId)
  const customUrlChanged = form.sttSource === 'custom' && baseline !== null && form.proxyBaseUrl.trim() !== baseline.proxyBaseUrl.trim()
  const effectiveKeyMeta = form.sttSource === 'dsh-provider'
    ? (selectedProvider
        ? { hasApiKey: selectedProvider.hasApiKey, apiKeySource: selectedProvider.apiKeySource, apiKeyRestricted: false }
        : { hasApiKey: false, apiKeySource: 'none', apiKeyRestricted: false })
    : (customUrlChanged
        ? { hasApiKey: false, apiKeySource: 'none', apiKeyRestricted: false }
        : keyMeta)

  const keyTone = effectiveKeyMeta.apiKeyRestricted ? 'warning' : effectiveKeyMeta.hasApiKey ? 'success' : 'neutral'
  const keyLabel = effectiveKeyMeta.apiKeyRestricted
    ? t('settings.apiKey.restricted')
    : effectiveKeyMeta.hasApiKey
      ? `${t('settings.apiKey.present')} (${t(`settings.apiKey.source.${effectiveKeyMeta.apiKeySource}`)})`
      : t('settings.apiKey.missing')

  const save = async (event) => {
    event.preventDefault()
    setSaving(true)
    setErr('')
    setSavedNotice(false)
    try {
      const res = await fetch(`${API_BASE}/config`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          sttSource: form.sttSource,
          sttProviderId: form.sttProviderId,
          proxyBaseUrl: form.proxyBaseUrl,
          sttMode: form.sttMode,
          sttModel: form.sttModel,
          chatAudioModel: form.chatAudioModel,
          fixerModel: form.fixerModel,
          language: form.language,
          autoFix: form.autoFix,
          sendContext: form.sendContext,
          glossary: form.glossaryText,
        }),
      })
      const payload = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(payload?.error || `HTTP ${res.status}`)
      const nextForm = toFormState(payload)
      setForm(nextForm)
      setBaseline(nextForm)
      setKeyMeta({
        hasApiKey: Boolean(payload.hasApiKey),
        apiKeySource: payload.apiKeySource || 'none',
        apiKeyRestricted: Boolean(payload.apiKeyRestricted),
      })
      setSavedNotice(true)
      void loadSttModels(nextForm)
    } catch (error) {
      setErr(error instanceof Error ? error.message : String(error))
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p className="cvi-hint">{t('settings.loading')}</p>

  return (
    <form className="cvi-settings" onSubmit={save}>
      <p className="cvi-hint">{t('settings.intro')}</p>

      <section className="cvi-card">
        <div className="cvi-card-head">
          <h3 className="cvi-card-title">{t('settings.sttCard')}</h3>
          <Tag tone={keyTone}>{keyLabel}</Tag>
        </div>

        <div className="cvi-field">
          <span className="cvi-label">{t('settings.source')}</span>
          <SegmentedControl
            id="cvi-stt-source"
            label={t('settings.source')}
            disabled={saving}
            value={form.sttSource}
            options={[
              { value: 'dsh-provider', label: t('settings.source.dsh') },
              { value: 'custom', label: t('settings.source.custom') },
            ]}
            onChange={(next) => {
              const updated = {
                ...form,
                sttSource: next,
                sttProviderId: next === 'dsh-provider' && !form.sttProviderId && providers[0] ? providers[0].id : form.sttProviderId,
              }
              setForm(updated)
              setSavedNotice(false)
              void loadSttModels(updated)
            }}
          />
        </div>

        {form.sttSource === 'dsh-provider' ? (
          <div className="cvi-field">
            <label className="cvi-label" htmlFor="cvi-dsh-provider">{t('settings.dshProvider')}</label>
            {providers.length === 0 ? (
              <p className="cvi-hint">{t('settings.dshProvider.empty')}</p>
            ) : (
              <select
                id="cvi-dsh-provider"
                className="cvi-select"
                disabled={saving}
                value={form.sttProviderId}
                onChange={(e) => {
                  const updated = { ...form, sttProviderId: e.target.value }
                  setForm(updated)
                  setSavedNotice(false)
                  void loadSttModels(updated)
                }}
              >
                <option value="">{t('settings.dshProvider.placeholder')}</option>
                {providers.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.displayName} — {p.baseUrl}
                  </option>
                ))}
              </select>
            )}
          </div>
        ) : (
          <div className="cvi-field">
            <label className="cvi-label" htmlFor="cvi-base-url">{t('settings.baseUrl')}</label>
            <Input
              id="cvi-base-url"
              disabled={saving}
              value={form.proxyBaseUrl}
              placeholder="https://9router.henmio.com/v1"
              onChange={(e) => { setForm({ ...form, proxyBaseUrl: e.target.value }); setSavedNotice(false) }}
            />
          </div>
        )}

        <div className="cvi-field">
          <span className="cvi-label">{t('settings.sttMode')}</span>
          <SegmentedControl
            id="cvi-stt-mode"
            label={t('settings.sttMode')}
            disabled={saving}
            value={form.sttMode}
            options={[
              { value: 'auto', label: t('settings.mode.auto') },
              { value: 'transcriptions', label: t('settings.mode.transcriptions') },
              { value: 'chat-audio', label: t('settings.mode.chatAudio') },
            ]}
            onChange={(next) => { setForm({ ...form, sttMode: next }); setSavedNotice(false) }}
          />
        </div>

        <div className="cvi-field">
          <label className="cvi-label" htmlFor="cvi-stt-model">{t('settings.sttModel')}</label>
          <div className="cvi-row">
            <div className="cvi-row-grow">
              <Input
                id="cvi-stt-model"
                list="cvi-stt-models"
                disabled={saving}
                value={form.sttModel}
                onChange={(e) => { setForm({ ...form, sttModel: e.target.value }); setSavedNotice(false) }}
              />
            </div>
            <Button variant="outline" size="sm" type="button" disabled={saving} onClick={() => void loadSttModels(form)}>
              {t('settings.refreshModels')}
            </Button>
          </div>
          <datalist id="cvi-stt-models">
            {sttModels.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </datalist>
        </div>

        <div className="cvi-field">
          <label className="cvi-label" htmlFor="cvi-chat-audio-model">{t('settings.chatAudioModel')}</label>
          <Input
            id="cvi-chat-audio-model"
            disabled={saving}
            value={form.chatAudioModel}
            onChange={(e) => { setForm({ ...form, chatAudioModel: e.target.value }); setSavedNotice(false) }}
          />
        </div>

        <div className="cvi-field">
          <span className="cvi-label">{t('settings.language')}</span>
          <SegmentedControl
            id="cvi-language"
            label={t('settings.language')}
            disabled={saving}
            value={form.language}
            options={[
              { value: 'vi', label: 'Tiếng Việt' },
              { value: 'en', label: 'English' },
              { value: 'auto', label: 'Auto' },
            ]}
            onChange={(next) => { setForm({ ...form, language: next }); setSavedNotice(false) }}
          />
        </div>
      </section>

      <section className="cvi-card">
        <h3 className="cvi-card-title">{t('settings.fixerCard')}</h3>

        <div className="cvi-field">
          <label className="cvi-label" htmlFor="cvi-fixer-model">{t('settings.fixerModel')}</label>
          <Input
            id="cvi-fixer-model"
            list="cvi-fixer-models"
            disabled={saving}
            value={form.fixerModel}
            onChange={(e) => { setForm({ ...form, fixerModel: e.target.value }); setSavedNotice(false) }}
          />
          <datalist id="cvi-fixer-models">
            {fixerModels.map((m) => <option key={m.key} value={m.id}>{m.key}</option>)}
          </datalist>
        </div>

        <div className="cvi-switch-row">
          <div>
            <div className="cvi-label">{t('settings.autoFix')}</div>
            <p className="cvi-hint">{t('settings.autoFix.hint')}</p>
          </div>
          <Switch
            checked={form.autoFix}
            disabled={saving}
            label={t('settings.autoFix')}
            onChange={(next) => { setForm({ ...form, autoFix: next }); setSavedNotice(false) }}
          />
        </div>

        <div className="cvi-switch-row">
          <div>
            <div className="cvi-label">{t('settings.sendContext')}</div>
            <p className="cvi-hint">{t('settings.sendContext.hint')}</p>
          </div>
          <Switch
            checked={form.sendContext}
            disabled={saving}
            label={t('settings.sendContext')}
            onChange={(next) => { setForm({ ...form, sendContext: next }); setSavedNotice(false) }}
          />
        </div>

        <div className="cvi-field">
          <label className="cvi-label" htmlFor="cvi-glossary">{t('settings.glossary')}</label>
          <textarea
            id="cvi-glossary"
            className="cvi-textarea"
            rows={3}
            disabled={saving}
            value={form.glossaryText}
            onChange={(e) => { setForm({ ...form, glossaryText: e.target.value }); setSavedNotice(false) }}
          />
        </div>
      </section>

      {err && <p className="cvi-error" role="alert">{err}</p>}
      {(dirty || saving || savedNotice) && (
        <div className="cvi-save-bar">
          <span className="cvi-hint">{saving ? t('settings.saving') : dirty ? t('settings.unsaved') : t('settings.saved')}</span>
          <div className="cvi-row">
            {dirty && (
              <Button variant="ghost" size="sm" type="button" disabled={saving} onClick={() => { if (baseline) setForm(baseline); setErr('') }}>
                {t('settings.discard')}
              </Button>
            )}
            <Button variant="primary" size="sm" type="submit" disabled={saving || !dirty}>
              {saving ? t('settings.saving') : t('settings.save')}
            </Button>
          </div>
        </div>
      )}
    </form>
  )
}
