/**
 * Unified Local Browser Settings view rendered inside `vt-agents -> Settings`.
 * Uses `@deepseek-ai/dsh-client-ui-primitives/client`.
 */
import { useEffect, useMemo, useState } from 'react'
import { Button, Input, SegmentedControl } from '@deepseek-ai/dsh-client-ui-primitives/client'
import { VIEWPORT_PRESETS } from './BrowserToolbar.jsx'

const CONFIG_API = '/agent-browser-sidebar/config'

function toFormState(cfg) {
  const vp = cfg?.defaultViewport || { preset: 'desktop', width: 1280, height: 800 }
  return {
    theme: cfg?.theme || 'auto',
    preset: vp.preset || 'desktop',
    width: String(vp.width || 1280),
    height: String(vp.height || 800),
    quickUrlsText: Array.isArray(cfg?.quickUrls) ? cfg.quickUrls.join('\n') : 'localhost:3000\nlocalhost:5173\nlocalhost:8080',
    streamMaxFps: String(cfg?.streamMaxFps ?? 12),
    maxActSteps: String(cfg?.maxActSteps ?? 15),
  }
}

export function BrowserSettings({ t }) {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [err, setErr] = useState('')
  const [savedNotice, setSavedNotice] = useState(false)
  const [profileRoot, setProfileRoot] = useState('')
  const [baseline, setBaseline] = useState(null)
  const [form, setForm] = useState(() => toFormState({}))

  const dirty = useMemo(() => baseline !== null && JSON.stringify(form) !== JSON.stringify(baseline), [form, baseline])

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setErr('')
    fetch(CONFIG_API, { cache: 'no-store', signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((cfg) => {
        if (controller.signal.aborted) return
        const next = toFormState(cfg)
        setForm(next)
        setBaseline(next)
        setProfileRoot(cfg.profileRoot || '')
      })
      .catch((error) => {
        if (!controller.signal.aborted) setErr(error instanceof Error ? error.message : String(error))
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [])

  const selectPreset = (presetId) => {
    const found = VIEWPORT_PRESETS.find((p) => p.id === presetId)
    setForm((prev) => ({
      ...prev,
      preset: presetId,
      ...(found ? { width: String(found.width), height: String(found.height) } : {}),
    }))
    setSavedNotice(false)
  }

  const save = async (event) => {
    event.preventDefault()
    setSaving(true)
    setErr('')
    setSavedNotice(false)
    try {
      const res = await fetch(CONFIG_API, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          theme: form.theme,
          defaultViewport: {
            preset: form.preset,
            width: Number(form.width),
            height: Number(form.height),
          },
          quickUrls: form.quickUrlsText,
          streamMaxFps: Number(form.streamMaxFps),
          maxActSteps: Number(form.maxActSteps),
        }),
      })
      const payload = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(payload?.error || `HTTP ${res.status}`)
      const next = toFormState(payload)
      setForm(next)
      setBaseline(next)
      setProfileRoot(payload.profileRoot || profileRoot)
      setSavedNotice(true)
      window.dispatchEvent(new CustomEvent('dsh:browser-config-updated', { detail: payload }))
    } catch (error) {
      setErr(error instanceof Error ? error.message : String(error))
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p className="abs-hint">{t('settings.loading')}</p>

  return (
    <form className="abs-settings" onSubmit={save}>
      <p className="abs-hint">{t('settings.intro')}</p>

      <section className="abs-card">
        <h3 className="abs-card-title">{t('settings.appearanceCard')}</h3>

        <div className="abs-field">
          <span className="abs-label">{t('theme.label')}</span>
          <SegmentedControl
            id="abs-theme"
            label={t('theme.label')}
            disabled={saving}
            value={form.theme}
            options={[
              { value: 'auto', label: t('theme.auto') },
              { value: 'graphite', label: t('theme.graphite') },
              { value: 'paper', label: t('theme.paper') },
            ]}
            onChange={(next) => { setForm({ ...form, theme: next }); setSavedNotice(false) }}
          />
        </div>

        <div className="abs-field">
          <span className="abs-label">{t('size.preset')}</span>
          <SegmentedControl
            id="abs-viewport-preset"
            label={t('size.preset')}
            disabled={saving}
            value={form.preset}
            options={[
              { value: 'desktop', label: t('size.desktop') },
              { value: 'tablet', label: t('size.tablet') },
              { value: 'mobile', label: t('size.mobile') },
              { value: 'custom', label: t('size.custom') },
            ]}
            onChange={selectPreset}
          />
        </div>

        <div className="abs-row-2col">
          <div className="abs-field">
            <label className="abs-label" htmlFor="abs-vp-w">{t('size.width')}</label>
            <Input
              id="abs-vp-w"
              type="number"
              min={240}
              max={3840}
              disabled={saving}
              value={form.width}
              onChange={(e) => { setForm({ ...form, preset: 'custom', width: e.target.value }); setSavedNotice(false) }}
            />
          </div>
          <div className="abs-field">
            <label className="abs-label" htmlFor="abs-vp-h">{t('size.height')}</label>
            <Input
              id="abs-vp-h"
              type="number"
              min={240}
              max={2400}
              disabled={saving}
              value={form.height}
              onChange={(e) => { setForm({ ...form, preset: 'custom', height: e.target.value }); setSavedNotice(false) }}
            />
          </div>
        </div>

        <div className="abs-field">
          <label className="abs-label" htmlFor="abs-quick-urls">{t('settings.quickUrls')}</label>
          <textarea
            id="abs-quick-urls"
            className="abs-textarea"
            rows={3}
            disabled={saving}
            value={form.quickUrlsText}
            onChange={(e) => { setForm({ ...form, quickUrlsText: e.target.value }); setSavedNotice(false) }}
          />
        </div>
      </section>

      <section className="abs-card">
        <h3 className="abs-card-title">{t('settings.runtimeCard')}</h3>

        <div className="abs-row-2col">
          <div className="abs-field">
            <label className="abs-label" htmlFor="abs-fps">{t('settings.streamMaxFps')}</label>
            <Input
              id="abs-fps"
              type="number"
              min={1}
              max={30}
              disabled={saving}
              value={form.streamMaxFps}
              onChange={(e) => { setForm({ ...form, streamMaxFps: e.target.value }); setSavedNotice(false) }}
            />
          </div>
          <div className="abs-field">
            <label className="abs-label" htmlFor="abs-max-steps">{t('settings.maxActSteps')}</label>
            <Input
              id="abs-max-steps"
              type="number"
              min={1}
              max={50}
              disabled={saving}
              value={form.maxActSteps}
              onChange={(e) => { setForm({ ...form, maxActSteps: e.target.value }); setSavedNotice(false) }}
            />
          </div>
        </div>

        <div className="abs-field">
          <label className="abs-label" htmlFor="abs-profile-root">{t('settings.profileRoot')}</label>
          <Input id="abs-profile-root" value={profileRoot} readOnly />
        </div>
      </section>

      {err && <p className="abs-settings-err" role="alert">{err}</p>}
      {(dirty || saving || savedNotice) && (
        <div className="abs-save-bar">
          <span className="abs-hint">{saving ? t('settings.saving') : dirty ? t('settings.unsaved') : t('settings.saved')}</span>
          <div className="abs-save-actions">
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
