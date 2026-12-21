/**
 * Compact header toolbar for the Local web sidebar using DSH UI primitives.
 * Keeps quick Viewport switching inline; the gear button jumps to `vt-agents -> Settings -> Local Browser`.
 */
import { Button, Tooltip } from '@deepseek-ai/dsh-client-ui-primitives/client'
import { CanvasIcon } from './canvas-icons.jsx'

export const VIEWPORT_PRESETS = [
  { id: 'desktop', width: 1280, height: 800 },
  { id: 'tablet', width: 768, height: 1024 },
  { id: 'mobile', width: 390, height: 844 },
]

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
            <CanvasIcon name="back" size={14} />
          </Button>
        </Tooltip>
        <Tooltip label={t('forward')} side="bottom" portal>
          <Button variant="toolbar" size="sm" className="abs-tool" aria-label={t('forward')} disabled={controlsDisabled} onClick={() => { void onPerform('forward') }}>
            <CanvasIcon name="forward" size={14} />
          </Button>
        </Tooltip>
        <Tooltip label={t('reload')} side="bottom" portal>
          <Button variant="toolbar" size="sm" className="abs-tool" aria-label={t('reload')} disabled={!opened || busy} onClick={() => { void onPerform('reload') }}>
            <CanvasIcon name="reload" size={14} />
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
          <CanvasIcon name="enter" size={13} />
        </button>
      </form>
      <Tooltip label={`${t('size.preset')}: ${viewport.width}×${viewport.height}`} side="bottom" portal>
        <button
          ref={triggerRef}
          type="button"
          className="abs-viewport-btn"
          title={`${t('size.preset')}: ${viewport.width}×${viewport.height}`}
          aria-label={`${t('size.preset')}: ${viewport.width}×${viewport.height}`}
          aria-haspopup="dialog"
          aria-expanded={popoverOpen}
          onClick={() => { setPopoverOpen((prev) => !prev) }}
        >
          <CanvasIcon name={presetId === 'tablet' ? 'tablet' : (presetId === 'mobile' ? 'mobile' : (presetId === 'custom' ? 'custom' : 'desktop'))} size={15} />
        </button>
      </Tooltip>
      {canOpenSettings && (
        <Tooltip label={t('settings.open')} side="bottom" portal>
          <Button variant="toolbar" size="sm" className="abs-tool" aria-label={t('settings.open')} onClick={onOpenSettings}>
            <CanvasIcon name="gear" size={14} />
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
                title={`${t(`size.${item.id}`)} (${item.width}×${item.height})`}
                aria-label={`${t(`size.${item.id}`)} (${item.width}×${item.height})`}
                aria-pressed={presetId === item.id}
                disabled={sizeDisabled}
                onClick={() => { onChoosePreset(item) }}
              >
                <CanvasIcon name={item.id} size={16} />
                <span className="abs-seg-label">{t(`size.${item.id}`)}</span>
                <span className="abs-seg-dims">{`${item.width}×${item.height}`}</span>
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
