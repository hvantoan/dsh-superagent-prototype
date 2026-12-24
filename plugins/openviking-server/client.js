window.__ModuleLoader__.load({
	id: "vt-openviking-server",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region src/client/locales.js
		const NAMESPACE = "openvikingServer";
		const EN = {
			"panel.label": "OpenViking",
			"title": "OpenViking Server",
			"description": "Start or restart the local OpenViking server and pick its embedding and VLM models from the providers already configured in DSH.",
			"loading": "Loading…",
			"retry": "Retry",
			"server.heading": "Server",
			"server.description": "Process started and supervised by this plugin. A server that was already running is reused.",
			"server.running": "Running",
			"server.stopped": "Stopped",
			"server.url": "URL",
			"server.version": "Version",
			"server.pid": "PID",
			"server.configPath": "Config file",
			"server.start": "Start",
			"server.starting": "Starting…",
			"server.restart": "Restart",
			"server.restarting": "Restarting…",
			"models.heading": "Models",
			"models.description": "API keys stay in DSH credentials and are written only to ov.conf on this host. The embedding dimension is probed from the chosen endpoint.",
			"models.embedding": "Embedding model",
			"models.vlm": "VLM model",
			"models.provider": "DSH provider",
			"models.model": "Model",
			"models.selectProvider": "Select a provider…",
			"models.noEmbedding": "No embedding models offered",
			"models.noModels": "No models offered",
			"models.noKey": "No API key is available for this provider in DSH credentials.",
			"models.current": "Active config",
			"models.save": "Save and restart",
			"models.rebuild": "Back up index & reindex",
			"models.saving": "Saving…",
			"models.reindexing": "Reindexing…",
			"notice.load": "Could not load OpenViking server settings",
			"notice.saved": "Models saved. The server was restarted.",
			"notice.dimensionChanged": "Models saved and restarted. The embedding dimension changed; existing memories may need reindexing.",
			"notice.rebuildRequired": "Changing the embedding model needs a new vector index. Confirm below to back up the current index, switch the model and reindex all content. This can take a few minutes.",
			"notice.rebuilt": "Models saved. The vector index was rebuilt.",
			"notice.reindexFailed": "Models saved, but reindexing failed. Search may be incomplete until you reindex.",
			"notice.savedRestartFailed": "Models saved, but the server restart failed. Check the log.",
			"notice.started": "OpenViking server started.",
			"notice.restarted": "OpenViking server restarted.",
			"notice.failed": "Action failed"
		};
		const VI = {
			"panel.label": "OpenViking",
			"title": "Máy chủ OpenViking",
			"description": "Khởi động hoặc khởi động lại máy chủ OpenViking cục bộ và chọn model embedding, VLM từ các provider đã cấu hình trong DSH.",
			"loading": "Đang tải…",
			"retry": "Thử lại",
			"server.heading": "Máy chủ",
			"server.description": "Tiến trình do plugin này khởi động và quản lý. Máy chủ đã chạy sẵn được dùng lại.",
			"server.running": "Đang chạy",
			"server.stopped": "Đã dừng",
			"server.url": "Địa chỉ",
			"server.version": "Phiên bản",
			"server.pid": "PID",
			"server.configPath": "Tệp cấu hình",
			"server.start": "Khởi động",
			"server.starting": "Đang khởi động…",
			"server.restart": "Khởi động lại",
			"server.restarting": "Đang khởi động lại…",
			"models.heading": "Model",
			"models.description": "Khóa API lấy từ credentials của DSH và chỉ ghi vào ov.conf trên máy này. Số chiều embedding được dò từ endpoint đã chọn.",
			"models.embedding": "Model embedding",
			"models.vlm": "Model VLM",
			"models.provider": "Provider DSH",
			"models.model": "Model",
			"models.selectProvider": "Chọn provider…",
			"models.noEmbedding": "Provider không có model embedding",
			"models.noModels": "Provider không có model",
			"models.noKey": "Chưa có khóa API cho provider này trong credentials của DSH.",
			"models.current": "Cấu hình hiện tại",
			"models.save": "Lưu và khởi động lại",
			"models.rebuild": "Sao lưu index & đánh chỉ mục lại",
			"models.saving": "Đang lưu…",
			"models.reindexing": "Đang đánh chỉ mục lại…",
			"notice.load": "Không tải được cấu hình máy chủ OpenViking",
			"notice.saved": "Đã lưu model. Máy chủ đã khởi động lại.",
			"notice.dimensionChanged": "Đã lưu model và khởi động lại. Số chiều embedding thay đổi; memory hiện có có thể cần đánh chỉ mục lại.",
			"notice.rebuildRequired": "Đổi model embedding cần tạo vector index mới. Xác nhận bên dưới để sao lưu index hiện tại, chuyển model và đánh chỉ mục lại toàn bộ nội dung. Thao tác có thể mất vài phút.",
			"notice.rebuilt": "Đã lưu model. Vector index đã được đánh chỉ mục lại.",
			"notice.reindexFailed": "Đã lưu model nhưng đánh chỉ mục lại thất bại. Tìm kiếm có thể chưa đầy đủ cho đến khi đánh chỉ mục lại.",
			"notice.savedRestartFailed": "Đã lưu model nhưng khởi động lại máy chủ thất bại. Hãy xem log.",
			"notice.started": "Đã khởi động máy chủ OpenViking.",
			"notice.restarted": "Đã khởi động lại máy chủ OpenViking.",
			"notice.failed": "Thao tác thất bại"
		};
		//#endregion
		//#region src/client/styles.css?raw
		var styles_default = ".ovs-section,\n.ovs-section * {\n  box-sizing: border-box;\n}\n\n.ovs-section {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n  padding-bottom: 16px;\n  color: var(--dsw-alias-label-primary);\n  font-family: var(--dsw-font-family, inherit);\n  font-size: 13px;\n  line-height: 1.5;\n}\n\n.ovs-header {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n\n.ovs-title {\n  margin: 0;\n  font-size: 20px;\n  line-height: 1.3;\n  font-weight: 600;\n}\n\n.ovs-subtitle {\n  margin: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 13px;\n}\n\n.ovs-card {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding: 16px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-lg, 12px);\n  background: var(--dsw-alias-bg-layer-1);\n}\n\n.ovs-card-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n}\n\n.ovs-card-title {\n  margin: 0;\n  font-size: 15px;\n  line-height: 1.4;\n  font-weight: 600;\n}\n\n.ovs-card-desc {\n  margin: 4px 0 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n}\n\n.ovs-badge {\n  display: inline-flex;\n  align-items: center;\n  flex: 0 0 auto;\n  padding: 2px 8px;\n  border-radius: 999px;\n  font-size: 11.5px;\n  font-weight: 500;\n  line-height: 18px;\n  border: 1px solid transparent;\n}\n\n.ovs-badge-ok {\n  border-color: var(--dsw-alias-state-success-primary, var(--dsw-alias-border-l3));\n  color: var(--dsw-alias-state-success-primary, var(--dsw-alias-label-primary));\n  background: var(--dsw-alias-state-success-bg, transparent);\n}\n\n.ovs-badge-off {\n  border-color: var(--dsw-alias-border-l3);\n  color: var(--dsw-alias-label-secondary);\n}\n\n.ovs-facts {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  gap: 10px 16px;\n  margin: 0;\n}\n\n.ovs-facts dt {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11.5px;\n  font-weight: 500;\n}\n\n.ovs-facts dd {\n  margin: 2px 0 0;\n  font-size: 12.5px;\n  word-break: break-word;\n  font-variant-numeric: tabular-nums;\n}\n\n.ovs-model-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 16px;\n}\n\n.ovs-fieldset {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  min-width: 0;\n  padding: 12px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-md, 8px);\n}\n\n.ovs-fieldset-title {\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n}\n\n.ovs-field {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  min-width: 0;\n}\n\n.ovs-label {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  font-weight: 500;\n}\n\n.ovs-select {\n  width: 100%;\n  padding: 7px 10px;\n  border: 1px solid var(--dsw-alias-border-l3);\n  border-radius: var(--dsw-radius-md, 8px);\n  outline: none;\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  font-size: 13px;\n  line-height: 20px;\n}\n\n.ovs-select:focus-visible {\n  border-color: var(--dsw-alias-border-l4);\n  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 1px;\n}\n\n.ovs-select:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n\n.ovs-hint {\n  margin: 0;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11.5px;\n  word-break: break-word;\n}\n\n.ovs-error {\n  color: var(--dsw-alias-state-error-primary);\n}\n\n.ovs-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n\n.ovs-button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 28px;\n  padding: 0 10px;\n  border: 1px solid transparent;\n  border-radius: var(--dsw-radius-sm, 6px);\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  cursor: pointer;\n  font: inherit;\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  white-space: nowrap;\n}\n\n.ovs-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n\n.ovs-button:focus-visible {\n  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n}\n\n.ovs-button-primary {\n  background: var(--dsw-alias-button-primary-fill);\n  color: var(--dsw-alias-label-primary-foreground);\n}\n\n.ovs-button-primary:hover:not(:disabled) {\n  background: var(--dsw-alias-button-primary-hover);\n}\n\n.ovs-button-secondary {\n  border-color: var(--dsw-alias-border-l3);\n}\n\n.ovs-button-secondary:hover:not(:disabled) {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.ovs-notice {\n  padding: 10px 12px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-md, 8px);\n  background: var(--dsw-alias-bg-layer-1);\n  font-size: 12.5px;\n}\n\n.ovs-notice-error {\n  border-color: var(--dsw-alias-state-error-primary, var(--dsw-alias-border-l3));\n  color: var(--dsw-alias-state-error-primary);\n}\n\n.ovs-notice-warn {\n  border-color: var(--dsw-alias-state-warning-primary, var(--dsw-alias-border-l3));\n  color: var(--dsw-alias-state-warning-primary, var(--dsw-alias-label-primary));\n}\n\n.ovs-notice-detail {\n  margin-top: 4px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11.5px;\n  word-break: break-word;\n}\n\n.ovs-loading {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12.5px;\n}\n";
		//#endregion
		//#region src/client/OpenVikingSettings.jsx
		/**
		* Settings view rendered inside `vt-agents -> Settings`.
		* Server controls and model picks come from the host routes; no secrets here.
		*/
		const API = "/openviking-server";
		async function request(path, body) {
			const options = { cache: "no-store" };
			if (body !== void 0) {
				options.method = "POST";
				options.headers = { "content-type": "application/json" };
				options.body = JSON.stringify(body);
			}
			const response = await fetch(`${API}${path}`, options);
			const data = await response.json().catch(() => null);
			if (!response.ok) {
				const error = new Error(data?.error || `HTTP ${response.status}`);
				error.status = response.status;
				error.code = data?.code;
				throw error;
			}
			return data || {};
		}
		function embeddingModels(provider) {
			const configured = Array.isArray(provider?.configuredModels) ? provider.configuredModels : [];
			const fromCatalog = (Array.isArray(provider?.models) ? provider.models : []).filter((model) => /embed/i.test(model.id));
			if (fromCatalog.length > 0) return fromCatalog;
			return configured.filter((model) => /embed/i.test(model.id));
		}
		function chatModels(provider) {
			const chat = (Array.isArray(provider?.configuredModels) ? provider.configuredModels : []).filter((model) => !/embed/i.test(model.id));
			if (chat.length > 0) return chat;
			return (Array.isArray(provider?.models) ? provider.models : []).filter((model) => !/embed/i.test(model.id));
		}
		function matchingProvider(providers, config) {
			const found = providers.find((provider) => provider.baseUrl === (config?.apiBase || ""));
			if (found) return found;
			return providers.length === 1 ? providers[0] : null;
		}
		function pickModel(models, wanted) {
			return models.some((model) => model.id === wanted) ? wanted : models[0]?.id || "";
		}
		function formFrom(data) {
			const providers = Array.isArray(data?.providers) ? data.providers : [];
			const embeddingProvider = matchingProvider(providers, data?.config?.embedding);
			const vlmProvider = matchingProvider(providers, data?.config?.vlm);
			const embedding = embeddingModels(embeddingProvider);
			const chat = chatModels(vlmProvider);
			return {
				embeddingProviderId: embeddingProvider?.id || "",
				embeddingModel: pickModel(embedding, data?.config?.embedding?.model || ""),
				vlmProviderId: vlmProvider?.id || "",
				vlmModel: pickModel(chat, data?.config?.vlm?.model || "")
			};
		}
		function ModelPicker({ t, kind, providers, form, setForm, config }) {
			const isEmbedding = kind === "embedding";
			const providerKey = isEmbedding ? "embeddingProviderId" : "vlmProviderId";
			const modelKey = isEmbedding ? "embeddingModel" : "vlmModel";
			const provider = providers.find((item) => item.id === form[providerKey]);
			const models = isEmbedding ? embeddingModels(provider) : chatModels(provider);
			const selectProvider = (id) => {
				const nextProvider = providers.find((item) => item.id === id);
				const nextModels = isEmbedding ? embeddingModels(nextProvider) : chatModels(nextProvider);
				setForm((current) => ({
					...current,
					[providerKey]: id,
					[modelKey]: nextModels[0]?.id || ""
				}));
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "ovs-fieldset",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", {
						className: "ovs-fieldset-title",
						children: t(isEmbedding ? "models.embedding" : "models.vlm")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
						className: "ovs-field",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "ovs-label",
							children: t("models.provider")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
							className: "ovs-select",
							value: form[providerKey],
							onChange: (event) => selectProvider(event.target.value),
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
								value: "",
								children: t("models.selectProvider")
							}), providers.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
								value: item.id,
								children: item.displayName
							}, item.id))]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
						className: "ovs-field",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "ovs-label",
							children: t("models.model")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
							className: "ovs-select",
							value: form[modelKey],
							disabled: !provider || models.length === 0,
							onChange: (event) => setForm((current) => ({
								...current,
								[modelKey]: event.target.value
							})),
							children: [models.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
								value: "",
								children: t(isEmbedding ? "models.noEmbedding" : "models.noModels")
							}), models.map((model) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
								value: model.id,
								children: model.id
							}, model.id))]
						})]
					}),
					provider && !provider.hasApiKey && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "ovs-hint ovs-error",
						children: t("models.noKey")
					}),
					provider?.catalogError && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "ovs-hint",
						children: provider.catalogError
					}),
					config && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
						className: "ovs-hint",
						children: [
							t("models.current"),
							": ",
							config.model || "—",
							config.dimension ? ` · dim ${config.dimension}` : "",
							config.apiBase ? ` · ${config.apiBase}` : ""
						]
					})
				]
			});
		}
		function OpenVikingSettings({ t }) {
			const [data, setData] = (0, react.useState)(null);
			const [form, setForm] = (0, react.useState)(null);
			const [loading, setLoading] = (0, react.useState)(true);
			const [reloadKey, setReloadKey] = (0, react.useState)(0);
			const [busy, setBusy] = (0, react.useState)("");
			const [notice, setNotice] = (0, react.useState)(null);
			const [needsRebuild, setNeedsRebuild] = (0, react.useState)(false);
			(0, react.useEffect)(() => {
				let cancelled = false;
				setLoading(true);
				setNotice(null);
				request("").then((next) => {
					if (cancelled) return;
					setData(next);
					setForm(formFrom(next));
				}).catch((error) => {
					if (!cancelled) setNotice({
						tone: "error",
						text: t("notice.load"),
						detail: error.message
					});
				}).finally(() => {
					if (!cancelled) setLoading(false);
				});
				return () => {
					cancelled = true;
				};
			}, [reloadKey]);
			(0, react.useEffect)(() => {
				setNeedsRebuild(false);
			}, [form]);
			const act = async (key, path, body) => {
				setBusy(key);
				setNotice(null);
				const before = data?.config?.embedding?.dimension;
				try {
					const next = await request(path, body ?? {});
					const merged = {
						...data || {},
						...next
					};
					setData(merged);
					if (key === "save") {
						setForm(formFrom(merged));
						if (next.restartError) setNotice({
							tone: "error",
							text: t("notice.savedRestartFailed"),
							detail: next.restartError
						});
						else if (next.reindexError) setNotice({
							tone: "error",
							text: t("notice.reindexFailed"),
							detail: next.reindexError
						});
						else if (next.reindex) setNotice({
							tone: "ok",
							text: t("notice.rebuilt")
						});
						else if (before && next.config?.embedding?.dimension && before !== next.config.embedding.dimension) setNotice({
							tone: "warn",
							text: t("notice.dimensionChanged")
						});
						else setNotice({
							tone: "ok",
							text: t("notice.saved")
						});
					} else setNotice({
						tone: "ok",
						text: t(key === "start" ? "notice.started" : "notice.restarted")
					});
				} catch (error) {
					if (key === "save" && error.code === "EMBEDDING_REBUILD_REQUIRED") {
						setNeedsRebuild(true);
						setNotice({
							tone: "warn",
							text: t("notice.rebuildRequired"),
							detail: error.message
						});
					} else setNotice({
						tone: "error",
						text: t("notice.failed"),
						detail: error.message
					});
				} finally {
					setBusy("");
				}
			};
			const providers = Array.isArray(data?.providers) ? data.providers : [];
			const server = data?.server;
			const config = data?.config;
			const canSave = Boolean(form && form.embeddingProviderId && form.embeddingModel && form.vlmProviderId && form.vlmModel);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: "ovs-section",
				"aria-labelledby": "openviking-settings-title",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("style", { dangerouslySetInnerHTML: { __html: styles_default } }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
						className: "ovs-header",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
							id: "openviking-settings-title",
							className: "ovs-title",
							children: t("title")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "ovs-subtitle",
							children: t("description")
						})]
					}),
					notice !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: `ovs-notice${notice.tone === "error" ? " ovs-notice-error" : notice.tone === "warn" ? " ovs-notice-warn" : ""}`,
						role: notice.tone === "error" ? "alert" : "status",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: notice.text }), notice.detail && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "ovs-notice-detail",
							children: notice.detail
						})]
					}),
					loading && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "ovs-loading",
						role: "status",
						children: t("loading")
					}),
					!loading && data === null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "ovs-actions",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ovs-button ovs-button-secondary",
							onClick: () => setReloadKey((value) => value + 1),
							children: t("retry")
						})
					}),
					!loading && data !== null && server && form && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: "ovs-card",
						"aria-labelledby": "openviking-server-heading",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ovs-card-head",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
									id: "openviking-server-heading",
									className: "ovs-card-title",
									children: t("server.heading")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "ovs-card-desc",
									children: t("server.description")
								})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: `ovs-badge ${server.running ? "ovs-badge-ok" : "ovs-badge-off"}`,
									children: t(server.running ? "server.running" : "server.stopped")
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dl", {
								className: "ovs-facts",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: t("server.url") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: server.url })] }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: t("server.version") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: server.version || "—" })] }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: t("server.pid") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: server.pid ?? "—" })] }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: t("server.configPath") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: data.configPath || "—" })] })
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ovs-actions",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "ovs-button ovs-button-primary",
									disabled: busy !== "" || server.running,
									onClick: () => act("start", "/start"),
									children: t(busy === "start" ? "server.starting" : "server.start")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "ovs-button ovs-button-secondary",
									disabled: busy !== "",
									onClick: () => act("restart", "/restart"),
									children: t(busy === "restart" ? "server.restarting" : "server.restart")
								})]
							})
						]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: "ovs-card",
						"aria-labelledby": "openviking-models-heading",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "ovs-card-head",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
									id: "openviking-models-heading",
									className: "ovs-card-title",
									children: t("models.heading")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "ovs-card-desc",
									children: t("models.description")
								})] })
							}),
							data.configError && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ovs-hint ovs-error",
								children: data.configError
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ovs-model-grid",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ModelPicker, {
									t,
									kind: "embedding",
									providers,
									form,
									setForm,
									config: config?.embedding
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ModelPicker, {
									t,
									kind: "vlm",
									providers,
									form,
									setForm,
									config: config?.vlm
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "ovs-actions",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "ovs-button ovs-button-primary",
									disabled: busy !== "" || !canSave,
									onClick: () => act("save", "/config", {
										embedding: {
											providerId: form.embeddingProviderId,
											model: form.embeddingModel
										},
										vlm: {
											providerId: form.vlmProviderId,
											model: form.vlmModel
										},
										...needsRebuild ? { rebuildIndex: true } : {}
									}),
									children: t(busy === "save" ? needsRebuild ? "models.reindexing" : "models.saving" : needsRebuild ? "models.rebuild" : "models.save")
								})
							})
						]
					})] })
				]
			});
		}
		//#endregion
		//#region src/client/index.jsx
		/** Browser entry: registers the OpenViking settings tab inside `vt-agents -> Settings`. */
		const inject = ["locale"];
		function apply(ctx) {
			ctx.effect(() => ctx.locale.register(NAMESPACE, {
				en: EN,
				vi: VI
			}), "openviking-server: locale");
			const t = ctx.locale.bind(NAMESPACE);
			const registerIntoRegistry = (registry) => registry.register({
				id: "openviking-server",
				label: () => t("panel.label"),
				order: 30,
				render: () => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(OpenVikingSettings, { t })
			});
			if (typeof ctx.inject === "function") ctx.inject(["vtAgentsSettings"], (scope) => {
				scope.effect(() => registerIntoRegistry(scope.vtAgentsSettings), "openviking-server: vt-agents settings");
			});
			else if (globalThis.__vtAgentsSettings__) ctx.effect(() => registerIntoRegistry(globalThis.__vtAgentsSettings__), "openviking-server: vt-agents settings");
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
