window.__ModuleLoader__.load({
	id: "@local/dsh-agent-browser-sidebar",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let _deepseek_ai_dsh_client_ui_primitives_client = require("@deepseek-ai/dsh-client-ui-primitives/client");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region src/client/styles.css?raw
		var styles_default = ".abs-sidebar-title {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  min-width: 0;\n  white-space: nowrap;\n}\n.abs-sidebar-title-text {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.abs-root {\n  --abs-bg: var(--dsw-alias-bg-base);\n  --abs-stage: color-mix(in srgb, var(--dsw-alias-bg-base) 94%, #000);\n  --abs-surface: var(--dsw-alias-bg-layer-1);\n  --abs-surface-hover: var(--dsw-alias-interactive-bg-hover);\n  --abs-surface-active: var(--dsw-alias-interactive-bg-active, var(--dsw-alias-bg-layer-2));\n  --abs-popover-bg: var(--dsw-alias-bg-layer-1);\n  --abs-border: var(--dsw-alias-border-l3);\n  --abs-border-strong: var(--dsw-alias-border-l2);\n  --abs-text: var(--dsw-alias-label-primary);\n  --abs-text-muted: var(--dsw-alias-label-secondary);\n  --abs-text-subtle: var(--dsw-alias-label-tertiary);\n  --abs-text-disabled: var(--dsw-alias-label-quaternary);\n  --abs-accent: var(--dsw-alias-state-business-primary);\n  --abs-live: var(--dsw-alias-state-success-primary);\n  --abs-warn: var(--dsw-alias-state-warn-primary);\n  --abs-error: var(--dsw-alias-state-error-primary);\n  --abs-shadow: var(--dsw-elevation-soft, 0 8px 24px rgba(0, 0, 0, 0.22));\n  --abs-radius: var(--dsw-radius-sm, 6px);\n  --abs-radius-frame: 8px;\n  --abs-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  min-height: 0;\n  background: var(--abs-bg);\n  color: var(--abs-text);\n  font: var(--dsw-font-xxs-12);\n}\n.abs-root[data-abs-theme=\"graphite\"] {\n  --abs-bg: #16181C;\n  --abs-stage: #111316;\n  --abs-surface: #1E2127;\n  --abs-surface-hover: #252931;\n  --abs-surface-active: #2A2F38;\n  --abs-popover-bg: #1E2127;\n  --abs-border: rgba(255, 255, 255, 0.07);\n  --abs-border-strong: rgba(255, 255, 255, 0.12);\n  --abs-text: #E4E6EB;\n  --abs-text-muted: #8E95A2;\n  --abs-text-subtle: #6B7280;\n  --abs-text-disabled: rgba(228, 230, 235, 0.28);\n  --abs-accent: #6E8BFF;\n  --abs-live: #4CAF7D;\n  --abs-warn: #D4A054;\n  --abs-error: #E06C75;\n  --abs-shadow: 0 10px 28px rgba(0, 0, 0, 0.42);\n}\n.abs-root[data-abs-theme=\"paper\"] {\n  --abs-bg: #F8F8F6;\n  --abs-stage: #EFEFEC;\n  --abs-surface: #F1F1EE;\n  --abs-surface-hover: #E7E7E2;\n  --abs-surface-active: #DFDFDA;\n  --abs-popover-bg: #FAF9F7;\n  --abs-border: rgba(20, 22, 26, 0.08);\n  --abs-border-strong: rgba(20, 22, 26, 0.14);\n  --abs-text: #1C1E21;\n  --abs-text-muted: #636973;\n  --abs-text-subtle: #7A808B;\n  --abs-text-disabled: rgba(28, 30, 33, 0.30);\n  --abs-accent: #4B6BDB;\n  --abs-live: #2E8B57;\n  --abs-warn: #B87D29;\n  --abs-error: #C84B52;\n  --abs-shadow: 0 8px 24px rgba(20, 22, 26, 0.10);\n}\n.abs-header {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  height: 38px;\n  padding: 0 8px;\n  border-bottom: 0.5px solid var(--abs-border);\n  background: var(--abs-bg);\n  flex: none;\n}\n.abs-nav {\n  display: inline-flex;\n  align-items: center;\n  gap: 1px;\n  flex: none;\n}\n.abs-tool {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  width: 26px;\n  height: 26px;\n  padding: 0;\n  border: 0.5px solid transparent;\n  border-radius: var(--abs-radius);\n  background: transparent !important;\n  box-shadow: none !important;\n  color: var(--abs-text-muted);\n  cursor: pointer;\n  transition: background 120ms ease, border-color 120ms ease;\n}\n.abs-canvas-icon {\n  display: block;\n  flex: none;\n  pointer-events: none;\n}\n.abs-tool:disabled .abs-canvas-icon,\n.abs-go-inline:disabled .abs-canvas-icon {\n  opacity: 0.35;\n  filter: grayscale(0.8);\n}\n.abs-tab-close .abs-canvas-icon {\n  opacity: 0.55;\n  filter: grayscale(0.6);\n  transition: opacity 120ms ease, filter 120ms ease;\n}\n.abs-tab-close:hover .abs-canvas-icon {\n  opacity: 1;\n  filter: none;\n}\n.abs-tool:hover:not(:disabled) {\n  background: var(--abs-surface-hover) !important;\n  border-color: var(--abs-border);\n  color: var(--abs-text);\n}\n.abs-tool:disabled {\n  background: transparent !important;\n  border-color: transparent;\n  color: var(--abs-text-disabled);\n  cursor: default;\n}\n.abs-tool:focus-visible { outline: 1px solid var(--abs-accent); outline-offset: -1px; }\n.abs-url-form {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  height: 26px;\n  padding: 0 4px 0 8px;\n  border: 0.5px solid var(--abs-border);\n  border-radius: var(--abs-radius);\n  background: var(--abs-surface);\n}\n.abs-url-form:focus-within { border-color: var(--abs-accent); }\n.abs-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  flex: none;\n  background: var(--abs-text-disabled);\n}\n.abs-dot-live { background: var(--abs-live); }\n.abs-dot-warn { background: var(--abs-warn); }\n.abs-dot-agent { background: var(--abs-accent); }\n.abs-dot-idle { background: var(--abs-text-disabled); }\n.abs-address {\n  flex: 1;\n  min-width: 0;\n  height: 100%;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  color: var(--abs-text);\n  font-family: var(--abs-mono);\n  font-size: 11.5px;\n  outline: none;\n}\n.abs-address::placeholder { color: var(--abs-text-subtle); }\n.abs-go-inline {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  width: 20px;\n  height: 20px;\n  padding: 0;\n  border: 0;\n  border-radius: 4px;\n  background: transparent;\n  color: var(--abs-text-muted);\n  cursor: pointer;\n}\n.abs-go-inline:hover:not(:disabled) { background: var(--abs-surface-hover); color: var(--abs-text); }\n.abs-go-inline:disabled { color: var(--abs-text-disabled); cursor: default; }\n.abs-go-inline:focus-visible { outline: 1px solid var(--abs-accent); outline-offset: -1px; }\n.abs-viewport-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  width: 26px;\n  height: 26px;\n  padding: 0;\n  border: 0.5px solid transparent;\n  border-radius: var(--abs-radius);\n  background: transparent;\n  color: var(--abs-text-muted);\n  cursor: pointer;\n  transition: background 120ms ease, border-color 120ms ease;\n}\n.abs-viewport-btn:hover { background: var(--abs-surface-hover); border-color: var(--abs-border); color: var(--abs-text); }\n.abs-viewport-btn[aria-expanded=\"true\"] {\n  background: var(--abs-surface);\n  border-color: var(--abs-accent);\n  color: var(--abs-text);\n}\n.abs-viewport-btn:focus-visible { outline: 1px solid var(--abs-accent); outline-offset: -1px; }\n.abs-popover {\n  position: absolute;\n  top: calc(100% + 5px);\n  right: 8px;\n  z-index: 20;\n  width: 226px;\n  padding: 10px;\n  border-radius: 8px;\n  border: 0.5px solid var(--abs-border-strong);\n  background: var(--abs-popover-bg);\n  box-shadow: var(--abs-shadow);\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.abs-segmented {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 2px;\n  padding: 2px;\n  border-radius: 6px;\n  border: 0.5px solid var(--abs-border);\n  background: var(--abs-bg);\n}\n.abs-seg-btn {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 2px;\n  min-height: 52px;\n  padding: 6px 4px;\n  border: 0.5px solid transparent;\n  border-radius: 5px;\n  background: transparent;\n  color: var(--abs-text-muted);\n  font: inherit;\n  font-size: 10.5px;\n  cursor: pointer;\n  white-space: nowrap;\n  overflow: hidden;\n  transition: background 120ms ease, border-color 120ms ease;\n}\n.abs-seg-label {\n  font-size: 11px;\n  font-weight: 500;\n  line-height: 1.2;\n}\n.abs-seg-dims {\n  color: var(--abs-text-subtle);\n  font-family: var(--abs-mono);\n  font-size: 9.5px;\n  line-height: 1.1;\n  font-variant-numeric: tabular-nums;\n}\n.abs-seg-btn:hover:not(:disabled) { background: var(--abs-surface-hover); color: var(--abs-text); }\n.abs-seg-btn[aria-pressed=\"true\"] {\n  background: var(--abs-surface-active);\n  border-color: var(--abs-accent);\n  color: var(--abs-text);\n}\n.abs-seg-btn:disabled { color: var(--abs-text-disabled); cursor: default; }\n.abs-seg-btn:disabled .abs-canvas-icon { opacity: 0.35; filter: grayscale(0.8); }\n.abs-seg-btn:focus-visible { outline: 1px solid var(--abs-accent); outline-offset: -1px; }\n.abs-size-form {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.abs-size {\n  flex: none;\n  width: 56px;\n  height: 26px;\n  padding: 0 6px;\n  border: 0.5px solid var(--abs-border);\n  border-radius: var(--abs-radius);\n  background: var(--abs-bg);\n  color: var(--abs-text);\n  font-family: var(--abs-mono);\n  font-size: 11px;\n  font-variant-numeric: tabular-nums;\n  text-align: center;\n  outline: none;\n}\n.abs-size:focus-visible { border-color: var(--abs-accent); }\n.abs-size:disabled { color: var(--abs-text-disabled); cursor: default; }\n.abs-times { flex: none; color: var(--abs-text-subtle); font-size: 11px; }\n.abs-apply {\n  flex: 1;\n  min-width: 0;\n  height: 26px;\n  padding: 0 8px;\n  border: 0.5px solid var(--abs-border);\n  border-radius: var(--abs-radius);\n  background: var(--abs-surface-hover);\n  color: var(--abs-text);\n  font: inherit;\n  font-size: 11px;\n  cursor: pointer;\n}\n.abs-apply:hover:not(:disabled) { background: var(--abs-surface-active); border-color: var(--abs-border-strong); }\n.abs-apply:disabled { color: var(--abs-text-disabled); background: transparent; cursor: default; }\n.abs-apply:focus-visible { outline: 1px solid var(--abs-accent); outline-offset: -1px; }\n.abs-popover-divider {\n  height: 0.5px;\n  background: var(--abs-border);\n}\n.abs-theme-row {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.abs-theme-label {\n  color: var(--abs-text-subtle);\n  font-size: 10.5px;\n  letter-spacing: 0.02em;\n}\n.abs-viewport {\n  position: relative;\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 10px;\n  overflow: hidden;\n  background: var(--abs-stage);\n}\n.abs-canvas {\n  display: block;\n  max-width: 100%;\n  max-height: 100%;\n  width: auto;\n  height: auto;\n  background: #fff;\n  border-radius: var(--abs-radius-frame);\n  box-shadow: 0 0 0 0.5px var(--abs-border-strong), 0 2px 12px rgba(0, 0, 0, 0.14);\n  outline: none;\n  cursor: default;\n}\n.abs-canvas:focus-visible {\n  box-shadow: 0 0 0 1px var(--abs-accent), 0 2px 12px rgba(0, 0, 0, 0.14);\n}\n.abs-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  max-width: 280px;\n  padding: 16px;\n  text-align: center;\n  user-select: none;\n}\n.abs-empty-icon {\n  color: var(--abs-text-subtle);\n  margin-bottom: 4px;\n}\n.abs-empty-title {\n  color: var(--abs-text);\n  font-size: 13px;\n  font-weight: 500;\n  line-height: 1.3;\n}\n.abs-empty-sub {\n  color: var(--abs-text-muted);\n  font-size: 12px;\n  line-height: 1.4;\n}\n.abs-chips {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 6px;\n  margin-top: 8px;\n}\n.abs-chip {\n  height: 24px;\n  padding: 0 9px;\n  border: 0.5px solid var(--abs-border-strong);\n  border-radius: 999px;\n  background: transparent;\n  color: var(--abs-text-muted);\n  font-family: var(--abs-mono);\n  font-size: 11px;\n  cursor: pointer;\n}\n.abs-chip:hover:not(:disabled) {\n  background: var(--abs-surface-hover);\n  border-color: var(--abs-accent);\n  color: var(--abs-text);\n}\n.abs-chip:focus-visible { outline: 1px solid var(--abs-accent); outline-offset: 1px; }\n.abs-notice {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 16px;\n  color: var(--abs-text-muted);\n  background: color-mix(in srgb, var(--abs-stage) 82%, transparent);\n  pointer-events: none;\n  text-align: center;\n}\n.abs-error {\n  flex: none;\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 6px 8px 6px 10px;\n  border-top: 0.5px solid var(--abs-border);\n  background: color-mix(in srgb, var(--abs-error) 10%, var(--abs-bg));\n  color: var(--abs-error);\n  font-size: 11.5px;\n  overflow-wrap: anywhere;\n}\n.abs-error-text { flex: 1; min-width: 0; }\n.abs-error-close {\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 18px;\n  height: 18px;\n  padding: 0;\n  border: 0;\n  border-radius: 4px;\n  background: transparent;\n  color: var(--abs-error);\n  cursor: pointer;\n}\n.abs-error-close:hover { background: color-mix(in srgb, var(--abs-error) 16%, transparent); }\n.abs-error-close:focus-visible { outline: 1px solid var(--abs-error); outline-offset: -1px; }\n.abs-status-bar {\n  flex: none;\n  height: 24px;\n  padding: 0 8px 0 10px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  border-top: 0.5px solid var(--abs-border);\n  background: var(--abs-bg);\n  color: var(--abs-text-subtle);\n  font-family: var(--abs-mono);\n  font-size: 11px;\n  user-select: none;\n}\n.abs-status-group {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.abs-status-actions {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  flex: none;\n}\n.abs-status-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 18px;\n  padding: 0 6px;\n  border: 0.5px solid transparent;\n  border-radius: 4px;\n  background: transparent;\n  color: var(--abs-text-muted);\n  font-family: var(--abs-mono);\n  font-size: 11px;\n  line-height: 1;\n  cursor: pointer;\n}\n.abs-status-btn:hover { background: var(--abs-surface-hover); color: var(--abs-text); border-color: var(--abs-border); }\n.abs-status-btn[aria-pressed=\"true\"] { background: var(--abs-surface); color: var(--abs-text); border-color: var(--abs-border-strong); }\n.abs-status-btn-active { border-color: var(--abs-accent); color: var(--abs-accent); }\n.abs-status-btn:focus-visible { outline: 1px solid var(--abs-accent); outline-offset: -1px; }\n.abs-console-badge {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 14px;\n  height: 13px;\n  padding: 0 3px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--abs-error) 20%, transparent);\n  color: var(--abs-error);\n  font-size: 9.5px;\n  font-variant-numeric: tabular-nums;\n}\n.abs-console {\n  flex: none;\n  max-height: 148px;\n  display: flex;\n  flex-direction: column;\n  border-top: 0.5px solid var(--abs-border);\n  background: var(--abs-bg);\n}\n.abs-console-head {\n  flex: none;\n  height: 24px;\n  padding: 0 8px 0 10px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  border-bottom: 0.5px solid var(--abs-border);\n  color: var(--abs-text-subtle);\n  font-family: var(--abs-mono);\n  font-size: 10px;\n}\n.abs-console-list {\n  flex: 1;\n  min-height: 40px;\n  overflow-y: auto;\n  padding: 4px 10px;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  font-family: var(--abs-mono);\n  font-size: 10.5px;\n  line-height: 1.4;\n}\n.abs-console-empty {\n  padding: 8px 0;\n  color: var(--abs-text-subtle);\n  text-align: center;\n}\n.abs-console-row {\n  word-break: break-word;\n  white-space: pre-wrap;\n  color: var(--abs-text-muted);\n}\n.abs-console-row-error { color: var(--abs-error); }\n.abs-console-row-warning,\n.abs-console-row-warn { color: var(--abs-warn); }\n.abs-console-row-info { color: var(--abs-text); }\n.abs-tabs {\n  flex: none;\n  height: 30px;\n  padding: 0 6px;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  border-bottom: 0.5px solid var(--abs-border);\n  background: var(--abs-bg);\n}\n.abs-tabs-scroll {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.abs-tabs-scroll::-webkit-scrollbar { display: none; }\n.abs-tab {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  max-width: 176px;\n  height: 22px;\n  padding: 0 3px 0 6px;\n  border: 0.5px solid transparent;\n  border-radius: 5px;\n  background: transparent;\n  color: var(--abs-text-muted);\n  font-family: inherit;\n  font-size: 11.5px;\n  flex: none;\n}\n.abs-tab:hover { background: var(--abs-surface-hover); color: var(--abs-text); }\n.abs-tab-active {\n  background: var(--abs-surface);\n  border-color: var(--abs-border-strong);\n  color: var(--abs-text);\n  font-weight: 500;\n}\n.abs-tab-foreign {\n  opacity: 0.78;\n  border-style: dashed;\n  border-color: var(--abs-border);\n}\n.abs-tab-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  border: 0;\n  padding: 0;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  cursor: pointer;\n  min-width: 0;\n  max-width: 146px;\n}\n.abs-tab-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  width: 13px;\n  height: 13px;\n  color: var(--abs-text-subtle);\n}\n.abs-tab-icon img {\n  display: block;\n  width: 12px;\n  height: 12px;\n  border-radius: 2px;\n  object-fit: contain;\n}\n.abs-tab-active .abs-tab-icon { color: var(--abs-accent); }\n.abs-tab-text {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.abs-tab-session-badge {\n  flex: none;\n  padding: 0 4px;\n  border-radius: 3px;\n  background: var(--abs-surface-hover);\n  color: var(--abs-text-subtle);\n  font-family: var(--abs-mono);\n  font-size: 9.5px;\n  line-height: 14px;\n}\n.abs-tab-btn:focus-visible { outline: 1px solid var(--abs-accent); outline-offset: 1px; border-radius: 2px; }\n.abs-tab-close,\n.abs-tab-new {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  padding: 0;\n  border: 0;\n  border-radius: 4px;\n  background: transparent;\n  color: var(--abs-text-subtle);\n  cursor: pointer;\n}\n.abs-tab-close { width: 16px; height: 16px; }\n.abs-tab-new { width: 22px; height: 22px; margin-left: 1px; }\n.abs-tab-close:hover,\n.abs-tab-new:hover { background: var(--abs-surface-hover); color: var(--abs-text); }\n.abs-tab-close:focus-visible,\n.abs-tab-new:focus-visible { outline: 1px solid var(--abs-accent); outline-offset: -1px; }\n.abs-tab-scope {\n  flex: none;\n  height: 20px;\n  padding: 0 6px;\n  border: 0.5px solid var(--abs-border);\n  border-radius: 999px;\n  background: transparent;\n  color: var(--abs-text-muted);\n  font-family: var(--abs-mono);\n  font-size: 10.5px;\n  line-height: 1;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.abs-tab-scope:hover { background: var(--abs-surface-hover); color: var(--abs-text); }\n.abs-tab-scope-active {\n  background: var(--abs-surface);\n  border-color: var(--abs-accent);\n  color: var(--abs-text);\n}\n.abs-tab-scope:focus-visible { outline: 1px solid var(--abs-accent); outline-offset: -1px; }\n.abs-settings {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  max-width: 720px;\n}\n.abs-card {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 16px;\n  border-radius: 14px;\n  border: 0.5px solid var(--dsw-alias-border-l3, rgba(128, 128, 128, 0.25));\n  background: var(--dsw-alias-bg-layer-1, transparent);\n}\n.abs-card-title {\n  margin: 0;\n  font-size: 14px;\n  line-height: 20px;\n  font-weight: 600;\n  color: var(--dsw-alias-label-primary, inherit);\n}\n.abs-field {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n}\n.abs-label {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--dsw-alias-label-secondary, inherit);\n}\n.abs-hint {\n  margin: 0;\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-tertiary, inherit);\n}\n.abs-row-2col {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n}\n.abs-textarea {\n  width: 100%;\n  box-sizing: border-box;\n  padding: 7px 10px;\n  border-radius: 8px;\n  border: 0.5px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.3));\n  background: var(--dsw-alias-bg-base, transparent);\n  color: var(--dsw-alias-label-primary, inherit);\n  font: inherit;\n  font-size: 13px;\n}\n.abs-save-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 10px 14px;\n  border-radius: 12px;\n  border: 0.5px solid var(--dsw-alias-border-l3, rgba(128, 128, 128, 0.25));\n  background: var(--dsw-alias-bg-layer-1, transparent);\n}\n.abs-save-actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.abs-settings-err {\n  margin: 0;\n  font-size: 12px;\n  color: var(--dsw-alias-state-error-primary, #e06c75);\n}\n";
		//#endregion
		//#region src/client/locales.js
		const NAMESPACE = "agentBrowserSidebar";
		const EN = {
			"type.label": "Local web",
			"panel.label": "Local Browser",
			"guide.title": "Local web",
			"guide.description": "Open a local site in a separate browser profile, streamed live",
			"size.preset": "Viewport preset",
			"size.desktop": "Desktop",
			"size.tablet": "Tablet",
			"size.mobile": "Mobile",
			"size.custom": "Custom",
			"size.width": "Viewport width",
			"size.height": "Viewport height",
			"size.apply": "Apply",
			"size.invalid": "Width must be 240–3840 and height 240–2400.",
			"address.label": "Address",
			"address.placeholder": "localhost:3000",
			back: "Back",
			forward: "Forward",
			reload: "Reload",
			go: "Go",
			opening: "Opening…",
			connecting: "Connecting…",
			start: "Enter a local site address to start",
			"empty.title": "Local web preview",
			"empty.subtitle": "Enter a local address or wait for agent",
			"status.live": "Live",
			"status.esc": "Esc to exit",
			"status.idle": "Idle",
			"status.waiting": "Waiting for URL",
			"theme.label": "Theme",
			"theme.auto": "Auto",
			"theme.graphite": "Graphite",
			"theme.paper": "Paper",
			"error.dismiss": "Dismiss",
			"console.toggle": "Console",
			"console.clear": "Clear",
			"console.empty": "No console messages yet",
			"control.agent": "Agent",
			"control.manual": "Manual control",
			"control.takeover": "Take over",
			"control.handback": "Hand back",
			"tabs.list": "Browser tabs",
			"tabs.new": "New tab",
			"tabs.close": "Close tab",
			"tabs.untitled": "Untitled",
			"tabs.scopeSession": "Session",
			"tabs.scopeAll": "All",
			"tabs.otherSession": "Other session",
			"tabs.sharedHint": "Shared browser profile across all workspaces",
			"viewport.label": "Browser viewport",
			"viewport.hint": "Click the view to control the page. Press Esc to leave the view.",
			"stream.lost": "The live stream disconnected. Press Reload to reconnect.",
			"error.generic": "Something went wrong",
			"settings.open": "Open Browser settings in vt-agents",
			"settings.intro": "Configure default appearance, viewport size, quick URLs, and runtime bounds for the Local web sidebar.",
			"settings.appearanceCard": "Appearance & Defaults",
			"settings.runtimeCard": "Stream & Agent Limits",
			"settings.quickUrls": "Quick URLs (one per line or comma separated)",
			"settings.streamMaxFps": "Stream max FPS (1–30)",
			"settings.maxActSteps": "Max steps per local_browser_act call (1–50)",
			"settings.profileRoot": "Profile directory (read-only)",
			"settings.save": "Save changes",
			"settings.saving": "Saving…",
			"settings.discard": "Discard",
			"settings.saved": "Saved and applied immediately.",
			"settings.unsaved": "Unsaved changes",
			"settings.loading": "Loading browser configuration…"
		};
		const VI = {
			"type.label": "Web local",
			"panel.label": "Local Browser",
			"guide.title": "Web local",
			"guide.description": "Mở website local bằng profile trình duyệt riêng, stream trực tiếp",
			"size.preset": "Kích thước khung xem",
			"size.desktop": "Máy tính",
			"size.tablet": "Máy tính bảng",
			"size.mobile": "Điện thoại",
			"size.custom": "Tùy chỉnh",
			"size.width": "Chiều rộng khung xem",
			"size.height": "Chiều cao khung xem",
			"size.apply": "Áp dụng",
			"size.invalid": "Chiều rộng phải từ 240–3840 và chiều cao từ 240–2400.",
			"address.label": "Địa chỉ",
			"address.placeholder": "localhost:3000",
			back: "Quay lại",
			forward: "Tiến tới",
			reload: "Tải lại",
			go: "Mở",
			opening: "Đang mở…",
			connecting: "Đang kết nối…",
			start: "Nhập địa chỉ website local để bắt đầu",
			"empty.title": "Xem trước web local",
			"empty.subtitle": "Nhập địa chỉ local hoặc chờ agent mở",
			"status.live": "Trực tiếp",
			"status.esc": "Esc để thoát",
			"status.idle": "Chờ",
			"status.waiting": "Chưa mở URL",
			"theme.label": "Giao diện",
			"theme.auto": "Tự động",
			"theme.graphite": "Graphite",
			"theme.paper": "Paper",
			"error.dismiss": "Đóng",
			"console.toggle": "Console",
			"console.clear": "Xóa",
			"console.empty": "Chưa có log console",
			"control.agent": "Agent",
			"control.manual": "Đang điều khiển",
			"control.takeover": "Chiếm quyền",
			"control.handback": "Trả cho agent",
			"tabs.list": "Các tab trình duyệt",
			"tabs.new": "Tab mới",
			"tabs.close": "Đóng tab",
			"tabs.untitled": "Chưa đặt tên",
			"tabs.scopeSession": "Session",
			"tabs.scopeAll": "Tất cả",
			"tabs.otherSession": "Session khác",
			"tabs.sharedHint": "Dùng chung 1 profile trình duyệt cho tất cả workspace",
			"viewport.label": "Khung xem trình duyệt",
			"viewport.hint": "Click vào khung để điều khiển trang. Nhấn Esc để rời khỏi khung.",
			"stream.lost": "Mất kết nối stream. Nhấn Tải lại để kết nối lại.",
			"error.generic": "Có lỗi xảy ra",
			"settings.open": "Mở cài đặt Browser trong vt-agents",
			"settings.intro": "Cấu hình giao diện, kích thước mặc định, danh sách URL mở nhanh và giới hạn stream/tool cho sidebar Web local.",
			"settings.appearanceCard": "Giao diện & Mặc định",
			"settings.runtimeCard": "Stream & Giới hạn Agent",
			"settings.quickUrls": "URL mở nhanh (mỗi dòng hoặc cách nhau dấu phẩy)",
			"settings.streamMaxFps": "FPS stream tối đa (1–30)",
			"settings.maxActSteps": "Số bước tối đa mỗi lần local_browser_act (1–50)",
			"settings.profileRoot": "Thư mục profile (chỉ đọc)",
			"settings.save": "Lưu thay đổi",
			"settings.saving": "Đang lưu…",
			"settings.discard": "Hủy",
			"settings.saved": "Đã lưu và áp dụng ngay.",
			"settings.unsaved": "Có thay đổi chưa lưu",
			"settings.loading": "Đang tải cấu hình browser…"
		};
		//#endregion
		//#region src/client/input.js
		/** Translate DOM events into agent-browser stream input messages. */
		function modifierMask(event) {
			return (event.altKey ? 1 : 0) | (event.ctrlKey ? 2 : 0) | (event.metaKey ? 4 : 0) | (event.shiftKey ? 8 : 0);
		}
		/** Canvas-relative pointer position -> page CSS pixels for the streamed frame. */
		function pointerPosition(rect, metadata, clientX, clientY) {
			if (!metadata || !(rect.width > 0) || !(rect.height > 0)) return void 0;
			if (!(metadata.deviceWidth > 0) || !(metadata.deviceHeight > 0)) return void 0;
			const scale = metadata.pageScaleFactor > 0 ? metadata.pageScaleFactor : 1;
			return {
				x: Math.round((clientX - rect.left) * metadata.deviceWidth / rect.width / scale),
				y: Math.round((clientY - rect.top) * metadata.deviceHeight / rect.height / scale)
			};
		}
		const MOUSE_BUTTONS = [
			"left",
			"middle",
			"right",
			"back",
			"forward"
		];
		function mouseMessage(eventType, point, event, clickCount = 0) {
			return {
				type: "input_mouse",
				eventType,
				x: point.x,
				y: point.y,
				button: MOUSE_BUTTONS[event.button] || "none",
				buttons: event.buttons || 0,
				clickCount,
				modifiers: modifierMask(event)
			};
		}
		function wheelMessage(point, event) {
			return {
				type: "input_mouse",
				eventType: "mouseWheel",
				x: point.x,
				y: point.y,
				button: "none",
				buttons: 0,
				clickCount: 0,
				deltaX: event.deltaX,
				deltaY: event.deltaY,
				modifiers: modifierMask(event)
			};
		}
		const SPECIAL_KEYS = {
			Enter: 13,
			Tab: 9,
			Escape: 27,
			Backspace: 8,
			Delete: 46,
			Insert: 45,
			ArrowLeft: 37,
			ArrowUp: 38,
			ArrowRight: 39,
			ArrowDown: 40,
			Home: 36,
			End: 35,
			PageUp: 33,
			PageDown: 34,
			" ": 32,
			Shift: 16,
			Control: 17,
			Alt: 18,
			Meta: 91,
			CapsLock: 20,
			ContextMenu: 93
		};
		const PUNCTUATION_KEYS = {
			";": 186,
			":": 186,
			"=": 187,
			"+": 187,
			",": 188,
			"<": 188,
			"-": 189,
			"_": 189,
			".": 190,
			">": 190,
			"/": 191,
			"?": 191,
			"`": 192,
			"~": 192,
			"[": 219,
			"{": 219,
			"\\": 220,
			"|": 220,
			"]": 221,
			"}": 221,
			"'": 222,
			"\"": 222
		};
		function virtualKey(key, code) {
			if (SPECIAL_KEYS[key] !== void 0) return SPECIAL_KEYS[key];
			if (/^Key[A-Z]$/.test(code)) return code.charCodeAt(3);
			if (/^Digit[0-9]$/.test(code)) return 48 + Number(code[5]);
			if (/^Numpad[0-9]$/.test(code)) return 96 + Number(code[6]);
			if (/^F([1-9]|1[0-2])$/.test(code)) return 111 + Number(code.slice(1));
			if (PUNCTUATION_KEYS[key] !== void 0) return PUNCTUATION_KEYS[key];
			return 0;
		}
		function keyboardMessages(event) {
			const text = event.key.length === 1 ? event.key : void 0;
			const base = {
				type: "input_keyboard",
				key: event.key,
				code: event.code,
				windowsVirtualKeyCode: virtualKey(event.key, event.code),
				modifiers: modifierMask(event)
			};
			return {
				down: text === void 0 ? {
					...base,
					eventType: "rawKeyDown"
				} : {
					...base,
					eventType: "keyDown",
					text
				},
				up: {
					...base,
					eventType: "keyUp"
				}
			};
		}
		function insertTextMessage(text) {
			return {
				type: "input_insert_text",
				text
			};
		}
		//#endregion
		//#region src/client/canvas-icons.jsx
		/**
		* HiDPI `<canvas>` icon renderer for `@local/dsh-agent-browser-sidebar`.
		* Renders crisp, colorful, Retina-scaled icons harmonious with both light and
		* dark themes.
		*/
		function roundRect(ctx, x, y, w, h, r) {
			const rad = Math.min(r, w / 2, h / 2);
			ctx.beginPath();
			ctx.moveTo(x + rad, y);
			ctx.arcTo(x + w, y, x + w, y + h, rad);
			ctx.arcTo(x + w, y + h, x, y + h, rad);
			ctx.arcTo(x, y + h, x, y, rad);
			ctx.arcTo(x, y, x + w, y, rad);
			ctx.closePath();
		}
		function drawBack(ctx, s) {
			const grad = ctx.createLinearGradient(0, 0, s, s);
			grad.addColorStop(0, "#3B82F6");
			grad.addColorStop(1, "#2563EB");
			ctx.strokeStyle = grad;
			ctx.lineWidth = s * .125;
			ctx.lineCap = "round";
			ctx.lineJoin = "round";
			ctx.beginPath();
			ctx.moveTo(s * .63, s * .22);
			ctx.lineTo(s * .33, s * .5);
			ctx.lineTo(s * .63, s * .78);
			ctx.stroke();
		}
		function drawForward(ctx, s) {
			const grad = ctx.createLinearGradient(0, 0, s, s);
			grad.addColorStop(0, "#3B82F6");
			grad.addColorStop(1, "#2563EB");
			ctx.strokeStyle = grad;
			ctx.lineWidth = s * .125;
			ctx.lineCap = "round";
			ctx.lineJoin = "round";
			ctx.beginPath();
			ctx.moveTo(s * .37, s * .22);
			ctx.lineTo(s * .67, s * .5);
			ctx.lineTo(s * .37, s * .78);
			ctx.stroke();
		}
		function drawReload(ctx, s) {
			const grad = ctx.createLinearGradient(0, 0, s, s);
			grad.addColorStop(0, "#06B6D4");
			grad.addColorStop(1, "#0D9488");
			ctx.strokeStyle = grad;
			ctx.lineWidth = s * .12;
			ctx.lineCap = "round";
			ctx.lineJoin = "round";
			ctx.beginPath();
			ctx.arc(s * .5, s * .5, s * .31, -Math.PI * .15, Math.PI * 1.55, false);
			ctx.stroke();
			ctx.beginPath();
			ctx.moveTo(s * .78, s * .17);
			ctx.lineTo(s * .8, s * .39);
			ctx.lineTo(s * .58, s * .36);
			ctx.stroke();
		}
		function drawEnter(ctx, s) {
			const grad = ctx.createLinearGradient(0, 0, s, s);
			grad.addColorStop(0, "#10B981");
			grad.addColorStop(1, "#059669");
			ctx.strokeStyle = grad;
			ctx.lineWidth = s * .125;
			ctx.lineCap = "round";
			ctx.lineJoin = "round";
			ctx.beginPath();
			ctx.moveTo(s * .78, s * .22);
			ctx.lineTo(s * .78, s * .52);
			ctx.quadraticCurveTo(s * .78, s * .66, s * .64, s * .66);
			ctx.lineTo(s * .24, s * .66);
			ctx.stroke();
			ctx.beginPath();
			ctx.moveTo(s * .42, s * .48);
			ctx.lineTo(s * .23, s * .66);
			ctx.lineTo(s * .42, s * .84);
			ctx.stroke();
		}
		function drawDesktop(ctx, s) {
			const screenGrad = ctx.createLinearGradient(s * .1, s * .15, s * .9, s * .7);
			screenGrad.addColorStop(0, "#6366F1");
			screenGrad.addColorStop(1, "#0EA5E9");
			roundRect(ctx, s * .1, s * .14, s * .8, s * .54, s * .1);
			ctx.fillStyle = screenGrad;
			ctx.fill();
			ctx.strokeStyle = "#4F46E5";
			ctx.lineWidth = s * .06;
			ctx.stroke();
			roundRect(ctx, s * .18, s * .22, s * .64, s * .18, s * .04);
			ctx.fillStyle = "rgba(255,255,255,0.28)";
			ctx.fill();
			ctx.strokeStyle = "#6366F1";
			ctx.lineWidth = s * .09;
			ctx.lineCap = "round";
			ctx.beginPath();
			ctx.moveTo(s * .5, s * .7);
			ctx.lineTo(s * .5, s * .85);
			ctx.moveTo(s * .31, s * .86);
			ctx.lineTo(s * .69, s * .86);
			ctx.stroke();
		}
		function drawTablet(ctx, s) {
			const screenGrad = ctx.createLinearGradient(s * .2, s * .1, s * .8, s * .9);
			screenGrad.addColorStop(0, "#8B5CF6");
			screenGrad.addColorStop(1, "#3B82F6");
			roundRect(ctx, s * .19, s * .1, s * .62, s * .8, s * .1);
			ctx.fillStyle = screenGrad;
			ctx.fill();
			ctx.strokeStyle = "#6D28D9";
			ctx.lineWidth = s * .06;
			ctx.stroke();
			roundRect(ctx, s * .27, s * .19, s * .46, s * .54, s * .04);
			ctx.fillStyle = "rgba(255,255,255,0.24)";
			ctx.fill();
			ctx.fillStyle = "#FFFFFF";
			ctx.beginPath();
			ctx.arc(s * .5, s * .81, s * .04, 0, Math.PI * 2);
			ctx.fill();
		}
		function drawMobile(ctx, s) {
			const screenGrad = ctx.createLinearGradient(s * .25, s * .08, s * .75, s * .92);
			screenGrad.addColorStop(0, "#0EA5E9");
			screenGrad.addColorStop(1, "#10B981");
			roundRect(ctx, s * .27, s * .08, s * .46, s * .84, s * .1);
			ctx.fillStyle = screenGrad;
			ctx.fill();
			ctx.strokeStyle = "#0284C7";
			ctx.lineWidth = s * .06;
			ctx.stroke();
			roundRect(ctx, s * .34, s * .17, s * .32, s * .56, s * .04);
			ctx.fillStyle = "rgba(255,255,255,0.24)";
			ctx.fill();
			ctx.fillStyle = "#FFFFFF";
			ctx.beginPath();
			ctx.arc(s * .5, s * .82, s * .038, 0, Math.PI * 2);
			ctx.fill();
		}
		function drawGear(ctx, s) {
			const cx = s * .5;
			const cy = s * .5;
			const outer = s * .42;
			const inner = s * .3;
			const teeth = 8;
			const grad = ctx.createLinearGradient(0, 0, s, s);
			grad.addColorStop(0, "#F59E0B");
			grad.addColorStop(1, "#EA580C");
			ctx.beginPath();
			for (let i = 0; i < 16; i += 1) {
				const angle = i * Math.PI / teeth;
				const radius = i % 2 === 0 ? outer : inner;
				const x = cx + Math.cos(angle) * radius;
				const y = cy + Math.sin(angle) * radius;
				if (i === 0) ctx.moveTo(x, y);
				else ctx.lineTo(x, y);
			}
			ctx.closePath();
			ctx.fillStyle = grad;
			ctx.fill();
			ctx.beginPath();
			ctx.arc(cx, cy, s * .15, 0, Math.PI * 2);
			ctx.fillStyle = "#FFF7ED";
			ctx.fill();
			ctx.strokeStyle = "#C2410C";
			ctx.lineWidth = s * .04;
			ctx.stroke();
		}
		function drawGlobe(ctx, s) {
			const cx = s * .5;
			const cy = s * .5;
			const r = s * .4;
			const grad = ctx.createRadialGradient(s * .35, s * .32, r * .1, cx, cy, r);
			grad.addColorStop(0, "#38BDF8");
			grad.addColorStop(.55, "#0EA5E9");
			grad.addColorStop(1, "#2563EB");
			ctx.beginPath();
			ctx.arc(cx, cy, r, 0, Math.PI * 2);
			ctx.fillStyle = grad;
			ctx.fill();
			ctx.strokeStyle = "rgba(255,255,255,0.85)";
			ctx.lineWidth = Math.max(.9, s * .065);
			ctx.beginPath();
			ctx.ellipse(cx, cy, r * .48, r * .96, 0, 0, Math.PI * 2);
			ctx.stroke();
			ctx.beginPath();
			ctx.moveTo(cx - r * .94, cy);
			ctx.lineTo(cx + r * .94, cy);
			ctx.stroke();
		}
		function drawLocal(ctx, s) {
			const cx = s * .5;
			const cy = s * .5;
			const r = s * .4;
			const grad = ctx.createRadialGradient(s * .35, s * .32, r * .1, cx, cy, r);
			grad.addColorStop(0, "#34D399");
			grad.addColorStop(.55, "#10B981");
			grad.addColorStop(1, "#0D9488");
			ctx.beginPath();
			ctx.arc(cx, cy, r, 0, Math.PI * 2);
			ctx.fillStyle = grad;
			ctx.fill();
			ctx.strokeStyle = "rgba(255,255,255,0.88)";
			ctx.lineWidth = Math.max(.9, s * .07);
			ctx.beginPath();
			ctx.arc(cx, cy, r * .45, 0, Math.PI * 2);
			ctx.stroke();
			ctx.fillStyle = "#FFFFFF";
			ctx.beginPath();
			ctx.arc(cx, cy, r * .16, 0, Math.PI * 2);
			ctx.fill();
		}
		function drawPlus(ctx, s) {
			const grad = ctx.createLinearGradient(0, 0, s, s);
			grad.addColorStop(0, "#0EA5E9");
			grad.addColorStop(1, "#0D9488");
			ctx.strokeStyle = grad;
			ctx.lineWidth = s * .14;
			ctx.lineCap = "round";
			ctx.beginPath();
			ctx.moveTo(s * .5, s * .22);
			ctx.lineTo(s * .5, s * .78);
			ctx.moveTo(s * .22, s * .5);
			ctx.lineTo(s * .78, s * .5);
			ctx.stroke();
		}
		function drawClose(ctx, s) {
			ctx.strokeStyle = "#E11D48";
			ctx.lineWidth = s * .13;
			ctx.lineCap = "round";
			ctx.beginPath();
			ctx.moveTo(s * .26, s * .26);
			ctx.lineTo(s * .74, s * .74);
			ctx.moveTo(s * .74, s * .26);
			ctx.lineTo(s * .26, s * .74);
			ctx.stroke();
		}
		function drawEmptyBrowser(ctx, s) {
			const x = s * .08;
			const y = s * .14;
			const w = s * .84;
			const h = s * .72;
			const bodyGrad = ctx.createLinearGradient(x, y, x + w, y + h);
			bodyGrad.addColorStop(0, "#EFF6FF");
			bodyGrad.addColorStop(1, "#ECFEFF");
			roundRect(ctx, x, y, w, h, s * .12);
			ctx.fillStyle = bodyGrad;
			ctx.fill();
			const borderGrad = ctx.createLinearGradient(x, y, x + w, y + h);
			borderGrad.addColorStop(0, "#3B82F6");
			borderGrad.addColorStop(1, "#0D9488");
			ctx.strokeStyle = borderGrad;
			ctx.lineWidth = s * .045;
			ctx.stroke();
			ctx.save();
			roundRect(ctx, x, y, w, h, s * .12);
			ctx.clip();
			ctx.fillStyle = "rgba(59, 130, 246, 0.14)";
			ctx.fillRect(x, y, w, s * .19);
			ctx.restore();
			ctx.strokeStyle = "rgba(59, 130, 246, 0.28)";
			ctx.lineWidth = Math.max(.8, s * .025);
			ctx.beginPath();
			ctx.moveTo(x, y + s * .19);
			ctx.lineTo(x + w, y + s * .19);
			ctx.stroke();
			[
				"#FF5F57",
				"#FEBC2E",
				"#28C840"
			].forEach((color, i) => {
				ctx.beginPath();
				ctx.arc(x + s * (.11 + i * .095), y + s * .095, s * .032, 0, Math.PI * 2);
				ctx.fillStyle = color;
				ctx.fill();
			});
			const triGrad = ctx.createLinearGradient(s * .4, s * .42, s * .65, s * .72);
			triGrad.addColorStop(0, "#0EA5E9");
			triGrad.addColorStop(1, "#0D9488");
			ctx.beginPath();
			ctx.moveTo(s * .43, s * .45);
			ctx.lineTo(s * .64, s * .58);
			ctx.lineTo(s * .43, s * .71);
			ctx.closePath();
			ctx.fillStyle = triGrad;
			ctx.fill();
		}
		function drawCustomSize(ctx, s) {
			const grad = ctx.createLinearGradient(s * .1, s * .1, s * .9, s * .9);
			grad.addColorStop(0, "#EC4899");
			grad.addColorStop(1, "#8B5CF6");
			roundRect(ctx, s * .12, s * .16, s * .76, s * .68, s * .1);
			ctx.strokeStyle = grad;
			ctx.lineWidth = s * .08;
			ctx.stroke();
			ctx.fillStyle = "rgba(139, 92, 246, 0.18)";
			ctx.fill();
			ctx.strokeStyle = grad;
			ctx.lineWidth = s * .08;
			ctx.lineCap = "round";
			ctx.lineJoin = "round";
			ctx.beginPath();
			ctx.moveTo(s * .34, s * .66);
			ctx.lineTo(s * .66, s * .34);
			ctx.moveTo(s * .5, s * .34);
			ctx.lineTo(s * .66, s * .34);
			ctx.lineTo(s * .66, s * .5);
			ctx.moveTo(s * .5, s * .66);
			ctx.lineTo(s * .34, s * .66);
			ctx.lineTo(s * .34, s * .5);
			ctx.stroke();
		}
		const DRAWERS = {
			back: drawBack,
			forward: drawForward,
			reload: drawReload,
			enter: drawEnter,
			desktop: drawDesktop,
			tablet: drawTablet,
			mobile: drawMobile,
			custom: drawCustomSize,
			gear: drawGear,
			globe: drawGlobe,
			local: drawLocal,
			plus: drawPlus,
			close: drawClose,
			emptyBrowser: drawEmptyBrowser
		};
		function CanvasIcon({ name, size = 14, className = "" }) {
			const ref = (0, react.useRef)(null);
			(0, react.useEffect)(() => {
				const canvas = ref.current;
				if (!canvas) return;
				const draw = DRAWERS[name];
				if (!draw) return;
				const dpr = Math.max(2, typeof window !== "undefined" ? window.devicePixelRatio || 1 : 2);
				canvas.width = Math.round(size * dpr);
				canvas.height = Math.round(size * dpr);
				const ctx = canvas.getContext("2d");
				if (!ctx) return;
				ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
				ctx.clearRect(0, 0, size, size);
				draw(ctx, size);
			}, [name, size]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("canvas", {
				ref,
				width: size,
				height: size,
				className: className ? `abs-canvas-icon ${className}` : "abs-canvas-icon",
				style: {
					width: `${size}px`,
					height: `${size}px`
				},
				"aria-hidden": "true"
			});
		}
		//#endregion
		//#region src/client/BrowserToolbar.jsx
		/**
		* Compact header toolbar for the Local web sidebar using DSH UI primitives.
		* Keeps quick Viewport switching inline; the gear button jumps to `vt-agents -> Settings -> Local Browser`.
		*/
		const VIEWPORT_PRESETS = [
			{
				id: "desktop",
				width: 1280,
				height: 800
			},
			{
				id: "tablet",
				width: 768,
				height: 1024
			},
			{
				id: "mobile",
				width: 390,
				height: 844
			}
		];
		function BrowserToolbar({ t, opened, busy, controlsDisabled, sizeDisabled, dotState, address, setAddress, addressRef, editingRef, onSubmit, onPerform, viewport, presetId, popoverOpen, setPopoverOpen, popoverRef, triggerRef, widthDraft, setWidthDraft, heightDraft, setHeightDraft, viewportEditingRef, onSizeBlur, onChoosePreset, onSubmitSize, canOpenSettings, onOpenSettings }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "abs-header",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "abs-nav",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tooltip, {
								label: t("back"),
								side: "bottom",
								portal: true,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
									variant: "toolbar",
									size: "sm",
									className: "abs-tool",
									"aria-label": t("back"),
									disabled: controlsDisabled,
									onClick: () => {
										onPerform("back");
									},
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CanvasIcon, {
										name: "back",
										size: 14
									})
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tooltip, {
								label: t("forward"),
								side: "bottom",
								portal: true,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
									variant: "toolbar",
									size: "sm",
									className: "abs-tool",
									"aria-label": t("forward"),
									disabled: controlsDisabled,
									onClick: () => {
										onPerform("forward");
									},
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CanvasIcon, {
										name: "forward",
										size: 14
									})
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tooltip, {
								label: t("reload"),
								side: "bottom",
								portal: true,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
									variant: "toolbar",
									size: "sm",
									className: "abs-tool",
									"aria-label": t("reload"),
									disabled: !opened || busy,
									onClick: () => {
										onPerform("reload");
									},
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CanvasIcon, {
										name: "reload",
										size: 14
									})
								})
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
						className: "abs-url-form",
						onSubmit,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: `abs-dot abs-dot-${dotState}`,
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								ref: addressRef,
								className: "abs-address",
								value: address,
								"aria-label": t("address.label"),
								placeholder: t("address.placeholder"),
								spellCheck: false,
								autoCapitalize: "off",
								autoCorrect: "off",
								onFocus: () => {
									editingRef.current = true;
								},
								onBlur: () => {
									editingRef.current = false;
								},
								onChange: (event) => {
									editingRef.current = true;
									setAddress(event.target.value);
								}
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "abs-go-inline",
								title: t("go"),
								"aria-label": t("go"),
								disabled: busy || !address.trim(),
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CanvasIcon, {
									name: "enter",
									size: 13
								})
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tooltip, {
						label: `${t("size.preset")}: ${viewport.width}×${viewport.height}`,
						side: "bottom",
						portal: true,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							ref: triggerRef,
							type: "button",
							className: "abs-viewport-btn",
							title: `${t("size.preset")}: ${viewport.width}×${viewport.height}`,
							"aria-label": `${t("size.preset")}: ${viewport.width}×${viewport.height}`,
							"aria-haspopup": "dialog",
							"aria-expanded": popoverOpen,
							onClick: () => {
								setPopoverOpen((prev) => !prev);
							},
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CanvasIcon, {
								name: presetId === "tablet" ? "tablet" : presetId === "mobile" ? "mobile" : presetId === "custom" ? "custom" : "desktop",
								size: 15
							})
						})
					}),
					canOpenSettings && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tooltip, {
						label: t("settings.open"),
						side: "bottom",
						portal: true,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
							variant: "toolbar",
							size: "sm",
							className: "abs-tool",
							"aria-label": t("settings.open"),
							onClick: onOpenSettings,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CanvasIcon, {
								name: "gear",
								size: 14
							})
						})
					}),
					popoverOpen && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						ref: popoverRef,
						className: "abs-popover",
						role: "dialog",
						"aria-label": t("size.preset"),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "abs-segmented",
							role: "group",
							"aria-label": t("size.preset"),
							children: VIEWPORT_PRESETS.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "abs-seg-btn",
								title: `${t(`size.${item.id}`)} (${item.width}×${item.height})`,
								"aria-label": `${t(`size.${item.id}`)} (${item.width}×${item.height})`,
								"aria-pressed": presetId === item.id,
								disabled: sizeDisabled,
								onClick: () => {
									onChoosePreset(item);
								},
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(CanvasIcon, {
										name: item.id,
										size: 16
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "abs-seg-label",
										children: t(`size.${item.id}`)
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "abs-seg-dims",
										children: `${item.width}×${item.height}`
									})
								]
							}, item.id))
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
							className: "abs-size-form",
							onSubmit: onSubmitSize,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: "abs-size",
									type: "text",
									inputMode: "numeric",
									autoComplete: "off",
									spellCheck: false,
									value: widthDraft,
									"aria-label": t("size.width"),
									title: t("size.width"),
									disabled: sizeDisabled,
									onFocus: () => {
										viewportEditingRef.current = true;
									},
									onBlur: onSizeBlur,
									onChange: (event) => {
										viewportEditingRef.current = true;
										setWidthDraft(event.target.value);
									}
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "abs-times",
									"aria-hidden": "true",
									children: "×"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: "abs-size",
									type: "text",
									inputMode: "numeric",
									autoComplete: "off",
									spellCheck: false,
									value: heightDraft,
									"aria-label": t("size.height"),
									title: t("size.height"),
									disabled: sizeDisabled,
									onFocus: () => {
										viewportEditingRef.current = true;
									},
									onBlur: onSizeBlur,
									onChange: (event) => {
										viewportEditingRef.current = true;
										setHeightDraft(event.target.value);
									}
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
									variant: "primary",
									size: "sm",
									type: "submit",
									disabled: sizeDisabled,
									children: t("size.apply")
								})
							]
						})]
					})
				]
			});
		}
		//#endregion
		//#region src/client/BrowserPane.jsx
		/**
		* Live sidebar browser pane backed by agent-browser's WebSocket stream.
		* Reads defaults (theme, viewport, quickUrls, streamMaxFps) from Host `/config`
		* and updates live on `dsh:browser-config-updated`.
		*/
		const API$1 = "/agent-browser-sidebar/api";
		const CONFIG_API$1 = "/agent-browser-sidebar/config";
		const CONTROL = "/agent-browser-sidebar/control";
		const STREAM = "/agent-browser-sidebar/stream";
		const MAX_CONSOLE_ENTRIES = 100;
		const MIN_VIEWPORT = {
			width: 240,
			height: 240
		};
		const MAX_VIEWPORT = {
			width: 3840,
			height: 2400
		};
		const DEFAULT_QUICK_URLS = [
			"localhost:3000",
			"localhost:5173",
			"localhost:8080"
		];
		function isLocalUrl(rawUrl) {
			if (typeof rawUrl !== "string" || !rawUrl) return false;
			try {
				const host = new URL(rawUrl).hostname.toLowerCase();
				return host === "localhost" || host === "127.0.0.1" || host === "::1";
			} catch {
				return false;
			}
		}
		function faviconUrlOf(rawUrl) {
			if (typeof rawUrl !== "string" || !rawUrl) return "";
			try {
				const parsed = new URL(rawUrl);
				if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return "";
				if (isLocalUrl(rawUrl)) return "";
				return `${parsed.origin}/favicon.ico`;
			} catch {
				return "";
			}
		}
		function TabIcon({ url }) {
			const [failed, setFailed] = (0, react.useState)(false);
			const src = faviconUrlOf(url);
			(0, react.useEffect)(() => {
				setFailed(false);
			}, [src]);
			if (!src || failed) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: "abs-tab-icon",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CanvasIcon, {
					name: isLocalUrl(url) ? "local" : "globe",
					size: 13
				})
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: "abs-tab-icon",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
					src,
					alt: "",
					width: "13",
					height: "13",
					loading: "lazy",
					referrerPolicy: "no-referrer",
					onError: () => setFailed(true)
				})
			});
		}
		function shortSessionLabel(sid) {
			if (typeof sid !== "string" || !sid) return "";
			const cleaned = sid.replace(/^session[-_]/i, "");
			return cleaned.length > 8 ? cleaned.slice(-6) : cleaned;
		}
		function readInitialUrl(tab) {
			const url = tab?.params?.url;
			return typeof url === "string" ? url : "";
		}
		function parseViewportDraft(widthDraft, heightDraft) {
			if (!/^\d+$/.test(widthDraft.trim()) || !/^\d+$/.test(heightDraft.trim())) return void 0;
			const width = Number(widthDraft);
			const height = Number(heightDraft);
			if (width < MIN_VIEWPORT.width || width > MAX_VIEWPORT.width || height < MIN_VIEWPORT.height || height > MAX_VIEWPORT.height) return void 0;
			return {
				width,
				height
			};
		}
		function errorText(error) {
			return error instanceof Error ? error.message : String(error);
		}
		async function requestJson(url, options) {
			const response = await fetch(url, options);
			const payload = await response.json().catch(() => ({}));
			if (!response.ok) throw new Error(typeof payload?.error === "string" ? payload.error : `HTTP ${response.status}`);
			return payload;
		}
		function tabLabel(item, fallback) {
			const title = typeof item?.title === "string" ? item.title.trim() : "";
			if (title) return title;
			const raw = typeof item?.url === "string" ? item.url.trim() : "";
			if (!raw || raw === "about:blank") return fallback;
			try {
				const parsed = new URL(raw);
				return parsed.pathname && parsed.pathname !== "/" ? `${parsed.host}${parsed.pathname}` : parsed.host || raw;
			} catch {
				return raw;
			}
		}
		function apiUrl(sessionId, tabId) {
			const search = new URLSearchParams({
				session: sessionId,
				tab: tabId
			});
			return `${API$1}?${search}`;
		}
		function BrowserPane({ sessionId, t: translate, useTabInfo, canOpenSettings, onOpenSettings }) {
			const { tab } = useTabInfo();
			const tabId = tab.contentId;
			const t = translate || ((key) => EN[key] || key);
			const initialUrl = readInitialUrl(tab);
			const navigationRevision = tab.navigation?.revision;
			const [address, setAddress] = (0, react.useState)(initialUrl);
			const [opened, setOpened] = (0, react.useState)(false);
			const [busy, setBusy] = (0, react.useState)(false);
			const [sizing, setSizing] = (0, react.useState)(false);
			const [live, setLive] = (0, react.useState)(false);
			const [hasFrame, setHasFrame] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)(void 0);
			const [viewport, setViewport] = (0, react.useState)({
				width: 1280,
				height: 800
			});
			const [widthDraft, setWidthDraft] = (0, react.useState)("1280");
			const [heightDraft, setHeightDraft] = (0, react.useState)("800");
			const [popoverOpen, setPopoverOpen] = (0, react.useState)(false);
			const [theme, setTheme] = (0, react.useState)("auto");
			const [quickUrls, setQuickUrls] = (0, react.useState)(DEFAULT_QUICK_URLS);
			const [streamMaxFps, setStreamMaxFps] = (0, react.useState)(12);
			const [control, setControl] = (0, react.useState)({
				mode: "idle",
				action: null
			});
			const [consoleOpen, setConsoleOpen] = (0, react.useState)(false);
			const [consoleLogs, setConsoleLogs] = (0, react.useState)([]);
			const [tabs, setTabs] = (0, react.useState)([]);
			const [showAllTabs, setShowAllTabs] = (0, react.useState)(false);
			const wsRef = (0, react.useRef)(void 0);
			const maxFpsRef = (0, react.useRef)(12);
			const consoleIdRef = (0, react.useRef)(0);
			const canvasRef = (0, react.useRef)(void 0);
			const addressRef = (0, react.useRef)(void 0);
			const popoverRef = (0, react.useRef)(void 0);
			const triggerRef = (0, react.useRef)(void 0);
			const frameMetaRef = (0, react.useRef)(void 0);
			const openedRef = (0, react.useRef)(false);
			const mountedRef = (0, react.useRef)(false);
			const editingRef = (0, react.useRef)(false);
			const viewportEditingRef = (0, react.useRef)(false);
			const pendingViewportRef = (0, react.useRef)(void 0);
			const lastMoveRef = (0, react.useRef)(0);
			const reconnectRef = (0, react.useRef)(void 0);
			const reconnectAttemptsRef = (0, react.useRef)(0);
			(0, react.useEffect)(() => {
				maxFpsRef.current = streamMaxFps;
			}, [streamMaxFps]);
			const refreshTabs = (0, react.useCallback)(async () => {
				try {
					const payload = await requestJson(API$1, {
						method: "POST",
						headers: { "content-type": "application/json" },
						body: JSON.stringify({
							sessionId,
							tabId,
							action: "tab_list"
						})
					});
					if (Array.isArray(payload?.tabs)) setTabs(payload.tabs);
				} catch {}
			}, [sessionId, tabId]);
			const send = (0, react.useCallback)((message) => {
				const ws = wsRef.current;
				if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(message));
			}, []);
			const applyHostConfig = (0, react.useCallback)((cfg) => {
				if (!cfg || typeof cfg !== "object") return;
				if (typeof cfg.theme === "string") setTheme(cfg.theme);
				if (Array.isArray(cfg.quickUrls)) setQuickUrls(cfg.quickUrls);
				if (Number.isInteger(cfg.streamMaxFps) && cfg.streamMaxFps >= 1 && cfg.streamMaxFps <= 30) {
					setStreamMaxFps(cfg.streamMaxFps);
					maxFpsRef.current = cfg.streamMaxFps;
					send({
						type: "config",
						pacing: "ack",
						maxFps: cfg.streamMaxFps
					});
				}
				if (!openedRef.current && cfg.defaultViewport?.width && cfg.defaultViewport?.height) {
					setViewport({
						width: cfg.defaultViewport.width,
						height: cfg.defaultViewport.height
					});
					setWidthDraft(String(cfg.defaultViewport.width));
					setHeightDraft(String(cfg.defaultViewport.height));
				}
			}, [send]);
			(0, react.useEffect)(() => {
				const controller = new AbortController();
				requestJson(CONFIG_API$1, {
					cache: "no-store",
					signal: controller.signal
				}).then((cfg) => {
					if (!controller.signal.aborted) applyHostConfig(cfg);
				}).catch(() => {});
				const onUpdated = (event) => applyHostConfig(event?.detail);
				window.addEventListener("dsh:browser-config-updated", onUpdated);
				return () => {
					controller.abort();
					window.removeEventListener("dsh:browser-config-updated", onUpdated);
				};
			}, [applyHostConfig]);
			const syncViewport = (0, react.useCallback)((width, height) => {
				setViewport((prev) => prev.width === width && prev.height === height ? prev : {
					width,
					height
				});
				setWidthDraft((prev) => prev === String(width) ? prev : String(width));
				setHeightDraft((prev) => prev === String(height) ? prev : String(height));
			}, []);
			const closeSocket = (0, react.useCallback)(() => {
				clearTimeout(reconnectRef.current);
				reconnectRef.current = void 0;
				const ws = wsRef.current;
				wsRef.current = void 0;
				if (ws) {
					ws.onclose = void 0;
					ws.onmessage = void 0;
					ws.close();
				}
				setLive(false);
			}, []);
			const connect = (0, react.useCallback)(() => {
				if (!mountedRef.current || !openedRef.current) return;
				const existing = wsRef.current;
				if (existing && (existing.readyState === WebSocket.CONNECTING || existing.readyState === WebSocket.OPEN)) return;
				const url = new URL(STREAM, window.location.href);
				url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
				url.searchParams.set("session", sessionId);
				url.searchParams.set("tab", tabId);
				const ws = new WebSocket(url.href);
				wsRef.current = ws;
				ws.onopen = () => {
					if (wsRef.current !== ws) return;
					reconnectAttemptsRef.current = 0;
					ws.send(JSON.stringify({
						type: "config",
						pacing: "ack",
						maxFps: maxFpsRef.current
					}));
				};
				ws.onmessage = (event) => {
					if (wsRef.current !== ws) return;
					let message;
					try {
						message = JSON.parse(event.data);
					} catch {
						return;
					}
					if (message.type === "status") setLive(message.connected !== false);
					else if (message.type === "tabs") {
						const list = Array.isArray(message.tabs) ? message.tabs.filter((item) => item && typeof item.tabId === "string" && (!item.type || item.type === "page")) : [];
						setTabs((prev) => {
							const prevById = new Map(prev.map((p) => [p.tabId, p]));
							return list.map((item) => {
								const known = prevById.get(item.tabId);
								return {
									...item,
									sessionId: item.sessionId ?? known?.sessionId ?? null,
									isCurrentSession: item.isCurrentSession ?? known?.isCurrentSession ?? false
								};
							});
						});
						const active = list.find((item) => item.active);
						if (active && typeof active.url === "string" && !editingRef.current) setAddress(active.url);
						refreshTabs();
					} else if (message.type === "url") {
						if (typeof message.url === "string" && !editingRef.current) setAddress(message.url);
					} else if (message.type === "console") {
						const rawLevel = String(message.level || message.kind || "log").toLowerCase();
						const level = rawLevel === "err" ? "error" : rawLevel === "warning" ? "warn" : rawLevel;
						const text = typeof message.text === "string" ? message.text : Array.isArray(message.args) ? message.args.map((arg) => typeof arg === "string" ? arg : JSON.stringify(arg)).join(" ") : JSON.stringify(message.message ?? message.data ?? message);
						if (text) {
							consoleIdRef.current += 1;
							const entry = {
								id: consoleIdRef.current,
								level,
								text
							};
							setConsoleLogs((prev) => {
								const next = [...prev, entry];
								return next.length > MAX_CONSOLE_ENTRIES ? next.slice(next.length - MAX_CONSOLE_ENTRIES) : next;
							});
						}
					} else if (message.type === "frame") {
						const metadata = message.metadata;
						frameMetaRef.current = metadata;
						const width = metadata?.deviceWidth;
						const height = metadata?.deviceHeight;
						if (Number.isInteger(width) && width > 0 && Number.isInteger(height) && height > 0) {
							const pending = pendingViewportRef.current;
							if (pending) {
								if (pending.width === width && pending.height === height) {
									pendingViewportRef.current = void 0;
									syncViewport(width, height);
								}
							} else if (!viewportEditingRef.current) syncViewport(width, height);
						}
						const image = new Image();
						const finish = () => {
							if (wsRef.current === ws && ws.readyState === WebSocket.OPEN && typeof message.seq === "number") ws.send(JSON.stringify({
								type: "ack",
								seq: message.seq
							}));
						};
						image.onload = () => {
							const canvas = canvasRef.current;
							if (canvas && image.width > 0 && image.height > 0) {
								if (canvas.width !== image.width) canvas.width = image.width;
								if (canvas.height !== image.height) canvas.height = image.height;
								canvas.getContext("2d")?.drawImage(image, 0, 0);
								setHasFrame(true);
							}
							finish();
						};
						image.onerror = finish;
						image.src = `data:image/jpeg;base64,${message.data}`;
					}
				};
				ws.onclose = () => {
					if (wsRef.current !== ws) return;
					wsRef.current = void 0;
					setLive(false);
					if (!mountedRef.current || !openedRef.current) return;
					const attempts = reconnectAttemptsRef.current;
					if (attempts >= 3) {
						setError(t("stream.lost"));
						return;
					}
					reconnectAttemptsRef.current = attempts + 1;
					reconnectRef.current = setTimeout(connect, 800 * (attempts + 1));
				};
			}, [
				sessionId,
				tabId,
				t,
				syncViewport,
				refreshTabs
			]);
			const perform = (0, react.useCallback)(async (action, value) => {
				setError(void 0);
				if (action === "open") setBusy(true);
				if (action === "viewport") setSizing(true);
				try {
					const body = {
						sessionId,
						tabId,
						action
					};
					if (action === "open") body.url = value;
					if (action === "viewport") {
						body.width = value.width;
						body.height = value.height;
					}
					const payload = await requestJson(API$1, {
						method: "POST",
						headers: { "content-type": "application/json" },
						body: JSON.stringify(body)
					});
					openedRef.current = true;
					setOpened(true);
					if (action === "open" && typeof payload?.url === "string") setAddress(payload.url);
					if (Array.isArray(payload?.tabs)) setTabs(payload.tabs);
					if (action === "viewport" && payload) {
						const next = {
							width: payload.width,
							height: payload.height
						};
						pendingViewportRef.current = next;
						viewportEditingRef.current = false;
						syncViewport(next.width, next.height);
					}
					reconnectAttemptsRef.current = 0;
					connect();
				} catch (failure) {
					if (action === "viewport") viewportEditingRef.current = false;
					setError(errorText(failure));
				} finally {
					if (action === "open") setBusy(false);
					if (action === "viewport") setSizing(false);
				}
			}, [
				sessionId,
				tabId,
				connect,
				syncViewport
			]);
			(0, react.useEffect)(() => {
				mountedRef.current = true;
				if (initialUrl && !editingRef.current) setAddress(initialUrl);
				let cancelled = false;
				(async () => {
					try {
						const status = await requestJson(apiUrl(sessionId, tabId));
						if (cancelled) return;
						if (Array.isArray(status?.tabs)) setTabs(status.tabs);
						if (status?.opened) {
							openedRef.current = true;
							setOpened(true);
							await requestJson(API$1, {
								method: "POST",
								headers: { "content-type": "application/json" },
								body: JSON.stringify({
									sessionId,
									tabId,
									action: "activate"
								})
							}).then((activated) => {
								if (!cancelled && Array.isArray(activated?.tabs)) setTabs(activated.tabs);
							}).catch(() => {});
							if (!cancelled) connect();
						} else if (initialUrl) await perform("open", initialUrl);
					} catch (failure) {
						if (!cancelled) setError(errorText(failure) || t("error.generic"));
					}
				})();
				return () => {
					cancelled = true;
					mountedRef.current = false;
					closeSocket();
				};
			}, [
				sessionId,
				tabId,
				initialUrl,
				navigationRevision
			]);
			(0, react.useEffect)(() => {
				if (!popoverOpen) {
					viewportEditingRef.current = false;
					return;
				}
				const onPointerDown = (event) => {
					if (popoverRef.current?.contains(event.target) || triggerRef.current?.contains(event.target)) return;
					setPopoverOpen(false);
				};
				const onKeyDown = (event) => {
					if (event.key === "Escape") {
						event.preventDefault();
						setPopoverOpen(false);
						triggerRef.current?.focus();
					}
				};
				document.addEventListener("pointerdown", onPointerDown);
				document.addEventListener("keydown", onKeyDown);
				return () => {
					document.removeEventListener("pointerdown", onPointerDown);
					document.removeEventListener("keydown", onKeyDown);
				};
			}, [popoverOpen]);
			const point = (event) => {
				const canvas = canvasRef.current;
				return canvas ? pointerPosition(canvas.getBoundingClientRect(), frameMetaRef.current, event.clientX, event.clientY) : void 0;
			};
			const setControlMode = (0, react.useCallback)(async (mode) => {
				try {
					const payload = await requestJson(CONTROL, {
						method: "POST",
						headers: { "content-type": "application/json" },
						body: JSON.stringify({
							sessionId,
							mode
						})
					});
					setControl(payload && typeof payload.mode === "string" ? payload : {
						mode,
						action: null
					});
				} catch {}
			}, [sessionId]);
			(0, react.useEffect)(() => {
				if (!opened) {
					setControl({
						mode: "idle",
						action: null
					});
					setTabs([]);
					return;
				}
				let cancelled = false;
				const poll = async () => {
					try {
						const payload = await requestJson(`${CONTROL}?${new URLSearchParams({ session: sessionId })}`, { cache: "no-store" });
						if (!cancelled && payload && typeof payload.mode === "string") setControl((prev) => prev.mode === payload.mode && prev.action === (payload.action ?? null) ? prev : {
							mode: payload.mode,
							action: payload.action ?? null
						});
					} catch {}
				};
				poll();
				const timer = window.setInterval(() => {
					poll();
				}, 1e3);
				return () => {
					cancelled = true;
					window.clearInterval(timer);
				};
			}, [opened, sessionId]);
			const performTabAction = (0, react.useCallback)(async (action, extra = {}) => {
				setError(void 0);
				if (control.mode === "agent") setControlMode("user");
				try {
					const payload = await requestJson(API$1, {
						method: "POST",
						headers: { "content-type": "application/json" },
						body: JSON.stringify({
							sessionId,
							tabId,
							action,
							...extra
						})
					});
					if (Array.isArray(payload?.tabs)) {
						setTabs(payload.tabs);
						const hasOwnTabs = payload.tabs.some((item) => item.isCurrentSession);
						if (action === "tab_new") {
							openedRef.current = true;
							setOpened(true);
							connect();
						} else if (action === "tab_close" && !hasOwnTabs) {
							openedRef.current = false;
							setOpened(false);
							setHasFrame(false);
							closeSocket();
						}
						const active = payload.tabs.find((item) => item.active);
						if (active && typeof active.url === "string" && !editingRef.current) setAddress(active.url === "about:blank" ? "" : active.url);
					}
				} catch (failure) {
					setError(errorText(failure));
				}
			}, [
				sessionId,
				tabId,
				control.mode,
				setControlMode,
				connect,
				closeSocket
			]);
			(0, react.useEffect)(() => {
				const canvas = canvasRef.current;
				if (!canvas) return void 0;
				const onWheel = (event) => {
					event.preventDefault();
					const pos = point(event);
					if (pos) send(wheelMessage(pos, event));
				};
				canvas.addEventListener("wheel", onWheel, { passive: false });
				return () => canvas.removeEventListener("wheel", onWheel);
			}, [send]);
			const notice = !error && (busy || opened && !hasFrame) ? busy ? t("opening") : t("connecting") : void 0;
			const controlsDisabled = !opened || busy || sizing || !live;
			const sizeDisabled = !opened || busy || sizing;
			const presetId = VIEWPORT_PRESETS.find((item) => item.width === viewport.width && item.height === viewport.height)?.id ?? "custom";
			const errorCount = consoleLogs.filter((entry) => entry.level === "error").length;
			const dotState = control.mode === "agent" ? "agent" : control.mode === "user" ? "warn" : live && hasFrame ? "live" : busy || opened ? "warn" : "idle";
			const statusLeft = control.mode === "agent" ? `${t("control.agent")}${control.action ? `: ${control.action}` : ""}` : control.mode === "user" ? t("control.manual") : live && hasFrame ? t("status.live") : busy ? t("opening") : opened ? t("connecting") : t("status.idle");
			const sessionTabs = tabs.filter((item) => item.isCurrentSession);
			const otherTabCount = tabs.length - sessionTabs.length;
			const visibleTabs = showAllTabs || sessionTabs.length === 0 ? tabs : sessionTabs;
			const showTabBar = opened || tabs.length > 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "abs-root",
				"data-abs-theme": theme === "auto" ? void 0 : theme,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(BrowserToolbar, {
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
						onSubmit: (e) => {
							e.preventDefault();
							editingRef.current = false;
							perform("open", address);
						},
						onPerform: perform,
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
						onSizeBlur: (e) => {
							if (!e.relatedTarget?.classList?.contains("abs-size")) viewportEditingRef.current = false;
						},
						onChoosePreset: (p) => {
							viewportEditingRef.current = true;
							setWidthDraft(String(p.width));
							setHeightDraft(String(p.height));
							setPopoverOpen(false);
							perform("viewport", p);
						},
						onSubmitSize: (e) => {
							e.preventDefault();
							const size = parseViewportDraft(widthDraft, heightDraft);
							if (!size) {
								setError(t("size.invalid"));
								return;
							}
							viewportEditingRef.current = true;
							setPopoverOpen(false);
							perform("viewport", size);
						},
						canOpenSettings: Boolean(canOpenSettings?.()),
						onOpenSettings
					}),
					showTabBar && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "abs-tabs",
						role: "tablist",
						"aria-label": t("tabs.list"),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "abs-tabs-scroll",
							children: [visibleTabs.map((item) => {
								const label = tabLabel(item, t("tabs.untitled"));
								const foreign = item.sessionId && !item.isCurrentSession;
								const tip = [
									item.title,
									item.url,
									foreign ? `${t("tabs.otherSession")}: ${shortSessionLabel(item.sessionId)}` : ""
								].filter(Boolean).join(" — ") || item.tabId;
								return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: `abs-tab${item.active ? " abs-tab-active" : ""}${foreign ? " abs-tab-foreign" : ""}`,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										role: "tab",
										"aria-selected": Boolean(item.active),
										className: "abs-tab-btn",
										title: tip,
										onClick: () => {
											performTabAction("tab_switch", { targetTabId: item.tabId });
										},
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TabIcon, { url: item.url }),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "abs-tab-text",
												children: label
											}),
											foreign && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "abs-tab-session-badge",
												children: shortSessionLabel(item.sessionId)
											})
										]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "abs-tab-close",
										title: t("tabs.close"),
										"aria-label": `${t("tabs.close")}: ${label}`,
										onClick: () => {
											performTabAction("tab_close", { targetTabId: item.tabId });
										},
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CanvasIcon, {
											name: "close",
											size: 11
										})
									})]
								}, item.tabId);
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "abs-tab-new",
								title: t("tabs.new"),
								"aria-label": t("tabs.new"),
								onClick: () => {
									performTabAction("tab_new");
								},
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CanvasIcon, {
									name: "plus",
									size: 13
								})
							})]
						}), otherTabCount > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: `abs-tab-scope${showAllTabs ? " abs-tab-scope-active" : ""}`,
							title: t("tabs.sharedHint"),
							onClick: () => {
								setShowAllTabs((prev) => !prev);
							},
							children: showAllTabs ? `${t("tabs.scopeAll")} (${tabs.length})` : `${t("tabs.scopeSession")} (${sessionTabs.length}/${tabs.length})`
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "abs-viewport",
						children: [
							!opened && !busy && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "abs-empty",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "abs-empty-icon",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CanvasIcon, {
											name: "emptyBrowser",
											size: 44
										})
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "abs-empty-title",
										children: t("empty.title")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "abs-empty-sub",
										children: t("empty.subtitle")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "abs-chips",
										children: quickUrls.map((url) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "abs-chip",
											onClick: () => {
												editingRef.current = false;
												setAddress(url);
												perform("open", url);
											},
											children: url
										}, url))
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("canvas", {
								ref: canvasRef,
								className: "abs-canvas",
								style: hasFrame ? void 0 : { display: "none" },
								tabIndex: 0,
								role: "application",
								"aria-label": t("viewport.label"),
								"aria-keyshortcuts": "Escape",
								title: t("viewport.hint"),
								onMouseDown: (e) => {
									e.currentTarget.focus({ preventScroll: true });
									if (control.mode === "agent") setControlMode("user");
									const p = point(e);
									if (p) send(mouseMessage("mousePressed", p, e, Math.max(1, e.detail || 1)));
								},
								onMouseUp: (e) => {
									const p = point(e);
									if (p) send(mouseMessage("mouseReleased", p, e, 0));
								},
								onMouseMove: (e) => {
									const now = performance.now();
									if (now - lastMoveRef.current < 33) return;
									lastMoveRef.current = now;
									const p = point(e);
									if (p) send(mouseMessage("mouseMoved", p, e, 0));
								},
								onKeyDown: (e) => {
									e.preventDefault();
									if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === "v") {
										Promise.resolve().then(() => navigator.clipboard?.readText()).then((text) => {
											if (text) send(insertTextMessage(text));
										}).catch(() => {});
										return;
									}
									const msgs = keyboardMessages(e);
									send(msgs.down);
									if (e.key === "Escape") {
										send(msgs.up);
										e.currentTarget.blur();
										addressRef.current?.focus();
									}
								},
								onKeyUp: (e) => {
									e.preventDefault();
									send(keyboardMessages(e).up);
								},
								onContextMenu: (e) => {
									e.preventDefault();
								}
							}),
							notice && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "abs-notice",
								role: "status",
								children: notice
							})
						]
					}),
					error && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "abs-error",
						role: "alert",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "abs-error-text",
							children: error
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "abs-error-close",
							title: t("error.dismiss"),
							"aria-label": t("error.dismiss"),
							onClick: () => {
								setError(void 0);
							},
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CanvasIcon, {
								name: "close",
								size: 11
							})
						})]
					}),
					consoleOpen && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "abs-console",
						role: "region",
						"aria-label": t("console.toggle"),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "abs-console-head",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: `${t("console.toggle")} (${consoleLogs.length})` }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "abs-status-btn",
								onClick: () => {
									setConsoleLogs([]);
								},
								children: t("console.clear")
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "abs-console-list",
							children: consoleLogs.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "abs-console-empty",
								children: t("console.empty")
							}) : consoleLogs.map((entry) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: `abs-console-row abs-console-row-${entry.level}`,
								children: entry.text
							}, entry.id))
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "abs-status-bar",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "abs-status-group",
							title: live && hasFrame ? t("status.esc") : t("status.waiting"),
							children: statusLeft
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "abs-status-actions",
							children: [opened && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `abs-status-btn${control.mode === "user" ? " abs-status-btn-active" : ""}`,
								onClick: () => {
									setControlMode(control.mode === "user" ? "idle" : "user");
								},
								children: t(control.mode === "user" ? "control.handback" : "control.takeover")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "abs-status-btn",
								"aria-pressed": consoleOpen,
								onClick: () => {
									setConsoleOpen((prev) => !prev);
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("console.toggle") }), errorCount > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "abs-console-badge",
									children: errorCount
								})]
							})]
						})]
					})
				]
			});
		}
		//#endregion
		//#region src/client/BrowserSettings.jsx
		/**
		* Unified Local Browser Settings view rendered inside `vt-agents -> Settings`.
		* Uses `@deepseek-ai/dsh-client-ui-primitives/client`.
		*/
		const CONFIG_API = "/agent-browser-sidebar/config";
		function toFormState(cfg) {
			const vp = cfg?.defaultViewport || {
				preset: "desktop",
				width: 1280,
				height: 800
			};
			return {
				theme: cfg?.theme || "auto",
				preset: vp.preset || "desktop",
				width: String(vp.width || 1280),
				height: String(vp.height || 800),
				quickUrlsText: Array.isArray(cfg?.quickUrls) ? cfg.quickUrls.join("\n") : "localhost:3000\nlocalhost:5173\nlocalhost:8080",
				streamMaxFps: String(cfg?.streamMaxFps ?? 12),
				maxActSteps: String(cfg?.maxActSteps ?? 15)
			};
		}
		function BrowserSettings({ t }) {
			const [loading, setLoading] = (0, react.useState)(true);
			const [saving, setSaving] = (0, react.useState)(false);
			const [err, setErr] = (0, react.useState)("");
			const [savedNotice, setSavedNotice] = (0, react.useState)(false);
			const [profileRoot, setProfileRoot] = (0, react.useState)("");
			const [baseline, setBaseline] = (0, react.useState)(null);
			const [form, setForm] = (0, react.useState)(() => toFormState({}));
			const dirty = (0, react.useMemo)(() => baseline !== null && JSON.stringify(form) !== JSON.stringify(baseline), [form, baseline]);
			(0, react.useEffect)(() => {
				const controller = new AbortController();
				setLoading(true);
				setErr("");
				fetch(CONFIG_API, {
					cache: "no-store",
					signal: controller.signal
				}).then((res) => res.ok ? res.json() : Promise.reject(/* @__PURE__ */ new Error(`HTTP ${res.status}`))).then((cfg) => {
					if (controller.signal.aborted) return;
					const next = toFormState(cfg);
					setForm(next);
					setBaseline(next);
					setProfileRoot(cfg.profileRoot || "");
				}).catch((error) => {
					if (!controller.signal.aborted) setErr(error instanceof Error ? error.message : String(error));
				}).finally(() => {
					if (!controller.signal.aborted) setLoading(false);
				});
				return () => controller.abort();
			}, []);
			const selectPreset = (presetId) => {
				const found = VIEWPORT_PRESETS.find((p) => p.id === presetId);
				setForm((prev) => ({
					...prev,
					preset: presetId,
					...found ? {
						width: String(found.width),
						height: String(found.height)
					} : {}
				}));
				setSavedNotice(false);
			};
			const save = async (event) => {
				event.preventDefault();
				setSaving(true);
				setErr("");
				setSavedNotice(false);
				try {
					const res = await fetch(CONFIG_API, {
						method: "POST",
						headers: { "content-type": "application/json" },
						body: JSON.stringify({
							theme: form.theme,
							defaultViewport: {
								preset: form.preset,
								width: Number(form.width),
								height: Number(form.height)
							},
							quickUrls: form.quickUrlsText,
							streamMaxFps: Number(form.streamMaxFps),
							maxActSteps: Number(form.maxActSteps)
						})
					});
					const payload = await res.json().catch(() => ({}));
					if (!res.ok) throw new Error(payload?.error || `HTTP ${res.status}`);
					const next = toFormState(payload);
					setForm(next);
					setBaseline(next);
					setProfileRoot(payload.profileRoot || profileRoot);
					setSavedNotice(true);
					window.dispatchEvent(new CustomEvent("dsh:browser-config-updated", { detail: payload }));
				} catch (error) {
					setErr(error instanceof Error ? error.message : String(error));
				} finally {
					setSaving(false);
				}
			};
			if (loading) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: "abs-hint",
				children: t("settings.loading")
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
				className: "abs-settings",
				onSubmit: save,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "abs-hint",
						children: t("settings.intro")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: "abs-card",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								className: "abs-card-title",
								children: t("settings.appearanceCard")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "abs-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "abs-label",
									children: t("theme.label")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.SegmentedControl, {
									id: "abs-theme",
									label: t("theme.label"),
									disabled: saving,
									value: form.theme,
									options: [
										{
											value: "auto",
											label: t("theme.auto")
										},
										{
											value: "graphite",
											label: t("theme.graphite")
										},
										{
											value: "paper",
											label: t("theme.paper")
										}
									],
									onChange: (next) => {
										setForm({
											...form,
											theme: next
										});
										setSavedNotice(false);
									}
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "abs-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "abs-label",
									children: t("size.preset")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.SegmentedControl, {
									id: "abs-viewport-preset",
									label: t("size.preset"),
									disabled: saving,
									value: form.preset,
									options: [
										{
											value: "desktop",
											label: t("size.desktop")
										},
										{
											value: "tablet",
											label: t("size.tablet")
										},
										{
											value: "mobile",
											label: t("size.mobile")
										},
										{
											value: "custom",
											label: t("size.custom")
										}
									],
									onChange: selectPreset
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "abs-row-2col",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "abs-field",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
										className: "abs-label",
										htmlFor: "abs-vp-w",
										children: t("size.width")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
										id: "abs-vp-w",
										type: "number",
										min: 240,
										max: 3840,
										disabled: saving,
										value: form.width,
										onChange: (e) => {
											setForm({
												...form,
												preset: "custom",
												width: e.target.value
											});
											setSavedNotice(false);
										}
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "abs-field",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
										className: "abs-label",
										htmlFor: "abs-vp-h",
										children: t("size.height")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
										id: "abs-vp-h",
										type: "number",
										min: 240,
										max: 2400,
										disabled: saving,
										value: form.height,
										onChange: (e) => {
											setForm({
												...form,
												preset: "custom",
												height: e.target.value
											});
											setSavedNotice(false);
										}
									})]
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "abs-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
									className: "abs-label",
									htmlFor: "abs-quick-urls",
									children: t("settings.quickUrls")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
									id: "abs-quick-urls",
									className: "abs-textarea",
									rows: 3,
									disabled: saving,
									value: form.quickUrlsText,
									onChange: (e) => {
										setForm({
											...form,
											quickUrlsText: e.target.value
										});
										setSavedNotice(false);
									}
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: "abs-card",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								className: "abs-card-title",
								children: t("settings.runtimeCard")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "abs-row-2col",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "abs-field",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
										className: "abs-label",
										htmlFor: "abs-fps",
										children: t("settings.streamMaxFps")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
										id: "abs-fps",
										type: "number",
										min: 1,
										max: 30,
										disabled: saving,
										value: form.streamMaxFps,
										onChange: (e) => {
											setForm({
												...form,
												streamMaxFps: e.target.value
											});
											setSavedNotice(false);
										}
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "abs-field",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
										className: "abs-label",
										htmlFor: "abs-max-steps",
										children: t("settings.maxActSteps")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
										id: "abs-max-steps",
										type: "number",
										min: 1,
										max: 50,
										disabled: saving,
										value: form.maxActSteps,
										onChange: (e) => {
											setForm({
												...form,
												maxActSteps: e.target.value
											});
											setSavedNotice(false);
										}
									})]
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "abs-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
									className: "abs-label",
									htmlFor: "abs-profile-root",
									children: t("settings.profileRoot")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
									id: "abs-profile-root",
									value: profileRoot,
									readOnly: true
								})]
							})
						]
					}),
					err && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "abs-settings-err",
						role: "alert",
						children: err
					}),
					(dirty || saving || savedNotice) && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "abs-save-bar",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "abs-hint",
							children: saving ? t("settings.saving") : dirty ? t("settings.unsaved") : t("settings.saved")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "abs-save-actions",
							children: [dirty && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
								variant: "ghost",
								size: "sm",
								type: "button",
								disabled: saving,
								onClick: () => {
									if (baseline) setForm(baseline);
									setErr("");
								},
								children: t("settings.discard")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
								variant: "primary",
								size: "sm",
								type: "submit",
								disabled: saving || !dirty,
								children: saving ? t("settings.saving") : t("settings.save")
							})]
						})]
					})
				]
			});
		}
		//#endregion
		//#region src/client/index.jsx
		/**
		* Browser entry for `@local/dsh-agent-browser-sidebar`.
		* Registers the right-sidebar Local web tab, pending URL poller, and the
		* `Local Browser` Settings section inside `vt-agents -> Settings`.
		*/
		const PACKAGE_ID = "@local/dsh-agent-browser-sidebar";
		const KIND = "agent-browser";
		const API = "/agent-browser-sidebar/api";
		const PENDING = "/agent-browser-sidebar/pending";
		const CONTENT_ID = "sidebar://agent-browser";
		const inject = [
			"slots",
			"locale",
			"sidebarRight",
			"sidebarRightTabs"
		];
		function ensureStyle() {
			if (typeof document === "undefined") return;
			const existing = document.getElementById("abs-style");
			if (existing) {
				existing.textContent = styles_default;
				return;
			}
			const style = document.createElement("style");
			style.id = "abs-style";
			style.textContent = styles_default;
			document.head.appendChild(style);
		}
		function getRegistry(ctx) {
			return (typeof ctx.get === "function" ? ctx.get("vtAgentsSettings") : ctx.vtAgentsSettings) || globalThis.__vtAgentsSettings__;
		}
		function GuideIcon(props) {
			const size = typeof props?.size === "number" ? props.size : 16;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CanvasIcon, {
				name: "globe",
				size
			});
		}
		function apply(ctx) {
			ensureStyle();
			const t = ctx.locale.bind(NAMESPACE);
			ctx.effect(() => ctx.locale.register(NAMESPACE, {
				en: EN,
				vi: VI
			}), "agent-browser-sidebar: copy");
			ctx.effect(() => ctx.sidebarRightTabs.register({
				id: PACKAGE_ID,
				kind: KIND,
				multiple: false,
				title: () => t("type.label"),
				guide: [{
					id: "new",
					order: 35,
					title: () => t("guide.title"),
					description: () => t("guide.description"),
					icon: GuideIcon
				}]
			}), "agent-browser-sidebar: type");
			ctx.effect(() => ctx.sidebarRight.registerCloseHandler(KIND, (sessionId, tab) => {
				fetch(API, {
					method: "POST",
					headers: { "content-type": "application/json" },
					body: JSON.stringify({
						sessionId,
						tabId: tab.contentId,
						action: "close"
					}),
					keepalive: true
				}).catch(() => {});
			}), "agent-browser-sidebar: close");
			const Pane = (props) => {
				const tabId = props.useTabInfo?.()?.tab?.contentId || "";
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BrowserPane, {
					...props,
					canOpenSettings: () => Boolean(getRegistry(ctx)),
					onOpenSettings: () => {
						getRegistry(ctx)?.open("browser");
					}
				}, `${props.sessionId}:${tabId}`);
			};
			ctx.effect(() => ctx.slots.inject("sidebar.right.pane.tab", () => ctx.slots.register({
				name: "sidebar.right.pane.tab",
				key: PACKAGE_ID,
				locale: NAMESPACE
			}, Pane)), "agent-browser-sidebar: body");
			const TabTitle = ({ t: translate }) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: "abs-sidebar-title",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(CanvasIcon, {
					name: "emptyBrowser",
					size: 14
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "abs-sidebar-title-text",
					children: (translate || t)("type.label")
				})]
			});
			ctx.effect(() => ctx.slots.inject("sidebar.right.pane.tab.title", () => ctx.slots.register({
				name: "sidebar.right.pane.tab.title",
				key: PACKAGE_ID,
				locale: NAMESPACE
			}, TabTitle)), "agent-browser-sidebar: title");
			const registerIntoRegistry = (registry) => registry.register({
				id: "browser",
				label: () => t("panel.label"),
				order: 20,
				render: () => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BrowserSettings, { t })
			});
			if (typeof ctx.inject === "function") ctx.inject(["vtAgentsSettings"], (scope) => {
				scope.effect(() => registerIntoRegistry(scope.vtAgentsSettings), "agent-browser-sidebar: vt-agents settings");
			});
			else if (globalThis.__vtAgentsSettings__) ctx.effect(() => registerIntoRegistry(globalThis.__vtAgentsSettings__), "agent-browser-sidebar: vt-agents settings");
			ctx.effect(() => {
				let disposed = false;
				let busy = false;
				const checked = /* @__PURE__ */ new Set();
				const tick = async () => {
					if (disposed || busy) return;
					const sessionId = ctx.sidebarRight.mounted.getSnapshot();
					if (!sessionId) return;
					busy = true;
					try {
						const response = await fetch(`${PENDING}?${new URLSearchParams({ session: sessionId })}`, { cache: "no-store" });
						if (!response.ok) return;
						const payload = await response.json();
						if (disposed) return;
						if (typeof payload?.url === "string") {
							if (ctx.sidebarRight.mounted.getSnapshot() !== sessionId) return;
							ctx.sidebarRight.openTab(KIND, {
								params: { url: payload.url },
								revealIfOpened: true
							});
							await fetch(PENDING, {
								method: "POST",
								headers: { "content-type": "application/json" },
								body: JSON.stringify({ sessionId })
							});
							return;
						}
						if (checked.has(sessionId)) return;
						const statusResponse = await fetch(`${API}?${new URLSearchParams({
							session: sessionId,
							tab: CONTENT_ID
						})}`, { cache: "no-store" });
						if (!statusResponse.ok || disposed) return;
						if (!(await statusResponse.json())?.opened) {
							checked.add(sessionId);
							return;
						}
						if (ctx.sidebarRight.mounted.getSnapshot() !== sessionId) return;
						if (ctx.sidebarRight.openTabs.getSnapshot().some((tab) => tab.sessionId === sessionId && tab.kind === KIND)) {
							checked.add(sessionId);
							return;
						}
						ctx.sidebarRight.openTab(KIND, { revealIfOpened: true });
						checked.add(sessionId);
					} catch {} finally {
						busy = false;
					}
				};
				const timer = window.setInterval(() => {
					tick();
				}, 1e3);
				const unsubscribe = ctx.sidebarRight.mounted.subscribe(() => {
					tick();
				});
				tick();
				return () => {
					disposed = true;
					window.clearInterval(timer);
					unsubscribe();
				};
			}, "agent-browser-sidebar: tool opens");
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
