window.__ModuleLoader__.load({
	id: "@local/dsh-context-voice-input",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_dom = require("react-dom");
		let react_jsx_runtime = require("react/jsx-runtime");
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
		//#region src/client/index.jsx
		/**
		* Context-aware voice input composer activity for DSH Web.
		*
		* Mounts into `conversation.input.activity` (single-occupant slot) and portals
		* its settings popover to `document.body` so the composer card never clips it.
		*/
		const NAMESPACE = "contextVoiceInput";
		const API_BASE = "/context-voice";
		const REVERT_PILL_MS = 12e3;
		const inject = ["slots", "locale"];
		const EN = {
			"mic.label": "Dictate with context (Alt+Space)",
			"mic.stop": "Stop recording",
			"mic.cancel": "Cancel recording",
			"mic.retry": "Record again",
			"mic.settings": "Voice input settings",
			"status.requesting": "Allow mic…",
			"status.recording": "Listening…",
			"status.transcribing": "Transcribing…",
			"status.refining": "Refining with context…",
			"status.empty": "No speech detected",
			"status.conflict": "Draft changed while transcribing",
			"status.insert": "Insert",
			"status.dismiss": "Dismiss",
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
			"settings.title": "Context Voice Input",
			"settings.baseUrl": "9Router Base URL",
			"settings.sttMode": "STT Transport",
			"settings.mode.auto": "Auto (transcriptions → chat-audio)",
			"settings.mode.transcriptions": "/audio/transcriptions",
			"settings.mode.chatAudio": "/chat/completions (input_audio)",
			"settings.sttModel": "STT Model",
			"settings.refreshModels": "Refresh",
			"settings.chatAudioModel": "Chat-audio fallback model",
			"settings.fixerModel": "Context fixer model (ctx.llm)",
			"settings.language": "Language",
			"settings.autoFix": "Auto-fix with context",
			"settings.sendContext": "Send session & git context",
			"settings.glossary": "Glossary (comma or newline separated)",
			"settings.apiKey.present": "Host API key: configured",
			"settings.apiKey.missing": "Host API key: not set (DSH_VOICE_API_KEY / NINEROUTER_API_KEY)",
			"settings.apiKey.restricted": "Host API key withheld (custom URL differs from configured origin)",
			"settings.save": "Save",
			"settings.saving": "Saving…",
			"settings.saved": "Saved",
			"settings.close": "Close"
		};
		const VI = {
			"mic.label": "Đọc giọng nói theo ngữ cảnh (Alt+Space)",
			"mic.stop": "Dừng ghi âm",
			"mic.cancel": "Hủy ghi âm",
			"mic.retry": "Ghi lại",
			"mic.settings": "Cài đặt voice input",
			"status.requesting": "Chờ quyền micro…",
			"status.recording": "Đang nghe…",
			"status.transcribing": "Đang nhận dạng…",
			"status.refining": "Đang chỉnh theo ngữ cảnh…",
			"status.empty": "Không nghe thấy giọng nói",
			"status.conflict": "Bản nháp đã đổi trong lúc xử lý",
			"status.insert": "Chèn",
			"status.dismiss": "Đóng",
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
			"settings.title": "Voice Input theo ngữ cảnh",
			"settings.baseUrl": "9Router Base URL",
			"settings.sttMode": "Chế độ STT",
			"settings.mode.auto": "Tự động (transcriptions → chat-audio)",
			"settings.mode.transcriptions": "/audio/transcriptions",
			"settings.mode.chatAudio": "/chat/completions (input_audio)",
			"settings.sttModel": "Model STT",
			"settings.refreshModels": "Tải lại",
			"settings.chatAudioModel": "Model dự phòng chat-audio",
			"settings.fixerModel": "Model sửa ngữ cảnh (ctx.llm)",
			"settings.language": "Ngôn ngữ",
			"settings.autoFix": "Tự sửa theo ngữ cảnh",
			"settings.sendContext": "Gửi ngữ cảnh hội thoại & git",
			"settings.glossary": "Từ điển dự án (cách nhau dấu phẩy hoặc xuống dòng)",
			"settings.apiKey.present": "API key trên Host: đã cấu hình",
			"settings.apiKey.missing": "API key trên Host: chưa có (DSH_VOICE_API_KEY / NINEROUTER_API_KEY)",
			"settings.apiKey.restricted": "Đã khóa gửi API key Host (URL tùy chỉnh khác origin đã cấu hình)",
			"settings.save": "Lưu",
			"settings.saving": "Đang lưu…",
			"settings.saved": "Đã lưu",
			"settings.close": "Đóng"
		};
		const CSS = `
.cvi-root {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font: var(--dsw-font-xxs-12, 12px/1.3 system-ui, sans-serif);
  color: var(--dsw-alias-label-primary, inherit);
}
.cvi-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  min-width: 28px;
  padding: 0 6px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  cursor: pointer;
}
.cvi-btn:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover, rgba(128, 128, 128, 0.14));
  color: var(--dsw-alias-label-primary, inherit);
}
.cvi-btn:disabled {
  opacity: 0.45;
  cursor: default;
}
.cvi-bar {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 6px;
  border-radius: 999px;
  border: 0.5px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.3));
  background: var(--dsw-alias-bg-layer-1, rgba(128, 128, 128, 0.1));
}
.cvi-wave {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  height: 16px;
}
.cvi-wave-bar {
  width: 2px;
  border-radius: 2px;
  background: var(--dsw-alias-state-business-primary, #4f7cff);
  transition: height 70ms linear;
}
.cvi-status {
  max-width: 190px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, inherit);
}
.cvi-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 8px;
  border-radius: 999px;
  border: 0.5px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.3));
  background: var(--dsw-alias-bg-layer-1, rgba(128, 128, 128, 0.12));
  color: var(--dsw-alias-label-secondary, inherit);
  font-size: 11px;
}
.cvi-link {
  border: 0;
  padding: 0 2px;
  background: transparent;
  color: var(--dsw-alias-state-business-primary, #4f7cff);
  font-size: 11px;
  cursor: pointer;
}
.cvi-link:hover { text-decoration: underline; }
.cvi-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9998;
  background: rgba(0, 0, 0, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
}
.cvi-dialog {
  width: min(440px, calc(100vw - 24px));
  max-height: calc(100vh - 48px);
  overflow: auto;
  padding: 16px;
  border-radius: 12px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.28));
  background: var(--dsw-alias-bg-layer-1, #1e2127);
  color: var(--dsw-alias-label-primary, #e6e8ec);
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.35);
  font: 12px/1.4 system-ui, sans-serif;
}
.cvi-dialog h3 { margin: 0 0 10px; font-size: 14px; font-weight: 600; }
.cvi-field { display: flex; flex-direction: column; gap: 4px; margin-bottom: 10px; }
.cvi-field label { font-size: 11px; color: var(--dsw-alias-label-secondary, #9aa0aa); }
.cvi-field input, .cvi-field select, .cvi-field textarea {
  padding: 6px 8px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.32));
  background: var(--dsw-alias-bg-base, #16181d);
  color: inherit;
  font: inherit;
}
.cvi-row { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
.cvi-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 12px; }
.cvi-primary {
  padding: 6px 12px;
  border-radius: 6px;
  border: 0;
  background: var(--dsw-alias-state-business-primary, #4f7cff);
  color: #fff;
  cursor: pointer;
}
.cvi-secondary {
  padding: 6px 12px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.32));
  background: transparent;
  color: inherit;
  cursor: pointer;
}
.cvi-note { font-size: 11px; color: var(--dsw-alias-label-secondary, #9aa0aa); margin: 4px 0 8px; }
.cvi-error { font-size: 11px; color: var(--dsw-alias-state-error-primary, #e06c75); margin: 4px 0; }
`;
		function ensureStyle() {
			if (typeof document === "undefined") return;
			if (document.getElementById("cvi-style")) return;
			const style = document.createElement("style");
			style.id = "cvi-style";
			style.textContent = CSS;
			document.head.appendChild(style);
		}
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
		function SettingsDialog({ open, onClose, t }) {
			const [loading, setLoading] = (0, react.useState)(false);
			const [saving, setSaving] = (0, react.useState)(false);
			const [models, setModels] = (0, react.useState)([]);
			const [err, setErr] = (0, react.useState)("");
			const [savedNotice, setSavedNotice] = (0, react.useState)(false);
			const [form, setForm] = (0, react.useState)({
				proxyBaseUrl: "https://9router.henmio.com/v1",
				sttMode: "auto",
				sttModel: "groq/whisper-large-v3-turbo",
				chatAudioModel: "google/gemini-2.5-flash-lite",
				fixerModel: "flash",
				language: "vi",
				autoFix: true,
				sendContext: true,
				glossaryText: "",
				hasApiKey: false,
				apiKeyRestricted: false
			});
			const refreshModels = (0, react.useCallback)(async (signal) => {
				try {
					const res = await fetch(`${API_BASE}/models`, {
						cache: "no-store",
						signal
					});
					if (!res.ok) return;
					const data = await res.json().catch(() => null);
					if (Array.isArray(data?.models)) setModels(data.models);
				} catch {}
			}, []);
			(0, react.useEffect)(() => {
				if (!open) return;
				const controller = new AbortController();
				const onKeyDown = (event) => {
					if (event.key === "Escape") {
						event.preventDefault();
						onClose();
					}
				};
				document.addEventListener("keydown", onKeyDown);
				let active = true;
				setLoading(true);
				setErr("");
				setSavedNotice(false);
				fetch(`${API_BASE}/config`, {
					cache: "no-store",
					signal: controller.signal
				}).then((res) => res.ok ? res.json() : Promise.reject(/* @__PURE__ */ new Error(`HTTP ${res.status}`))).then((cfg) => {
					if (!active) return;
					setForm({
						proxyBaseUrl: cfg.proxyBaseUrl || "https://9router.henmio.com/v1",
						sttMode: cfg.sttMode || "auto",
						sttModel: cfg.sttModel || "groq/whisper-large-v3-turbo",
						chatAudioModel: cfg.chatAudioModel || "google/gemini-2.5-flash-lite",
						fixerModel: cfg.fixerModel || "flash",
						language: cfg.language || "vi",
						autoFix: cfg.autoFix !== false,
						sendContext: cfg.sendContext !== false,
						glossaryText: Array.isArray(cfg.glossary) ? cfg.glossary.join(", ") : "",
						hasApiKey: Boolean(cfg.hasApiKey),
						apiKeyRestricted: Boolean(cfg.apiKeyRestricted)
					});
					refreshModels(controller.signal);
				}).catch((error) => {
					if (active && !controller.signal.aborted) setErr(error instanceof Error ? error.message : String(error));
				}).finally(() => {
					if (active) setLoading(false);
				});
				return () => {
					active = false;
					controller.abort();
					document.removeEventListener("keydown", onKeyDown);
				};
			}, [
				open,
				onClose,
				refreshModels
			]);
			if (!open || typeof document === "undefined") return null;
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
					setForm((prev) => ({
						...prev,
						hasApiKey: Boolean(payload.hasApiKey),
						apiKeyRestricted: Boolean(payload.apiKeyRestricted)
					}));
					setSavedNotice(true);
					refreshModels();
				} catch (error) {
					setErr(error instanceof Error ? error.message : String(error));
				} finally {
					setSaving(false);
				}
			};
			return (0, react_dom.createPortal)(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "cvi-backdrop",
				onClick: onClose,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
					className: "cvi-dialog",
					role: "dialog",
					"aria-modal": "true",
					"aria-label": t("settings.title"),
					onClick: (e) => e.stopPropagation(),
					onSubmit: save,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("settings.title") }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "cvi-note",
							children: t(form.apiKeyRestricted ? "settings.apiKey.restricted" : form.hasApiKey ? "settings.apiKey.present" : "settings.apiKey.missing")
						}),
						loading ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "cvi-note",
							children: "…"
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", { children: t("settings.baseUrl") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									value: form.proxyBaseUrl,
									onChange: (e) => setForm({
										...form,
										proxyBaseUrl: e.target.value
									}),
									placeholder: "https://9router.henmio.com/v1"
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", { children: t("settings.sttMode") }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
									value: form.sttMode,
									onChange: (e) => setForm({
										...form,
										sttMode: e.target.value
									}),
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
											value: "auto",
											children: t("settings.mode.auto")
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
											value: "transcriptions",
											children: t("settings.mode.transcriptions")
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
											value: "chat-audio",
											children: t("settings.mode.chatAudio")
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", { children: t("settings.sttModel") }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "cvi-row",
									style: { marginBottom: 0 },
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											style: { flex: 1 },
											list: "cvi-stt-models",
											value: form.sttModel,
											onChange: (e) => setForm({
												...form,
												sttModel: e.target.value
											})
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("datalist", {
											id: "cvi-stt-models",
											children: models.map((m) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
												value: m.id,
												children: m.name
											}, m.id))
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "cvi-secondary",
											onClick: () => void refreshModels(),
											children: t("settings.refreshModels")
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", { children: t("settings.chatAudioModel") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									value: form.chatAudioModel,
									onChange: (e) => setForm({
										...form,
										chatAudioModel: e.target.value
									})
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", { children: t("settings.fixerModel") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									value: form.fixerModel,
									onChange: (e) => setForm({
										...form,
										fixerModel: e.target.value
									})
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", { children: t("settings.language") }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
									value: form.language,
									onChange: (e) => setForm({
										...form,
										language: e.target.value
									}),
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
											value: "vi",
											children: "Tiếng Việt (vi)"
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
											value: "en",
											children: "English (en)"
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
											value: "auto",
											children: "Auto"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-row",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									id: "cvi-autofix",
									type: "checkbox",
									checked: form.autoFix,
									onChange: (e) => setForm({
										...form,
										autoFix: e.target.checked
									})
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
									htmlFor: "cvi-autofix",
									children: t("settings.autoFix")
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-row",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									id: "cvi-sendctx",
									type: "checkbox",
									checked: form.sendContext,
									onChange: (e) => setForm({
										...form,
										sendContext: e.target.checked
									})
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
									htmlFor: "cvi-sendctx",
									children: t("settings.sendContext")
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cvi-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", { children: t("settings.glossary") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
									rows: 3,
									value: form.glossaryText,
									onChange: (e) => setForm({
										...form,
										glossaryText: e.target.value
									})
								})]
							})
						] }),
						err && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "cvi-error",
							children: err
						}),
						savedNotice && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "cvi-note",
							children: t("settings.saved")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "cvi-actions",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "cvi-secondary",
								onClick: onClose,
								children: t("settings.close")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "cvi-primary",
								disabled: saving || loading,
								children: saving ? t("settings.saving") : t("settings.save")
							})]
						})
					]
				})
			}), document.body);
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
		function VoiceActivity({ sessionId, useInput, inputActions, locked, onActiveChange, t }) {
			const inputSnap = useInput((s) => s);
			const inputSnapRef = (0, react.useRef)(inputSnap);
			inputSnapRef.current = inputSnap;
			const [phase, setPhase] = (0, react.useState)("idle");
			const [message, setMessage] = (0, react.useState)("");
			const [pendingText, setPendingText] = (0, react.useState)("");
			const [settingsOpen, setSettingsOpen] = (0, react.useState)(false);
			const [revertInfo, setRevertInfo] = (0, react.useState)(null);
			const [limits, setLimits] = (0, react.useState)({
				maxDurationSeconds: 120,
				maxAudioBytes: 8388608,
				autoFix: true
			});
			const activeRef = (0, react.useRef)(null);
			const genRef = (0, react.useRef)(0);
			const revertTimerRef = (0, react.useRef)(null);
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
					const response = await fetch(`${API_BASE}/transcribe`, {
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
				const effectiveLimits = limits;
				fetch(`${API_BASE}/config`, {
					cache: "no-store",
					signal: active.abort.signal
				}).then((res) => res.ok ? res.json() : null).then((cfg) => {
					if (cfg && run === genRef.current) {
						setLimits({
							maxDurationSeconds: cfg.maxDurationSeconds || 120,
							maxAudioBytes: cfg.maxAudioBytes || 8388608,
							autoFix: cfg.autoFix !== false
						});
						if (activeRef.current) {
							activeRef.current.maxDurationSeconds = cfg.maxDurationSeconds || 120;
							activeRef.current.maxAudioBytes = cfg.maxAudioBytes || 8388608;
							activeRef.current.autoFix = cfg.autoFix !== false;
						}
					}
				}).catch(() => {});
				const recording = new Recording();
				const active = {
					recording,
					abort: new AbortController(),
					span: inputActions.captureInsertion(),
					phase: "requesting",
					maxDurationSeconds: effectiveLimits.maxDurationSeconds,
					maxAudioBytes: effectiveLimits.maxAudioBytes,
					autoFix: effectiveLimits.autoFix,
					timer: null,
					phaseTimer: null
				};
				activeRef.current = active;
				setPendingText("");
				setMessage("");
				setPhase("requesting");
				const meta = readDraftMeta(inputSnapRef.current);
				fetch(`${API_BASE}/prefetch`, {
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
				const nextDraft = currentDraft.slice(0, idx) + toText + currentDraft.slice(idx + fromText.length);
				inputActions.setDraft(nextDraft);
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
			(0, react.useEffect)(() => {
				const onKeyDown = (event) => {
					if (settingsOpen) return;
					if (event.key === "Escape" && activeRef.current) {
						event.preventDefault();
						cancel();
						return;
					}
					if (shouldTriggerHotkey(event)) {
						event.preventDefault();
						if (activeRef.current?.phase === "recording") finish();
						else if (!activeRef.current && !locked) start();
					}
				};
				document.addEventListener("keydown", onKeyDown);
				return () => {
					document.removeEventListener("keydown", onKeyDown);
					if (revertTimerRef.current) window.clearTimeout(revertTimerRef.current);
					cancel();
				};
			}, [
				cancel,
				finish,
				locked,
				settingsOpen,
				start
			]);
			const insertPending = () => {
				if (pendingText && inputActions.insertText(pendingText, inputActions.captureInsertion())) {
					setPendingText("");
					setPhase("idle");
				}
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: "cvi-root",
				children: [!expanded ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					revertInfo && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "cvi-pill",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("revert.fixed") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "cvi-link",
							onClick: toggleRevert,
							children: t(revertInfo.showingRaw ? "revert.restore" : "revert.raw")
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "cvi-btn",
						disabled: locked,
						title: t("mic.label"),
						"aria-label": t("mic.label"),
						onMouseDown: (e) => e.preventDefault(),
						onClick: () => void start(),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MicIcon, {})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "cvi-btn",
						title: t("mic.settings"),
						"aria-label": t("mic.settings"),
						onMouseDown: (e) => e.preventDefault(),
						onClick: () => setSettingsOpen(true),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(GearIcon, {})
					})
				] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: "cvi-bar",
					"data-cvi-phase": phase,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "cvi-btn",
							"aria-label": t("mic.cancel"),
							onClick: cancel,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CloseIcon, {})
						}),
						phase === "recording" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Waveform, { recording: activeRef.current?.recording }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "cvi-status",
							role: "status",
							title: pendingText || message,
							children: phase === "feedback" ? message : t(`status.${phase}`)
						}),
						phase === "recording" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "cvi-btn",
							"aria-label": t("mic.stop"),
							onClick: () => void finish(),
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StopIcon, {})
						}),
						phase === "feedback" && pendingText && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "cvi-link",
							onClick: insertPending,
							children: t("status.insert")
						}),
						phase === "feedback" && !pendingText && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "cvi-btn",
							"aria-label": t("mic.retry"),
							disabled: locked,
							onClick: () => void start(),
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MicIcon, {})
						})
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsDialog, {
					open: settingsOpen,
					onClose: () => setSettingsOpen(false),
					t
				})]
			});
		}
		function apply(ctx) {
			ensureStyle();
			ctx.effect(() => ctx.locale.register(NAMESPACE, {
				en: EN,
				vi: VI
			}), "context-voice-input: locale");
			ctx.effect(() => ctx.slots.inject("conversation.input.activity", () => ctx.slots.register({
				name: "conversation.input.activity",
				locale: NAMESPACE
			}, VoiceActivity)), "context-voice-input: activity slot");
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
