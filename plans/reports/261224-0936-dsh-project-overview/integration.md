# Tích hợp, thực thi, hạ tầng, plugin, kiểm thử và trạng thái

**Ngày:** 2026-12-24 09:36 (+07:00) · **Nhánh:** `dev` tại `d52c8ca` · **Phạm vi:** chỉ đọc, ghi chú tại `plans/reports/261224-0936-dsh-project-overview/integration.md`.

## 1. Tích hợp GitHub

- **Cơ chế:** hoàn toàn bằng **polling** qua `gh` CLI (không có webhook, không GitHub App). Source kind `github` nằm ở `src/sources/github.ts`, đăng ký như một plugin DSH riêng (`export const name = 'vt-agents-github'`, `inject = ['orchestrator']`, xuất `./github-watch` trong `package.json`, build ra `lib/github-watch.js`). `apply()` đăng ký kind vào `SourceRegistry` và chạy vòng `watch()` (mặc định 60 giây, `pollSeconds` 60–3600, lỗi liên tiếp ≥ `failuresBeforeError` mới báo health `error`).
- **Một vòng poll** (`pollRound`, `src/sources/github.ts`): (1) notifications của tài khoản agent cho từng repository đã cấu hình, (2) các luồng repo được bật `observeIssues/observePulls/observeComments/observeCi`, (3) PR của các ticket đang mở kèm CI, (4) các Thread đang subscribe. Mỗi bước, mỗi repo, mỗi Issue/PR/Thread hỏng độc lập. Cursor lưu trong KV theo repo; `cursorAt` lùi 5 giây để bắt sự kiện đến muộn, ID trigger xác định nên trùng lặp được lọc.
- **Chuyển sự kiện thành domain:** `src/sources/github-trigger.ts` chuẩn hoá issue, pull, comment/review/inline, chuyển trạng thái CI thành `Trigger`; khóa Thread dạng `github:<repo>:<số>` hoặc `github:<repo>:ci:<branch>`; nhận diện người máy/người thật (`isHumanLogin`) và mention (`mentions`).
- **Ghi/đọc GitHub:** `src/sources/github-read.ts` đọc thread context, check runs/status, nội dung file/thư mục mặc định (chặn file ẩn/node_modules); `src/sources/github-pull.ts` gắn PR vào ticket (PR gốc hoặc PR do agent mở trên nhánh có đuôi trùng tên việc), theo dõi merged/closed/auto-merge; `src/sources/github-channel.ts` đăng comment/reply review với marker ẩn `<!-- vt-agents:<id> -->` (chấp nhận marker cũ `dsh-superagent`) để retry không tạo comment trùng, trả `gone` khi issue bị xoá/khóa.
- **Tài khoản & an toàn:** cấu hình `GithubAccountsSchema` (`src/deployment.ts`) gồm danh sách `repositories` (mỗi dòng có 4 cờ quan sát) và `cli` (đường dẫn wrapper `gh-agent`). `resolveDeployment()` kiểm tra đăng nhập, quyền push từng repo, ghi tên canonical (repo đổi tên vẫn khớp). `Commands.forRepository()` (`src/infra/commands.ts`) chặn mọi lời gọi API ngoài repo đã cấu hình; `commandError` không bao giờ in argv (tránh lộ nội dung message). Biến `GH_TOKEN`/`GITHUB_TOKEN` bị xoá khỏi môi trường worker (`src/infra/environment.ts`).
- **Phía máy agent (worker):** shim `gh`/`git` trong `<stateDir>/worker-bin` + `worker-gitconfig`; lệnh bị chặn được fail; cấu hình git cục bộ trong thư mục ticket có thêm credential sẽ bị từ chối. `redactSecrets` (`src/infra/text.ts`) che token/bearer/userinfo trước khi lưu hoặc chuyển tiếp.
- **Chính sách:** `allowed`/admission table theo repo do Source khai báo (`SourcePolicyPart` trong `src/sources/kind.ts`, `src/policy.ts`); schema 15 (đang WIP, xem §8) đổi scope thành `<repo>:issue|pull|comment|ci`.

