# Dự án DSH này có gì? — Tổng hợp vt-agents (dsh-superagent)

**Ngày:** 2026-12-24 · **Nhánh:** `dev` tại commit `d52c8ca` · **Phạm vi:** chỉ đọc, không sửa mã nguồn; báo cáo tổng hợp từ ba ghi chú phân tích trong cùng thư mục (`core.md`, `ui-docs.md`, `integration.md`) và kiểm tra chéo tại repo.

> **Nói ngắn:** đây là `vt-agents` (tên cũ `dsh-superagent`) — một **agent lập trình chủ động cho repository GitHub**, đóng gói thành **bundle của DeepSeek Harness (DSH)**. Nó nghe GitHub và một panel quản trị, đánh giá yêu cầu theo **Policy**, biến các yêu cầu được uỷ quyền thành **Ticket** thuộc một **Project**, chạy mỗi Ticket trong một DSH Session + thư mục riêng, trả lời ngay trong hội thoại gốc (comment/PR), và chỉ nhận `ready` khi lệnh test của Project chạy qua. Repo tự mô tả là **research prototype**, chưa phải sản phẩm production (`README.md:1-9`, `package.json:2-12`).

## 1. Đây là gì & mục tiêu

- **Sản phẩm:** `vt-agents` v0.2.0, private, `type: module`; một instance phục vụ **nhiều repository**, định tuyến mỗi repo về **Project** tương ứng (repo root, execution root, lệnh prepare/test, model riêng) (`package.json:1-12`, `README.md:7`).
- **Nguyên tắc trung tâm:** *“take as little human attention as possible, and give as much value as possible”* — agent chỉ hành động khi được yêu cầu hoặc khi **rule** do đội viết cho phép; chỉ nói khi con người cần hành động hoặc dùng được kết quả (`README.md:9`, `docs/000-philosophy.md:5-15`).
- **Cách thể hiện:** trả lời bằng tiếng người ngay trong thread/PR gốc; panel web chỉ hiển thị việc cần người; “ít khái niệm, ít cấu hình” (`docs/000-philosophy.md:17-22`).
- **Xuất xứ:** phát triển từ công việc hằng ngày của đội, phần lớn kỹ thuật do coding agent làm; bản công bố đã được điều chỉnh, không đồng nhất với bản nội bộ (`README.md:3-5`).

## 2. Kiến trúc & thành phần chính

Luồng phụ thuộc một chiều: `src/core` không import gì bên ngoài chính nó; `src/sources` không import `src/app`; panel chỉ import type + vài giá trị thuần (`docs/007-architecture.md:263`).

| Lớp | Tệp chính | Trách nhiệm |
| --- | --- | --- |
| Composition root | `src/app/runtime.ts` | Dựng Store, Policy, SourceRegistry, Assessor, Executor, Outbox; startup/shutdown; khoá `stateDir` (một process ghi state). |
| Engine | `src/core/engine.ts` | Cửa vào giao dịch duy nhất của domain; uỷ quyền cho 5 part, mỗi vai trò nhận một `Pick` hẹp. |
| 5 part lõi | `src/core/{intake,evals,tickets,assignments,replies}.ts` | Nhận Trigger → đánh giá theo Thread → vòng đời Ticket → sự kiện Executor → ghi reply qua Outbox. |
| Policy & Admission | `src/policy.ts`, `src/admission.ts` | Schema settings, gate, revalidate, `policyVersion`; bảng tiếp nhận 3 ô. |
| Store | `src/app/store.ts`, `src/app/store-read.ts` | Một SQLite (`<stateDir>/orchestrator.sqlite`), repository cho aggregate, outbox, KV, generated column cho working set; đọc tách riêng. |
| Effects | `src/app/effects.ts` | Hàng đợi side-effect bền vững (`assessment`, `launch`, `delivery`, `verify`, `relay`, `notice`, `reply`), retry + backoff, idempotent theo `kind/key`. |
| Sources | `src/sources/*` | `SourceKind` protocol; Source GitHub (poll), registry, trigger/read/pull/channel. |
| Executor | `src/executor/{dsh,memory,background}.ts` | Mỗi Ticket = một DSH Session + một thư mục; worker slot, RAM gate, verify gate, giới hạn background. |
| Views / API / HTTP | `src/app/views/*`, `src/app/api.ts`, `src/app/http.ts` | View chỉ đọc từ Store; hợp đồng kiểu 26 endpoint; route HTTP quản trị. |
| Panel client | `src/client/*` | React panel trong DSH Web (6 tab), i18n vi/en, draft/save bar. |

