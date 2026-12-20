window.__ModuleLoader__.load({
	id: "@local/dsh-agent-browser-sidebar",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_jsx_runtime = require("react/jsx-runtime");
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
		//#region src/client/index.jsx
		/** Right-sidebar viewer for a local site, streamed from agent-browser. */
		const PACKAGE_ID = "@local/dsh-agent-browser-sidebar";
		const KIND = "agent-browser";
		const CONTENT_ID = "sidebar://agent-browser";
		const NAMESPACE = "agentBrowserSidebar";
		const API = "/agent-browser-sidebar/api";
		const PENDING = "/agent-browser-sidebar/pending";
		const STREAM = "/agent-browser-sidebar/stream";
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
		const MIN_VIEWPORT = {
			width: 240,
			height: 240
		};
		const MAX_VIEWPORT = {
			width: 3840,
			height: 2400
		};
		const inject = [
			"slots",
			"locale",
			"sidebarRight",
			"sidebarRightTabs"
		];
		const EN = {
			"type.label": "Local web",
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
			"viewport.label": "Browser viewport",
			"viewport.hint": "Click the view to control the page. Press Esc to leave the view.",
			"stream.lost": "The live stream disconnected. Press Reload to reconnect.",
			"error.generic": "Something went wrong"
		};
		const VI = {
			"type.label": "Web local",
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
			"viewport.label": "Khung xem trình duyệt",
			"viewport.hint": "Click vào khung để điều khiển trang. Nhấn Esc để rời khỏi khung.",
			"stream.lost": "Mất kết nối stream. Nhấn Tải lại để kết nối lại.",
			"error.generic": "Có lỗi xảy ra"
		};
		const CSS = `
.abs-root {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xxs-12);
}
.abs-bar {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 5px 6px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-base);
  flex: none;
}
.abs-tool {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
}
.abs-tool:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.abs-tool:disabled { color: var(--dsw-alias-label-quaternary); cursor: default; }
.abs-tool:focus-visible { outline: 1px solid var(--dsw-alias-state-business-primary); outline-offset: 0; }
.abs-address {
  flex: 1;
  min-width: 0;
  height: 28px;
  padding: 0 9px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  outline: none;
}
.abs-address:focus { outline: 1px solid var(--dsw-alias-state-business-primary); outline-offset: -1px; }
.abs-address::placeholder { color: var(--dsw-alias-label-tertiary); }
.abs-go {
  flex: none;
  height: 28px;
  padding: 0 9px;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
  font: inherit;
  cursor: pointer;
}
.abs-go:disabled { opacity: 0.5; cursor: default; }
.abs-go:hover:not(:disabled) { background: var(--dsw-alias-button-primary-hover); }
.abs-go:focus-visible { outline: 1px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
.abs-responsive {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: none;
  padding: 4px 6px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-base);
}
.abs-preset,
.abs-size {
  height: 26px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  outline: none;
}
.abs-preset { flex: 1; min-width: 0; padding: 0 6px; }
.abs-size { flex: none; width: 46px; padding: 0 6px; }
.abs-preset:focus-visible,
.abs-size:focus-visible { outline: 1px solid var(--dsw-alias-state-business-primary); outline-offset: -1px; }
.abs-preset:disabled,
.abs-size:disabled { color: var(--dsw-alias-label-quaternary); cursor: default; }
.abs-times { flex: none; color: var(--dsw-alias-label-tertiary); }
.abs-apply {
  flex: none;
  height: 26px;
  padding: 0 8px;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  cursor: pointer;
}
.abs-apply:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
.abs-apply:disabled { color: var(--dsw-alias-label-quaternary); cursor: default; }
.abs-apply:focus-visible { outline: 1px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
.abs-viewport {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: var(--dsw-alias-bg-base);
}
.abs-canvas {
  display: block;
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  background: #fff;
  outline: none;
  cursor: default;
}
.abs-canvas:focus-visible { outline: 1px solid var(--dsw-alias-state-business-primary); outline-offset: -2px; }
.abs-empty {
  padding: 16px;
  color: var(--dsw-alias-label-tertiary);
  text-align: center;
  user-select: none;
}
.abs-notice {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  color: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 78%, transparent);
  pointer-events: none;
  text-align: center;
}
.abs-error {
  flex: none;
  padding: 6px 8px;
  border-top: 0.5px solid var(--dsw-alias-border-l3);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent);
  color: var(--dsw-alias-state-error-primary);
  overflow-wrap: anywhere;
}
`;
		function GuideIcon(props) {
			const size = props?.size ?? 20;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				viewBox: "0 0 20 20",
				fill: "none",
				"aria-hidden": true,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: "2.5",
						y: "3.5",
						width: "15",
						height: "12",
						rx: "2",
						stroke: "currentColor",
						strokeWidth: "1.4"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M2.5 6.75h15",
						stroke: "currentColor",
						strokeWidth: "1.4"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "4.65",
						cy: "5.1",
						r: "0.65",
						fill: "currentColor"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "6.65",
						cy: "5.1",
						r: "0.65",
						fill: "currentColor"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M10 8.4v4.2l3.4-2.1L10 8.4Z",
						fill: "currentColor"
					})
				]
			});
		}
		function ArrowIcon({ direction }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				width: "15",
				height: "15",
				viewBox: "0 0 20 20",
				fill: "none",
				"aria-hidden": true,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: direction === "back" ? "M12 4.5 6.5 10l5.5 5.5M6.8 10H16" : "M8 4.5 13.5 10 8 15.5M13.2 10H4",
					stroke: "currentColor",
					strokeWidth: "1.6",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})
			});
		}
		function ReloadIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				width: "15",
				height: "15",
				viewBox: "0 0 20 20",
				fill: "none",
				"aria-hidden": true,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M16 10a6 6 0 1 1-1.76-4.24M16 4.5v3.2h-3.2",
					stroke: "currentColor",
					strokeWidth: "1.6",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})
			});
		}
		function readInitialUrl(tab) {
			const params = tab?.navigation?.params;
			return params && typeof params === "object" && typeof params.url === "string" ? params.url : "";
		}
		function parseViewportDraft(widthDraft, heightDraft) {
			const width = Number(widthDraft);
			const height = Number(heightDraft);
			if (!Number.isInteger(width) || !Number.isInteger(height) || width < MIN_VIEWPORT.width || width > MAX_VIEWPORT.width || height < MIN_VIEWPORT.height || height > MAX_VIEWPORT.height) return void 0;
			return {
				width,
				height
			};
		}
		function errorText(error) {
			return error instanceof Error && error.message ? error.message : void 0;
		}
		async function requestJson(url, init) {
			const response = await fetch(url, init);
			let payload;
			try {
				payload = await response.json();
			} catch {
				payload = void 0;
			}
			if (!response.ok) throw new Error(payload?.error || `Request failed (HTTP ${response.status})`);
			return payload;
		}
		function apiUrl(sessionId, tabId) {
			const search = new URLSearchParams({
				session: sessionId,
				tab: tabId
			});
			return `${API}?${search}`;
		}
		/** Sidebar tab body: live agent-browser viewport plus navigation controls. */
		function BrowserPane(props) {
			const { sessionId, t: translate } = props;
			const { tab } = props.useTabInfo();
			const tabId = tab.contentId;
			const t = translate || ((key) => EN[key] || key);
			const initialUrl = readInitialUrl(tab);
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
			const wsRef = (0, react.useRef)(void 0);
			const canvasRef = (0, react.useRef)(void 0);
			const addressRef = (0, react.useRef)(void 0);
			const frameMetaRef = (0, react.useRef)(void 0);
			const openedRef = (0, react.useRef)(false);
			const mountedRef = (0, react.useRef)(false);
			const editingRef = (0, react.useRef)(false);
			const viewportEditingRef = (0, react.useRef)(false);
			const pendingViewportRef = (0, react.useRef)(void 0);
			const lastMoveRef = (0, react.useRef)(0);
			const reconnectRef = (0, react.useRef)(void 0);
			const reconnectAttemptsRef = (0, react.useRef)(0);
			const send = (0, react.useCallback)((message) => {
				const ws = wsRef.current;
				if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(message));
			}, []);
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
						maxFps: 12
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
						const active = Array.isArray(message.tabs) ? message.tabs.find((item) => item.active) : void 0;
						if (active && typeof active.url === "string" && !editingRef.current) setAddress(active.url);
					} else if (message.type === "url") {
						if (typeof message.url === "string" && !editingRef.current) setAddress(message.url);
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
				syncViewport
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
					const payload = await requestJson(API, {
						method: "POST",
						headers: { "content-type": "application/json" },
						body: JSON.stringify(body)
					});
					openedRef.current = true;
					setOpened(true);
					if (action === "open" && typeof payload?.url === "string") setAddress(payload.url);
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
				let cancelled = false;
				(async () => {
					try {
						const status = await requestJson(apiUrl(sessionId, tabId));
						if (cancelled) return;
						if (status?.opened) {
							openedRef.current = true;
							setOpened(true);
							connect();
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
			}, [sessionId, tabId]);
			const submit = (event) => {
				event.preventDefault();
				editingRef.current = false;
				perform("open", address);
			};
			const submitSize = (event) => {
				event.preventDefault();
				const size = parseViewportDraft(widthDraft, heightDraft);
				if (!size) {
					setError(t("size.invalid"));
					return;
				}
				viewportEditingRef.current = true;
				perform("viewport", size);
			};
			const choosePreset = (event) => {
				const preset = VIEWPORT_PRESETS.find((item) => item.id === event.target.value);
				if (!preset) return;
				viewportEditingRef.current = true;
				setWidthDraft(String(preset.width));
				setHeightDraft(String(preset.height));
				perform("viewport", preset);
			};
			const onSizeBlur = (event) => {
				if (!event.relatedTarget?.classList?.contains("abs-size")) viewportEditingRef.current = false;
			};
			const point = (event) => {
				const canvas = canvasRef.current;
				if (!canvas) return void 0;
				return pointerPosition(canvas.getBoundingClientRect(), frameMetaRef.current, event.clientX, event.clientY);
			};
			const onMouseDown = (event) => {
				event.currentTarget.focus({ preventScroll: true });
				const position = point(event);
				if (position) send(mouseMessage("mousePressed", position, event, Math.max(1, event.detail || 1)));
			};
			const onMouseUp = (event) => {
				const position = point(event);
				if (position) send(mouseMessage("mouseReleased", position, event, 0));
			};
			const onMouseMove = (event) => {
				const now = performance.now();
				if (now - lastMoveRef.current < 33) return;
				lastMoveRef.current = now;
				const position = point(event);
				if (position) send(mouseMessage("mouseMoved", position, event, 0));
			};
			const onKeyDown = (event) => {
				event.preventDefault();
				if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === "v") {
					Promise.resolve().then(() => navigator.clipboard?.readText()).then((text) => {
						if (text) send(insertTextMessage(text));
					}).catch(() => {});
					return;
				}
				const messages = keyboardMessages(event);
				send(messages.down);
				if (event.key === "Escape") {
					send(messages.up);
					event.currentTarget.blur();
					addressRef.current?.focus();
				}
			};
			const onKeyUp = (event) => {
				event.preventDefault();
				send(keyboardMessages(event).up);
			};
			const onContextMenu = (event) => {
				event.preventDefault();
			};
			(0, react.useEffect)(() => {
				const canvas = canvasRef.current;
				if (!canvas) return void 0;
				const onWheel = (event) => {
					event.preventDefault();
					const position = point(event);
					if (position) send(wheelMessage(position, event));
				};
				canvas.addEventListener("wheel", onWheel, { passive: false });
				return () => canvas.removeEventListener("wheel", onWheel);
			}, [send]);
			const notice = !error && (busy || opened && !hasFrame) ? busy ? t("opening") : t("connecting") : void 0;
			const controlsDisabled = !opened || busy || sizing || !live;
			const sizeDisabled = !opened || busy || sizing;
			const preset = VIEWPORT_PRESETS.find((item) => item.width === viewport.width && item.height === viewport.height);
			const presetId = preset ? preset.id : "custom";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "abs-root",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("style", { children: CSS }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
						className: "abs-bar",
						onSubmit: submit,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "abs-tool",
								title: t("back"),
								"aria-label": t("back"),
								disabled: controlsDisabled,
								onClick: () => {
									perform("back");
								},
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ArrowIcon, { direction: "back" })
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "abs-tool",
								title: t("forward"),
								"aria-label": t("forward"),
								disabled: controlsDisabled,
								onClick: () => {
									perform("forward");
								},
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ArrowIcon, { direction: "forward" })
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "abs-tool",
								title: t("reload"),
								"aria-label": t("reload"),
								disabled: !opened || busy,
								onClick: () => {
									perform("reload");
								},
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ReloadIcon, {})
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
								className: "abs-go",
								disabled: busy || !address.trim(),
								children: t("go")
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
						className: "abs-responsive",
						onSubmit: submitSize,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
								className: "abs-preset",
								value: presetId,
								"aria-label": t("size.preset"),
								disabled: sizeDisabled,
								onChange: choosePreset,
								children: [VIEWPORT_PRESETS.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
									value: item.id,
									children: `${t(`size.${item.id}`)} · ${item.width}×${item.height}`
								}, item.id)), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
									value: "custom",
									disabled: true,
									children: `${t("size.custom")} · ${viewport.width}×${viewport.height}`
								})]
							}),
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
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "abs-apply",
								disabled: sizeDisabled,
								children: t("size.apply")
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "abs-viewport",
						children: [
							!opened && !busy && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "abs-empty",
								children: t("start")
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
								onMouseDown,
								onMouseUp,
								onMouseMove,
								onKeyDown,
								onKeyUp,
								onContextMenu
							}),
							notice && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "abs-notice",
								role: "status",
								children: notice
							})
						]
					}),
					error && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "abs-error",
						role: "alert",
						children: error
					})
				]
			});
		}
		function apply(ctx) {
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
			ctx.effect(() => ctx.slots.inject("sidebar.right.pane.tab", () => ctx.slots.register({
				name: "sidebar.right.pane.tab",
				key: PACKAGE_ID,
				locale: NAMESPACE
			}, BrowserPane)), "agent-browser-sidebar: body");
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