## 2. Cơ chế thực thi DSH (Session/worktree/verify)

- **Một Session + một thư mục cho mỗi ticket:** `DshExecutor` (`src/executor/dsh.ts`) dùng Session ID `worker-<ticketId>`; `Sessions.ensure()` (`src/app/sessions.ts`) tạo DSH Session qua `sessionController.create` với `agentPreset: 'vt-agents-worker'` và workspace trỏ vào thư mục ticket, đặt quyền `danger-full-access`, đặt model theo Project/Executor rồi trang trí prompt/tool/skill. Main Session dùng preset `vt-agents-router` (tên/định nghĩa trong `src/app/sessions.ts` và `cordis.patch.yml`).
- **Thư mục/worktree:** không tự quản lý worktree. Thư mục ticket = `<executionRoot>/<name>` (mặc định `<stateDir>/work/<project id>/<name>`; `name` = tên worktree do đánh giá đề xuất + hậu tố 12 ký tự ticket, xem `ticketExecution`). Trước lần chạy đầu, nếu thư mục chưa tồn tại, chạy **lệnh prepare của Project** (`sh -c`, timeout 10 phút) tại repo root của Project; lệnh này nhận các biến `VT_AGENTS_DIR/NAME/TICKET/REPO/GITHUB_REPOSITORY/...` (`src/app/execution-environment.ts`) và thường tự chạy `git worktree add` (ví dụ trong `docs/006-deployment.md`). Lệnh prepare lỗi → ticket `failed` ngay, không tự retry; thư mục đã tồn tại được coi là đã chuẩn bị.
- **Verify gate:** cổng `ready` chỉ được chấp nhận sau khi lệnh test của Project chạy bằng `sh` trong thư mục ticket exit 0 (timeout 10 phút, có pid file chống tiến trình mồ côi, chặn biến môi trường ngoài allowlist, che credential; effect `verify` tuần tự 1 lúc). Project thiếu lệnh test hoặc bị tắt không thể tạo/khởi chạy ticket.
- **Vòng đời & đồng thời:** worker slot theo `executor.maxWorkers`, thêm 1 slot ưu tiên cho người; RAM admission theo `ramBudgetMb`/`ramP90Mb` với sampler `/proc` 5 giây (`src/executor/memory.ts`); dependency gate; effect queue có coalescing/retry/backoff (`src/app/effects.ts`); retry lỗi tạm thời 3 lần; khi turn kết thúc mà còn shell job/subagent thì giữ slot, tối đa 30 phút rồi dừng job (`src/executor/background.ts`); handoff cho người giải phóng slot.
- **Giao tiếp:** message gắn `requestId` chống trùng (`AgentDelivery`, `src/app/delivery.ts`), outbox idempotent (`src/app/outbox.ts`), relay/notice cho main Session; người dùng có thể mở Session worker trong workspace qua `openKnownSession` (`src/navigation.ts`).
- **Cấu hình & lỗi setup:** `src/deployment.ts` định nghĩa `Config` (Schemastery, trường volatile) và từ chối khóa lạ kèm gợi ý nơi chuyển; `src/setup.ts` tập trung mã lỗi setup (`SetupError` → panel localize).

## 3. Hạ tầng và triển khai