- **Vòng chạy nền:** mỗi 2 giây (hoặc khi có command) xử lý effect đến hạn rồi `Engine.evaluateDue` (`src/core/engine.ts`, `docs/007-architecture.md:40`).
- **Bất biến ghi:** mỗi loại state có một người ghi (Engine cho Trigger/Thread/Decision/Ticket/Assignment; Source cho read-position; Outbox cho receipt; Effects cho effect row) (`docs/007-architecture.md:264-276`).
- **Lỗi người dùng:** `UserError(code, values)` từ `USER_ERRORS`, API trả 404/400, panel dịch theo ngôn ngữ (`docs/007-architecture.md:279`).

## 3. Mô hình miền & luồng hoạt động

### 3.1 Khái niệm cốt lõi (`docs/001-domain.md:25-37`, `src/core/model.ts`)

| Khái niệm | Ý nghĩa ngắn |
| --- | --- |
| **Source** | Dòng sự kiện (kind tái dùng + instance cấu hình), lưu read position, bỏ tin ngoài phạm vi/ của chính bot. |
| **Trigger** | Một sự kiện bất biến, có thể thuộc nhiều Thread. |
| **Thread** | Chuỗi Trigger theo thời gian; mỗi lúc tối đa một Eval; giữ subscription/context. |
| **Policy** | Rule có phiên bản + phần riêng từng Source (allowed, bots, admission). |
| **Eval / Decision** | Phán xét batch Trigger (gate + assessment), kết thúc bằng `accept/ignore/stop/unavailable`. |
| **Mandate** | Quyền được phép làm: policyVersion, scope, strength, matched rules, basis; bất biến, chỉ thu hồi khi stop hoặc revalidation thất bại. |
| **Ticket** | Đơn vị công việc được uỷ quyền, thuộc một Project, có thể phụ thuộc Ticket khác. |
| **Assignment** | Ràng buộc Ticket với một Executor instance (pending → running → ended). |
| **Subscription** | Quan hệ nhiều-nhiều Ticket–Thread; Thread fan-out tin tới các Ticket đã subscribe. |
| **Project** | Một dòng settings: repoRoot, executionRoot, prepare/test command, GitHub repo, model. |
| **Channel / Attention / Input** | Mặt ghi của Thread (comment, PR, ack); câu hỏi chờ người; ngữ cảnh giao cho Ticket (Trigger, policy-changed, resume, text, note). |

### 3.2 Luồng một việc

1. Source tạo **Trigger**; Engine lưu một lần, fan-out tới các Ticket subscribed, xếp **Eval** trên primary thread (`src/core/engine.ts:45-51`, `src/core/evals.ts:71-119`).
2. **Eval** chạy gate tất định (allowed list, bot list, admission table) để lấy strength/basis, rồi main Session **assessment** trả `accept/ignore/unavailable`; chế độ `off/observe/auto` quyết định inferred có được accept hay chỉ ghi `would_accept` (`src/policy.ts:41-88, 208-252`, `docs/002-authorization.md:92-100`).
3. Accept tạo **Mandate + Ticket + Assignment + Subscription + ack** trong một transaction (`src/core/evals.ts:306-315`, `src/core/tickets.ts:37-58`).
4. **Thực thi:** Ticket chạy trong DSH Session `worker-<ticketId>` + thư mục riêng dưới `executionRoot`; lần đầu chạy lệnh `prepare` của Project (thường `git worktree add`), lỗi → Ticket `failed` ngay (`src/executor/dsh.ts`, `docs/003-execution.md:27-55`).
5. **Verify gate:** report `ready` không được ghi ngay mà lưu `verifyClaim + token` rồi chạy lệnh test của Project trong thư mục Ticket; exit 0 → `ready`, khác 0 → `blocked`, không chạy được → `failed` (`src/core/assignments.ts:106-148`, `docs/003-execution.md:108-110`).
6. **Kết thúc / vòng lặp:** `ready` không có follow-up → `completed`; có PR → chờ `merged/closed`; `dropped` kết thúc không cần người; Ticket có stage tất định `person/delivery|answer|review|blocked|failed`, `working/queued`, `idle`, `working` (`src/core/stage.ts:12-33`, `src/core/assignments.ts:156-185`).
7. **Resume/stop/retry/restart:** tin người trên Thread của Ticket `ended` (không bị stop) làm sống lại Ticket dưới cùng Mandate sau `revalidate`; stop kết thúc `ended.by='human'` và thu hồi Mandate; retry tạo Assignment mới trong cùng Session/thư mục/PR (`src/core/tickets.ts:197-217, 289-307`, `docs/002-authorization.md:124-143`).

