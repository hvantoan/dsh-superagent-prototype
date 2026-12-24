window.__ModuleLoader__.load({
	id: "vt-schedule-telegram",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region src/client/locales.js
		/** Locale namespace and dictionaries for the Settings -> Telegram page. */
		const NAMESPACE = "scheduleTelegram";
		const EN = {
			nav: "Telegram",
			title: "Automation results to Telegram",
			description: "When an Automation task finishes a run, its result is sent automatically to every bot below. You can also resend the latest result from the task list.",
			loading: "Loading…",
			retry: "Try again",
			"bots.heading": "Telegram bots",
			"bots.description": "Every configured bot receives each result. Add one or more bots.",
			"bots.empty": "No bots yet.",
			"bots.formAddTitle": "Add bot",
			"bots.formEditTitle": "Edit bot",
			"bots.name": "Bot name",
			"bots.namePlaceholder": "e.g. Operations bot",
			"bots.token": "Bot token",
			"bots.tokenAddPlaceholder": "Token from @BotFather",
			"bots.tokenEditPlaceholder": "Leave blank to keep the current token",
			"bots.tokenAddHint": "The token is stored in Host credentials and is never returned to the browser.",
			"bots.tokenEditHint": "Leave the token blank to keep the current one.",
			"bots.chatId": "Chat ID",
			"bots.chatIdPlaceholder": "e.g. 123456789 or @channel_name",
			"bots.add": "Add bot",
			"bots.save": "Save changes",
			"bots.cancel": "Cancel",
			"bots.edit": "Edit",
			"bots.delete": "Delete",
			"bots.deleting": "Deleting…",
			"bots.test": "Test & send message",
			"bots.testing": "Testing…",
			"bots.saving": "Saving…",
			"bots.confirmDelete": "Delete bot \"{name}\"?",
			"tasks.heading": "Automation tasks",
			"tasks.description": "Buttons here resend the latest text result to every configured bot.",
			"tasks.empty": "No Automation tasks yet.",
			"tasks.lastDelivery": "Last run: {time}",
			"tasks.never": "Never run",
			"tasks.send": "Send latest result",
			"tasks.sending": "Sending…",
			"status.active": "Active",
			"status.paused": "Paused",
			"status.ended": "Ended",
			"status.unknown": "Unknown",
			"notice.botAdded": "Bot added.",
			"notice.botSaved": "Changes saved.",
			"notice.botDeleted": "Bot deleted.",
			"notice.testOk": "Test message sent to \"{name}\".",
			"notice.sent": "Sent to {sent} of {total} bots.",
			"notice.sentNone": "No bot received the result.",
			"notice.partial": "{count} bot(s) failed.",
			"error.unauthorized": "Your session is invalid or has expired.",
			"error.network": "Could not connect to the DSH server.",
			"error.generic": "Something went wrong. Please try again.",
			"error.nameInvalid": "Bot name is required and must be at most 80 characters.",
			"error.tokenRequired": "Enter a bot token.",
			"error.tokenInvalid": "The bot token is invalid.",
			"error.chatIdInvalid": "The chat ID is invalid.",
			"error.tooManyBots": "The limit of 20 bots has been reached.",
			"error.botNotFound": "That bot no longer exists. Reload the page.",
			"error.taskNotFound": "That Automation task no longer exists.",
			"error.telegramError": "Telegram rejected the request.",
			"error.noBots": "Add at least one bot before sending.",
			"error.noDelivery": "This task has not run yet.",
			"error.noResult": "The latest run has no text result.",
			"error.sessionUnavailable": "Could not read the task session. It may have been deleted.",
			"error.scheduleUnavailable": "The Automation service is temporarily unavailable."
		};
		const VI = {
			nav: "Telegram",
			title: "Gửi kết quả Automation tới Telegram",
			description: "Khi một tác vụ Automation chạy xong, kết quả được gửi tự động tới mọi bot bên dưới. Bạn cũng có thể gửi lại kết quả gần nhất từ danh sách tác vụ.",
			loading: "Đang tải…",
			retry: "Thử lại",
			"bots.heading": "Bot Telegram",
			"bots.description": "Mỗi bot đã cấu hình đều nhận kết quả. Có thể thêm một hoặc nhiều bot.",
			"bots.empty": "Chưa có bot nào.",
			"bots.formAddTitle": "Thêm bot",
			"bots.formEditTitle": "Sửa bot",
			"bots.name": "Tên bot",
			"bots.namePlaceholder": "Ví dụ: Bot vận hành",
			"bots.token": "Token bot",
			"bots.tokenAddPlaceholder": "Token từ @BotFather",
			"bots.tokenEditPlaceholder": "Để trống để giữ token hiện tại",
			"bots.tokenAddHint": "Token được lưu trong credentials của Host và không bao giờ trả về trình duyệt.",
			"bots.tokenEditHint": "Để trống token để giữ token hiện tại.",
			"bots.chatId": "Chat ID",
			"bots.chatIdPlaceholder": "Ví dụ: 123456789 hoặc @kenh_cua_ban",
			"bots.add": "Thêm bot",
			"bots.save": "Lưu thay đổi",
			"bots.cancel": "Huỷ",
			"bots.edit": "Sửa",
			"bots.delete": "Xoá",
			"bots.deleting": "Đang xoá…",
			"bots.test": "Kiểm tra & gửi thử",
			"bots.testing": "Đang kiểm tra…",
			"bots.saving": "Đang lưu…",
			"bots.confirmDelete": "Xoá bot \"{name}\"?",
			"tasks.heading": "Tác vụ Automation",
			"tasks.description": "Nút bên dưới gửi lại kết quả văn bản gần nhất tới tất cả bot đã cấu hình.",
			"tasks.empty": "Chưa có tác vụ Automation nào.",
			"tasks.lastDelivery": "Lần chạy gần nhất: {time}",
			"tasks.never": "Chưa chạy lần nào",
			"tasks.send": "Gửi kết quả gần nhất",
			"tasks.sending": "Đang gửi…",
			"status.active": "Đang hoạt động",
			"status.paused": "Tạm dừng",
			"status.ended": "Đã kết thúc",
			"status.unknown": "Không rõ",
			"notice.botAdded": "Đã thêm bot.",
			"notice.botSaved": "Đã lưu thay đổi.",
			"notice.botDeleted": "Đã xoá bot.",
			"notice.testOk": "Đã gửi tin thử tới bot \"{name}\".",
			"notice.sent": "Đã gửi tới {sent}/{total} bot.",
			"notice.sentNone": "Không bot nào nhận được kết quả.",
			"notice.partial": "{count} bot không nhận được.",
			"error.unauthorized": "Phiên đăng nhập hết hạn hoặc không hợp lệ.",
			"error.network": "Không kết nối được tới máy chủ DSH.",
			"error.generic": "Đã xảy ra lỗi. Vui lòng thử lại.",
			"error.nameInvalid": "Tên bot không được để trống và tối đa 80 ký tự.",
			"error.tokenRequired": "Cần nhập token bot.",
			"error.tokenInvalid": "Token bot không hợp lệ.",
			"error.chatIdInvalid": "Chat ID không hợp lệ.",
			"error.tooManyBots": "Đã đạt giới hạn 20 bot.",
			"error.botNotFound": "Bot không còn tồn tại. Tải lại trang để cập nhật.",
			"error.taskNotFound": "Tác vụ Automation không còn tồn tại.",
			"error.telegramError": "Telegram từ chối yêu cầu.",
			"error.noBots": "Thêm ít nhất một bot trước khi gửi.",
			"error.noDelivery": "Tác vụ này chưa chạy lần nào.",
			"error.noResult": "Lần chạy gần nhất chưa có kết quả văn bản.",
			"error.sessionUnavailable": "Không đọc được phiên của tác vụ. Có thể phiên đã bị xoá.",
			"error.scheduleUnavailable": "Dịch vụ Automation tạm thời không khả dụng."
		};
		//#endregion
		//#region src/client/styles.css?raw
		var styles_default = ".stg-section,\n.stg-section * {\n  box-sizing: border-box;\n}\n\n.stg-section {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n  padding-bottom: 16px;\n  color: var(--dsw-alias-label-primary);\n  font-family: var(--dsw-font-family, inherit);\n  font-size: 13px;\n  line-height: 1.5;\n}\n\n.stg-header {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n\n.stg-title-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.stg-title-icon {\n  display: inline-flex;\n  flex: 0 0 auto;\n  color: var(--dsw-alias-brand-primary, var(--dsw-alias-state-business-primary));\n}\n\n.stg-title {\n  margin: 0;\n  font-size: 20px;\n  line-height: 1.3;\n  font-weight: 600;\n  color: var(--dsw-alias-label-primary);\n}\n\n.stg-subtitle {\n  margin: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 13px;\n}\n\n.stg-card {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding: 16px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-lg, 12px);\n  background: var(--dsw-alias-bg-layer-1);\n}\n\n.stg-card-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n}\n\n.stg-card-title {\n  margin: 0;\n  font-size: 15px;\n  line-height: 1.4;\n  font-weight: 600;\n  color: var(--dsw-alias-label-primary);\n}\n\n.stg-card-desc {\n  margin: 4px 0 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n}\n\n.stg-count {\n  flex: 0 0 auto;\n  padding: 1px 8px;\n  border: 1px solid var(--dsw-alias-border-l3);\n  border-radius: 999px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n}\n\n.stg-list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n\n.stg-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 12px;\n  padding: 10px 12px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-md, 8px);\n  background: var(--dsw-alias-bg-layer-2);\n}\n\n.stg-row-main {\n  display: flex;\n  flex: 1 1 220px;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n}\n\n.stg-row-title {\n  overflow-wrap: anywhere;\n  color: var(--dsw-alias-label-primary);\n  font-weight: 600;\n}\n\n.stg-row-sub {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  overflow-wrap: anywhere;\n}\n\n.stg-code {\n  padding: 1px 5px;\n  border-radius: 4px;\n  background: var(--dsw-alias-bg-layer-3);\n  color: var(--dsw-alias-label-primary);\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 11.5px;\n}\n\n.stg-empty {\n  margin: 0;\n  padding: 14px;\n  border: 1px dashed var(--dsw-alias-border-l3);\n  border-radius: var(--dsw-radius-md, 8px);\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n  text-align: center;\n}\n\n.stg-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 1px 7px;\n  border: 1px solid var(--dsw-alias-border-l3);\n  border-radius: 999px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  font-weight: 500;\n  line-height: 16px;\n  white-space: nowrap;\n}\n\n.stg-badge::before {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: currentColor;\n  content: '';\n  opacity: 0.85;\n}\n\n.stg-badge-active {\n  color: var(--dsw-alias-state-success-primary);\n}\n\n.stg-badge-paused {\n  color: var(--dsw-alias-state-warn-primary);\n}\n\n.stg-badge-ended,\n.stg-badge-unknown {\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.stg-form {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding-top: 14px;\n  border-top: 1px solid var(--dsw-alias-border-l2);\n}\n\n.stg-form-title {\n  margin: 0;\n  color: var(--dsw-alias-label-primary);\n  font-size: 13px;\n  font-weight: 600;\n}\n\n.stg-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 12px;\n}\n\n.stg-field {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  min-width: 0;\n}\n\n.stg-field-wide {\n  grid-column: 1 / -1;\n}\n\n.stg-field-label {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  font-weight: 500;\n}\n\n.stg-input {\n  width: 100%;\n  padding: 7px 10px;\n  border: 1px solid var(--dsw-alias-border-l3);\n  border-radius: var(--dsw-radius-md, 8px);\n  outline: none;\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  font-size: 13px;\n  line-height: 20px;\n  transition: border-color 0.12s ease;\n}\n\n.stg-input::placeholder {\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.stg-input:hover {\n  border-color: var(--dsw-alias-border-l4);\n}\n\n.stg-input:focus-visible {\n  border-color: var(--dsw-alias-border-l4);\n  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 1px;\n}\n\n.stg-hint {\n  margin: 0;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11.5px;\n}\n\n.stg-actions {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n}\n\n.stg-button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 28px;\n  padding: 0 10px;\n  border: 1px solid transparent;\n  border-radius: var(--dsw-radius-sm, 6px);\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  cursor: pointer;\n  font: inherit;\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease, color 0.12s ease;\n}\n\n.stg-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n\n.stg-button:focus-visible {\n  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n}\n\n.stg-button-primary {\n  background: var(--dsw-alias-button-primary-fill);\n  color: var(--dsw-alias-label-primary-foreground);\n}\n\n.stg-button-primary:hover:not(:disabled) {\n  background: var(--dsw-alias-button-primary-hover);\n}\n\n.stg-button-secondary {\n  border-color: var(--dsw-alias-border-l3);\n}\n\n.stg-button-secondary:hover:not(:disabled) {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.stg-button-secondary:active:not(:disabled) {\n  background: var(--dsw-alias-interactive-bg-active);\n}\n\n.stg-button-danger {\n  border-color: var(--dsw-alias-border-l3);\n  color: var(--dsw-alias-state-error-primary);\n}\n\n.stg-button-danger:hover:not(:disabled) {\n  background: var(--dsw-alias-interactive-bg-hover-danger);\n}\n\n.stg-notice {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: 9px 11px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-left: 3px solid var(--dsw-alias-state-success-primary);\n  border-radius: var(--dsw-radius-sm, 6px);\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  font-size: 12.5px;\n  overflow-wrap: anywhere;\n}\n\n.stg-notice-error {\n  border-left-color: var(--dsw-alias-state-error-primary);\n}\n\n.stg-notice-detail {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11.5px;\n}\n\n.stg-loading {\n  padding: 8px 0;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12.5px;\n}\n\n@media (max-width: 560px) {\n  .stg-row {\n    align-items: stretch;\n  }\n\n  .stg-row .stg-actions {\n    width: 100%;\n  }\n\n  .stg-row .stg-actions .stg-button {\n    flex: 1 1 auto;\n  }\n\n  .stg-card {\n    padding: 13px;\n  }\n}\n";
		//#endregion
		//#region src/client/TelegramSettings.jsx
		/** Settings -> Telegram page: manage bots and resend Automation task results. */
		const BASE = "/__dsh/schedule-telegram";
		const EMPTY_FORM = {
			id: null,
			name: "",
			token: "",
			chatId: ""
		};
		const STATUSES = /* @__PURE__ */ new Set([
			"active",
			"paused",
			"ended"
		]);
		var ApiError = class extends Error {
			constructor(code, status, detail) {
				super(code);
				this.name = "ApiError";
				this.code = code;
				this.status = status;
				this.detail = detail;
			}
		};
		const ERROR_KEYS = {
			"name-invalid": "error.nameInvalid",
			"token-required": "error.tokenRequired",
			"token-invalid": "error.tokenInvalid",
			"chat-id-invalid": "error.chatIdInvalid",
			"too-many-bots": "error.tooManyBots",
			"bot-not-found": "error.botNotFound",
			"task-not-found": "error.taskNotFound",
			"telegram-error": "error.telegramError",
			"no-bots": "error.noBots",
			"no-delivery": "error.noDelivery",
			"no-result": "error.noResult",
			"session-unavailable": "error.sessionUnavailable",
			"schedule-unavailable": "error.scheduleUnavailable"
		};
		async function request(path, init = {}) {
			const headers = { ...init.headers ?? {} };
			if (init.body !== void 0) headers["content-type"] = "application/json";
			let response;
			try {
				response = await fetch(`${BASE}${path}`, {
					credentials: "same-origin",
					...init,
					headers
				});
			} catch {
				throw new ApiError("network", 0);
			}
			let data = null;
			try {
				data = await response.json();
			} catch {}
			if (!response.ok) {
				const code = data !== null && typeof data === "object" && typeof data.error === "string" ? data.error : "http";
				const detail = data !== null && typeof data === "object" && typeof data.detail === "string" ? data.detail : void 0;
				throw new ApiError(code, response.status, detail);
			}
			if (data === null || typeof data !== "object") throw new ApiError("invalid-response", response.status);
			return data;
		}
		function describeError(t, error) {
			if (!(error instanceof ApiError)) return { text: t("error.generic") };
			if (error.status === 401 || error.status === 403) return { text: t("error.unauthorized") };
			if (error.code === "network") return { text: t("error.network") };
			const detail = typeof error.detail === "string" && error.detail.trim() !== "" ? error.detail.trim() : void 0;
			return {
				text: t(ERROR_KEYS[error.code] ?? "error.generic"),
				detail
			};
		}
		function formatTime(value) {
			if (typeof value !== "string") return "";
			const date = new Date(value);
			return Number.isNaN(date.getTime()) ? value : date.toLocaleString();
		}
		function PlaneIcon({ size = 20 }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				viewBox: "0 0 24 24",
				fill: "none",
				"aria-hidden": "true",
				focusable: "false",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M3.5 11 21 4.5 15.5 20.5 10.7 15.2Z",
					fill: "currentColor"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M10.7 15.2 21 4.5 9.6 13Z",
					fill: "currentColor",
					opacity: "0.55"
				})]
			});
		}
		/**
		* @param {{ t: (key: string, params?: Record<string, unknown>) => string }} props - slot locale props.
		*/
		function TelegramSettings({ t }) {
			const [bots, setBots] = (0, react.useState)([]);
			const [tasks, setTasks] = (0, react.useState)([]);
			const [loading, setLoading] = (0, react.useState)(true);
			const [loadError, setLoadError] = (0, react.useState)(null);
			const [reloadKey, setReloadKey] = (0, react.useState)(0);
			const [notice, setNotice] = (0, react.useState)(null);
			const [busy, setBusy] = (0, react.useState)(null);
			const [saving, setSaving] = (0, react.useState)(false);
			const [form, setForm] = (0, react.useState)(EMPTY_FORM);
			(0, react.useEffect)(() => {
				let cancelled = false;
				setLoading(true);
				setLoadError(null);
				Promise.all([request("/bots"), request("/tasks")]).then(([botData, taskData]) => {
					if (cancelled) return;
					setBots(Array.isArray(botData.bots) ? botData.bots : []);
					setTasks(Array.isArray(taskData.tasks) ? taskData.tasks : []);
				}).catch((error) => {
					if (!cancelled) setLoadError(error);
				}).finally(() => {
					if (!cancelled) setLoading(false);
				});
				return () => {
					cancelled = true;
				};
			}, [reloadKey]);
			const loadInfo = !loading && loadError !== null ? describeError(t, loadError) : null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: "stg-section",
				"aria-labelledby": "schedule-telegram-title",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("style", { dangerouslySetInnerHTML: { __html: styles_default } }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
						className: "stg-header",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "stg-title-row",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "stg-title-icon",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PlaneIcon, {})
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
								id: "schedule-telegram-title",
								className: "stg-title",
								children: t("title")
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "stg-subtitle",
							children: t("description")
						})]
					}),
					notice !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: `stg-notice${notice.tone === "error" ? " stg-notice-error" : ""}`,
						role: notice.tone === "error" ? "alert" : "status",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: notice.text }), notice.detail !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "stg-notice-detail",
							children: notice.detail
						})]
					}),
					loading && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "stg-loading",
						role: "status",
						children: t("loading")
					}),
					loadInfo !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "stg-notice stg-notice-error",
						role: "alert",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: loadInfo.text }), loadInfo.detail !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "stg-notice-detail",
							children: loadInfo.detail
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "stg-actions",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "stg-button stg-button-secondary",
							onClick: () => setReloadKey((value) => value + 1),
							children: t("retry")
						})
					})] }),
					!loading && loadError === null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: "stg-card",
						"aria-labelledby": "schedule-telegram-bots",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "stg-card-head",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
									id: "schedule-telegram-bots",
									className: "stg-card-title",
									children: t("bots.heading")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "stg-card-desc",
									children: t("bots.description")
								})] }), bots.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "stg-count",
									children: bots.length
								})]
							}),
							bots.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "stg-empty",
								children: t("bots.empty")
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
								className: "stg-list",
								children: bots.map((bot) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
									className: "stg-row",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "stg-row-main",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: "stg-row-title",
											children: bot.name
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "stg-row-sub",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [t("bots.chatId"), ":"] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
												className: "stg-code",
												children: bot.chatId
											})]
										})]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "stg-actions",
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												className: "stg-button stg-button-secondary",
												disabled: busy !== null || saving,
												onClick: () => void testBot(bot),
												children: busy === `test:${bot.id}` ? t("bots.testing") : t("bots.test")
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												className: "stg-button stg-button-secondary",
												disabled: busy !== null || saving,
												onClick: () => startEdit(bot),
												children: t("bots.edit")
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												className: "stg-button stg-button-danger",
												disabled: busy !== null || saving,
												onClick: () => void deleteBot(bot),
												children: busy === `delete:${bot.id}` ? t("bots.deleting") : t("bots.delete")
											})
										]
									})]
								}, bot.id))
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
								className: "stg-form",
								"aria-labelledby": "schedule-telegram-bot-form",
								onSubmit: submitBot,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", {
										id: "schedule-telegram-bot-form",
										className: "stg-form-title",
										children: form.id === null ? t("bots.formAddTitle") : t("bots.formEditTitle")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "stg-grid",
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
												className: "stg-field",
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: "stg-field-label",
													children: t("bots.name")
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
													className: "stg-input",
													value: form.name,
													maxLength: 80,
													autoComplete: "off",
													placeholder: t("bots.namePlaceholder"),
													onChange: (event) => setForm((current) => ({
														...current,
														name: event.target.value
													}))
												})]
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
												className: "stg-field",
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: "stg-field-label",
													children: t("bots.chatId")
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
													className: "stg-input",
													value: form.chatId,
													maxLength: 64,
													autoComplete: "off",
													placeholder: t("bots.chatIdPlaceholder"),
													onChange: (event) => setForm((current) => ({
														...current,
														chatId: event.target.value
													}))
												})]
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
												className: "stg-field stg-field-wide",
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: "stg-field-label",
													children: t("bots.token")
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
													className: "stg-input",
													type: "password",
													value: form.token,
													maxLength: 256,
													autoComplete: "off",
													spellCheck: false,
													"aria-describedby": "schedule-telegram-token-hint",
													placeholder: form.id === null ? t("bots.tokenAddPlaceholder") : t("bots.tokenEditPlaceholder"),
													onChange: (event) => setForm((current) => ({
														...current,
														token: event.target.value
													}))
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										id: "schedule-telegram-token-hint",
										className: "stg-hint",
										children: form.id === null ? t("bots.tokenAddHint") : t("bots.tokenEditHint")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "stg-actions",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "submit",
											className: "stg-button stg-button-primary",
											disabled: saving || busy !== null,
											children: saving ? t("bots.saving") : form.id === null ? t("bots.add") : t("bots.save")
										}), form.id !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "stg-button stg-button-secondary",
											disabled: saving || busy !== null,
											onClick: () => setForm(EMPTY_FORM),
											children: t("bots.cancel")
										})]
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: "stg-card",
						"aria-labelledby": "schedule-telegram-tasks",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "stg-card-head",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
									id: "schedule-telegram-tasks",
									className: "stg-card-title",
									children: t("tasks.heading")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "stg-card-desc",
									children: t("tasks.description")
								}),
								bots.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "stg-hint",
									children: t("error.noBots")
								})
							] }), tasks.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "stg-count",
								children: tasks.length
							})]
						}), tasks.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "stg-empty",
							children: t("tasks.empty")
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
							className: "stg-list",
							children: tasks.map((task) => {
								const status = STATUSES.has(task.status) ? task.status : "unknown";
								return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
									className: "stg-row",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "stg-row-main",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: "stg-row-title",
											children: task.title
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "stg-row-sub",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: `stg-badge stg-badge-${status}`,
												children: t(`status.${status}`)
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: task.lastDeliveryAt ? t("tasks.lastDelivery", { time: formatTime(task.lastDeliveryAt) }) : t("tasks.never") })]
										})]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "stg-actions",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "stg-button stg-button-secondary",
											disabled: busy !== null || saving || bots.length === 0,
											onClick: () => void sendTask(task),
											children: busy === `send:${task.id}` ? t("tasks.sending") : t("tasks.send")
										})
									})]
								}, task.id);
							})
						})]
					})] })
				]
			});
			async function submitBot(event) {
				event.preventDefault();
				if (saving || busy !== null) return;
				const name = form.name.trim();
				const chatId = form.chatId.trim();
				const token = form.token.trim();
				if (name.length === 0 || name.length > 80) {
					setNotice({
						tone: "error",
						text: t("error.nameInvalid")
					});
					return;
				}
				if (chatId.length === 0) {
					setNotice({
						tone: "error",
						text: t("error.chatIdInvalid")
					});
					return;
				}
				if (form.id === null && token.length === 0) {
					setNotice({
						tone: "error",
						text: t("error.tokenRequired")
					});
					return;
				}
				setSaving(true);
				setNotice(null);
				try {
					const payload = {
						name,
						chatId
					};
					if (form.id !== null) payload.id = form.id;
					if (token.length > 0) payload.token = token;
					const data = await request("/bots", {
						method: "POST",
						body: JSON.stringify(payload)
					});
					setBots(Array.isArray(data.bots) ? data.bots : []);
					setNotice({
						tone: "success",
						text: t(form.id === null ? "notice.botAdded" : "notice.botSaved")
					});
					setForm(EMPTY_FORM);
				} catch (error) {
					setNotice({
						tone: "error",
						...describeError(t, error)
					});
				} finally {
					setSaving(false);
				}
			}
			async function testBot(bot) {
				if (busy !== null || saving) return;
				setBusy(`test:${bot.id}`);
				setNotice(null);
				try {
					await request(`/bots/${encodeURIComponent(bot.id)}/test`, {
						method: "POST",
						body: "{}"
					});
					setNotice({
						tone: "success",
						text: t("notice.testOk", { name: bot.name })
					});
				} catch (error) {
					setNotice({
						tone: "error",
						...describeError(t, error)
					});
				} finally {
					setBusy(null);
				}
			}
			async function deleteBot(bot) {
				if (busy !== null || saving) return;
				if (typeof window !== "undefined" && !window.confirm(t("bots.confirmDelete", { name: bot.name }))) return;
				setBusy(`delete:${bot.id}`);
				setNotice(null);
				try {
					const data = await request(`/bots/${encodeURIComponent(bot.id)}`, { method: "DELETE" });
					setBots(Array.isArray(data.bots) ? data.bots : []);
					if (form.id === bot.id) setForm(EMPTY_FORM);
					setNotice({
						tone: "success",
						text: t("notice.botDeleted")
					});
				} catch (error) {
					setNotice({
						tone: "error",
						...describeError(t, error)
					});
				} finally {
					setBusy(null);
				}
			}
			function startEdit(bot) {
				if (busy !== null || saving) return;
				setForm({
					id: bot.id,
					name: bot.name,
					token: "",
					chatId: bot.chatId
				});
				setNotice(null);
			}
			async function sendTask(task) {
				if (busy !== null || saving) return;
				setBusy(`send:${task.id}`);
				setNotice(null);
				try {
					const data = await request(`/tasks/${encodeURIComponent(task.id)}/send`, {
						method: "POST",
						body: "{}"
					});
					const sent = Number.isFinite(data.sent) ? data.sent : 0;
					const total = Number.isFinite(data.total) ? data.total : 0;
					const failures = Array.isArray(data.failures) ? data.failures : [];
					const firstDetail = failures.map((item) => item !== null && typeof item === "object" && typeof item.detail === "string" ? item.detail.trim() : "").find((detail) => detail !== "");
					const failureText = failures.length > 0 ? `${t("notice.partial", { count: failures.length })}${firstDetail ? ` (${firstDetail})` : ""}` : void 0;
					if (sent > 0) setNotice({
						tone: "success",
						text: t("notice.sent", {
							sent,
							total
						}),
						detail: failureText
					});
					else setNotice({
						tone: "error",
						text: t("notice.sentNone"),
						detail: failureText
					});
				} catch (error) {
					setNotice({
						tone: "error",
						...describeError(t, error)
					});
				} finally {
					setBusy(null);
				}
			}
		}
		//#endregion
		//#region src/client/index.jsx
		/** Browser entry: Settings -> Telegram section and its navigation icon. */
		const inject = ["slots", "locale"];
		function TelegramSectionIcon({ size = 16 }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				viewBox: "0 0 24 24",
				fill: "none",
				"aria-hidden": "true",
				focusable: "false",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M3.5 11 21 4.5 15.5 20.5 10.7 15.2Z",
					fill: "currentColor"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M10.7 15.2 21 4.5 9.6 13Z",
					fill: "currentColor",
					opacity: "0.55"
				})]
			});
		}
		function apply(ctx) {
			ctx.effect(() => ctx.locale.register(NAMESPACE, {
				en: EN,
				vi: VI
			}), "schedule-telegram: locale");
			const t = ctx.locale.bind(NAMESPACE);
			ctx.effect(() => ctx.slots.inject("settings.section.icon", () => ctx.slots.register({
				name: "settings.section.icon",
				id: "schedule-telegram"
			}, TelegramSectionIcon)), "schedule-telegram: settings icon");
			ctx.effect(() => ctx.slots.inject("settings.section", () => ctx.slots.register({
				name: "settings.section",
				id: "schedule-telegram",
				order: 35,
				label: () => t("nav"),
				locale: NAMESPACE
			}, TelegramSettings)), "schedule-telegram: settings section");
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