- **Không có cấu hình Docker/Coolify/Hetzner/Compose trong repo.** vt-agents là một **bundle DSH** cài vào một profile DSH riêng: `dsh plugin --profile vt-agents add "link:$PWD"` (hoặc tarball release), profile tạo từ template `web` (`docs/006-deployment.md`). `examples/profile.cordis.patch.yml` mẫu: webserver `127.0.0.1:3082`, `vt-agents.stateDir`; tùy chọn `connection.trustedHosts`/`web-runtime.publicUrl` cho tailnet.
- **Vận hành:** `scripts/vt-agents` (Python 3, stdlib) quản lý service: `start/stop/restart/status`, chạy `dsh --profile <profile>` trong tmux `dsh-<profile>`, đọc health qua `GET /orchestrator/api/state`, mã thoát 0/1/2/3 (bình thường / có thể restart / lỗi bộ phận khác / chờ setup), `--respect-stop`, log + control dưới `.artifacts/` (giữ 20 log), khóa file; bản WIP thêm chặn chạy từ bên trong tiến trình DSH đích (ancestor guard). Kiểm tra mỗi giờ được giao cho một schedule ngoài repo theo hướng dẫn trong `docs/006-deployment.md`.
- **Yêu cầu máy:** Node ^24.22.3 hoặc >=26.13.1, pnpm 11.7.0, git ≥ 2.32, Python ≥ 3.8, tmux, `gh` ≥ 2.48; chỉ github.com (không GHES).
- **Ngữ cảnh triển khai thật (ghi trong tài liệu nghiên cứu):** các báo cáo trong `plans/reports/` nhắc profile `superagent`/`vt-agents` chạy cổng 3082 với domain `agents.henmio.com` (Cloudflare), plugin voice dùng 9Router `https://9router.henmio.com/v1`. Đây là ngữ cảnh máy vận hành, không phải mã trong repo.
- **Coolify/Henmio:** chỉ xuất hiện trong `plans/261221-2205-coolify-local-to-henmio/plan.md` (chuyển các resource Coolify local 192.168.1.75 sang Henmio, trạng thái chờ điều kiện tiên quyết). Đây là kế hoạch hạ tầng riêng, **không liên quan mã vt-agents**; không có Hetzner trong repo.
- **CI/CD:** `.github/workflows/packages.yml` (duy nhất): `pnpm install --frozen-lockfile` → typecheck → test → `node scripts/pack-packages.mjs --out dist/packages` → kiểm tra `git diff -- plugins` (client.js build sẵn phải khớp) → self-check 3 plugin (`coastal-teal-theme`, `context-voice-input`, `single-user-auth`) → upload artifact `dsh-packages`; tag `v*` tạo GitHub Release kèm `.tgz` + `packages.json` (sha256).
- **Đóng gói:** `scripts/pack-packages.mjs` build/pack root + mọi `plugins/*` có `package.json`, kiểm tra manifest và file bắt buộc, `pnpm pack` tarball; `tsdown.config.ts` build ESM host (`index`, `github-watch`) và CJS client (`client.js` với banner `window.__ModuleLoader__`). `lib/` bị `.gitignore`, hiện có bản build local (index.js, client.js, github-watch.js/.d.ts, chunk `host-*.js`, `intake-*.d.ts`).

## 4. Plugin kèm theo (`plugins/`)