### 3.3 Phân quyền & thay đổi chính sách

- **Gate** (tất định): người trong allowed list + addressed → `explicit`; còn lại dùng bảng admission (`listedUnaddressed`, `unlistedAddressed`, `unlistedUnaddressed`, mặc định `inferred/ignore/ignore`); bot chỉ khi nằm trong `bots`; follow-up theo luật riêng (`src/policy.ts:208-252`, `src/admission.ts:9-13`, `docs/002-authorization.md:46-74`).
- **Policy version:** hash của rules + accept mode + toàn bộ policy Source. Đổi version → Eval đang chạy reassess, Ticket bị ảnh hưởng nhận Input `policy-changed`, **không thu hồi Mandate ngay**; revalidation chạy trước resume theo từng basis (`src/policy.ts:152-159, 254-283`, `docs/002-authorization.md:106-143`).
- **Task từ panel:** Mandate `via: 'panel'`, explicit, không bị Source policy thu hồi; chỉ stop/end hoặc operator tác động (`src/core/engine.ts:181-204`).
- **Auto-merge** không phải logic host mà là yêu cầu trong prompt **Delivery requirements** (mặc định PR của Ticket, ready, đủ approval, <200 dòng thay đổi) (`docs/003-execution.md:96-104`, `prompts/team/delivery.md`).

### 3.4 Prompt & skill

- Prompt gồm 3 phần đội viết (**Communication**, **Ticket scope**, **Delivery requirements**) cộng nhiều built-in part override được; lắp theo thứ tự shared+role → team → subscriptions/replies → dispatch/work → admission → handoff → environment → policy (`src/app/prompts.ts:14-27, 101-118`, `docs/004-prompts.md`).
- Prompt được version hoá bất biến; lưu `base` để phát hiện “Default updated” khi nâng cấp; xung đột revision bị từ chối (`src/app/prompts.ts:184-214`).
- Một skill GitHub đi kèm (`skills/vt-agents-github/SKILL.md`); 15 tệp prompt trong `prompts/`.

## 4. Giao diện & tài liệu

### 4.1 Panel quản trị trong DSH Web

- Là **plugin client** (`src/client/index.tsx`): đăng ký slot `main` (`vt-agents`), icon sidebar (`sidebar.panellist`), thêm trang cấu hình `plugins.row.config` (dùng chung nội dung với tab Deployment), và registry `vtAgentsSettings` để plugin khác chèn tab Settings (`src/client/settings-registry.ts`).
- **6 tab** (`src/client/route.ts:8`): **Overview** (ba câu hỏi: việc cần người / hệ thống có khỏe / lịch sử một việc), **Source** (sức khỏe Nguồn, tin bị bỏ), **Trigger** (danh sách Luồng + chi tiết Luồng: timeline, Đánh giá lại, Hủy theo dõi), **Eval** (danh sách Quyết định, lý do, Bỏ qua), **Execution** (Phiếu việc + chi tiết: Retry/Stop, phụ thuộc, kết quả test, câu hỏi, mở Session; nút **Nhiệm vụ mới**), **Settings** (5 nhóm: Sources, Eval, Execution, Prompts, Deployment + tab plugin).
- Định tuyến có kiểu, lưu lịch sử vào `sessionStorage`; tìm kiếm Trigger/Luồng/Phiếu việc trong header (`src/client/app.tsx`, `docs/005-panel.md:44-48`).
- **Hợp đồng API:** `src/app/api.ts` định nghĩa 26 endpoint đọc/ghi; route HTTP ở `src/app/http.ts` (loopback không cần đăng nhập, caller từ xa qua xác thực DSH); client `src/client/api.ts` + `src/client/provider.tsx` (`usePoll` mặc định 5 giây, `useAction` chống chạy trùng, toast, `ApiError`).
- **i18n:** `src/client/locales.ts` (namespace `vtAgents`, cặp `[vi, en]`, mặc định tiếng Việt khi preference trống hoặc `zh`), bản dịch namespace `settings.agentPreset`; `locale/*.json` chỉ là metadata plugin. `tests/locales.spec.ts` kiểm tra placeholder và độ phủ mã lý do/lỗi/health.
- **Draft/save:** `src/client/draft.tsx` (`useDraft`, ghép ba chiều, xung đột) + `src/client/settings-kit.tsx` (SaveBar, lịch sử cấu hình, field/model chọn).

