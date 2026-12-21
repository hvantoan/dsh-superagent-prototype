/**
 * Compact header toolbar for the Local web sidebar using DSH UI primitives.
 * Keeps quick Viewport switching inline; the gear button jumps to `vt-agents -> Settings -> Local Browser`.
 */
import { Button, Tooltip } from '@deepseek-ai/dsh-client-ui-primitives/client'

export const VIEWPORT_PRESETS = [
  { id: 'desktop', width: 1280, height: 800 },
  { id: 'tablet', width: 768, height: 1024 },
  { id: 'mobile', width: 390, height: 844 },
]

function ArrowIcon({ direction }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={direction === 'back' ? 'M10 3.5 5.5 8 10 12.5' : 'M6 3.5 10.5 8 6 12.5'} />
    </svg>
  )
}

function ReloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12.75 7.5A4.75 4.75 0 1 1 11.4 4.2M12.75 2.5v2.75H10" />
    </svg>
  )
}

function EnterIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12.5 3.5v4.5a2 2 0 0 1-2 2H4M6.5 7.5 4 10l2.5 2.5" />
    </svg>
  )
}

function DeviceIcon({ presetId }) {
  if (presetId === 'tablet') {
    return (
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="1.75" width="10" height="12.5" rx="1.6" />
        <path d="M7.25 12h1.5" />
      </svg>
    )
  }
  if (presetId === 'mobile') {
    return (
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4.5" y="1.5" width="7" height="13" rx="1.6" />
        <path d="M7.25 12.25h1.5" />
      </svg>
    )
  }
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="1.75" y="2.5" width="12.5" height="8.5" rx="1.4" />
      <path d="M5.5 13.5h5M8 11v2.5" />
    </svg>
  )
}

function GearIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  )
}

export function BrowserToolbar({
  t,
  opened,
  busy,
  controlsDisabled,
  sizeDisabled,
  dotState,
  address,
  setAddress,
  addressRef,
  editingRef,
  onSubmit,
  onPerform,
  viewport,
  presetId,
  popoverOpen,
  setPopoverOpen,
  popoverRef,
  triggerRef,
  widthDraft,
  setWidthDraft,
  heightDraft,
  setHeightDraft,
  viewportEditingRef,
  onSizeBlur,
  onChoosePreset,
  onSubmitSize,
  canOpenSettings,
  onOpenSettings,
}) {
  return (
    <div className="abs-header">
      <div className="abs-nav">
        <Tooltip label={t('back')} side="bottom" portal>
          <Button variant="toolbar" size="sm" className="abs-tool" aria-label={t('back')} disabled={controlsDisabled} onClick={() => { void onPerform('back') }}>
            <ArrowIcon direction="back" />
          </Button>
        </Tooltip>
        <Tooltip label={t('forward')} side="bottom" portal>
          <Button variant="toolbar" size="sm" className="abs-tool" aria-label={t('forward')} disabled={controlsDisabled} onClick={() => { void onPerform('forward') }}>
            <ArrowIcon direction="forward" />
          </Button>
        </Tooltip>
        <Tooltip label={t('reload')} side="bottom" portal>
          <Button variant="toolbar" size="sm" className="abs-tool" aria-label={t('reload')} disabled={!opened || busy} onClick={() => { void onPerform('reload') }}>
            <ReloadIcon />
          </Button>
        </Tooltip>
      </div>
      <form className="abs-url-form" onSubmit={onSubmit}>
        <span className={`abs-dot abs-dot-${dotState}`} aria-hidden="true" />
        <input
          ref={addressRef}
          className="abs-address"
          value={address}
          aria-label={t('address.label')}
          placeholder={t('address.placeholder')}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          onFocus={() => { editingRef.current = true }}
          onBlur={() => { editingRef.current = false }}
          onChange={(event) => { editingRef.current = true; setAddress(event.target.value) }}
        />
        <button
          type="submit"
          className="abs-go-inline"
          title={t('go')}
          aria-label={t('go')}
          disabled={busy || !address.trim()}
        >
          <EnterIcon />
        </button>
      </form>
      <button
        ref={triggerRef}
        type="button"
        className="abs-viewport-btn"
        title={t('size.preset')}
        aria-label={`${t('size.preset')}: ${viewport.width}×${viewport.height}`}
        aria-haspopup="dialog"
        aria-expanded={popoverOpen}
        onClick={() => { setPopoverOpen((prev) => !prev) }}
      >
        <DeviceIcon presetId={presetId} />
        <span>{`${viewport.width}×${viewport.height}`}</span>
      </button>
      {canOpenSettings && (
        <Tooltip label={t('settings.open')} side="bottom" portal>
          <Button variant="toolbar" size="sm" className="abs-tool" aria-label={t('settings.open')} onClick={onOpenSettings}>
            <GearIcon />
          </Button>
        </Tooltip>
      )}
      {popoverOpen && (
        <div ref={popoverRef} className="abs-popover" role="dialog" aria-label={t('size.preset')}>
          <div className="abs-segmented" role="group" aria-label={t('size.preset')}>
            {VIEWPORT_PRESETS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="abs-seg-btn"
                aria-pressed={presetId === item.id}
                disabled={sizeDisabled}
                onClick={() => { onChoosePreset(item) }}
              >
                {t(`size.${item.id}`)}
              </button>
            ))}
          </div>
          <form className="abs-size-form" onSubmit={onSubmitSize}>
            <input
              className="abs-size"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              spellCheck={false}
              value={widthDraft}
              aria-label={t('size.width')}
              title={t('size.width')}
              disabled={sizeDisabled}
              onFocus={() => { viewportEditingRef.current = true }}
              onBlur={onSizeBlur}
              onChange={(event) => { viewportEditingRef.current = true; setWidthDraft(event.target.value) }}
            />
            <span className="abs-times" aria-hidden="true">×</span>
            <input
              className="abs-size"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              spellCheck={false}
              value={heightDraft}
              aria-label={t('size.height')}
              title={t('size.height')}
              disabled={sizeDisabled}
              onFocus={() => { viewportEditingRef.current = true }}
              onBlur={onSizeBlur}
              onChange={(event) => { viewportEditingRef.current = true; setHeightDraft(event.target.value) }}
            />
            <Button variant="primary" size="sm" type="submit" disabled={sizeDisabled}>{t('size.apply')}</Button>
          </form>
        </div>
      )}
    </div>
  )
}
