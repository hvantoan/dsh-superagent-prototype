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
		var styles_default = ".cvi-root {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  font: var(--dsw-font-xxs-12, 12px/1.3 system-ui, sans-serif);\n  color: var(--dsw-alias-label-primary, inherit);\n}\n.cvi-icon-btn {\n  min-width: 28px;\n  padding-inline: 6px;\n}\n.cvi-bar {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 28px;\n  padding: 0 6px;\n  border-radius: 999px;\n  border: 0.5px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.3));\n  background: var(--dsw-alias-bg-layer-1, rgba(128, 128, 128, 0.1));\n}\n.cvi-wave {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  height: 16px;\n}\n.cvi-wave-bar {\n  width: 2px;\n  border-radius: 2px;\n  background: var(--dsw-alias-state-business-primary, #4f7cff);\n  transition: height 70ms linear;\n}\n.cvi-status {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  max-width: 196px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 12px;\n  color: var(--dsw-alias-label-secondary, inherit);\n}\n.cvi-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 24px;\n  padding: 0 4px 0 8px;\n  border-radius: 999px;\n  border: 0.5px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.3));\n  background: var(--dsw-alias-bg-layer-1, rgba(128, 128, 128, 0.12));\n  color: var(--dsw-alias-label-secondary, inherit);\n  font-size: 11px;\n}\n.cvi-settings {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  max-width: 720px;\n}\n.cvi-card {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 16px;\n  border-radius: 14px;\n  border: 0.5px solid var(--dsw-alias-border-l3, rgba(128, 128, 128, 0.25));\n  background: var(--dsw-alias-bg-layer-1, transparent);\n}\n.cvi-card-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.cvi-card-title {\n  margin: 0;\n  font-size: 14px;\n  line-height: 20px;\n  font-weight: 600;\n  color: var(--dsw-alias-label-primary, inherit);\n}\n.cvi-field {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n}\n.cvi-label {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--dsw-alias-label-secondary, inherit);\n}\n.cvi-hint {\n  margin: 0;\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-tertiary, inherit);\n}\n.cvi-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.cvi-row-grow {\n  flex: 1 1 220px;\n  min-width: 0;\n}\n.cvi-switch-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 4px 0;\n}\n.cvi-select,\n.cvi-textarea {\n  width: 100%;\n  box-sizing: border-box;\n  padding: 7px 10px;\n  border-radius: 8px;\n  border: 0.5px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.3));\n  background: var(--dsw-alias-bg-base, transparent);\n  color: var(--dsw-alias-label-primary, inherit);\n  font: inherit;\n  font-size: 13px;\n}\n.cvi-select:focus-visible,\n.cvi-textarea:focus-visible {\n  outline: 2px solid var(--dsw-alias-brand-primary, #4f7cff);\n  outline-offset: -1px;\n}\n.cvi-save-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 10px 14px;\n  border-radius: 12px;\n  border: 0.5px solid var(--dsw-alias-border-l3, rgba(128, 128, 128, 0.25));\n  background: var(--dsw-alias-bg-layer-1, transparent);\n}\n.cvi-error {\n  margin: 0;\n  font-size: 12px;\n  color: var(--dsw-alias-state-error-primary, #e06c75);\n}\n";
		//#endregion
		//#region src/client/locales.js
		const NAMESPACE = "contextVoiceInput";
		const EN = {
			"panel.label": "Voice Input",
			"mic.label": "Dictate with context (Alt+Space)",
			"mic.stop": "Stop recording",
			"mic.cancel": "Cancel recording",
			"mic.retry": "Record again",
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
			"mic.label": "Đọc giọng nói theo ngữ cảnh (Alt+Space)",
			"mic.stop": "Dừng ghi âm",
			"mic.cancel": "Hủy ghi âm",
			"mic.retry": "Ghi lại",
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
		//#region src/client/VoiceActivity.jsx
		/**
		* Composer microphone activity (`conversation.input.activity`) using DSH UI primitives.
		* The gear button is a 1-click shortcut to `vt-agents -> Settings -> Voice Input`.
		*/
		const API_BASE$1 = "/context-voice";
		const REVERT_PILL_MS = 12e3;
		function MicIcon() {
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
		function StopIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				width: "12",
				height: "12",
				viewBox: "0 0 24 24",
				fill: "currentColor",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
					x: "5",
					y: "5",
					width: "14",
					height: "14",
					rx: "2"
				})
			});
		}
		function CloseIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				width: "13",
				height: "13",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2",
				strokeLinecap: "round",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M18 6L6 18M6 6l12 12" })
			});
		}
		function GearIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: "14",
				height: "14",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.8",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					cx: "12",
					cy: "12",
					r: "3"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" })]
			});
		}
		function Waveform({ recording }) {
			const [levels, setLevels] = (0, react.useState)([
				3,
				5,
				4,
				6,
				4,
				5,
				3
			]);
			(0, react.useEffect)(() => {
				if (!recording) return;
				const timer = window.setInterval(() => {
					const rms = recording.amplitude();
					const scaled = Math.min(14, Math.max(3, Math.round(rms * 140)));
					setLevels((prev) => [...prev.slice(1), scaled]);
				}, 80);
				return () => window.clearInterval(timer);
			}, [recording]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: "cvi-wave",
				"aria-hidden": "true",
				children: levels.map((h, idx) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "cvi-wave-bar",
					style: { height: `${h}px` }
				}, idx))
			});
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
		function createVoiceActivity({ onOpenSettings, canOpenSettings }) {
			return function VoiceActivity({ sessionId, useInput, inputActions, locked, onActiveChange, t }) {
				const inputSnap = useInput((s) => s);
				const inputSnapRef = (0, react.useRef)(inputSnap);
				inputSnapRef.current = inputSnap;
				const [phase, setPhase] = (0, react.useState)("idle");
				const [message, setMessage] = (0, react.useState)("");
				const [pendingText, setPendingText] = (0, react.useState)("");
				const [revertInfo, setRevertInfo] = (0, react.useState)(null);
				const [settingsAvailable, setSettingsAvailable] = (0, react.useState)(() => canOpenSettings());
				const [limits, setLimits] = (0, react.useState)({
					maxDurationSeconds: 120,
					maxAudioBytes: 8388608,
					autoFix: true
				});
				const activeRef = (0, react.useRef)(null);
				const genRef = (0, react.useRef)(0);
				const revertTimerRef = (0, react.useRef)(null);
				const startRef = (0, react.useRef)(null);
				const finishRef = (0, react.useRef)(null);
				const cancelRef = (0, react.useRef)(null);
				const lockedRef = (0, react.useRef)(locked);
				lockedRef.current = locked;
				(0, react.useEffect)(() => {
					const sync = () => setSettingsAvailable(canOpenSettings());
					sync();
					window.addEventListener("dsh:vt-agents-settings-ready", sync);
					return () => window.removeEventListener("dsh:vt-agents-settings-ready", sync);
				}, [sessionId]);
				const expanded = phase !== "idle";
				(0, react.useLayoutEffect)(() => {
					onActiveChange?.(expanded);
					return () => {
						onActiveChange?.(false);
					};
				}, [expanded, onActiveChange]);
				const clearRevertSoon = (0, react.useCallback)(() => {
					if (revertTimerRef.current) window.clearTimeout(revertTimerRef.current);
					revertTimerRef.current = window.setTimeout(() => setRevertInfo(null), REVERT_PILL_MS);
				}, []);
				const cancel = (0, react.useCallback)(() => {
					genRef.current++;
					const active = activeRef.current;
					activeRef.current = null;
					if (active) {
						if (active.timer) window.clearTimeout(active.timer);
						if (active.phaseTimer) window.clearTimeout(active.phaseTimer);
						active.abort.abort();
						active.recording.dispose().catch(() => {});
					}
					setPendingText("");
					setMessage("");
					setPhase("idle");
				}, []);
				(0, react.useEffect)(() => {
					if (revertTimerRef.current) {
						window.clearTimeout(revertTimerRef.current);
						revertTimerRef.current = null;
					}
					setRevertInfo(null);
					cancel();
				}, [cancel, sessionId]);
				const localizeError = (0, react.useCallback)((error) => {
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
				}, [t]);
				const finish = (0, react.useCallback)(async () => {
					const active = activeRef.current;
					if (!active || active.phase !== "recording") return;
					active.phase = "transcribing";
					const run = genRef.current;
					if (active.timer) window.clearTimeout(active.timer);
					setPhase("transcribing");
					try {
						const wavBytes = await active.recording.stop(active.maxDurationSeconds);
						if (run !== genRef.current) return;
						if (wavBytes.byteLength > active.maxAudioBytes) {
							setMessage(t("error.generic"));
							setPhase("feedback");
							return;
						}
						if (active.autoFix) active.phaseTimer = window.setTimeout(() => {
							if (run === genRef.current && activeRef.current === active) setPhase("refining");
						}, 900);
						const meta = readDraftMeta(inputSnapRef.current);
						const response = await fetch(`${API_BASE$1}/transcribe`, {
							method: "POST",
							headers: { "content-type": "application/json" },
							body: JSON.stringify({
								sessionId,
								audioBase64: audioBase64(wavBytes),
								draftBeforeCursor: meta.draftBeforeCursor,
								references: meta.references
							}),
							signal: active.abort.signal
						});
						if (active.phaseTimer) window.clearTimeout(active.phaseTimer);
						if (run !== genRef.current) return;
						const payload = await response.json().catch(() => ({}));
						if (!response.ok) {
							setMessage(payload?.error || t("error.generic"));
							setPhase("feedback");
							return;
						}
						const finalText = typeof payload?.text === "string" ? payload.text : "";
						const rawText = typeof payload?.rawText === "string" ? payload.rawText : finalText;
						if (!finalText) {
							setMessage(t("status.empty"));
							setPhase("feedback");
							return;
						}
						if (!inputActions.insertText(finalText, active.span)) {
							setPendingText(finalText);
							setMessage(t("status.conflict"));
							setPhase("feedback");
							return;
						}
						if (payload.fixed && rawText && rawText !== finalText) {
							setRevertInfo({
								rawText,
								fixedText: finalText,
								showingRaw: false
							});
							clearRevertSoon();
						} else setRevertInfo(null);
						setPhase("idle");
					} catch (error) {
						if (active.phaseTimer) window.clearTimeout(active.phaseTimer);
						if (run === genRef.current) {
							setMessage(localizeError(error));
							setPhase("feedback");
						}
					} finally {
						if (run === genRef.current) activeRef.current = null;
					}
				}, [
					clearRevertSoon,
					inputActions,
					localizeError,
					sessionId,
					t
				]);
				const start = (0, react.useCallback)(async () => {
					if (locked || activeRef.current) return;
					const run = ++genRef.current;
					const recording = new Recording();
					const active = {
						recording,
						abort: new AbortController(),
						span: inputActions.captureInsertion(),
						phase: "requesting",
						maxDurationSeconds: limits.maxDurationSeconds,
						maxAudioBytes: limits.maxAudioBytes,
						autoFix: limits.autoFix,
						timer: null,
						phaseTimer: null
					};
					activeRef.current = active;
					setPendingText("");
					setMessage("");
					setPhase("requesting");
					fetch(`${API_BASE$1}/config`, {
						cache: "no-store",
						signal: active.abort.signal
					}).then((res) => res.ok ? res.json() : null).then((cfg) => {
						if (cfg && run === genRef.current) {
							const nextLimits = {
								maxDurationSeconds: cfg.maxDurationSeconds || 120,
								maxAudioBytes: cfg.maxAudioBytes || 8388608,
								autoFix: cfg.autoFix !== false
							};
							setLimits((prev) => prev.maxDurationSeconds === nextLimits.maxDurationSeconds && prev.maxAudioBytes === nextLimits.maxAudioBytes && prev.autoFix === nextLimits.autoFix ? prev : nextLimits);
							if (activeRef.current) Object.assign(activeRef.current, nextLimits);
						}
					}).catch(() => {});
					const meta = readDraftMeta(inputSnapRef.current);
					fetch(`${API_BASE$1}/prefetch`, {
						method: "POST",
						headers: { "content-type": "application/json" },
						body: JSON.stringify({
							sessionId,
							draftBeforeCursor: meta.draftBeforeCursor,
							references: meta.references
						}),
						signal: active.abort.signal
					}).catch(() => {});
					try {
						await recording.start((error) => {
							if (run !== genRef.current || activeRef.current !== active || active.phase === "transcribing") return;
							activeRef.current = null;
							if (active.timer) window.clearTimeout(active.timer);
							active.abort.abort();
							setMessage(localizeError(error));
							setPhase("feedback");
						});
						if (run !== genRef.current || activeRef.current !== active) return;
						active.phase = "recording";
						setPhase("recording");
						active.timer = window.setTimeout(() => {
							finish();
						}, active.maxDurationSeconds * 1e3);
					} catch (error) {
						await recording.dispose().catch(() => {});
						if (run === genRef.current) {
							activeRef.current = null;
							setMessage(localizeError(error));
							setPhase("feedback");
						}
					}
				}, [
					finish,
					inputActions,
					limits,
					localizeError,
					locked,
					sessionId
				]);
				const toggleRevert = (0, react.useCallback)(() => {
					if (!revertInfo) return;
					const currentSnap = inputSnapRef.current;
					const currentDraft = typeof currentSnap?.draft === "string" ? currentSnap.draft : "";
					const hasChips = Array.isArray(currentSnap?.occurrences) && currentSnap.occurrences.length > 0;
					const fromText = revertInfo.showingRaw ? revertInfo.rawText : revertInfo.fixedText;
					const toText = revertInfo.showingRaw ? revertInfo.fixedText : revertInfo.rawText;
					if (hasChips || !currentDraft.includes(fromText) || typeof inputActions.setDraft !== "function") {
						setRevertInfo(null);
						return;
					}
					const idx = currentDraft.lastIndexOf(fromText);
					inputActions.setDraft(currentDraft.slice(0, idx) + toText + currentDraft.slice(idx + fromText.length));
					setRevertInfo({
						...revertInfo,
						showingRaw: !revertInfo.showingRaw
					});
					clearRevertSoon();
				}, [
					clearRevertSoon,
					inputActions,
					revertInfo
				]);
				startRef.current = start;
				finishRef.current = finish;
				cancelRef.current = cancel;
				(0, react.useEffect)(() => {
					const onKeyDown = (event) => {
						if (event.key === "Escape" && activeRef.current) {
							event.preventDefault();
							cancelRef.current?.();
							return;
						}
						if (shouldTriggerHotkey(event)) {
							event.preventDefault();
							if (activeRef.current?.phase === "recording") finishRef.current?.();
							else if (!activeRef.current && !lockedRef.current) startRef.current?.();
						}
					};
					document.addEventListener("keydown", onKeyDown);
					return () => {
						document.removeEventListener("keydown", onKeyDown);
					};
				}, []);
				(0, react.useEffect)(() => () => {
					if (revertTimerRef.current) window.clearTimeout(revertTimerRef.current);
					cancelRef.current?.();
				}, []);
				const insertPending = () => {
					if (pendingText && inputActions.insertText(pendingText, inputActions.captureInsertion())) {
						setPendingText("");
						setPhase("idle");
					}
				};
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "cvi-root",
					children: !expanded ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
						revertInfo && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: "cvi-pill",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("revert.fixed") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
								variant: "ghost",
								size: "sm",
								onClick: toggleRevert,
								children: t(revertInfo.showingRaw ? "revert.restore" : "revert.raw")
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tooltip, {
							label: t("mic.label"),
							side: "top",
							portal: true,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
								variant: "toolbar",
								size: "sm",
								className: "cvi-icon-btn",
								disabled: locked,
								"aria-label": t("mic.label"),
								onMouseDown: (e) => e.preventDefault(),
								onClick: () => void start(),
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MicIcon, {})
							})
						}),
						settingsAvailable && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tooltip, {
							label: t("mic.settings"),
							side: "top",
							portal: true,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
								variant: "toolbar",
								size: "sm",
								className: "cvi-icon-btn",
								"aria-label": t("mic.settings"),
								onMouseDown: (e) => e.preventDefault(),
								onClick: () => onOpenSettings(),
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(GearIcon, {})
							})
						})
					] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "cvi-bar",
						"data-cvi-phase": phase,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
								variant: "ghost",
								size: "sm",
								className: "cvi-icon-btn",
								"aria-label": t("mic.cancel"),
								onClick: cancel,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CloseIcon, {})
							}),
							phase === "recording" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Waveform, { recording: activeRef.current?.recording }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: "cvi-status",
								role: "status",
								title: pendingText || message,
								children: [(phase === "requesting" || phase === "transcribing" || phase === "refining") && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.StateDot, {
									state: "ongoing",
									size: 10
								}), phase === "feedback" ? message : t(`status.${phase}`)]
							}),
							phase === "recording" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
								variant: "ghost",
								size: "sm",
								className: "cvi-icon-btn",
								"aria-label": t("mic.stop"),
								onClick: () => void finish(),
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StopIcon, {})
							}),
							phase === "feedback" && pendingText && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
								variant: "primary",
								size: "sm",
								onClick: insertPending,
								children: t("status.insert")
							}),
							phase === "feedback" && !pendingText && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
								variant: "ghost",
								size: "sm",
								className: "cvi-icon-btn",
								"aria-label": t("mic.retry"),
								disabled: locked,
								onClick: () => void start(),
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MicIcon, {})
							})
						]
					})
				});
			};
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
			const [sttModels, setSttModels] = (0, react.useState)([]);
			const [fixerModels, setFixerModels] = (0, react.useState)([]);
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
			const loadSttModels = (0, react.useCallback)(async (targetForm, outerSignal) => {
				const reqId = ++modelsReqRef.current;
				modelsAbortRef.current?.abort();
				if (targetForm.sttSource === "dsh-provider" && !targetForm.sttProviderId) {
					setSttModels([]);
					return;
				}
				const controller = new AbortController();
				modelsAbortRef.current = controller;
				const onOuterAbort = () => controller.abort();
				outerSignal?.addEventListener("abort", onOuterAbort, { once: true });
				try {
					const params = new URLSearchParams({ source: targetForm.sttSource });
					if (targetForm.sttSource === "dsh-provider") params.set("providerId", targetForm.sttProviderId);
					else if (targetForm.proxyBaseUrl) params.set("baseUrl", targetForm.proxyBaseUrl);
					const res = await fetch(`${API_BASE}/models?${params.toString()}`, {
						cache: "no-store",
						signal: controller.signal
					});
					if (!res.ok || reqId !== modelsReqRef.current) return;
					const data = await res.json().catch(() => null);
					if (reqId === modelsReqRef.current && Array.isArray(data?.models)) setSttModels(data.models);
				} catch {} finally {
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
					loadSttModels(nextForm, controller.signal);
				}).catch((error) => {
					if (!controller.signal.aborted) setErr(error instanceof Error ? error.message : String(error));
				}).finally(() => {
					if (!controller.signal.aborted) setLoading(false);
				});
				return () => controller.abort();
			}, [loadSttModels]);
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
					loadSttModels(nextForm);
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
										loadSttModels(updated);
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
										loadSttModels(updated);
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
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-field",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
										className: "cvi-label",
										htmlFor: "cvi-stt-model",
										children: t("settings.sttModel")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "cvi-row",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: "cvi-row-grow",
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
												id: "cvi-stt-model",
												list: "cvi-stt-models",
												disabled: saving,
												value: form.sttModel,
												onChange: (e) => {
													setForm({
														...form,
														sttModel: e.target.value
													});
													setSavedNotice(false);
												}
											})
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
											variant: "outline",
											size: "sm",
											type: "button",
											disabled: saving,
											onClick: () => void loadSttModels(form),
											children: t("settings.refreshModels")
										})]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("datalist", {
										id: "cvi-stt-models",
										children: sttModels.map((m) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
											value: m.id,
											children: m.name
										}, m.id))
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
									className: "cvi-label",
									htmlFor: "cvi-chat-audio-model",
									children: t("settings.chatAudioModel")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
									id: "cvi-chat-audio-model",
									disabled: saving,
									value: form.chatAudioModel,
									onChange: (e) => {
										setForm({
											...form,
											chatAudioModel: e.target.value
										});
										setSavedNotice(false);
									}
								})]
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
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-field",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
										className: "cvi-label",
										htmlFor: "cvi-fixer-model",
										children: t("settings.fixerModel")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
										id: "cvi-fixer-model",
										list: "cvi-fixer-models",
										disabled: saving,
										value: form.fixerModel,
										onChange: (e) => {
											setForm({
												...form,
												fixerModel: e.target.value
											});
											setSavedNotice(false);
										}
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("datalist", {
										id: "cvi-fixer-models",
										children: fixerModels.map((m) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
											value: m.id,
											children: m.key
										}, m.key))
									})
								]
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
		* Mounts `VoiceActivity` into `conversation.input.activity` and registers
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
		function getRegistry(ctx) {
			return (typeof ctx.get === "function" ? ctx.get("vtAgentsSettings") : ctx.vtAgentsSettings) || globalThis.__vtAgentsSettings__;
		}
		function apply(ctx) {
			ensureStyle();
			ctx.effect(() => ctx.locale.register(NAMESPACE, {
				en: EN,
				vi: VI
			}), "context-voice-input: locale");
			const t = ctx.locale.bind(NAMESPACE);
			const VoiceActivity = createVoiceActivity({
				canOpenSettings: () => Boolean(getRegistry(ctx)),
				onOpenSettings: () => {
					getRegistry(ctx)?.open("voice");
				}
			});
			ctx.effect(() => ctx.slots.inject("conversation.input.activity", () => ctx.slots.register({
				name: "conversation.input.activity",
				locale: NAMESPACE
			}, VoiceActivity)), "context-voice-input: activity slot");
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