### 4.2 Tài liệu trong repo

Bộ `docs/` đọc theo thứ tự, mỗi tệp dựa trên tệp trước (`README.md` liệt kê đầy đủ): `000-philosophy`, `001-domain`, `002-authorization`, `003-execution`, `004-prompts`, `005-panel`, `006-deployment`, `007-architecture` (73 KB, kiến trúc chi tiết + bảng module + kiểm thử + lưu trữ), `008-cookbook` (thêm Source mới), `009-plugins` (viết plugin DSH).

Ngoài ra: `README.md`, `SETUP.md` (quy trình cài đặt cùng agent: Probe → Questions → Plan → Execute → Verify), `examples/` (demo 5 loại bộ nhớ `memory-types-demo.py`, mẫu `profile.cordis.patch.yml`), `prompts/` (15 tệp), `skills/vt-agents-github/SKILL.md`, `wireframes/` (chỉ là demo đầu ra của plugin wireframe “TaskFlow”, **không phải** giao diện vt-agents). `tests/docs.spec.ts` canh liên kết và bảng module.

## 5. Tích hợp & triển khai

### 5.1 Tích hợp GitHub (polling, không webhook)

- Source kind `github` nằm ở `src/sources/github.ts`, đăng ký như plugin riêng `vt-agents-github` (export `./github-watch`); vòng poll mặc định 60 giây, mỗi repo bật 4 cờ quan sát (issue, PR, comment, CI) (`src/deployment.ts`, `src/sources/github.ts`).
- Một vòng poll gồm: notification tài khoản agent, luồng repo được bật, PR của Ticket đang mở kèm CI, các Thread đang subscribe; cursor lưu trong KV, `trigger` id xác định nên trùng lặp được lọc (`src/sources/github.ts`, `src/sources/github-trigger.ts`).
- Ghi GitHub qua Channel: comment/reply có marker ẩn `<!-- vt-agents:<id> -->` để retry không tạo trùng (`src/sources/github-channel.ts`).
- **An toàn:** `resolveDeployment()` kiểm tra đăng nhập/quyền push; `Commands.forRepository()` chặn lệnh ngoài repo đã cấu hình; worker có shim `gh/git` trong `<stateDir>/worker-bin`; `GH_TOKEN`/`GITHUB_TOKEN` bị xoá khỏi môi trường worker; `redactSecrets` che token (`src/infra/*`, `src/sources/github-read.ts`). Lưu ý: đây là **guardrail**, không phải ranh giới OS — worker chạy `danger-full-access` cùng user OS.

### 5.2 Triển khai / vận hành