| Plugin | Trạng thái | Chức năng | Kiểm thử |
| --- | --- | --- | --- |
| `agent-browser-sidebar` (`@local/dsh-agent-browser-sidebar`) | tracked | Tab **Local web** ở sidebar phải dựa trên `agent-browser`: stream WebSocket qua auth DSH, đa tab, console drawer, takeover lock, cấu hình trong `vt-agents → Settings → Local Browser`; thêm 4 tool `local_browser_*` + skill `local-browser-testing`. | `check.mjs` (cần agent-browser thật) — **không chạy ở CI** |
| `coastal-teal-theme` | tracked | Override token theme (Coastal Teal + One Dark) qua `ctx.theme.overrideTokens`, chèn font Inter/Be Vietnam Pro/Fira Code và `--dsh-boot-bg` chống FOUC; có thể tắt để trả mặc định. | `check.mjs` (CI có chạy) |
| `context-voice-input` | tracked | Voice input tiếng Việt/Anh: ghi âm 16 kHz, STT qua DSH provider hoặc 9Router (`/audio/transcriptions`, fallback `chat/completions`), hậu xử lý bằng `ctx.llm`; chèn vào composer, nút hoàn tác raw; cấu hình `Settings → Voice Input`. | `check.mjs` (CI có chạy) |
| `single-user-auth` | tracked | Đăng nhập một tài khoản cho DSH Web (scrypt, cookie HttpOnly 30 ngày, `/login`, `/account`) + endpoint MCP `POST /mcp` (Basic auth/cookie) với tool `send_task`. | `check.mjs` (CI có chạy) |
| `openviking-server` | **untracked** | Khởi động/restart server OpenViking local và trang `Settings → OpenViking`: lấy model từ provider DSH, ghi `ov.conf` nguyên tử mode 600, rebuild vector index khi đổi embedding (409 + rollback), không trả API key ra browser. | `check.mjs` có sẵn, **chưa vào CI** |
| `schedule-telegram` | **untracked** | `Settings → Telegram`: gửi kết quả turn của Automation/Schedule tới nhiều bot Telegram (tối đa 20), chia message dài, HTML Markdown; token giữ trong credential record; không có Telegram→DSH. | `check.mjs` có sẵn, **chưa vào CI** |
| `wireframe` | **untracked** | Tab Wireframe ở sidebar phải (canvas kiểu Figma, JSON, export HTML) + skill `wireframe` + route host `/wireframe/*`; không cần build. | `skill/scripts/render.test.mjs` (`node --test`), không có `check.mjs`, chưa vào CI |

Mỗi plugin có `cordis.patch.yml` chèn một row (`- insert:`) và manifest `dsh.bundle`/`client`; ba plugin untracked mới tạo trong đợt 22–23/12.

## 5. Kiểm thử

- **Bộ root:** Vitest (`vitest.config.ts`: `tests/**/*.spec.{ts,tsx}`, dedupe react/react-dom, jsdom cho panel). Hiện **64 file spec, 1213 test**, chạy `pnpm test` mất ~100 giây; lần chạy trong đợt này **1213/1213 pass**.
- **Phân loại:**
  - Miền/lõi: `core-engine.spec.ts` (113), `policy.spec.ts` (326, nhiều ca table-driven), `stage`, `migration`, `store`, `assessment`, `registry`, `admission-context`, `timeline`, `projects`, `dependencies`, `tiered-answering`, `followups`, `delivery`, `background`, `verify-gate`, `ram-admission`, `tools`, `views`, `settings`, `effects`, `passes`, `outbox`, `queue`, `health`, `retry-health`, `role-models`, `cache`.
  - Tích hợp runtime: `runtime.spec.ts` (93) và `runtime-concurrency.spec.ts` (56) chạy toàn bộ ứng dụng trên host DSH giả lập (`tests/fixtures/host.ts`, `deployment.ts`, `git.ts`); `sources.spec.ts` (50) cho Source GitHub; `panel-intake.spec.ts` cho luồng tạo ticket từ panel; `commands`, `github-read`, `environment`, `deployment`, `index`, `bundle-patch`, `service-script` (17, test `scripts/vt-agents` bằng `ps`/`tmux`/`dsh` giả).
  - Client/UI: `client.spec.tsx`, `navigation`, `controls`, `settings-registry`, 9 file `panel-*.spec.tsx` (overview, source, trigger, eval, execution, settings, prompts, deployment, panel) và `panel-intake.spec.ts` với API quản trị giả (`tests/fixtures/panel-server.ts`, `panel.tsx`), `draft`, `prompt-config`, `markdown`, `marks`, `locales`, `styles`.
  - Canh gác tài liệu/quy ước: `docs.spec.ts` (link, bảng module/test trong `docs/007-architecture.md` đầy đủ), `class-docs.spec.ts` (mọi class có JSDoc), `cards.spec.ts` (nội dung prompt/skill), `model-surface.spec.ts` (bề mặt model: tool/prompt/skill/input + ngân sách kích thước), `locales` (cả hai ngôn ngữ).
  - Plugin: 4 plugin tracked có `check.mjs` (agent-browser-sidebar, coastal-teal-theme, context-voice-input, single-user-auth), thêm openviking-server và schedule-telegram cũng có `check.mjs` (chưa track); `wireframe` dùng `node --test`. CI chỉ chạy 3 (`coastal-teal-theme`, `context-voice-input`, `single-user-auth`).
