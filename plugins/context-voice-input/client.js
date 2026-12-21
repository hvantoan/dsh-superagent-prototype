window.__ModuleLoader__.load({
	id: "@local/dsh-context-voice-input",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let _deepseek_ai_dsh_client_ui_primitives_client = require("@deepseek-ai/dsh-client-ui-primitives/client");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region src/client/styles.css?raw
		var styles_default = ".cvi-root {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font: var(--dsw-font-xxs-12, 12px/1.3 system-ui, sans-serif);\n  color: var(--dsw-alias-label-primary, inherit);\n}\n.cvi-mic-icon {\n  box-sizing: border-box;\n  display: grid;\n  place-items: center;\n  flex: none;\n  width: 32px;\n  height: 32px;\n  padding: 0;\n  border: 0;\n  border-radius: 999px;\n  corner-shape: round;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary, inherit);\n  cursor: pointer;\n  transition: background-color 140ms ease, color 140ms ease;\n}\n.cvi-mic-icon:hover:not(:disabled) {\n  background: var(--dsw-alias-interactive-bg-hover, rgba(171, 178, 191, 0.08));\n  color: var(--dsw-alias-label-primary, inherit);\n}\n.cvi-mic-icon:active:not(:disabled) {\n  background: var(--dsw-alias-interactive-bg-active, rgba(171, 178, 191, 0.14));\n}\n.cvi-mic-icon:disabled {\n  opacity: 0.4;\n  cursor: default;\n}\n.cvi-mic-icon:focus-visible {\n  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary, #528bff));\n  outline-offset: 2px;\n}\n.cvi-mic-icon[data-cvi-recording=\"true\"] {\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #e06c75) 16%, transparent);\n  color: var(--dsw-alias-state-error-primary, #e06c75);\n}\n.cvi-mic-icon[data-cvi-recording=\"true\"]:hover:not(:disabled) {\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #e06c75) 24%, transparent);\n  color: var(--dsw-alias-state-error-primary, #e06c75);\n}\n.cvi-sr-only {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border: 0;\n}\n/* Mobile-first Voice Dock (`conversation.input.dock`, order 30, below todo/queue) */\n.cvi-dock {\n  box-sizing: border-box;\n  flex: none;\n  overflow: hidden;\n  margin: 0 auto;\n  width: calc(\n    100% -\n    var(--dsh-composer-side-clearance, 16px) * 2 -\n    var(--dsh-composer-dock-inset, 4px) * 4\n  );\n  max-width: calc(\n    var(--dsh-composer-card-max-width, 768px) -\n    var(--dsh-composer-dock-inset, 4px) * 4\n  );\n  border: 0;\n  --dsw-elevation-stroke-color: var(--dsw-alias-border-l1, rgba(128, 128, 128, 0.25));\n  border-radius: var(--dsw-radius-lg, 14px);\n  background: var(--dsw-specific-menu, var(--dsw-alias-bg-layer-1, rgba(30, 34, 42, 0.94)));\n  backdrop-filter: var(--dsw-menu-backdrop-filter, blur(12px));\n  box-shadow: var(--dsw-elevation-panel, 0 8px 24px rgba(0, 0, 0, 0.24));\n  color: var(--dsw-alias-label-primary, inherit);\n  font: var(--dsw-font-xs-13, 13px/1.4 system-ui, sans-serif);\n}\n.cvi-dock-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 8px 10px;\n  min-height: 44px;\n  box-sizing: border-box;\n}\n.cvi-dock-recording {\n  gap: 8px;\n}\n.cvi-dock-icon-btn {\n  box-sizing: border-box;\n  display: inline-grid;\n  place-items: center;\n  flex: none;\n  width: 36px;\n  height: 36px;\n  padding: 0;\n  border: 0;\n  border-radius: 999px;\n  corner-shape: round;\n  background: var(--dsw-alias-interactive-bg-hover, rgba(171, 178, 191, 0.08));\n  color: var(--dsw-alias-label-secondary, inherit);\n  cursor: pointer;\n  transition: background-color 140ms ease, color 140ms ease;\n}\n.cvi-dock-icon-btn:hover:not(:disabled) {\n  background: var(--dsw-alias-interactive-bg-active, rgba(171, 178, 191, 0.16));\n  color: var(--dsw-alias-label-primary, inherit);\n}\n.cvi-dock-icon-btn:focus-visible,\n.cvi-dock-stop-btn:focus-visible {\n  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary, #528bff));\n  outline-offset: 2px;\n}\n.cvi-dock-icon-btn-sm {\n  width: 32px;\n  height: 32px;\n  background: transparent;\n}\n.cvi-dock-meter {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 1 1 auto;\n  min-width: 0;\n}\n.cvi-rec-dot {\n  flex: none;\n  width: 8px;\n  height: 8px;\n  border-radius: 999px;\n  background: var(--dsw-alias-state-error-primary, #e06c75);\n  animation: cvi-pulse 1.2s ease-in-out infinite;\n}\n@keyframes cvi-pulse {\n  0%, 100% { opacity: 1; transform: scale(1); }\n  50% { opacity: 0.45; transform: scale(0.85); }\n}\n@media (prefers-reduced-motion: reduce) {\n  .cvi-rec-dot {\n    animation: none;\n  }\n}\n.cvi-dock-timer {\n  flex: none;\n  min-width: 40px;\n  font-variant-numeric: tabular-nums;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--dsw-alias-label-primary, inherit);\n}\n.cvi-dock-wave {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 2px;\n  flex: 1 1 auto;\n  min-width: 48px;\n  height: 24px;\n  overflow: hidden;\n}\n.cvi-dock-wave-bar {\n  flex: 0 0 3px;\n  border-radius: 2px;\n  background: var(--dsw-alias-state-business-primary, #4f7cff);\n  transition: height 75ms linear;\n}\n.cvi-dock-stop-btn {\n  box-sizing: border-box;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  flex: none;\n  min-height: 36px;\n  padding: 0 14px;\n  border: 0;\n  border-radius: 999px;\n  corner-shape: round;\n  background: var(--dsw-alias-state-error-primary, #e06c75);\n  color: #fff;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: filter 140ms ease, transform 80ms ease;\n}\n.cvi-dock-stop-btn:hover:not(:disabled) {\n  filter: brightness(1.08);\n}\n.cvi-dock-stop-btn:active:not(:disabled) {\n  transform: scale(0.98);\n}\n.cvi-dock-status {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 1 1 auto;\n  min-width: 0;\n  font-size: 13px;\n  line-height: 1.4;\n  color: var(--dsw-alias-label-secondary, inherit);\n  overflow-wrap: anywhere;\n}\n.cvi-dock-feedback {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 10px 12px;\n}\n.cvi-dock-feedback-text {\n  font-size: 13px;\n  line-height: 1.4;\n  color: var(--dsw-alias-label-primary, inherit);\n  overflow-wrap: anywhere;\n}\n.cvi-dock-feedback-actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.cvi-dock-revert {\n  justify-content: space-between;\n  padding: 6px 10px 6px 12px;\n}\n.cvi-dock-revert-label {\n  flex: 1 1 auto;\n  min-width: 0;\n  font-size: 13px;\n  color: var(--dsw-alias-label-secondary, inherit);\n}\n.cvi-dock-revert-actions {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  flex: none;\n}\n.cvi-dock-action-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 34px;\n}\n@media (pointer: coarse) {\n  .cvi-mic-icon {\n    width: 40px;\n    height: 40px;\n  }\n  .cvi-dock-row {\n    min-height: 56px;\n    padding: 8px 10px;\n  }\n  .cvi-dock-icon-btn,\n  .cvi-dock-icon-btn-sm {\n    width: 44px;\n    height: 44px;\n  }\n  .cvi-dock-stop-btn {\n    min-height: 44px;\n    padding: 0 16px;\n  }\n  .cvi-dock-action-btn {\n    min-height: 44px;\n    padding-inline: 14px;\n  }\n}\n@media (max-width: 480px) {\n  .cvi-dock-feedback-actions > .cvi-dock-action-btn {\n    flex: 1 1 120px;\n    justify-content: center;\n  }\n}\n.cvi-settings {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  max-width: 720px;\n}\n.cvi-card {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 16px;\n  border-radius: 14px;\n  border: 0.5px solid var(--dsw-alias-border-l3, rgba(128, 128, 128, 0.25));\n  background: var(--dsw-alias-bg-layer-1, transparent);\n}\n.cvi-card-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.cvi-card-title {\n  margin: 0;\n  font-size: 14px;\n  line-height: 20px;\n  font-weight: 600;\n  color: var(--dsw-alias-label-primary, inherit);\n}\n.cvi-field {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n}\n.cvi-label {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--dsw-alias-label-secondary, inherit);\n}\n.cvi-hint {\n  margin: 0;\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-tertiary, inherit);\n}\n.cvi-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.cvi-row-grow {\n  flex: 1 1 220px;\n  min-width: 0;\n}\n.cvi-switch-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 4px 0;\n}\n.cvi-select,\n.cvi-textarea {\n  width: 100%;\n  box-sizing: border-box;\n  padding: 7px 10px;\n  border-radius: 8px;\n  border: 0.5px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.3));\n  background: var(--dsw-alias-bg-base, transparent);\n  color: var(--dsw-alias-label-primary, inherit);\n  font: inherit;\n  font-size: 13px;\n}\n.cvi-select:focus-visible,\n.cvi-textarea:focus-visible {\n  outline: 2px solid var(--dsw-alias-brand-primary, #4f7cff);\n  outline-offset: -1px;\n}\n.cvi-save-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 10px 14px;\n  border-radius: 12px;\n  border: 0.5px solid var(--dsw-alias-border-l3, rgba(128, 128, 128, 0.25));\n  background: var(--dsw-alias-bg-layer-1, transparent);\n}\n.cvi-error {\n  margin: 0;\n  font-size: 12px;\n  color: var(--dsw-alias-state-error-primary, #e06c75);\n}\n\n.cvi-models-status {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 10px 12px;\n  border-radius: 10px;\n  border: 0.5px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.3));\n  background: var(--dsw-alias-bg-layer-1, rgba(128, 128, 128, 0.08));\n  color: var(--dsw-alias-label-secondary, inherit);\n  font-size: 12px;\n  line-height: 18px;\n}\n.cvi-status-ok {\n  border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary, #38c172) 35%, transparent);\n  color: var(--dsw-alias-state-success-primary, #38c172);\n}\n.cvi-status-warn {\n  border-color: color-mix(in srgb, var(--dsw-alias-state-warning-primary, #f59e0b) 40%, transparent);\n  color: var(--dsw-alias-state-warning-primary, #f59e0b);\n}\n.cvi-status-loading {\n  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary, #4f7cff) 35%, transparent);\n  color: var(--dsw-alias-brand-primary, #4f7cff);\n}\n.cvi-combo-field {\n  position: relative;\n}\n.cvi-combo-head {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 8px;\n}\n.cvi-combo-meta {\n  font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\n  font-size: 11px;\n  color: var(--dsw-alias-label-tertiary, inherit);\n}\n.cvi-combo-box {\n  position: relative;\n  display: flex;\n  align-items: center;\n  border-radius: 8px;\n  border: 0.5px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.35));\n  background: var(--dsw-alias-bg-base, transparent);\n}\n.cvi-combo-box:focus-within,\n.cvi-combo-box[data-open=\"true\"] {\n  border-color: var(--dsw-alias-brand-primary, #4f7cff);\n}\n.cvi-combo-input {\n  width: 100%;\n  box-sizing: border-box;\n  border: 0;\n  background: transparent;\n  color: var(--dsw-alias-label-primary, inherit);\n  font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\n  font-size: 12px;\n  line-height: 18px;\n  padding: 8px 34px 8px 10px;\n  outline: none;\n}\n.cvi-combo-input::placeholder {\n  color: var(--dsw-alias-label-tertiary, inherit);\n}\n.cvi-combo-chevron {\n  position: absolute;\n  right: 2px;\n  top: 2px;\n  bottom: 2px;\n  width: 28px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary, inherit);\n  cursor: pointer;\n}\n.cvi-combo-chevron:hover {\n  background: var(--dsw-alias-bg-layer-1, rgba(128, 128, 128, 0.12));\n  color: var(--dsw-alias-label-primary, inherit);\n}\n.cvi-combo-chevron:disabled {\n  cursor: default;\n  opacity: 0.5;\n}\n.cvi-combo-chevron svg {\n  transition: transform 120ms ease;\n}\n.cvi-combo-box[data-open=\"true\"] .cvi-combo-chevron svg {\n  transform: rotate(180deg);\n}\n.cvi-combo-pop {\n  position: absolute;\n  top: calc(100% + 5px);\n  left: 0;\n  right: 0;\n  z-index: 30;\n  max-height: 290px;\n  overflow-y: auto;\n  padding: 6px;\n  border-radius: 10px;\n  border: 0.5px solid var(--dsw-alias-border-l3, rgba(128, 128, 128, 0.35));\n  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-base, #161a22));\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.32), 0 2px 6px rgba(0, 0, 0, 0.18);\n}\n.cvi-combo-group-label {\n  display: flex;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 8px 8px 4px;\n  font-size: 10.5px;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n  color: var(--dsw-alias-label-tertiary, inherit);\n}\n.cvi-combo-opt {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 7px 9px;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dsw-alias-label-primary, inherit);\n  text-align: left;\n  cursor: pointer;\n  font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\n  font-size: 12px;\n}\n.cvi-combo-opt:hover,\n.cvi-combo-opt[data-active=\"true\"] {\n  background: var(--dsw-alias-bg-layer-1, rgba(128, 128, 128, 0.14));\n  color: var(--dsw-alias-brand-primary, #4f7cff);\n}\n.cvi-combo-opt[aria-selected=\"true\"] {\n  font-weight: 600;\n}\n.cvi-combo-opt-id {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.cvi-combo-opt-tags {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  flex-shrink: 0;\n}\n.cvi-pill-mini {\n  padding: 1px 6px;\n  border-radius: 999px;\n  border: 0.5px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.3));\n  background: var(--dsw-alias-bg-layer-1, rgba(128, 128, 128, 0.12));\n  color: var(--dsw-alias-label-secondary, inherit);\n  font-family: var(--dsw-font-sans, inherit);\n  font-size: 10px;\n  font-weight: 600;\n}\n.cvi-pill-audio {\n  border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary, #38c172) 35%, transparent);\n  color: var(--dsw-alias-state-success-primary, #38c172);\n}\n.cvi-pill-dsh {\n  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary, #4f7cff) 35%, transparent);\n  color: var(--dsw-alias-brand-primary, #4f7cff);\n}\n.cvi-combo-note {\n  margin-top: 4px;\n  padding: 7px 9px;\n  border-top: 1px dashed var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.3));\n  color: var(--dsw-alias-label-tertiary, inherit);\n  font-size: 11.5px;\n}\n.cvi-combo-note-empty {\n  margin-top: 0;\n  border-top: 0;\n}\n.cvi-combo-hint {\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-tertiary, inherit);\n}\n.cvi-custom-hint {\n  color: var(--dsw-alias-brand-primary, #4f7cff);\n}\n";
		//#endregion
		//#region src/client/locales.js
		const NAMESPACE = "contextVoiceInput";
		const EN = {
			"panel.label": "Voice Input",
			"dock.label": "Voice input controls",
			"mic.label": "Dictate with context (Alt+Space)",
			"mic.label.recording": "Stop recording (Alt+Space)",
			"mic.stop": "Stop recording",
			"mic.stopShort": "Stop",
			"mic.cancel": "Cancel recording",
			"mic.retry": "Record again",
			"mic.dismiss": "Close",
			"mic.settings": "Open Voice settings in vt-agents",
			"status.requesting": "Allow mic…",
			"status.recording": "Listening…",
			"status.transcribing": "Transcribing…",
			"status.refining": "Refining with context…",
			"status.empty": "No speech detected",
			"status.conflict": "Draft changed while transcribing",
			"status.insert": "Insert",
			"revert.fixed": "Fixed",
			"revert.raw": "Use raw",
			"revert.restore": "Use fixed",
			"error.unavailable": "Microphone requires HTTPS or localhost",
			"error.permission": "Microphone permission denied",
			"error.deviceMissing": "No microphone found",
			"error.interrupted": "Microphone disconnected",
			"error.empty": "Recording is empty",
			"error.cancelled": "Cancelled",
			"error.generic": "Voice input failed",
			"settings.intro": "Configure speech-to-text routing and context-aware cleanup using DSH providers or a custom OpenAI-compatible proxy.",
			"settings.sttCard": "Stage 1 · Speech-to-Text Proxy",
			"settings.source": "STT Source",
			"settings.source.dsh": "DSH Provider",
			"settings.source.custom": "Custom Proxy",
			"settings.dshProvider": "DSH llm-pi-ai provider",
			"settings.dshProvider.empty": "No DSH providers with baseURL found. Switch to Custom Proxy or configure one in DSH Models.",
			"settings.dshProvider.placeholder": "Select a provider…",
			"settings.baseUrl": "Proxy Base URL",
			"settings.sttMode": "STT Transport",
			"settings.mode.auto": "Auto",
			"settings.mode.transcriptions": "/transcriptions",
			"settings.mode.chatAudio": "Chat Audio",
			"settings.sttModel": "STT Model",
			"settings.refreshModels": "Refresh",
			"settings.chatAudioModel": "Chat-audio fallback model",
			"settings.language": "Spoken language",
			"settings.apiKey.present": "Key ready",
			"settings.apiKey.missing": "No key found",
			"settings.apiKey.restricted": "Host key withheld (different origin)",
			"settings.apiKey.source.credentials-record": "DSH Credentials",
			"settings.apiKey.source.credentials-ref": "DSH Credential Ref",
			"settings.apiKey.source.env": "Provider Env",
			"settings.apiKey.source.host-env": "Host Env",
			"settings.apiKey.source.provider-missing": "Provider missing",
			"settings.fixerCard": "Stage 2 · Context Fixer & Glossary",
			"settings.fixerModel": "Fixer model (ctx.llm)",
			"settings.combo.open": "Open model list",
			"settings.combo.group.stt": "STT Models (/models/stt)",
			"settings.combo.group.sttFallback": "Fallback: Provider models (/models)",
			"settings.combo.group.audio": "Audio-capable (audioInput: true)",
			"settings.combo.group.other": "All provider models",
			"settings.combo.group.provider": "Provider models (/models)",
			"settings.combo.group.dsh": "DSH ctx.llm",
			"settings.combo.empty": "No models loaded for this source. You can still type a custom model ID.",
			"settings.combo.noMatch": "No model matches \"{q}\". Keep typing to use it as a custom model ID.",
			"settings.combo.remaining": "{n} more models — type to narrow down.",
			"settings.combo.customValue": "Custom value: {value} (not in the current model list — still saved as-is).",
			"settings.sttModel.placeholder": "Select or type an STT model…",
			"settings.sttModel.hint": "Prefers /models/stt; falls back to /models. Type to filter or enter any custom model ID.",
			"settings.chatAudioModel.placeholder": "Select or type a chat-audio model…",
			"settings.chatAudioModel.hint": "Audio-capable models (audioInput: true) are listed first; all other provider models follow.",
			"settings.fixerModel.placeholder": "Select or type a fixer model…",
			"settings.fixerModel.hint": "DSH ctx.llm models are listed first; provider fallback models follow.",
			"settings.status.loading": "Loading /models/stt and /models in parallel…",
			"settings.status.summary": "{stt} STT · {audio} audio-capable · {provider} provider models",
			"settings.status.error": "Model discovery failed: {error}",
			"settings.status.customError": "Custom Proxy error: {error}",
			"settings.status.customHint": "Set DSH_VOICE_API_KEY on the Host or switch to a DSH Provider with an API key.",
			"settings.status.switchToDsh": "Switch to DSH Provider ({name})",
			"settings.status.cached": "60s cache",
			"settings.autoFix": "Auto-fix transcript with context",
			"settings.autoFix.hint": "Fixes technical terms, removes fillers, and resolves spoken self-corrections with deterministic guardrails.",
			"settings.sendContext": "Include session & git context",
			"settings.sendContext.hint": "Shares recent conversation turns, draft tail, and git status (secret-redacted) with the fixer.",
			"settings.glossary": "Project glossary (comma or newline separated)",
			"settings.save": "Save changes",
			"settings.saving": "Saving…",
			"settings.discard": "Discard",
			"settings.saved": "Saved and applied immediately.",
			"settings.unsaved": "Unsaved changes",
			"settings.loading": "Loading voice configuration…"
		};
		const VI = {
			"panel.label": "Voice Input",
			"dock.label": "Điều khiển ghi âm",
			"mic.label": "Đọc giọng nói theo ngữ cảnh (Alt+Space)",
			"mic.label.recording": "Dừng ghi âm (Alt+Space)",
			"mic.stop": "Dừng ghi âm",
			"mic.stopShort": "Dừng",
			"mic.cancel": "Hủy ghi âm",
			"mic.retry": "Ghi lại",
			"mic.dismiss": "Đóng",
			"mic.settings": "Mở cài đặt Voice trong vt-agents",
			"status.requesting": "Chờ quyền micro…",
			"status.recording": "Đang nghe…",
			"status.transcribing": "Đang nhận dạng…",
			"status.refining": "Đang chỉnh theo ngữ cảnh…",
			"status.empty": "Không nghe thấy giọng nói",
			"status.conflict": "Bản nháp đã đổi trong lúc xử lý",
			"status.insert": "Chèn",
			"revert.fixed": "Đã sửa",
			"revert.raw": "Dùng bản gốc",
			"revert.restore": "Dùng bản sửa",
			"error.unavailable": "Micro cần chạy qua HTTPS hoặc localhost",
			"error.permission": "Đã bị từ chối quyền micro",
			"error.deviceMissing": "Không tìm thấy micro",
			"error.interrupted": "Micro bị ngắt kết nối",
			"error.empty": "Bản ghi trống",
			"error.cancelled": "Đã hủy",
			"error.generic": "Lỗi voice input",
			"settings.intro": "Cấu hình nhận dạng giọng nói và tự sửa theo ngữ cảnh, tái sử dụng trực tiếp provider trong DSH hoặc proxy tùy chỉnh.",
			"settings.sttCard": "Tầng 1 · Speech-to-Text Proxy",
			"settings.source": "Nguồn STT",
			"settings.source.dsh": "DSH Provider",
			"settings.source.custom": "Custom Proxy",
			"settings.dshProvider": "Provider llm-pi-ai trong DSH",
			"settings.dshProvider.empty": "Không tìm thấy provider DSH nào có baseURL. Hãy dùng Custom Proxy hoặc thêm ở mục Models của DSH.",
			"settings.dshProvider.placeholder": "Chọn provider…",
			"settings.baseUrl": "Proxy Base URL",
			"settings.sttMode": "Chế độ STT",
			"settings.mode.auto": "Tự động",
			"settings.mode.transcriptions": "/transcriptions",
			"settings.mode.chatAudio": "Chat Audio",
			"settings.sttModel": "Model STT",
			"settings.refreshModels": "Tải lại",
			"settings.chatAudioModel": "Model dự phòng chat-audio",
			"settings.language": "Ngôn ngữ nói",
			"settings.apiKey.present": "Đã có key",
			"settings.apiKey.missing": "Chưa có key",
			"settings.apiKey.restricted": "Khóa gửi Host key (khác origin)",
			"settings.apiKey.source.credentials-record": "DSH Credentials",
			"settings.apiKey.source.credentials-ref": "DSH Credential Ref",
			"settings.apiKey.source.env": "Biến env Provider",
			"settings.apiKey.source.host-env": "Biến env Host",
			"settings.apiKey.source.provider-missing": "Provider không tồn tại",
			"settings.fixerCard": "Tầng 2 · Chỉnh ngữ cảnh & Từ điển",
			"settings.fixerModel": "Model chỉnh ngữ cảnh (ctx.llm)",
			"settings.combo.open": "Mở danh sách model",
			"settings.combo.group.stt": "Model STT (/models/stt)",
			"settings.combo.group.sttFallback": "Dự phòng: model Provider (/models)",
			"settings.combo.group.audio": "Hỗ trợ audio (audioInput: true)",
			"settings.combo.group.other": "Tất cả model Provider",
			"settings.combo.group.provider": "Model Provider (/models)",
			"settings.combo.group.dsh": "DSH ctx.llm",
			"settings.combo.empty": "Chưa tải được model cho nguồn này. Bạn vẫn có thể nhập tay model ID.",
			"settings.combo.noMatch": "Không tìm thấy model khớp \"{q}\". Tiếp tục gõ để dùng làm custom model ID.",
			"settings.combo.remaining": "Còn {n} model khác — gõ thêm để lọc.",
			"settings.combo.customValue": "Giá trị tùy chỉnh: {value} (không có trong danh sách hiện tại — vẫn lưu bình thường).",
			"settings.sttModel.placeholder": "Chọn hoặc nhập model STT…",
			"settings.sttModel.hint": "Ưu tiên /models/stt, tự dự phòng sang /models. Gõ để lọc hoặc nhập model ID tùy ý.",
			"settings.chatAudioModel.placeholder": "Chọn hoặc nhập model chat-audio…",
			"settings.chatAudioModel.hint": "Nhóm model hỗ trợ audio (audioInput: true) đứng đầu; các model Provider còn lại theo sau.",
			"settings.fixerModel.placeholder": "Chọn hoặc nhập model fixer…",
			"settings.fixerModel.hint": "Model DSH ctx.llm đứng đầu; model dự phòng từ Provider theo sau.",
			"settings.status.loading": "Đang tải song song /models/stt và /models…",
			"settings.status.summary": "{stt} STT · {audio} model audio · {provider} model Provider",
			"settings.status.error": "Không tải được danh sách model: {error}",
			"settings.status.customError": "Lỗi Custom Proxy: {error}",
			"settings.status.customHint": "Hãy đặt DSH_VOICE_API_KEY phía Host hoặc chuyển sang DSH Provider đã có API key.",
			"settings.status.switchToDsh": "Chuyển sang DSH Provider ({name})",
			"settings.status.cached": "cache 60s",
			"settings.autoFix": "Tự sửa bản chép theo ngữ cảnh",
			"settings.autoFix.hint": "Sửa thuật ngữ kỹ thuật, bỏ từ đệm và xử lý câu tự sửa với guardrail chống ảo giác.",
			"settings.sendContext": "Gửi ngữ cảnh hội thoại & git",
			"settings.sendContext.hint": "Đính kèm vài lượt chat gần nhất, đoạn draft và git status (đã che bí mật).",
			"settings.glossary": "Từ điển dự án (dấu phẩy hoặc xuống dòng)",
			"settings.save": "Lưu thay đổi",
			"settings.saving": "Đang lưu…",
			"settings.discard": "Hủy",
			"settings.saved": "Đã lưu và áp dụng ngay.",
			"settings.unsaved": "Có thay đổi chưa lưu",
			"settings.loading": "Đang tải cấu hình voice…"
		};
		//#endregion
		//#region src/client/audio.js
		/**
		* Browser-safe audio capture, WAV encoding, silence trimming, and hotkey helpers.
		*/
		const TARGET_SAMPLE_RATE = 16e3;
		/**
		* Encode mono floating-point PCM samples as canonical 16 kHz PCM16 WAV bytes.
		* @param {Float32Array} samples
		* @returns {Uint8Array}
		*/
		function encodeWave(samples) {
			const bytes = new Uint8Array(44 + samples.length * 2);
			const view = new DataView(bytes.buffer);
			const writeAscii = (at, text) => {
				for (let i = 0; i < text.length; i++) bytes[at + i] = text.charCodeAt(i);
			};
			writeAscii(0, "RIFF");
			view.setUint32(4, bytes.length - 8, true);
			writeAscii(8, "WAVE");
			writeAscii(12, "fmt ");
			view.setUint32(16, 16, true);
			view.setUint16(20, 1, true);
			view.setUint16(22, 1, true);
			view.setUint32(24, TARGET_SAMPLE_RATE, true);
			view.setUint32(28, TARGET_SAMPLE_RATE * 2, true);
			view.setUint16(32, 2, true);
			view.setUint16(34, 16, true);
			writeAscii(36, "data");
			view.setUint32(40, samples.length * 2, true);
			for (let i = 0; i < samples.length; i++) {
				const clamped = Math.max(-1, Math.min(1, samples[i]));
				view.setInt16(44 + i * 2, Math.round(clamped * (clamped < 0 ? 32768 : 32767)), true);
			}
			return bytes;
		}
		/**
		* Encode bytes into base64 without a data URL prefix.
		* @param {Uint8Array} bytes
		* @returns {string}
		*/
		function audioBase64(bytes) {
			let text = "";
			for (let i = 0; i < bytes.length; i += 8192) text += String.fromCharCode(...bytes.subarray(i, i + 8192));
			return btoa(text);
		}
		/**
		* Trim leading and trailing low-energy silence while preserving a short padding margin.
		* @param {Float32Array} samples
		* @param {number} [sampleRate]
		* @param {number} [threshold]
		* @returns {Float32Array}
		*/
		function trimSilence(samples, sampleRate = TARGET_SAMPLE_RATE, threshold = .008) {
			if (!samples || samples.length === 0) return samples;
			let start = 0;
			let end = samples.length - 1;
			while (start < end && Math.abs(samples[start]) < threshold) start++;
			while (end > start && Math.abs(samples[end]) < threshold) end--;
			if (start >= end) return /* @__PURE__ */ new Float32Array(0);
			const margin = Math.floor(sampleRate * .15);
			const paddedStart = Math.max(0, start - margin);
			const paddedEnd = Math.min(samples.length, end + margin + 1);
			return samples.subarray(paddedStart, paddedEnd);
		}
		/**
		* Slice the trailing characters of the active composer draft for continuation context.
		* @param {string} draft
		* @param {number} [maxChars]
		* @returns {string}
		*/
		function sliceDraftTail(draft, maxChars = 300) {
			if (typeof draft !== "string") return "";
			const trimmed = draft.trimEnd();
			if (trimmed.length <= maxChars) return trimmed;
			return trimmed.slice(trimmed.length - maxChars);
		}
		/**
		* Detect the Alt+Space voice toggle shortcut without intercepting IME or other chords.
		* @param {{ key?: string, code?: string, altKey?: boolean, ctrlKey?: boolean, metaKey?: boolean, shiftKey?: boolean, repeat?: boolean, isComposing?: boolean }} event
		* @returns {boolean}
		*/
		function shouldTriggerHotkey(event) {
			if (!event || event.repeat || event.isComposing) return false;
			if (!event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return false;
			return event.code === "Space" || event.key === " ";
		}
		/**
		* Capture error whose kind is localized by the UI.
		*/
		var RecordingError = class extends Error {
			constructor(kind) {
				super(kind);
				this.name = "RecordingError";
				this.kind = kind;
			}
		};
		/**
		* Single microphone recording lifecycle with clean abort/disposal.
		*/
		var Recording = class {
			constructor(onDispose = () => {}) {
				this.onDispose = onDispose;
				this.stream = void 0;
				this.recorder = void 0;
				this.context = void 0;
				this.analyser = void 0;
				this.samples = /* @__PURE__ */ new Float32Array(256);
				this.chunks = [];
				this.aborted = false;
				this.disposal = void 0;
				this.abortController = new AbortController();
			}
			async start(onError) {
				const devices = navigator?.mediaDevices;
				if (!devices || typeof devices.getUserMedia !== "function" || typeof MediaRecorder === "undefined") throw new RecordingError("unavailable");
				let stream;
				try {
					stream = await devices.getUserMedia({
						audio: {
							echoCancellation: true,
							noiseSuppression: true
						},
						video: false
					});
				} catch (error) {
					if (error && (error.name === "NotAllowedError" || error.name === "SecurityError")) throw new RecordingError("permission");
					if (error && (error.name === "NotFoundError" || error.name === "OverconstrainedError")) throw new RecordingError("deviceMissing");
					throw error;
				}
				if (this.aborted) {
					stream.getTracks().forEach((t) => t.stop());
					throw new RecordingError("cancelled");
				}
				this.stream = stream;
				try {
					this.context = new AudioContext();
					if (this.context.state === "suspended" && typeof this.context.resume === "function") await this.context.resume().catch(() => {});
					this.analyser = this.context.createAnalyser();
					this.analyser.fftSize = this.samples.length;
					this.context.createMediaStreamSource(stream).connect(this.analyser);
					for (const track of stream.getTracks()) track.addEventListener("ended", () => {
						if (this.aborted) return;
						this.dispose().catch(() => {});
						onError?.(new RecordingError("interrupted"));
					}, { signal: this.abortController.signal });
					this.recorder = new MediaRecorder(stream);
					this.recorder.ondataavailable = (event) => {
						if (!this.aborted && event.data && event.data.size > 0) this.chunks.push(event.data);
					};
					this.recorder.onerror = () => {
						if (this.aborted) return;
						this.dispose().catch(() => {});
						onError?.(new RecordingError("interrupted"));
					};
					this.recorder.start();
				} catch (error) {
					await this.dispose();
					throw error;
				}
			}
			amplitude() {
				if (!this.analyser) return 0;
				this.analyser.getFloatTimeDomainData(this.samples);
				let sum = 0;
				for (let i = 0; i < this.samples.length; i++) sum += this.samples[i] * this.samples[i];
				return Math.sqrt(sum / this.samples.length);
			}
			async stop(maxDurationSeconds = 120) {
				const recorder = this.recorder;
				const context = this.context;
				if (!recorder || !context || recorder.state !== "recording") {
					await this.dispose();
					throw new RecordingError("empty");
				}
				try {
					await new Promise((resolve, reject) => {
						recorder.onstop = () => resolve();
						recorder.onerror = () => reject(new RecordingError("empty"));
						recorder.stop();
					});
					this.stream?.getTracks().forEach((t) => t.stop());
					if (this.aborted) throw new RecordingError("cancelled");
					const blob = new Blob(this.chunks, { type: recorder.mimeType });
					if (blob.size === 0) throw new RecordingError("empty");
					const decoded = await context.decodeAudioData(await blob.arrayBuffer());
					if (this.aborted) throw new RecordingError("cancelled");
					const duration = Math.min(decoded.duration, maxDurationSeconds);
					const frameCount = Math.max(1, Math.floor(duration * TARGET_SAMPLE_RATE));
					const offline = new OfflineAudioContext(1, frameCount, TARGET_SAMPLE_RATE);
					const source = offline.createBufferSource();
					source.buffer = decoded;
					source.connect(offline.destination);
					source.start();
					const resampled = await offline.startRendering();
					if (this.aborted) throw new RecordingError("cancelled");
					const trimmed = trimSilence(resampled.getChannelData(0), TARGET_SAMPLE_RATE);
					if (trimmed.length === 0) throw new RecordingError("empty");
					return encodeWave(trimmed);
				} finally {
					await this.dispose();
				}
			}
			dispose() {
				if (!this.disposal) this.disposal = this.release();
				return this.disposal;
			}
			async release() {
				this.aborted = true;
				this.abortController.abort();
				if (this.recorder && this.recorder.state === "recording") try {
					this.recorder.stop();
				} catch {}
				this.stream?.getTracks().forEach((t) => t.stop());
				this.stream = void 0;
				const context = this.context;
				this.context = void 0;
				this.analyser = void 0;
				this.chunks = [];
				try {
					if (context && context.state !== "closed") await context.close();
				} finally {
					this.onDispose();
				}
			}
		};
		//#endregion
		//#region src/client/voice-store.js
		/**
		* Session-scoped client state shared between `VoiceActivity` (composer toolbar mic trigger)
		* and `VoiceDock` (`conversation.input.dock`, order 30).
		*/
		const API_BASE$1 = "/context-voice";
		const REVERT_PILL_MS = 12e3;
		const DEFAULT_LIMITS = {
			maxDurationSeconds: 120,
			maxAudioBytes: 8388608,
			autoFix: true
		};
		/**
		* Format elapsed recording seconds as `MM:SS`.
		* @param {number} totalSeconds
		* @returns {string}
		*/
		function formatElapsedSeconds(totalSeconds) {
			const safe = Number.isFinite(totalSeconds) && totalSeconds > 0 ? Math.floor(totalSeconds) : 0;
			const mins = Math.floor(safe / 60);
			const secs = safe % 60;
			return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
		}
		function readDraftMeta(snap) {
			try {
				return {
					draftBeforeCursor: typeof snap?.draft === "string" ? sliceDraftTail(snap.draft, 300) : "",
					references: Array.isArray(snap?.occurrences) ? snap.occurrences.map((occ) => occ?.label || occ?.text || occ?.ref).filter((x) => typeof x === "string" && x.trim()) : []
				};
			} catch {
				return {
					draftBeforeCursor: "",
					references: []
				};
			}
		}
		function createEmptySnapshot() {
			return {
				phase: "idle",
				message: "",
				pendingText: "",
				revertInfo: null,
				elapsedSeconds: 0,
				maxDurationSeconds: DEFAULT_LIMITS.maxDurationSeconds,
				recording: null
			};
		}
		/**
		* Create a single-session voice capture controller compatible with `useSyncExternalStore`.
		* Accepts optional dependency overrides so Node tests can exercise state transitions directly.
		*/
		function createVoiceSessionStore(deps = {}) {
			const RecordingClass = deps.RecordingClass ?? Recording;
			const fetchFn = deps.fetchFn ?? ((...args) => fetch(...args));
			const setTimeoutFn = deps.setTimeoutFn ?? ((fn, ms) => window.setTimeout(fn, ms));
			const clearTimeoutFn = deps.clearTimeoutFn ?? ((id) => window.clearTimeout(id));
			const setIntervalFn = deps.setIntervalFn ?? ((fn, ms) => window.setInterval(fn, ms));
			const clearIntervalFn = deps.clearIntervalFn ?? ((id) => window.clearInterval(id));
			const nowFn = deps.nowFn ?? (() => Date.now());
			let state = createEmptySnapshot();
			let limits = { ...DEFAULT_LIMITS };
			let active = null;
			let gen = 0;
			let revertTimer = null;
			let elapsedTimer = null;
			let mounts = 0;
			let unmountTimer = null;
			let sessionId = "";
			let inputSnap = null;
			let inputActions = null;
			let locked = false;
			let t = (key) => key;
			const listeners = /* @__PURE__ */ new Set();
			const emit = () => {
				for (const listener of listeners) listener();
			};
			const setState = (patch) => {
				state = {
					...state,
					...patch
				};
				emit();
			};
			const clearElapsedTimer = () => {
				if (elapsedTimer !== null) {
					clearIntervalFn(elapsedTimer);
					elapsedTimer = null;
				}
			};
			const clearRevertTimer = () => {
				if (revertTimer !== null) {
					clearTimeoutFn(revertTimer);
					revertTimer = null;
				}
			};
			const clearRevertSoon = () => {
				clearRevertTimer();
				revertTimer = setTimeoutFn(() => {
					revertTimer = null;
					setState({ revertInfo: null });
				}, REVERT_PILL_MS);
			};
			const localizeError = (error) => {
				const kind = error?.kind;
				if (kind && [
					"unavailable",
					"permission",
					"deviceMissing",
					"interrupted",
					"empty",
					"cancelled"
				].includes(kind)) return t(`error.${kind}`);
				return error instanceof Error ? error.message : t("error.generic");
			};
			const cancel = () => {
				gen += 1;
				clearElapsedTimer();
				const current = active;
				active = null;
				if (current) {
					if (current.timer !== null) clearTimeoutFn(current.timer);
					if (current.phaseTimer !== null) clearTimeoutFn(current.phaseTimer);
					current.abort.abort();
					current.recording.dispose().catch(() => {});
				}
				setState({
					phase: "idle",
					message: "",
					pendingText: "",
					elapsedSeconds: 0,
					recording: null
				});
			};
			const resetForSessionChange = () => {
				clearRevertTimer();
				setState({ revertInfo: null });
				cancel();
			};
			const dismissFeedback = () => {
				if (state.phase !== "feedback") return;
				setState({
					phase: "idle",
					message: "",
					pendingText: "",
					elapsedSeconds: 0,
					recording: null
				});
			};
			const dismissRevert = () => {
				clearRevertTimer();
				setState({ revertInfo: null });
			};
			const finish = async () => {
				const current = active;
				if (!current || current.phase !== "recording") return;
				current.phase = "transcribing";
				const run = gen;
				if (current.timer !== null) {
					clearTimeoutFn(current.timer);
					current.timer = null;
				}
				clearElapsedTimer();
				setState({
					phase: "transcribing",
					recording: null
				});
				try {
					const wavBytes = await current.recording.stop(current.maxDurationSeconds);
					if (run !== gen) return;
					if (wavBytes.byteLength > current.maxAudioBytes) {
						setState({
							phase: "feedback",
							message: t("error.generic"),
							pendingText: ""
						});
						return;
					}
					if (current.autoFix) current.phaseTimer = setTimeoutFn(() => {
						if (run === gen && active === current) setState({ phase: "refining" });
					}, 900);
					const meta = readDraftMeta(inputSnap);
					const response = await fetchFn(`${API_BASE$1}/transcribe`, {
						method: "POST",
						headers: { "content-type": "application/json" },
						body: JSON.stringify({
							sessionId,
							audioBase64: audioBase64(wavBytes),
							draftBeforeCursor: meta.draftBeforeCursor,
							references: meta.references
						}),
						signal: current.abort.signal
					});
					if (current.phaseTimer !== null) {
						clearTimeoutFn(current.phaseTimer);
						current.phaseTimer = null;
					}
					if (run !== gen) return;
					const payload = await response.json().catch(() => ({}));
					if (!response.ok) {
						setState({
							phase: "feedback",
							message: payload?.error || t("error.generic"),
							pendingText: ""
						});
						return;
					}
					const finalText = typeof payload?.text === "string" ? payload.text : "";
					const rawText = typeof payload?.rawText === "string" ? payload.rawText : finalText;
					if (!finalText) {
						setState({
							phase: "feedback",
							message: t("status.empty"),
							pendingText: ""
						});
						return;
					}
					if (!inputActions?.insertText(finalText, current.span)) {
						setState({
							phase: "feedback",
							message: t("status.conflict"),
							pendingText: finalText
						});
						return;
					}
					if (payload.fixed && rawText && rawText !== finalText) {
						setState({
							phase: "idle",
							message: "",
							pendingText: "",
							elapsedSeconds: 0,
							revertInfo: {
								rawText,
								fixedText: finalText,
								showingRaw: false
							}
						});
						clearRevertSoon();
					} else setState({
						phase: "idle",
						message: "",
						pendingText: "",
						elapsedSeconds: 0,
						revertInfo: null
					});
				} catch (error) {
					if (current.phaseTimer !== null) {
						clearTimeoutFn(current.phaseTimer);
						current.phaseTimer = null;
					}
					if (run === gen) setState({
						phase: "feedback",
						message: localizeError(error),
						pendingText: ""
					});
				} finally {
					if (run === gen) active = null;
				}
			};
			const start = async () => {
				if (locked || active || !inputActions) return;
				const run = ++gen;
				const recording = new RecordingClass();
				const current = {
					recording,
					abort: new AbortController(),
					span: inputActions.captureInsertion(),
					phase: "requesting",
					maxDurationSeconds: limits.maxDurationSeconds,
					maxAudioBytes: limits.maxAudioBytes,
					autoFix: limits.autoFix,
					startedAt: 0,
					timer: null,
					phaseTimer: null
				};
				active = current;
				setState({
					phase: "requesting",
					message: "",
					pendingText: "",
					elapsedSeconds: 0,
					maxDurationSeconds: limits.maxDurationSeconds,
					recording: null
				});
				Promise.resolve().then(() => fetchFn(`${API_BASE$1}/config`, {
					cache: "no-store",
					signal: current.abort.signal
				})).then((res) => res && res.ok ? res.json() : null).then((cfg) => {
					if (cfg && run === gen) {
						limits = {
							maxDurationSeconds: cfg.maxDurationSeconds || DEFAULT_LIMITS.maxDurationSeconds,
							maxAudioBytes: cfg.maxAudioBytes || DEFAULT_LIMITS.maxAudioBytes,
							autoFix: cfg.autoFix !== false
						};
						if (active) Object.assign(active, limits);
						setState({ maxDurationSeconds: limits.maxDurationSeconds });
					}
				}).catch(() => {});
				const meta = readDraftMeta(inputSnap);
				Promise.resolve().then(() => fetchFn(`${API_BASE$1}/prefetch`, {
					method: "POST",
					headers: { "content-type": "application/json" },
					body: JSON.stringify({
						sessionId,
						draftBeforeCursor: meta.draftBeforeCursor,
						references: meta.references
					}),
					signal: current.abort.signal
				})).catch(() => {});
				try {
					await recording.start((error) => {
						if (run !== gen || active !== current || current.phase === "transcribing") return;
						active = null;
						clearElapsedTimer();
						if (current.timer !== null) clearTimeoutFn(current.timer);
						current.abort.abort();
						setState({
							phase: "feedback",
							message: localizeError(error),
							pendingText: "",
							recording: null
						});
					});
					if (run !== gen || active !== current) return;
					current.phase = "recording";
					current.startedAt = nowFn();
					clearElapsedTimer();
					elapsedTimer = setIntervalFn(() => {
						if (run !== gen || active !== current || current.phase !== "recording") return;
						const nextElapsed = Math.floor((nowFn() - current.startedAt) / 1e3);
						if (nextElapsed !== state.elapsedSeconds) setState({ elapsedSeconds: nextElapsed });
					}, 250);
					current.timer = setTimeoutFn(() => {
						finish();
					}, current.maxDurationSeconds * 1e3);
					setState({
						phase: "recording",
						elapsedSeconds: 0,
						recording
					});
				} catch (error) {
					await recording.dispose().catch(() => {});
					if (run === gen) {
						active = null;
						clearElapsedTimer();
						setState({
							phase: "feedback",
							message: localizeError(error),
							pendingText: "",
							recording: null
						});
					}
				}
			};
			const toggleRevert = () => {
				const info = state.revertInfo;
				if (!info) return;
				const currentDraft = typeof inputSnap?.draft === "string" ? inputSnap.draft : "";
				const hasChips = Array.isArray(inputSnap?.occurrences) && inputSnap.occurrences.length > 0;
				const fromText = info.showingRaw ? info.rawText : info.fixedText;
				const toText = info.showingRaw ? info.fixedText : info.rawText;
				if (hasChips || !currentDraft.includes(fromText) || typeof inputActions?.setDraft !== "function") {
					dismissRevert();
					return;
				}
				const idx = currentDraft.lastIndexOf(fromText);
				inputActions.setDraft(currentDraft.slice(0, idx) + toText + currentDraft.slice(idx + fromText.length));
				setState({ revertInfo: {
					...info,
					showingRaw: !info.showingRaw
				} });
				clearRevertSoon();
			};
			const insertPending = () => {
				if (!state.pendingText || !inputActions) return;
				if (inputActions.insertText(state.pendingText, inputActions.captureInsertion())) setState({
					phase: "idle",
					message: "",
					pendingText: "",
					elapsedSeconds: 0,
					recording: null
				});
			};
			return {
				getSnapshot: () => state,
				subscribe: (listener) => {
					listeners.add(listener);
					return () => {
						listeners.delete(listener);
					};
				},
				syncContext: (ctx) => {
					if (ctx.sessionId !== void 0) sessionId = ctx.sessionId;
					if (ctx.inputSnap !== void 0) inputSnap = ctx.inputSnap;
					if (ctx.inputActions !== void 0) inputActions = ctx.inputActions;
					if (ctx.locked !== void 0) locked = ctx.locked;
					if (ctx.t !== void 0) t = ctx.t;
				},
				retain: () => {
					if (unmountTimer !== null) {
						clearTimeoutFn(unmountTimer);
						unmountTimer = null;
					}
					mounts += 1;
					return () => {
						mounts = Math.max(0, mounts - 1);
						if (mounts === 0) unmountTimer = setTimeoutFn(() => {
							unmountTimer = null;
							if (mounts === 0) {
								clearRevertTimer();
								cancel();
							}
						}, 0);
					};
				},
				isActive: () => active !== null,
				isRecording: () => active?.phase === "recording",
				isLocked: () => locked,
				start,
				finish,
				cancel,
				dismissFeedback,
				dismissRevert,
				toggleRevert,
				insertPending,
				resetForSessionChange
			};
		}
		const sessionStores = /* @__PURE__ */ new Map();
		/**
		* Retrieve (or lazily create) the voice store bound to a DSH conversation session.
		* @param {string} sessionId
		*/
		function getVoiceSessionStore(sessionId) {
			const key = sessionId || "__default__";
			let store = sessionStores.get(key);
			if (!store) {
				store = createVoiceSessionStore();
				sessionStores.set(key, store);
			}
			return store;
		}
		//#endregion
		//#region src/client/VoiceActivity.jsx
		/**
		* Composer microphone trigger (`conversation.input.activity`).
		* Active recording/processing/feedback/revert UI lives in `VoiceDock`
		* (`conversation.input.dock`, order 30) so the toolbar and Send button never collapse.
		*/
		function MicIcon$1() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: "16",
				height: "16",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.8",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: "9",
						y: "3",
						width: "6",
						height: "11",
						rx: "3"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M5 10a7 7 0 0 0 14 0" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 17v4" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M8 21h8" })
				]
			});
		}
		function createVoiceActivity() {
			return function VoiceActivity({ sessionId, useInput, inputActions, locked, onActiveChange, t }) {
				const store = getVoiceSessionStore(sessionId);
				const inputSnap = useInput((s) => s);
				store.syncContext({
					sessionId,
					inputSnap,
					inputActions,
					locked,
					t
				});
				(0, react.useLayoutEffect)(() => {
					onActiveChange?.(false);
				}, [onActiveChange]);
				(0, react.useEffect)(() => store.retain(), [store]);
				const { phase } = (0, react.useSyncExternalStore)(store.subscribe, store.getSnapshot, store.getSnapshot);
				const isRecording = phase === "recording";
				const isBusy = phase === "requesting" || phase === "transcribing" || phase === "refining";
				(0, react.useEffect)(() => {
					const onKeyDown = (event) => {
						if (event.key === "Escape" && store.isActive()) {
							event.preventDefault();
							store.cancel();
							return;
						}
						if (shouldTriggerHotkey(event)) {
							event.preventDefault();
							if (store.isRecording()) store.finish();
							else if (!store.isActive() && !store.isLocked()) store.start();
						}
					};
					document.addEventListener("keydown", onKeyDown);
					return () => {
						document.removeEventListener("keydown", onKeyDown);
					};
				}, [store]);
				const handleClick = () => {
					if (isRecording) store.finish();
					else if (!isBusy && !locked) store.start();
				};
				const label = isRecording ? t("mic.label.recording") : t("mic.label");
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "cvi-root",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tooltip, {
						label,
						side: "top",
						portal: true,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "cvi-mic-icon",
							"data-cvi-recording": isRecording ? "true" : void 0,
							"aria-pressed": isRecording,
							disabled: locked || isBusy,
							"aria-label": label,
							onMouseDown: (e) => e.preventDefault(),
							onClick: handleClick,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MicIcon$1, {})
						})
					})
				});
			};
		}
		//#endregion
		//#region src/client/VoiceDock.jsx
		/**
		* Mobile-first Voice Dock (`conversation.input.dock`, order 30).
		* Positioned directly below `todo` (0) and `queue` (20), right above the composer card
		* for comfortable one-handed thumb reach and full-width readability.
		*/
		const WAVE_BAR_COUNT = 18;
		function MicIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: "16",
				height: "16",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.9",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: "9",
						y: "3",
						width: "6",
						height: "11",
						rx: "3"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M5 10a7 7 0 0 0 14 0" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 17v4" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M8 21h8" })
				]
			});
		}
		function StopIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				width: "13",
				height: "13",
				viewBox: "0 0 24 24",
				fill: "currentColor",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
					x: "5",
					y: "5",
					width: "14",
					height: "14",
					rx: "2.5"
				})
			});
		}
		function CloseIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				width: "16",
				height: "16",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2",
				strokeLinecap: "round",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M18 6L6 18M6 6l12 12" })
			});
		}
		function Waveform({ recording }) {
			const [levels, setLevels] = (0, react.useState)(() => Array.from({ length: WAVE_BAR_COUNT }, (_, i) => 4 + i % 3 * 2));
			(0, react.useEffect)(() => {
				if (!recording) return;
				const timer = window.setInterval(() => {
					const rms = recording.amplitude();
					const scaled = Math.min(22, Math.max(4, Math.round(rms * 180)));
					setLevels((prev) => [...prev.slice(1), scaled]);
				}, 80);
				return () => window.clearInterval(timer);
			}, [recording]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: "cvi-dock-wave",
				"aria-hidden": "true",
				children: levels.map((h, idx) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "cvi-dock-wave-bar",
					style: { height: `${h}px` }
				}, idx))
			});
		}
		function createVoiceDock() {
			return function VoiceDock({ sessionId, useInput, inputActions, t }) {
				const store = getVoiceSessionStore(sessionId);
				const inputSnap = useInput((s) => s);
				store.syncContext({
					sessionId,
					inputSnap,
					inputActions,
					t
				});
				(0, react.useEffect)(() => store.retain(), [store]);
				const { phase, message, pendingText, revertInfo, elapsedSeconds, maxDurationSeconds, recording } = (0, react.useSyncExternalStore)(store.subscribe, store.getSnapshot, store.getSnapshot);
				if (phase === "idle" && !revertInfo) return null;
				const isProcessing = phase === "requesting" || phase === "transcribing" || phase === "refining";
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
					className: "cvi-dock",
					"data-cvi-phase": phase,
					"data-testid": "cvi-voice-dock",
					"aria-label": t("dock.label"),
					children: [
						phase === "recording" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "cvi-dock-row cvi-dock-recording",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "cvi-dock-icon-btn",
									"aria-label": t("mic.cancel"),
									onMouseDown: (e) => e.preventDefault(),
									onClick: store.cancel,
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CloseIcon, {})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "cvi-dock-meter",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "cvi-rec-dot",
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "cvi-dock-timer",
											"aria-hidden": "true",
											children: formatElapsedSeconds(elapsedSeconds)
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "cvi-sr-only",
											role: "status",
											children: `${t("status.recording")} ${formatElapsedSeconds(elapsedSeconds)} / ${formatElapsedSeconds(maxDurationSeconds)}`
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Waveform, { recording })
									]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "cvi-dock-stop-btn",
									"aria-label": t("mic.stop"),
									onMouseDown: (e) => e.preventDefault(),
									onClick: () => void store.finish(),
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(StopIcon, {}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("mic.stopShort") })]
								})
							]
						}),
						isProcessing && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "cvi-dock-row",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "cvi-dock-icon-btn",
								"aria-label": t("mic.cancel"),
								onMouseDown: (e) => e.preventDefault(),
								onClick: store.cancel,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CloseIcon, {})
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: "cvi-dock-status",
								role: "status",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.StateDot, {
									state: "ongoing",
									size: 10
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t(`status.${phase}`) })]
							})]
						}),
						phase === "feedback" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "cvi-dock-feedback",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "cvi-dock-feedback-text",
								role: "status",
								children: message
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-dock-feedback-actions",
								children: [pendingText ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
									variant: "primary",
									size: "sm",
									className: "cvi-dock-action-btn",
									onClick: store.insertPending,
									children: t("status.insert")
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
									variant: "primary",
									size: "sm",
									className: "cvi-dock-action-btn",
									onClick: () => void store.start(),
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(MicIcon, {}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("mic.retry") })]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
									variant: "ghost",
									size: "sm",
									className: "cvi-dock-action-btn",
									onClick: store.dismissFeedback,
									children: t("mic.dismiss")
								})]
							})]
						}),
						phase === "idle" && revertInfo && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "cvi-dock-row cvi-dock-revert",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "cvi-dock-revert-label",
								role: "status",
								children: t("revert.fixed")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-dock-revert-actions",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
									variant: "ghost",
									size: "sm",
									className: "cvi-dock-action-btn",
									onClick: store.toggleRevert,
									children: t(revertInfo.showingRaw ? "revert.restore" : "revert.raw")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "cvi-dock-icon-btn cvi-dock-icon-btn-sm",
									"aria-label": t("mic.dismiss"),
									onClick: store.dismissRevert,
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CloseIcon, {})
								})]
							})]
						})
					]
				});
			};
		}
		function normalizeGroups(groups) {
			if (!Array.isArray(groups)) return [];
			return groups.filter((group) => group && typeof group.label === "string" && Array.isArray(group.items) && group.items.length > 0);
		}
		function matchesQuery(item, query) {
			if (!query) return true;
			const id = typeof item?.id === "string" ? item.id.toLowerCase() : "";
			const name = typeof item?.name === "string" ? item.name.toLowerCase() : "";
			return id.includes(query) || name.includes(query);
		}
		function ModelCombobox({ id, label, meta = "", value = "", onChange, groups = [], disabled = false, placeholder = "", hint = "", loading = false, labels = {}, listboxId = `${id}-listbox` }) {
			const [open, setOpen] = (0, react.useState)(false);
			const [filterMode, setFilterMode] = (0, react.useState)(false);
			const [activeIndex, setActiveIndex] = (0, react.useState)(-1);
			const rootRef = (0, react.useRef)(null);
			const inputRef = (0, react.useRef)(null);
			const listRef = (0, react.useRef)(null);
			const availableGroups = (0, react.useMemo)(() => normalizeGroups(groups), [groups]);
			const text = typeof value === "string" ? value : "";
			const query = filterMode ? text.trim().toLowerCase() : "";
			const { renderedGroups, flatOptions, totalMatched, knownValue } = (0, react.useMemo)(() => {
				const renderedGroups = [];
				const flatOptions = [];
				let totalMatched = 0;
				for (const group of availableGroups) {
					const matched = query ? group.items.filter((item) => matchesQuery(item, query)) : group.items;
					if (matched.length === 0) continue;
					totalMatched += matched.length;
					const visible = [];
					for (const item of matched) {
						if (flatOptions.length >= 80) break;
						const option = {
							item,
							group,
							index: flatOptions.length
						};
						flatOptions.push(option);
						visible.push(option);
					}
					if (visible.length > 0) renderedGroups.push({
						key: `${group.label}-${group.tone || "default"}`,
						label: group.label,
						tone: group.tone || "default",
						matchedCount: matched.length,
						options: visible
					});
				}
				const trimmed = text.trim();
				const knownValue = availableGroups.some((group) => group.items.some((item) => item.id === trimmed));
				return {
					renderedGroups,
					flatOptions,
					totalMatched,
					knownValue
				};
			}, [
				availableGroups,
				query,
				text
			]);
			(0, react.useEffect)(() => {
				if (!open) return void 0;
				const onDocMouseDown = (event) => {
					if (!rootRef.current?.contains(event.target)) {
						setOpen(false);
						setActiveIndex(-1);
					}
				};
				document.addEventListener("mousedown", onDocMouseDown);
				return () => document.removeEventListener("mousedown", onDocMouseDown);
			}, [open]);
			(0, react.useEffect)(() => {
				if (!open || activeIndex < 0) return;
				const container = listRef.current;
				const active = container?.querySelector(`[data-index="${activeIndex}"]`);
				if (!container || !active?.getBoundingClientRect) return;
				const containerRect = container.getBoundingClientRect();
				const activeRect = active.getBoundingClientRect();
				if (activeRect.top < containerRect.top) container.scrollTop -= containerRect.top - activeRect.top;
				else if (activeRect.bottom > containerRect.bottom) container.scrollTop += activeRect.bottom - containerRect.bottom;
			}, [activeIndex, open]);
			const close = () => {
				setOpen(false);
				setActiveIndex(-1);
			};
			const openFullList = () => {
				setOpen(true);
				setFilterMode(false);
				setActiveIndex(-1);
			};
			const choose = (nextValue) => {
				onChange?.(nextValue);
				setOpen(false);
				setFilterMode(false);
				setActiveIndex(-1);
			};
			const handleKeyDown = (event) => {
				if (disabled) return;
				if (event.key === "ArrowDown") {
					event.preventDefault();
					if (!open) {
						setOpen(true);
						setFilterMode(false);
						setActiveIndex(flatOptions.length > 0 ? 0 : -1);
						return;
					}
					setActiveIndex((prev) => flatOptions.length > 0 ? (prev + 1) % flatOptions.length : -1);
				} else if (event.key === "ArrowUp") {
					event.preventDefault();
					if (!open) {
						setOpen(true);
						setFilterMode(false);
						setActiveIndex(flatOptions.length > 0 ? flatOptions.length - 1 : -1);
						return;
					}
					setActiveIndex((prev) => prev <= 0 ? flatOptions.length - 1 : prev - 1);
				} else if (event.key === "Enter" && open) {
					event.preventDefault();
					let active;
					if (activeIndex >= 0) active = flatOptions[activeIndex];
					if (!active && filterMode) active = flatOptions[0];
					if (active) choose(active.item.id);
					else close();
				} else if (event.key === "Escape" && open) {
					event.preventDefault();
					close();
				} else if (event.key === "Tab" && open) close();
			};
			const customValue = !loading && text.trim() && !knownValue;
			const remaining = totalMatched - flatOptions.length;
			let emptyText = labels.empty || "No models loaded. You can still type a custom model ID.";
			if (availableGroups.length > 0) emptyText = labels.noMatch ? labels.noMatch(text.trim()) : `No model matches "${text.trim()}".`;
			let hintText = hint;
			if (customValue) hintText = labels.customValue ? labels.customValue(text.trim()) : `Custom value: ${text.trim()} (not in the current model list — still saved as-is).`;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "cvi-field cvi-combo-field",
				ref: rootRef,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "cvi-combo-head",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
							className: "cvi-label",
							htmlFor: id,
							children: label
						}), meta && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "cvi-combo-meta",
							children: meta
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "cvi-combo-box",
						"data-open": open ? "true" : "false",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								ref: inputRef,
								id,
								type: "text",
								className: "cvi-combo-input",
								role: "combobox",
								"aria-autocomplete": "list",
								"aria-expanded": open ? "true" : "false",
								"aria-controls": listboxId,
								value: text,
								disabled,
								placeholder,
								autoComplete: "off",
								spellCheck: false,
								onChange: (event) => {
									onChange?.(event.target.value);
									setOpen(true);
									setFilterMode(true);
									setActiveIndex(-1);
								},
								onFocus: openFullList,
								onKeyDown: handleKeyDown
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "cvi-combo-chevron",
								"aria-label": labels.openList || "Open model list",
								disabled,
								tabIndex: -1,
								onMouseDown: (event) => {
									event.preventDefault();
									if (disabled) return;
									if (open) close();
									else {
										openFullList();
										inputRef.current?.focus();
									}
								},
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
									width: "14",
									height: "14",
									viewBox: "0 0 16 16",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.8",
									strokeLinecap: "round",
									strokeLinejoin: "round",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M4 6l4 4 4-4" })
								})
							}),
							open && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								id: listboxId,
								className: "cvi-combo-pop",
								role: "listbox",
								ref: listRef,
								children: [renderedGroups.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "cvi-combo-note cvi-combo-note-empty",
									children: emptyText
								}) : renderedGroups.map((group) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "cvi-combo-group",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "cvi-combo-group-label",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: group.label }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: group.matchedCount })]
									}), group.options.map(({ item, index }) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "cvi-combo-opt",
										role: "option",
										"data-index": index,
										"data-active": index === activeIndex ? "true" : "false",
										"aria-selected": item.id === text,
										onMouseDown: (event) => {
											event.preventDefault();
											choose(item.id);
										},
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "cvi-combo-opt-id",
											children: item.id
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "cvi-combo-opt-tags",
											children: [
												item.audioInput === true && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: "cvi-pill-mini cvi-pill-audio",
													children: "audio"
												}),
												group.tone === "dsh" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: "cvi-pill-mini cvi-pill-dsh",
													children: "ctx.llm"
												}),
												group.tone === "stt" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: "cvi-pill-mini",
													children: "stt"
												})
											]
										})]
									}, `${group.key}:${item.id}`))]
								}, group.key)), remaining > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "cvi-combo-note",
									children: labels.remaining ? labels.remaining(remaining) : `${remaining} more models — type to narrow down.`
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: customValue ? "cvi-combo-hint cvi-custom-hint" : "cvi-combo-hint",
						children: hintText
					})
				]
			});
		}
		//#endregion
		//#region src/client/VoiceSettings.jsx
		/**
		* Unified Voice Input Settings view rendered inside `vt-agents -> Settings`.
		* Uses `@deepseek-ai/dsh-client-ui-primitives/client` and reuses DSH providers.
		*/
		const API_BASE = "/context-voice";
		function asStr(value, fallback) {
			return typeof value === "string" && value.length > 0 ? value : fallback;
		}
		function asOptStr(value) {
			return typeof value === "string" ? value : "";
		}
		function fmt(template, vars) {
			return String(template).replace(/\{(\w+)\}/g, (_match, key) => vars[key] === void 0 ? "" : String(vars[key]));
		}
		function toFormState(cfg) {
			const safe = cfg && typeof cfg === "object" ? cfg : {};
			return {
				sttSource: safe.sttSource === "dsh-provider" ? "dsh-provider" : "custom",
				sttProviderId: asOptStr(safe.sttProviderId),
				proxyBaseUrl: asStr(safe.proxyBaseUrl, "https://9router.henmio.com/v1"),
				sttMode: asStr(safe.sttMode, "auto"),
				sttModel: asStr(safe.sttModel, "groq/whisper-large-v3-turbo"),
				chatAudioModel: asStr(safe.chatAudioModel, "google/gemini-2.5-flash-lite"),
				fixerModel: asStr(safe.fixerModel, "flash"),
				language: asStr(safe.language, "vi"),
				autoFix: typeof safe.autoFix === "boolean" ? safe.autoFix : true,
				sendContext: typeof safe.sendContext === "boolean" ? safe.sendContext : true,
				glossaryText: Array.isArray(safe.glossary) ? safe.glossary.filter((x) => typeof x === "string").join(", ") : ""
			};
		}
		function VoiceSettings({ t }) {
			const [loading, setLoading] = (0, react.useState)(true);
			const [saving, setSaving] = (0, react.useState)(false);
			const [err, setErr] = (0, react.useState)("");
			const [savedNotice, setSavedNotice] = (0, react.useState)(false);
			const [providers, setProviders] = (0, react.useState)([]);
			const [fixerModels, setFixerModels] = (0, react.useState)([]);
			const [modelsState, setModelsState] = (0, react.useState)({
				loading: false,
				data: null,
				error: ""
			});
			const [keyMeta, setKeyMeta] = (0, react.useState)({
				hasApiKey: false,
				apiKeySource: "none",
				apiKeyRestricted: false
			});
			const [baseline, setBaseline] = (0, react.useState)(null);
			const [form, setForm] = (0, react.useState)(() => toFormState({}));
			const dirty = (0, react.useMemo)(() => baseline !== null && JSON.stringify(form) !== JSON.stringify(baseline), [form, baseline]);
			const modelsReqRef = (0, react.useRef)(0);
			const modelsAbortRef = (0, react.useRef)(null);
			const loadModels = (0, react.useCallback)(async (targetForm, { refresh = false, outerSignal } = {}) => {
				const reqId = ++modelsReqRef.current;
				modelsAbortRef.current?.abort();
				if (targetForm.sttSource === "dsh-provider" && !targetForm.sttProviderId) {
					modelsAbortRef.current = null;
					setModelsState({
						loading: false,
						data: null,
						error: ""
					});
					return;
				}
				const controller = new AbortController();
				modelsAbortRef.current = controller;
				const onOuterAbort = () => controller.abort();
				outerSignal?.addEventListener("abort", onOuterAbort, { once: true });
				setModelsState((prev) => ({
					...prev,
					loading: true,
					error: ""
				}));
				try {
					const params = new URLSearchParams({ source: targetForm.sttSource });
					if (targetForm.sttSource === "dsh-provider") params.set("providerId", targetForm.sttProviderId);
					else if (targetForm.proxyBaseUrl) params.set("baseUrl", targetForm.proxyBaseUrl);
					if (refresh) params.set("refresh", "1");
					const res = await fetch(`${API_BASE}/models?${params.toString()}`, {
						cache: "no-store",
						signal: controller.signal
					});
					const data = await res.json().catch(() => null);
					if (reqId !== modelsReqRef.current) return;
					if (!res.ok) {
						setModelsState({
							loading: false,
							data: null,
							error: data?.error || `HTTP ${res.status}`
						});
						return;
					}
					setModelsState({
						loading: false,
						data,
						error: ""
					});
				} catch (error) {
					if (reqId === modelsReqRef.current && !controller.signal.aborted) setModelsState((prev) => ({
						...prev,
						loading: false,
						error: error instanceof Error ? error.message : String(error)
					}));
				} finally {
					outerSignal?.removeEventListener("abort", onOuterAbort);
					if (modelsAbortRef.current === controller) modelsAbortRef.current = null;
				}
			}, []);
			(0, react.useEffect)(() => () => {
				modelsAbortRef.current?.abort();
			}, []);
			(0, react.useEffect)(() => {
				const controller = new AbortController();
				setLoading(true);
				setErr("");
				Promise.all([
					fetch(`${API_BASE}/config`, {
						cache: "no-store",
						signal: controller.signal
					}).then((r) => r.ok ? r.json() : Promise.reject(/* @__PURE__ */ new Error(`HTTP ${r.status}`))),
					fetch(`${API_BASE}/providers`, {
						cache: "no-store",
						signal: controller.signal
					}).then((r) => r.ok ? r.json() : { providers: [] }).catch(() => ({ providers: [] })),
					fetch(`${API_BASE}/fixer-models`, {
						cache: "no-store",
						signal: controller.signal
					}).then((r) => r.ok ? r.json() : { models: [] }).catch(() => ({ models: [] }))
				]).then(([cfg, provData, fixerData]) => {
					if (controller.signal.aborted) return;
					const nextForm = toFormState(cfg);
					setForm(nextForm);
					setBaseline(nextForm);
					setKeyMeta({
						hasApiKey: Boolean(cfg.hasApiKey),
						apiKeySource: cfg.apiKeySource || "none",
						apiKeyRestricted: Boolean(cfg.apiKeyRestricted)
					});
					setProviders(Array.isArray(provData?.providers) ? provData.providers : []);
					setFixerModels(Array.isArray(fixerData?.models) ? fixerData.models : []);
					loadModels(nextForm, { outerSignal: controller.signal });
				}).catch((error) => {
					if (!controller.signal.aborted) setErr(error instanceof Error ? error.message : String(error));
				}).finally(() => {
					if (!controller.signal.aborted) setLoading(false);
				});
				return () => controller.abort();
			}, [loadModels]);
			const selectedProvider = providers.find((p) => p.id === form.sttProviderId);
			const customUrlChanged = form.sttSource === "custom" && baseline !== null && form.proxyBaseUrl.trim() !== baseline.proxyBaseUrl.trim();
			const effectiveKeyMeta = form.sttSource === "dsh-provider" ? selectedProvider ? {
				hasApiKey: selectedProvider.hasApiKey,
				apiKeySource: selectedProvider.apiKeySource,
				apiKeyRestricted: false
			} : {
				hasApiKey: false,
				apiKeySource: "none",
				apiKeyRestricted: false
			} : customUrlChanged ? {
				hasApiKey: false,
				apiKeySource: "none",
				apiKeyRestricted: false
			} : keyMeta;
			const keyTone = effectiveKeyMeta.apiKeyRestricted ? "warning" : effectiveKeyMeta.hasApiKey ? "success" : "neutral";
			const keyLabel = effectiveKeyMeta.apiKeyRestricted ? t("settings.apiKey.restricted") : effectiveKeyMeta.hasApiKey ? `${t("settings.apiKey.present")} (${t(`settings.apiKey.source.${effectiveKeyMeta.apiKeySource}`)})` : t("settings.apiKey.missing");
			const modelsData = modelsState.data;
			const sttModels = Array.isArray(modelsData?.sttModels) ? modelsData.sttModels : [];
			const providerModels = Array.isArray(modelsData?.models) ? modelsData.models : [];
			const audioModels = providerModels.filter((m) => m?.audioInput === true);
			const otherModels = providerModels.filter((m) => m?.audioInput !== true);
			const modelError = modelsState.error || (typeof modelsData?.error === "string" ? modelsData.error : "");
			const isLoadingModels = modelsState.loading;
			let sttGroups = [];
			if (sttModels.length > 0) sttGroups = [{
				label: t("settings.combo.group.stt"),
				items: sttModels,
				tone: "stt"
			}];
			else if (providerModels.length > 0) sttGroups = [{
				label: t("settings.combo.group.sttFallback"),
				items: providerModels,
				tone: "all"
			}];
			const chatAudioGroups = [];
			if (audioModels.length > 0) chatAudioGroups.push({
				label: t("settings.combo.group.audio"),
				items: audioModels,
				tone: "audio"
			});
			if (otherModels.length > 0) chatAudioGroups.push({
				label: t("settings.combo.group.other"),
				items: otherModels,
				tone: "all"
			});
			const fixerProviderModels = providerModels.filter((m) => !fixerModels.some((f) => f.id === m.id));
			const fixerGroups = [];
			if (fixerModels.length > 0) fixerGroups.push({
				label: t("settings.combo.group.dsh"),
				items: fixerModels,
				tone: "dsh"
			});
			if (fixerProviderModels.length > 0) fixerGroups.push({
				label: t("settings.combo.group.provider"),
				items: fixerProviderModels,
				tone: "all"
			});
			let sttMeta = "";
			if (sttModels.length > 0) sttMeta = "/models/stt";
			else if (providerModels.length > 0) sttMeta = "fallback: /models";
			const chatMeta = providerModels.length > 0 ? "audioInput: true ↑" : "";
			const fixerMeta = providerModels.length > 0 ? "ctx.llm ↑ + /models" : "ctx.llm";
			const comboLabels = {
				openList: t("settings.combo.open"),
				empty: t("settings.combo.empty"),
				noMatch: (q) => fmt(t("settings.combo.noMatch"), { q }),
				remaining: (n) => fmt(t("settings.combo.remaining"), { n }),
				customValue: (v) => fmt(t("settings.combo.customValue"), { value: v })
			};
			const availableDshProvider = providers.find((p) => p.hasApiKey);
			const switchToDshProvider = (provider) => {
				const updated = {
					...form,
					sttSource: "dsh-provider",
					sttProviderId: provider.id
				};
				setForm(updated);
				setSavedNotice(false);
				loadModels(updated);
			};
			const refreshModels = () => {
				loadModels(form, { refresh: true });
			};
			const save = async (event) => {
				event.preventDefault();
				setSaving(true);
				setErr("");
				setSavedNotice(false);
				try {
					const res = await fetch(`${API_BASE}/config`, {
						method: "POST",
						headers: { "content-type": "application/json" },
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
							glossary: form.glossaryText
						})
					});
					const payload = await res.json().catch(() => ({}));
					if (!res.ok) throw new Error(payload?.error || `HTTP ${res.status}`);
					const nextForm = toFormState(payload);
					setForm(nextForm);
					setBaseline(nextForm);
					setKeyMeta({
						hasApiKey: Boolean(payload.hasApiKey),
						apiKeySource: payload.apiKeySource || "none",
						apiKeyRestricted: Boolean(payload.apiKeyRestricted)
					});
					setSavedNotice(true);
					loadModels(nextForm);
				} catch (error) {
					setErr(error instanceof Error ? error.message : String(error));
				} finally {
					setSaving(false);
				}
			};
			if (loading) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: "cvi-hint",
				children: t("settings.loading")
			});
			let statusClass = "cvi-models-status cvi-status-ok";
			if (isLoadingModels) statusClass = "cvi-models-status cvi-status-loading";
			else if (modelError) statusClass = "cvi-models-status cvi-status-warn";
			let statusContent;
			if (isLoadingModels) statusContent = /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("settings.status.loading") });
			else if (modelError) statusContent = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: form.sttSource === "custom" ? fmt(t("settings.status.customError"), { error: modelError }) : fmt(t("settings.status.error"), { error: modelError }) }), form.sttSource === "custom" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: "cvi-hint",
				children: [" ", t("settings.status.customHint")]
			})] });
			else statusContent = /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: fmt(t("settings.status.summary"), {
				stt: sttModels.length,
				audio: audioModels.length,
				provider: providerModels.length
			}) });
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
				className: "cvi-settings",
				onSubmit: save,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "cvi-hint",
						children: t("settings.intro")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: "cvi-card",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-card-head",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
									className: "cvi-card-title",
									children: t("settings.sttCard")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tag, {
									tone: keyTone,
									children: keyLabel
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: statusClass,
								role: "status",
								children: [statusContent, /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "cvi-row",
									children: [
										!isLoadingModels && modelsData?.cached && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "cvi-hint",
											children: t("settings.status.cached")
										}),
										form.sttSource === "custom" && modelError && availableDshProvider && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
											variant: "outline",
											size: "sm",
											type: "button",
											disabled: saving,
											onClick: () => switchToDshProvider(availableDshProvider),
											children: fmt(t("settings.status.switchToDsh"), { name: availableDshProvider.displayName })
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
											variant: "outline",
											size: "sm",
											type: "button",
											disabled: saving || isLoadingModels,
											onClick: refreshModels,
											children: t("settings.refreshModels")
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "cvi-label",
									children: t("settings.source")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.SegmentedControl, {
									id: "cvi-stt-source",
									label: t("settings.source"),
									disabled: saving,
									value: form.sttSource,
									options: [{
										value: "dsh-provider",
										label: t("settings.source.dsh")
									}, {
										value: "custom",
										label: t("settings.source.custom")
									}],
									onChange: (next) => {
										const updated = {
											...form,
											sttSource: next,
											sttProviderId: next === "dsh-provider" && !form.sttProviderId && providers[0] ? providers[0].id : form.sttProviderId
										};
										setForm(updated);
										setSavedNotice(false);
										loadModels(updated);
									}
								})]
							}),
							form.sttSource === "dsh-provider" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
									className: "cvi-label",
									htmlFor: "cvi-dsh-provider",
									children: t("settings.dshProvider")
								}), providers.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "cvi-hint",
									children: t("settings.dshProvider.empty")
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
									id: "cvi-dsh-provider",
									className: "cvi-select",
									disabled: saving,
									value: form.sttProviderId,
									onChange: (e) => {
										const updated = {
											...form,
											sttProviderId: e.target.value
										};
										setForm(updated);
										setSavedNotice(false);
										loadModels(updated);
									},
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
										value: "",
										children: t("settings.dshProvider.placeholder")
									}), providers.map((p) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("option", {
										value: p.id,
										children: [
											p.displayName,
											" — ",
											p.baseUrl
										]
									}, p.id))]
								})]
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
									className: "cvi-label",
									htmlFor: "cvi-base-url",
									children: t("settings.baseUrl")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
									id: "cvi-base-url",
									disabled: saving,
									value: form.proxyBaseUrl,
									placeholder: "https://9router.henmio.com/v1",
									onChange: (e) => {
										setForm({
											...form,
											proxyBaseUrl: e.target.value
										});
										setSavedNotice(false);
									}
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "cvi-label",
									children: t("settings.sttMode")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.SegmentedControl, {
									id: "cvi-stt-mode",
									label: t("settings.sttMode"),
									disabled: saving,
									value: form.sttMode,
									options: [
										{
											value: "auto",
											label: t("settings.mode.auto")
										},
										{
											value: "transcriptions",
											label: t("settings.mode.transcriptions")
										},
										{
											value: "chat-audio",
											label: t("settings.mode.chatAudio")
										}
									],
									onChange: (next) => {
										setForm({
											...form,
											sttMode: next
										});
										setSavedNotice(false);
									}
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ModelCombobox, {
								id: "cvi-stt-model",
								label: t("settings.sttModel"),
								meta: sttMeta,
								value: form.sttModel,
								onChange: (value) => {
									setForm({
										...form,
										sttModel: value
									});
									setSavedNotice(false);
								},
								groups: sttGroups,
								disabled: saving,
								loading: isLoadingModels,
								placeholder: t("settings.sttModel.placeholder"),
								hint: t("settings.sttModel.hint"),
								labels: comboLabels
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ModelCombobox, {
								id: "cvi-chat-audio-model",
								label: t("settings.chatAudioModel"),
								meta: chatMeta,
								value: form.chatAudioModel,
								onChange: (value) => {
									setForm({
										...form,
										chatAudioModel: value
									});
									setSavedNotice(false);
								},
								groups: chatAudioGroups,
								disabled: saving,
								loading: isLoadingModels,
								placeholder: t("settings.chatAudioModel.placeholder"),
								hint: t("settings.chatAudioModel.hint"),
								labels: comboLabels
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "cvi-label",
									children: t("settings.language")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.SegmentedControl, {
									id: "cvi-language",
									label: t("settings.language"),
									disabled: saving,
									value: form.language,
									options: [
										{
											value: "vi",
											label: "Tiếng Việt"
										},
										{
											value: "en",
											label: "English"
										},
										{
											value: "auto",
											label: "Auto"
										}
									],
									onChange: (next) => {
										setForm({
											...form,
											language: next
										});
										setSavedNotice(false);
									}
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: "cvi-card",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								className: "cvi-card-title",
								children: t("settings.fixerCard")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ModelCombobox, {
								id: "cvi-fixer-model",
								label: t("settings.fixerModel"),
								meta: fixerMeta,
								value: form.fixerModel,
								onChange: (value) => {
									setForm({
										...form,
										fixerModel: value
									});
									setSavedNotice(false);
								},
								groups: fixerGroups,
								disabled: saving,
								loading: isLoadingModels,
								placeholder: t("settings.fixerModel.placeholder"),
								hint: t("settings.fixerModel.hint"),
								labels: comboLabels
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-switch-row",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "cvi-label",
									children: t("settings.autoFix")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "cvi-hint",
									children: t("settings.autoFix.hint")
								})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Switch, {
									checked: form.autoFix,
									disabled: saving,
									label: t("settings.autoFix"),
									onChange: (next) => {
										setForm({
											...form,
											autoFix: next
										});
										setSavedNotice(false);
									}
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-switch-row",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "cvi-label",
									children: t("settings.sendContext")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "cvi-hint",
									children: t("settings.sendContext.hint")
								})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Switch, {
									checked: form.sendContext,
									disabled: saving,
									label: t("settings.sendContext"),
									onChange: (next) => {
										setForm({
											...form,
											sendContext: next
										});
										setSavedNotice(false);
									}
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
									className: "cvi-label",
									htmlFor: "cvi-glossary",
									children: t("settings.glossary")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
									id: "cvi-glossary",
									className: "cvi-textarea",
									rows: 3,
									disabled: saving,
									value: form.glossaryText,
									onChange: (e) => {
										setForm({
											...form,
											glossaryText: e.target.value
										});
										setSavedNotice(false);
									}
								})]
							})
						]
					}),
					err && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "cvi-error",
						role: "alert",
						children: err
					}),
					(dirty || saving || savedNotice) && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "cvi-save-bar",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "cvi-hint",
							children: saving ? t("settings.saving") : dirty ? t("settings.unsaved") : t("settings.saved")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "cvi-row",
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
		* Browser entry for `@local/dsh-context-voice-input`.
		* Mounts the compact mic trigger into `conversation.input.activity`, the mobile-first
		* voice dock into `conversation.input.dock` (order 30, below todo/queue), and registers
		* `VoiceSettings` inside `vt-agents -> Settings`.
		*/
		const inject = ["slots", "locale"];
		function ensureStyle() {
			if (typeof document === "undefined") return;
			const existing = document.getElementById("cvi-style");
			if (existing) {
				existing.textContent = styles_default;
				return;
			}
			const style = document.createElement("style");
			style.id = "cvi-style";
			style.textContent = styles_default;
			document.head.appendChild(style);
		}
		function apply(ctx) {
			ensureStyle();
			ctx.effect(() => ctx.locale.register(NAMESPACE, {
				en: EN,
				vi: VI
			}), "context-voice-input: locale");
			const t = ctx.locale.bind(NAMESPACE);
			const VoiceActivity = createVoiceActivity();
			const VoiceDock = createVoiceDock();
			ctx.effect(() => ctx.slots.inject("conversation.input.activity", () => ctx.slots.register({
				name: "conversation.input.activity",
				locale: NAMESPACE
			}, VoiceActivity)), "context-voice-input: activity slot");
			ctx.effect(() => ctx.slots.inject("conversation.input.dock", () => ctx.slots.register({
				name: "conversation.input.dock",
				id: "context-voice",
				order: 30,
				locale: NAMESPACE
			}, VoiceDock)), "context-voice-input: dock slot");
			const registerIntoRegistry = (registry) => registry.register({
				id: "voice",
				label: () => t("panel.label"),
				order: 10,
				render: () => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(VoiceSettings, { t })
			});
			if (typeof ctx.inject === "function") ctx.inject(["vtAgentsSettings"], (scope) => {
				scope.effect(() => registerIntoRegistry(scope.vtAgentsSettings), "context-voice-input: vt-agents settings");
			});
			else if (globalThis.__vtAgentsSettings__) ctx.effect(() => registerIntoRegistry(globalThis.__vtAgentsSettings__), "context-voice-input: vt-agents settings");
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