- **Không có Docker/K8s/Coolify trong repo.** vt-agents là **bundle DSH** cài vào một profile riêng: `dsh plugin --profile vt-agents add "link:$PWD"` hoặc tarball release; profile tạo từ template `web` (`docs/006-deployment.md`).
- **Dịch vụ:** `scripts/vt-agents` (Python 3 stdlib) — `start/stop/restart/status`, chạy `dsh --profile <profile>` trong tmux, đọc health qua `GET /orchestrator/api/state`, mã thoát 0/1/2/3, log trong `.artifacts/`, có khoá file; WIP thêm chặn chạy từ trong tiến trình DSH đích.
- **Yêu cầu máy:** Node ^24.22.3 hoặc ≥26.13.1, pnpm 11.7.0, git ≥ 2.32, Python ≥ 3.8, tmux, `gh` ≥ 2.48; chỉ github.com (không GHES).
- **Phụ thuộc runtime chỉ** `proper-lockfile` + `zod`; toàn bộ `@deepseek-ai/*` là peer/dev (`package.json`).
- **Ngữ cảnh vận hành thật** (ghi trong các báo cáo nghiên cứu, không nằm trong mã): profile `superagent`/`vt-agents` cổng 3082, domain `agents.henmio.com` (Cloudflare).
- **CI/CD:** `.github/workflows/packages.yml` — `pnpm install --frozen-lockfile` → typecheck → test → `scripts/pack-packages.mjs` → kiểm tra build plugin đã commit khớp (`git diff -- plugins`) → self-check 3 plugin (`coastal-teal-theme`, `context-voice-input`, `single-user-auth`) → upload artifact; tag `v*` tạo GitHub Release kèm `.tgz` + `packages.json` (sha256).

## 6. Plugin kèm theo (`plugins/`)

Bảy plugin cục bộ `@local/dsh-*`, mỗi plugin có `cordis.patch.yml` và manifest riêng; chúng là **ví dụ sống** cho cách mở rộng DSH Web mà không sửa lõi vt-agents (dùng registry `vtAgentsSettings` + route host riêng, `docs/009-plugins.md`).

| Plugin | Trạng thái | Chức năng | Kiểm thử |
| --- | --- | --- | --- |
| `agent-browser-sidebar` | tracked | Tab **Local web** ở sidebar phải (stream WebSocket, đa tab, console); tool `local_browser_*` + skill `local-browser-testing`. | `check.mjs` cần browser thật — **CI không chạy** |
| `coastal-teal-theme` | tracked | Override token theme (Coastal Teal + One Dark), chèn font, chống FOUC. | `check.mjs` (CI) |
| `context-voice-input` | tracked | Nhập giọng nói tiếng Việt/Anh (STT qua DSH provider hoặc 9Router), hậu xử lý bằng `ctx.llm`, cấu hình trong Settings. | `check.mjs` (CI) |
| `single-user-auth` | tracked | Đăng nhập một tài khoản cho DSH Web (scrypt, cookie HttpOnly 30 ngày), endpoint MCP `POST /mcp` với tool `send_task`. | `check.mjs` (CI) |
| `openviking-server` | **untracked** | Khởi động/restart server OpenViking local + trang Settings, quản lý `ov.conf` (mode 600), rebuild vector index khi đổi embedding. | `check.mjs` có sẵn, **chưa vào CI** |
| `schedule-telegram` | **untracked** | Trang Settings → Telegram: gửi kết quả Automation/Schedule tới tối đa 20 bot, chia message dài; token trong credential record; không có Telegram→DSH. | `check.mjs` có sẵn, **chưa vào CI** |
| `wireframe` | **untracked** | Tab Wireframe ở sidebar phải (canvas kiểu Figma, JSON, export HTML) + skill `wireframe` + route `/wireframe/*`. | `node --test skill/scripts/render.test.mjs`; **không có `check.mjs`** |

> Ba plugin untracked (`openviking-server`, `schedule-telegram`, `wireframe`) mới được tạo trong đợt 22–23/12 và **chưa nằm trong CI**.

## 7. Kiểm thử & chất lượng