- **Kiểm tra đợt này:** `pnpm typecheck` pass (có cảnh báo engine Node host `v24.22.2` < yêu cầu `^24.22.3`); `pnpm test` pass 1213 test.
- **Tài liệu kiểm thử:** bảng mô tả đầy đủ trong `docs/007-architecture.md` mục *Tests* (được `docs.spec.ts` canh).

## 6. Kế hoạch và báo cáo (`plans/`) — tóm tắt mục đích

- `261215-1707-multi-project-superagent/` — **completed**: chuyển sang superagent đa dự án chỉ-GitHub, bỏ Feishu, thêm panel intake, Projects, dependencies, verify gate, RAM admission, tiered answering (phase 00–07 đều `done`). Có journal `plans/journals/261216-multi-project-superagent-ship.md` (phát hành 0.2.0).
- `261217-1010-dsh-0-3-upgrade/` — thư mục rỗng.
- `261217-7-multi-repo-github/` — **done (PR mở)**: nhiều repository GitHub mỗi instance (commit `5749cb3`), branch `feat/multi-repo-github`, worktree `.claude/worktrees/pr8`.
- `261221-0110-context-voice-input/` — **completed**: plugin voice input ngữ cảnh qua 9Router (host core, client UI, verification/docs).
- `261221-1559-voice-dock-mobile-first/` — **completed**: chuyển thanh voice sang `conversation.input.dock` mobile-first.
- `261221-2205-coolify-local-to-henmio/` — **chờ điều kiện tiên quyết**: kế hoạch di dời Coolify local sang Henmio (hạ tầng khác, không thuộc mã vt-agents).
- `plans/reports/` — 12 báo cáo nghiên cứu (không phải thiết kế chuẩn): auth/expose/PWA, memory agent, built-in browser DSH Web, thị trường agent-browser, khảo sát dsh-plugin.org, memory đa dự án, tích hợp agent-browser, thiết kế voice input, cơ chế login DSH, theme DSH, hệ sinh thái plugin (bản untracked `261222-0145-...`).

## 7. Cấu trúc/biến thể chính liên quan tích hợp

- `package.json`: `vt-agents@0.2.0` private, `type: module`; dependency runtime chỉ `proper-lockfile`, `zod`; toàn bộ `@deepseek-ai/*` là peer/dev pin `0.3.0-rc.3`; `dsh.bundle.patch: ./cordis.patch.yml`, `dsh.client` web + inject 6 gói UI DSH; script `build/typecheck/test/check`.
- `tsconfig.json`: ES2024, NodeNext, strict, `noUncheckedIndexedAccess`, `verbatimModuleSyntax`, `allowImportingTsExtensions`, JSX `react-jsx`, include `src` + `tests` + `tsdown.config.ts`.
- `cordis.patch.yml` (bundle): chèn `vt-agents`, `vt-agents-github` và 2 agent preset `vt-agents-worker`/`vt-agents-router` (chỉ tool cần thiết, shell/job wait 5 giây chuyển nền, worker có subagent `standard`, router không ghi file, không web/subagent).
- `src/index.ts`: plugin entry `vt-agents` inject 12 service DSH (`agents`, `sessionController`, `modelController`, `sessionPersistence`, `workspaceRegistry`, `permissionPresets`, `tools`, `systemPrompt`, `skills`, `webServer`, `llm`, `subprocess`), tạo `Runtime`, tắt settings page tự động của DSH, restart khi đổi account.

## 8. Trạng thái git hiện tại