- **Khung:** Vitest (`vitest.config.ts`: `tests/**/*.spec.{ts,tsx}`), hiện **64 tệp spec**; theo ghi chú phân tích `integration.md`, lần chạy trong đợt này cho **1213/1213 test pass** (khoảng 100 giây) và `pnpm typecheck` pass (chỉ cảnh báo Node host `v24.22.2` thấp hơn engine yêu cầu `^24.22.3`). **Báo cáo tổng hợp này không chạy lại bộ test.**
- **Phủ rộng theo tầng:** lõi/domain (`core-engine` 113, `policy` 326, `stage`, `migration`, `store`, `admission-context`, `timeline`, `projects`, `dependencies`, `followups`, `verify-gate`, `ram-admission`, `effects`, `passes`, `outbox`, …); tích hợp runtime trên host DSH giả lập (`runtime.spec.ts` 93, `runtime-concurrency.spec.ts` 56, `sources.spec.ts` 50, `service-script.spec.ts` 17); client/UI (`client.spec.tsx`, 9 file `panel-*.spec.tsx`, `panel-intake.spec.ts`, `locales`, `draft`, …); canh gác tài liệu/quy ước (`docs.spec.ts`, `class-docs.spec.ts`, `cards.spec.ts`, `model-surface.spec.ts`).
- **Lệnh chuẩn:** `pnpm check` = typecheck + test + build (`README.md:36`). Bảng test đầy đủ nằm ở `docs/007-architecture.md` mục Tests và được `docs.spec.ts` canh.
- **Chất lượng giấy tờ:** `tests/docs.spec.ts` kiểm tra liên kết/tên tệp/bảng module; `tests/locales.spec.ts` kiểm tra hai ngôn ngữ; `README.md` tự nhận là research prototype, có thể còn bug và chưa production-ready.

## 8. Kế hoạch & lịch sử gần đây

- **Git:** nhánh `dev` đồng bộ `origin/dev` (origin là fork `hvantoan/dsh-superagent-prototype`, upstream `deepseek-ai/dsh-superagent-prototype`); 48 commit, đầu `d52c8ca` (22/12 16:28). Commit gần đây: nhiều repo GitHub (#8), i18n tiếng Việt, voice dock, browser sidebar, CI đóng gói phát hành.
- **`plans/`:**
  - `261215-1707-multi-project-superagent` — **completed** (phase 00–07 done): chuyển sang superagent đa dự án chỉ-GitHub, thêm Projects, dependencies, verify gate, RAM admission, panel intake, tiered answering; journal phát hành 0.2.0 ở `plans/journals/261216-multi-project-superagent-ship.md`.
  - `261217-7-multi-repo-github` — **done (PR mở)**: nhiều repository GitHub mỗi instance (commit `5749cb3`), có worktree `.claude/worktrees/pr8`.
  - `261221-0110-context-voice-input`, `261221-1559-voice-dock-mobile-first` — **completed**.
  - `261221-2205-coolify-local-to-henmio` — **chờ điều kiện tiên quyết**: kế hoạch hạ tầng riêng (dời Coolify local sang Henmio), không thuộc mã vt-agents.
  - `261217-1010-dsh-0-3-upgrade` — thư mục rỗng.
  - `plans/reports/` — 12 báo cáo nghiên cứu trước đó (auth/expose/PWA, memory, browser, theme, plugin ecosystem, voice…), không phải thiết kế chuẩn.
- **Lịch sử tài liệu:** `docs/007-architecture.md` và `docs/009-plugins.md` xuất hiện trong đợt làm gần đây (lúc phân tích, `docs/005`, `006`, `007` đang có sửa đổi chưa commit).

## 9. Trạng thái hiện tại & rủi ro/câu hỏi mở

### 9.1 Trạng thái làm việc

- **Working tree đang có WIP chưa commit:** `git diff --stat` hiện **23 tệp sửa, +652/−128** (khớp ghi chú `integration.md`, lúc đó ghi 22 tệp), gồm `docs/005`, `docs/006`, `docs/007`, `package.json`, theme `coastal-teal-theme`, `scripts/vt-agents`, `src/app/migration.ts`, `src/app/store.ts`, nhiều tệp `src/client/*` và 3 tệp test.
- **Nội dung WIP chính:** (a) **migration schema 15** — `SCHEMA_VERSION = 15` trong `src/app/migration.ts` (`store.ts` đã tham chiếu 15), đưa cấu hình GitHub phẳng sang `repositories[]` và gắn repo vào Trigger/Thread/Channel/Ticket/Decision/Policy scope; (b) **chọn thư mục bằng DSH Directory Picker** cho Project; (c) cập nhật token theme; (d) `scripts/vt-agents` thêm `ancestors()` chặn stop/restart từ trong tiến trình DSH.
- **Untracked:** `.agent-teams/`, `.claude/worktrees/`, `plans/261221-2205-coolify-local-to-henmio/`, `plans/reports/261222-0145-research-dsh-plugins-ecosystem.md`, `plans/reports/261224-0936-dsh-project-overview/`, 3 plugin mới và `wireframes/`.
- **Đã kiểm chứng trong đợt phân tích:** `pnpm typecheck` pass và `pnpm test` 1213/1213 pass trên cây làm việc hiện tại (theo `integration.md`); `lib/` là output build bị ignore, có bản build mới.

### 9.2 Rủi ro & điểm cần lưu ý

1. **Migration schema 15 chưa commit/hoàn tất:** cần review kỹ bản ghi cũ và commit trước khi triển khai đa repo, tránh DB cũ không được nâng cấp.
2. **3 plugin untracked chưa vào CI:** nếu commit cần thêm vào bước self-check/staleness hoặc ghi nhận ngoại lệ; `wireframe` không có `check.mjs`.
3. **Mô hình bảo mật:** worker chạy `danger-full-access` cùng user OS; shim `gh/git` chỉ là guardrail. Tài liệu yêu cầu dùng user OS riêng cho agent — cần nhắc lại khi vận hành.
4. **Phụ thuộc Linux:** RAM sampler `/proc`, `processTreeRssMb`, `ancestors()`, `availableMb` chỉ đúng trên Linux; trên macOS/Windows sẽ thiếu tính năng budget/guard.
5. **Polling-only:** trễ tối thiểu ~60 giây; mention thêm bằng cách sửa body issue không được phát hiện (phải comment mới); chỉ github.com, không GHES.
6. **Hạ tầng ngoài repo:** service dựa vào tmux + script trên máy, kiểm tra định kỳ do schedule ngoài repo; không có container hóa hay tự khôi phục. Host hiện dùng Node `v24.22.2` thấp hơn ngưỡng engine `^24.22.3` (chỉ cảnh báo).
7. **Lệch tài liệu/plans:** nhiều báo cáo nghiên cứu chưa cập nhật theo mã mới; `plans/261217-1010-dsh-0-3-upgrade/` rỗng; `wireframes/` dễ bị nhầm là đặc tả UI.
8. **Build plugin đã commit:** sửa token `coastal-teal-theme` đang dở — phải build lại và commit `client.js`/`index.js` kẻo bước “Committed plugin builds are up to date” của CI fail.
9. **Ngôn ngữ:** `docs/` chủ yếu tiếng Anh, giao diện mặc định tiếng Việt; glossary yêu cầu mã nguồn/tài liệu/công cụ giữ tiếng Anh.

### 9.3 Câu hỏi mở cần người quyết

- WIP migration schema 15 + directory picker có phải là hướng đi chính thức để commit phát hành 0.3 không, hay còn thử nghiệm?
- Ba plugin untracked (`openviking-server`, `schedule-telegram`, `wireframe`) có được đưa vào repo/CI chính thức không?
- Kế hoạch Coolify→Henmio có thuộc phạm vi dự án này hay là hạ tầng riêng? (Hiện là plan riêng, chờ điều kiện tiên quyết.)
- Có cần cập nhật `README.md`/`docs/007-architecture.md` theo trạng thái schema 15 và plugin mới trước khi phát hành không?
- Mục tiêu triển khai là research prototype hay production (ảnh hưởng yêu cầu hardening bảo mật, Linux-only, polling)?

---

**Nguồn tổng hợp:** `plans/reports/261224-0936-dsh-project-overview/core.md` (lõi kiến trúc & mô hình miền), `ui-docs.md` (giao diện/API/tài liệu/i18n), `integration.md` (tích hợp/thực thi/hạ tầng/plugin/kiểm thử/trạng thái). Kiểm tra chéo bởi synthesizer: `package.json`, `README.md`, `docs/`, `plugins/`, `plans/`, `git status/diff/log`, `.github/workflows/packages.yml`, `src/app/migration.ts`, `src/app/store.ts`. Không có mã nguồn nào bị sửa.