- `git status -sb`: nhánh `dev`, đồng bộ `origin/dev` (0/0), origin = `hvantoan/dsh-superagent-prototype` (fork), upstream = `deepseek-ai/dsh-superagent-prototype`; 48 commit, commit cuối `d52c8ca` (22/12 16:28); `dev` đi trước `origin/main` 20 commit.
- **22 tệp đã sửa (chưa commit, +651/−127):** `docs/006-deployment.md`, `docs/007-architecture.md`, `package.json`, `pnpm-lock.yaml`, `scripts/vt-agents`, các tệp `src/app/migration.ts`, `src/app/store.ts`, nhiều tệp `src/client/*` (execution/settings/index/locales/app/controls/client.css), 5 tệp plugin `coastal-teal-theme`, 4 tệp tests (`migration.spec.ts`, `panel-execution.spec.tsx`, `service-script.spec.ts`, `tests/fixtures/panel.tsx`).
- **Nội dung WIP chính:** (a) **migration schema 15** trong `src/app/migration.ts` (đưa cấu hình GitHub phẳng sang `repositories[]`, gắn repo vào Thread/Trigger/Channel/Ticket/Decision/receipt/state, đổi scope Policy sang `<repo>:...`), kèm `SCHEMA_VERSION = 15` trong `store.ts` và tài liệu; (b) **chọn thư mục bằng DSH Directory Picker** cho Project repo/execution root (`src/client/execution.tsx`, `settings.tsx`, thêm devDependency `@deepseek-ai/dsh-client-ui-directory-picker-browse`); (c) cập nhật token theme `coastal-teal-theme`; (d) `scripts/vt-agents` thêm `ancestors()` chặn stop/restart từ trong tiến trình DSH, tài liệu hóa.
- **Thư mục/tệp chưa theo dõi:** `.agent-teams/`, `.claude/worktrees/` (pr8), `plans/261221-2205-coolify-local-to-henmio/`, `plans/reports/261222-0145-research-dsh-plugins-ecosystem.md`, `plugins/openviking-server/`, `plugins/schedule-telegram/`, `plugins/wireframe/`, `wireframes/`.
- **Trạng thái kiểm chứng:** cây làm việc hiện tại (gồm WIP) `pnpm typecheck` pass và `pnpm test` 1213/1213 pass. `lib/` là output build bị ignore, có mặt bản build mới (09:40).

## Tóm tắt 8-12 gạch đầu dòng

1. Tích hợp GitHub hoàn toàn thụ động bằng polling `gh` CLI (notification + stream repo + PR/CI + thread), không webhook; mỗi repo tự bật 4 cờ quan sát, tài khoản là gh wrapper riêng, API bị khóa theo repo cấu hình.
2. Thực thi mỗi ticket = một DSH Session `worker-<ticketId>` thuộc preset riêng `vt-agents-worker` + workspace riêng dưới `executionRoot` của Project; quyền `danger-full-access`.
3. Worktree không do lõi quản lý: Project tự khai báo lệnh `prepare` (thường `git worktree add` nhận biến `VT_AGENTS_*`), chạy một lần bằng `sh`, timeout 10 phút; lỗi làm ticket failed ngay.
4. Cổng `ready` chỉ đạt sau khi lệnh test của Project chạy trong thư mục ticket exit 0 (timeout 10 phút, chống orphan, che secret); Project thiếu lệnh test bị từ chối tạo/launch ticket.
5. Có worker slot, RAM admission theo p90 và sampler `/proc`, dependency gate, effect queue retry/backoff, giới hạn background 30 phút, retry lỗi tạm thời 3 lần.
6. Hạ tầng triển khai là bundle DSH trong một profile riêng, chạy bằng `scripts/vt-agents` (tmux, health API, mã thoát 0–3, log `.artifacts/`); repo không có Docker/K8s/Coolify/Hetzner; tài liệu nghiên cứu nhắc deployment `agents.henmio.com` cổng 3082.
7. Kế hoạch Coolify/Henmio (`plans/261221-2205-...`) là việc hạ tầng riêng, trạng thái chờ điều kiện tiên quyết, không nằm trong mã vt-agents.
8. Có 7 plugin cục bộ: 4 tracked (agent-browser-sidebar, coastal-teal-theme, context-voice-input, single-user-auth) và 3 untracked mới (openviking-server, schedule-telegram, wireframe).
9. CI (`packages.yml`) chạy typecheck + 64 file/1213 test + đóng gói tarball + kiểm tra stale `client.js` + self-check 3 plugin; chỉ tạo GitHub Release khi push tag `v*`.
10. Kiểm thử trải rộng từ miền (policy/core-engine), runtime trên host DSH giả lập, UI panel, canh gác tài liệu/model surface đến script vận hành; lần chạy hiện tại 1213/1213 pass.
11. Nhánh `dev` đang đồng bộ `origin/dev`, nhưng còn 22 tệp sửa chưa commit, trọng tâm là migration schema 15 cho đa repo và directory picker cho Project, cộng 3 plugin + tài liệu/kế hoạch untracked.
12. `lib/` chỉ là output build bị ignore; đóng gói phát hành đi qua `scripts/pack-packages.mjs`, không qua git.

## Rủi ro/việc đang dở

- **Migration schema 15 chưa commit:** HEAD có cấu hình đa repo trong `src/deployment.ts` nhưng `SCHEMA_VERSION` vẫn là 14; cây làm việc mới thêm `migrateTo15`. Cần commit/hoàn tất để tránh trạng thái DB cũ không được nâng cấp trước khi triển khai đa repo; đã có test `tests/migration.spec.ts` bổ sung nhưng cần review kỹ bản ghi cũ.
- **3 plugin untracked** (`openviking-server`, `schedule-telegram`, `wireframe`) chưa có trong CI: workflow chỉ self-check 3 plugin tracked (và bỏ qua `agent-browser-sidebar` vì cần browser thật). Khi commit cần thêm vào bước self-check/staleness hoặc ít nhất ghi nhận ngoại lệ.
- **Plugin `wireframe` không có `check.mjs`** và không được workflow gọi; chỉ có `node --test skill/scripts/render.test.mjs`. Thêm nếu muốn gate.
- **Không có hạ tầng triển khai trong repo:** service phụ thuộc tmux + script trên máy, kiểm tra định kỳ do schedule ngoài repo; không có container hóa hay tự khôi phục. Môi trường host hiện dùng Node `v24.22.2` thấp hơn engine yêu cầu `^24.22.3` (chỉ cảnh báo, test vẫn chạy).
- **Mô hình bảo mật:** worker chạy `danger-full-access` cùng user OS; shim `gh`/`git` chỉ là guardrail, không phải ranh giới OS. Tài liệu yêu cầu dùng user OS riêng cho agent; cần nhắc lại khi vận hành.
- **Phụ thuộc `/proc` Linux:** RAM sampler, `processTreeRssMb`, `ancestors()` trong script và `availableMb` chỉ hoạt động đúng trên Linux (dù preset có nhánh pwsh); chạy trên macOS/Windows sẽ thiếu tính năng budget hoặc guard.
- **Polling-only & phạm vi GitHub:** độ trễ tối thiểu ~60 giây; thêm mention bằng cách sửa body issue không được phát hiện (phải comment mới); chỉ hỗ trợ github.com, không GHES.
- **Tài liệu/plans:** `plans/261217-1010-dsh-0-3-upgrade/` rỗng; nhiều research report chưa được cập nhật theo mã mới (schema 15, plugin mới). `.claude/worktrees/pr8` và `wireframes/` chưa track có thể gây rối khi commit.
- **Việc đang dở khác:** cập nhật tokens `coastal-teal-theme` đang sửa cùng lúc với build committed `client.js`/`index.js`; nhớ build lại và commit để tránh bước kiểm tra `git diff -- plugins` ("Committed plugin builds are up to date") của CI thất bại.
