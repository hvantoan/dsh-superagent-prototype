# Phân tích [UI] Giao diện, API, tài liệu và i18n — vt-agents (dsh-superagent)

Ngày: 261224-0936. Người thực hiện: ui-docs-analyst (task t2). Phạm vi: chỉ đọc, không sửa mã nguồn. Các tệp đã đọc: `docs/000-009`, `src/client/*`, `src/app/api.ts`, `src/app/http.ts`, `src/app/views/*`, `locale/*.json`, `examples/*`, `skills/`, `prompts/`, `wireframes/`, `plugins/` (README + package.json + locale), `README.md`, `SETUP.md`, `tests/locales.spec.ts`, `tests/docs.spec.ts`.

## 1. Giao diện quản trị (panel) trong DeepSeek Harness Web

### 1.1 Đăng ký và vỏ panel
- Plugin phía trình duyệt nằm ở `src/client/index.tsx`. Nó đăng ký:
  - slot `main` với key `vt-agents` — toàn bộ panel chính (`src/client/index.tsx:128-130`).
  - slot `sidebar.panellist` id `vt-agents`, order 10, icon búa (`HammerIcon`, `src/client/index.tsx:34-38`, `:131`).
  - slot `plugins.row.config` key `vt-agents#vt-agents` — trang cấu hình cùng nội dung với tab Deployment (`src/client/index.tsx:132-133`).
  - `ctx.vtAgentsSettings` (và bản sao trên `globalThis.__vtAgentsSettings__`) để plugin khác chèn tab Settings (`src/client/index.tsx:103-126`, `src/client/settings-registry.ts`).
- Panel được bọc bởi `MountProvider`/`PanelProvider` (`src/client/provider.tsx`) cung cấp `t`, `call` (gọi API), `navigate`, `openSession`, `notify`.
- Mở Session từ panel: `openKnownSession` qua `ctx.sessions`/`uiWorkspace` (import từ `src/navigation.ts`, `src/client/index.tsx:14`, `:46-55`). Có lỗi được dịch mã `sessionListNotReady`/`sessionListNotlisted`.
- CSS riêng: `src/client/client.css` (391 dòng), import dạng text theo `css.d.ts`.

### 1.2 Cấu trúc tab và định tuyến
`src/client/route.ts:8`: `TABS = ['overview','source','trigger','eval','execution','settings']` (nhãn lấy từ khóa i18n `tab.*`).
Các route có kiểu (`src/client/route.ts:13-19`):
- `overview` | `source` (không tham số).
- `trigger` danh sách với `filter` (`subscribed|evaluating|recent|all`), hoặc `trigger/:id` với `?trigger=` (nhảy tới một Kích hoạt trong Luồng).
- `eval` với `filter` Quyết định và tùy chọn `window=24h`.
- `execution` danh sách với `filter` Phiếu việc (`open|person|working|idle|ended`), hoặc `execution/:id` chi tiết Phiếu việc.
- `settings` với `group` (`source|eval|execution|prompts|deployment` hoặc id plugin hợp lệ `PLUGIN_SECTION_ID_RE`), `source`, `version`.
- `parseRoute` làm sạch query lạ và các tab cũ đã bỏ (ví dụ `policy`); lịch sử vị trí lưu sessionStorage key `vt-agents/route` (`src/client/route.ts:58`).
- `HOME = { page: 'overview' }`; `setupPage` chuyển vị trí setup (`deployment` → tab deployment, còn lại → tab source với `source` chọn sẵn).

### 1.3 Các màn hình chính (mô tả theo mã + `docs/005-panel.md`)

1. **Overview** (`src/client/overview.tsx`, `src/app/views/overview.ts`): trả lời ba câu hỏi theo thứ tự — có gì cần người làm ngay; hệ thống có khỏe và đang làm đúng không; lịch sử một việc. Khối Phiếu việc cần xử lý, lỗi hệ thống, số liệu 24 giờ, tải Bộ thực thi; mỗi khối liên kết tới trang chi tiết. Khi setup chưa xong, hiển thị các yêu cầu còn thiếu và link tới cài đặt liên quan (kèm `SetupPlace`).
2. **Source** (`src/client/source.tsx`, `src/app/views/sources.ts`): trạng thái Nguồn, sự cố setup, số đếm khác 0, Kích hoạt bị lọc và tin nhắn bị bỏ (cùng cửa sổ 24 giờ). Nút đồng bộ (`POST sources/:id/labels`) và bật/tắt Nguồn. Các dòng dropped message liên kết tới Phiếu việc hoặc Luồng liên quan.
3. **Trigger — danh sách Luồng** (`src/app/views/threads.ts`): Luồng lọc theo Đang theo dõi / Đang đánh giá / Mới trong 24h / Tất cả; mỗi dòng hiển thị các thẻ trạng thái; tải thêm theo lô 20 (`src/client/thread.tsx` phần `TriggerStatus`).
4. **Trigger — chi tiết Luồng** (`src/client/thread.tsx`): dòng thời gian Kích hoạt mới nhất trước, phân trang không hở bằng con trỏ `before`/`around`, hiển thị Quyết định, Ủy quyền/Liên kết các Luồng liên quan, Đăng ký theo dõi (Subscription), các Phiếu việc đã mở, thao tác **Đánh giá lại** (`POST triggers/:id/requeue`) và **Hủy theo dõi** (`POST threads/:key/unsubscribe`). Một Kích hoạt có thể được tô sáng theo id; có hiển thị hand-back lý do (trả lại việc) và thẻ các hướng xử lý (`queued`, `evaluating`, `filtered`, `delivered`, `fanout`).
5. **Eval** (`src/client/eval.tsx`, `src/app/views/records.ts`): danh sách Quyết định Đánh giá kèm lý do, quy tắc khớp, bộ lọc theo hướng (`accept`, `reopen`, `stop`, `ignore`, `unavailable`) và bộ lọc 24h; thao tác **Bỏ qua** một Quyết định (`POST decisions/:id/dismiss`); tiêu đề/câu giải thích lấy từ i18n.
6. **Execution** (`src/client/execution.tsx`, `src/app/views/tickets.ts`): trạng thái Bộ thực thi, nút **Tạm dừng xử lý** (`POST executor/pause`), nút **Nhiệm vụ mới** (`NewTask` — form tiêu đề, mô tả, Project, tên worktree, chọn các Phiếu việc phụ thuộc; `POST tickets`), danh sách Phiếu việc lọc theo `open|person|working|idle|ended`. Mỗi dòng hiện giai đoạn và điều kiện chờ.
7. **Ticket detail** (`src/client/ticket.tsx`, `src/app/views/tickets.ts`): nguồn Kích hoạt/Quyết định/lý do, Ủy quyền và Phiên bản chính sách, hành động ngay (Retry nếu giao Đầu vào thất bại hoặc Phiếu việc chờ người sau báo cáo blocked/failed, Stop có xác nhận — `POST tickets/:id/retry`, `POST tickets/:id/stop`), Phụ thuộc (`POST tickets/:id/deps`), kết quả kiểm tra test (lệnh, mã thoát, thời lượng, đuôi đầu ra), câu hỏi của worker và trả lời từ Session chính, Đầu vào chờ, các mục thu gọn (Assignment, hàng đợi báo cáo, danh sách khác), và thao tác mở Session (`openSession`).
8. **Search** trong header (`docs/005-panel.md:44-48`, `src/client/app.tsx`): tìm Kích hoạt theo văn bản, id, message id hoặc link đã lưu; tìm Luồng theo tham chiếu `#12`/URL GitHub; tìm Phiếu việc theo tiêu đề hoặc Luồng khớp (`GET search`).
9. **Settings** (`src/client/settings.tsx`): shell điều hướng giữa 5 nhóm lõi và các mục plugin; bọc nội dung plugin trong error boundary (`PluginSettingsBoundary`). Chi tiết từng nhóm:
   - **Sources** (`src/client/source.tsx`): mỗi Nguồn một thẻ (bật/tắt, field, facts tài khoản đã kiểm chứng), GitHub có công tắc nhận Issue/PR/comment/CI default-branch, tùy chọn nâng cao (chi tiết trong `docs/005-panel.md:36`).
   - **Eval** (`src/client/eval.tsx`): Phiên bản chính sách, quy tắc nhận việc, Phần chính sách theo từng Nguồn (danh sách cho phép, đồng bộ thành viên, bảng tiếp nhận, danh sách bot), cài đặt chế độ nhận, timeout, mô hình Nhận định; mỗi khối có lịch sử phiên bản (`ConfigHistory`) và nút **Đồng bộ ngay** (`POST policy-sync/:id`).
   - **Execution** (`src/client/execution.tsx`): mô hình worker dự phòng, đồng thời, ngân sách RAM, lệnh bị chặn, danh sách Project (id, repository root, thư mục ticket, lệnh prepare, lệnh test, ước lượng RAM, mô hình, công tắc, chèn biến môi trường vào lệnh prepare bằng cách bấm).
   - **Prompts** (`src/client/prompts.tsx`, `src/client/prompt-config.ts`): ba tab Edit / Full prompt / History; sửa phần team, phần built-in và skills; cảnh báo **Default updated** (Nội dung mặc định đã cập nhật) khi bản nâng cấp đổi default đã override; so sánh diff văn bản; lưu qua `PUT prompts` với `baseRevision` chống xung đột; xem trước `POST prompts/preview`.
   - **Deployment** (`src/client/deployment.tsx`): sự cố khởi động với **Kiểm tra lại** (`POST setup/check`), thư mục state, giới hạn máy; dùng chung form với Plugin Manager (`plugins.row.config`).

### 1.4 Lưu/Mở bản nháp và điều khiển dùng chung
- `src/client/draft.tsx`: `useDraft` quản lý bản nháp theo `key` trong `sessionStorage`, có `revision` nền, ghép ba chiều (`merge3`) chống xung đột khi người khác lưu trước, trạng thái `conflict`/`invalid`/`failed`; `SaveBar` chỉ hiện khi có thay đổi hoặc đang lưu/lỗi, có `discard`. Hành vi theo `docs/005-panel.md:58`.
- `src/client/settings-kit.tsx`: `SettingsProvider`, `useBlockDraft`, `useSettings`, `ConfigHistory`, `Field`, `Fields`, `ModelField`, `SaveBar` dùng chung cho các khối settings.
- `src/client/controls.tsx`, `widgets.tsx`, `rows.tsx`, `marks.ts`, `text.ts`: thư viện nút, link, pill, switch, segmented control, disclosure, tag, hiển thị thời gian tương đối/đầy đủ theo locale (`text.ts`), bảng màu dấu trạng thái (`marks.ts`).
- `src/client/provider.tsx`: `usePanel`, `usePoll` (lấy dữ liệu theo chu kỳ, mặc định 5000 ms; rút còn 1000 ms khi phát hiện vt-agents khởi động lại), `useAction` (bọc thao tác ghi, chống chạy trùng, reload và báo lỗi bằng toast), toast và `ApiError`.

## 2. Luồng người dùng chính

1. **Cài đặt lần đầu**: mở panel → Overview liệt kê thiếu sót → link tới Deployment / Sources / Settings; `setupPage` đưa thẳng tới nhóm liên quan. Setup gồm thẻ tài khoản GitHub, lệnh CLI, kiểm tra quyền push (`docs/006-deployment.md:129-145`, `docs/006-deployment.md:204-216`).
2. **Giám sát**: Overview → Source (sự cố, dropped messages) → Trigger (Luồng, Kích hoạt, lịch sử Đánh giá) → Eval (Quyết định, lý do) → Execution (Phiếu việc).
3. **Can thiệp khi cần**: xử lý Phiếu việc đang chờ người (Retry/Stop); Dừng/Tiếp tục xử lý ở Execution; Đánh giá lại Kích hoạt bị lọc hoặc thiếu phán quyết; Hủy theo dõi Luồng.
4. **Giao việc thủ công**: Execution → **Nhiệm vụ mới** → chọn Project (kiểm tra Project bật và có lệnh test), nhập tiêu đề/mô tả/tên worktree, chọn phụ thuộc là các Phiếu việc đang mở → tạo Phiếu việc đã được chấp thuận và chuyển tới trang chi tiết.
5. **Tinh chỉnh chính sách**: Settings → Eval: sửa bảng cho phép/tiếp nhận/tiêu chí nhận, lưu tạo phiên bản mới và thông báo tới Phiếu việc đang mở; lịch sử phiên bản để đối chiếu.
6. **Tinh chỉnh prompt**: Settings → Prompts: sửa phần team/skill, xem toàn văn đã ghép và diff với bản lưu/mặc định, xem lịch sử, lưu; nếu bản mặc định thay đổi so với override cũ, hiện lựa chọn **Giữ văn bản** hoặc **Dùng mặc định mới**.
7. **Mở Session chính** từ hàng đợi/chi tiết Phiếu việc để xem ngữ cảnh hội thoại; mở Session của worker để xem thực thi.
8. **Cấu hình plugin mở rộng**: các plugin cục bộ đăng ký tab phụ trong Settings (Local Browser, Voice Input, OpenViking, Telegram) thông qua registry; panel cung cấp `open(sectionId)` để nhảy tới tab plugin.

## 3. API HTTP và client

### 3.1 Hợp đồng kiểu dùng chung — `src/app/api.ts`
- Hằng `TICKET_FILTERS = ['open','person','working','idle','ended']`, `THREAD_FILTERS = ['subscribed','evaluating','recent','all']` (`src/app/api.ts:12-13`).
- Kiểu `Api` liệt kê 26 endpoint (method + path → query/body → response); các kiểu view nằm ở `src/app/views/*` và `src/app/http.ts`; phía client `src/client/api.ts` nhập lại kiểu chỉ-đọc để không kéo mã host vào bundle.
- Endpoint chính:
  - Đọc: `GET state`, `GET overview`, `GET search?q=`, `GET sources`, `GET settings`, `GET threads?filter&offset&limit`, `GET threads/:key?limit&before&around`, `GET decisions?kind&window&offset&limit`, `GET tickets?state&offset&limit`, `GET tickets/:id`, `GET policy/history`, `GET models`, `GET prompts?revision&offset`.
  - Ghi: `POST sources/:id/labels`, `POST threads/:key/unsubscribe`, `POST triggers/:id/requeue`, `POST decisions/:id/dismiss`, `POST tickets`, `POST tickets/:id/deps`, `POST tickets/:id/retry`, `POST tickets/:id/stop`, `POST executor/pause`, `PUT settings/:block`, `POST policy-sync/:id`, `POST setup/check`, `PUT prompts`, `POST prompts/preview`.
- Kiểu phản hồi có `Delivery = 'injected' | 'pending'` cho cập nhật ngữ cảnh vào Session chính (`src/app/api.ts:17-18`).
- `src/client/api.ts` còn xuất các type tiện ích (`Problem`, `DroppedReply`, `SearchView`, `TicketSummary`, `PromptConfig`, `ThreadFacts`, `Actor`) và `ApiError`, `usePoll`.

### 3.2 Máy chủ HTTP — `src/app/http.ts`
- 295 dòng khai báo route quản trị; theo mô tả đầu tệp: caller loopback không cần đăng nhập, caller từ xa qua xác thực DSH.
- Các view trả về (`StateView`, `TicketPageView`, `DecisionListView`, `ThreadListView`, `ThreadDetailView`, `SearchView`, `SourceStatusView`, `OverviewView`, `SettingsView`, `PromptsView`, `HistoryView`) được định nghĩa trong `src/app/http.ts` và `src/app/views/*`.

### 3.3 Client
- `src/client/api.ts` (140 dòng) là lớp gọi HTTP trong trình duyệt; `usePoll` trong `provider.tsx` lấy dữ liệu định kỳ; lỗi mạng được dịch sang khóa `offline`, `serverError`, `requestFailed` (`src/client/locales.ts:16-18`).
- Các trang dùng `usePoll` với khóa phụ thuộc bộ lọc/limit; `LoadMore` tăng limit thay vì phân trang con trỏ ở danh sách; chi tiết Luồng dùng phân trang con trỏ (`before`/`around`).

## 4. Đa ngôn ngữ (i18n)

- Bảng từ điển hai ngôn ngữ: `src/client/locales.ts` — mỗi khóa là cặp `[vi, en]`; namespace `vtAgents`; hơn 800 dòng khóa bao gồm từ dùng chung, thuật ngữ miền, trạng thái, lý do (`reason.*`), lỗi người dùng (`userError.*`), mục Bảng thuật ngữ (`glossary*`, `term.*`, `meaning.*`).
- Đăng ký ngôn ngữ: `src/client/index.tsx:68-102` — thêm `vi` nếu chưa có (`label: 'Tiếng Việt'`, fallback `'en'`), đăng ký cả `vi` và `en` cho namespace; khi tùy chọn locale trống hoặc bắt đầu bằng `zh`, đặt mặc định `vi`; đăng ký bản dịch tiếng Việt cho namespace tích hợp `settings.agentPreset` (`src/client/agent-preset-locale.ts`).
- `locale/en.json` và `locale/vi.json` chỉ chứa metadata plugin (title/description) cho Plugin Manager; cùng dạng ở `plugins/*/locale/{en,vi}.json`.
- Nguyên tắc: giao diện hiển thị một ngôn ngữ; tài liệu, mã nguồn và công cụ dùng thuật ngữ tiếng Anh (`src/client/locales.ts:674`).
- Kiểm thử bảo đảm: `tests/locales.spec.ts` kiểm tra placeholder giống nhau ở hai ngôn ngữ, mọi `REASONS`/`USER_ERRORS`/khóa health có từ tương ứng, và lý do do agent/người viết giữ nguyên văn bản.
- Các trường hợp tên người/ngôn ngữ trong `text.ts` dùng `Intl.RelativeTimeFormat`/`toLocaleString` theo locale.

## 5. Tài liệu hướng dẫn

Bộ tài liệu có thứ tự trong `docs/` (đọc theo thứ tự, mỗi tài liệu dựa trên tài liệu trước):
- `000-philosophy.md` — triết lý “tối thiểu hóa sự chú ý của con người”. 
- `001-domain.md` — mô hình miền (Source, Trigger, Thread, Channel, Policy, Eval, Mandate, Ticket, Assignment, Subscription…) và sơ đồ luồng.
- `002-authorization.md` — ủy quyền, tiếp nhận, chế độ nhận, phiên bản chính sách, dừng/tạm dừng, đánh giá chưa hoàn tất.
- `003-execution.md` — giai đoạn Phiếu việc, Bộ thực thi, thư mục, bộ nhớ, phụ thuộc, xác minh, merge, hỏi đáp, lỗi/phục hồi.
- `004-prompts.md` — cấu trúc prompt và quy tắc phiên bản.
- `005-panel.md` — đặc tả panel: 6 tab, nội dung từng tab, nhóm Settings, tìm kiếm, 7 nguyên tắc thiết kế.
- `006-deployment.md` — cài đặt, tài khoản, cấu hình máy, khởi động/dừng, Settings, API quản trị, kiểm tra setup, nâng cấp, khắc phục sự cố.
- `007-architecture.md` (73 KB) — lớp nhân, runtime/engine/model/policy/store/effects/sources/executor/assessor/settings/prompts/sessions, bảng module, kiểm thử, lưu trữ, giao diện cho model, resource đọc được, các tham chiếu tệp nguồn.
- `008-cookbook.md` — hướng dẫn thêm Source mới (ví dụ `webhook` 11 bước, gồm schema, fields, health, facts, scope, Channel, policy, biến môi trường, plugin entry, đăng ký build/tests).
- `009-plugins.md` — viết plugin DSH: hình dạng tối thiểu (name/inject/Config/apply), đăng ký patch, schemastery vs zod, service, tools, cạm bẫy thực tế.

Ngoài ra:
- `README.md` — giới thiệu vt-agents (trước tên dsh-superagent), tuyên bố đây là prototype nghiên cứu, liên kết tới bộ tài liệu và lệnh `pnpm check`.
- `SETUP.md` — quy trình cài đặt cho agent: Probe → Questions → Plan → Execute → Verify/hand-over.
- `plans/reports/` chứa nhiều báo cáo nghiên cứu trước đó (auth, memory, browser, theme, plugin ecosystem…) và báo cáo tổng hợp này.
- Kiểm thử tài liệu `tests/docs.spec.ts` xác minh liên kết, tên tệp và sự hiện diện của module trong bảng ở 007; `tests/class-docs.spec.ts` kiểm tra tài liệu lớp.

## 6. Ví dụ, kỹ năng, prompt, wireframe

- `examples/memory-types-demo.py` (150 dòng, Python, không phụ thuộc, chú thích tiếng Việt): minh họa 5 loại bộ nhớ (`working`, `semantic`, `episodic`, `procedural`, `archival`), vòng đời và cách nạp vào ngữ cảnh. `examples/profile.cordis.patch.yml` là mẫu cấu hình profile (`webserver` cổng 3082, `stateDir`, ví dụ Source GitHub, tailnet).
- `skills/vt-agents-github/SKILL.md`: một skill duy nhất cung cấp cho Source GitHub các hướng dẫn vận hành.
- `prompts/` gồm 15 tệp: `admission`, `cli`, `dispatch`, `handoff`, `handoff-orchestrator`, `handoff-worker`, `orchestrator`, `replies`, `shared`, `subscriptions`, `worker`, `work` và nhóm `team/{communication,delivery,scope}.md`; nội dung tiếng Anh, mỗi dòng một câu để ghép bằng `promptFile` (`docs/007-architecture.md:609`).
- `wireframes/`: `demo-taskflow.json` + `demo-taskflow.html` là ví dụ đầu ra của plugin `@local/dsh-wireframe` — wireframe mobile ứng dụng hư cấu “TaskFlow” (màn hình Login, Home), không phải giao diện vt-agents.

## 7. Danh mục plugin cục bộ (`plugins/`)

Bảy plugin thuộc `@local/dsh-*`, dùng `cordis.patch.yml` riêng và `check.mjs`:
1. `agent-browser-sidebar` — tab **Local web** ở sidebar phải, stream WebSocket có xác thực, một Chromium profile mỗi Session; cài đặt trong `vt-agents → Settings → Local Browser`; có tool `local_browser_*`.
2. `coastal-teal-theme` — ghi đè theme (Coastal Teal + Minimal UI Card), font Inter/Be Vietnam Pro/Fira Code inject qua `webserver/index-inject`, có thể tắt để khôi phục mặc định.
3. `context-voice-input` — nhập giọng nói tiếng Việt/Anh từ chat, STT qua 9Router (fallback chat-audio), chỉnh theo ngữ cảnh bằng `ctx.llm`, cài đặt trong `vt-agents → Settings → Voice Input`.
4. `openviking-server` — khởi động/quản lý máy chủ OpenViking cục bộ, trang OpenViking dưới `vt-agents → Settings`, có thể yêu cầu rebuild vector khi đổi model embedding.
5. `schedule-telegram` — trang `Settings → Telegram`, gửi kết quả tác vụ Automation/Schedule tới bot Telegram, tối đa 20 bot.
6. `single-user-auth` — một tài khoản trình duyệt cho DSH Web (`/login`, `/account`), cookie HttpOnly 30 ngày, MCP endpoint từ xa.
7. `wireframe` — tab Wireframe ở sidebar phải (canvas kiểu Figma, JSON, export HTML), skill `wireframe` và route `/wireframe/*`.
Các plugin này là ví dụ sống cho cookbook: chúng bám vào registry `vtAgentsSettings` để chèn tab Settings mà không sửa lõi vt-agents (`src/client/settings-registry.ts`, `src/client/settings.tsx:70-76`), và dùng các route host riêng theo pattern trong `docs/009-plugins.md`.

## 8. Nhận xét, khoảng trống và rủi ro nhẹ
- `docs/` chủ yếu tiếng Anh, trong khi giao diện mặc định tiếng Việt; glossary nêu rõ mã nguồn/tài liệu/công cụ giữ tiếng Anh, còn giao diện hiển thị một ngôn ngữ — cần lưu ý khi bảo trì bản dịch.
- `wireframes/` không mô tả panel thực tế mà là đầu ra demo của plugin wireframe; không nên dùng làm đặc tả UI.
- Các trang chi tiết dùng nhiều nút thao tác phá hủy (Stop, Hủy theo dõi, Đặt lại phần prompt) đều có xác nhận hoặc save bar theo `docs/005-panel.md:57-58`.
- `plugins/` không nằm trong mô hình miền của vt-agents; chúng là plugin cục bộ mở rộng DSH Web, dùng registry của vt-agents như một điểm mở rộng UI.
- Các API quản trị chỉ dựa vào loopback không cần login, caller từ xa phải qua xác thực DSH (`src/app/http.ts:2`) — cần giữ đúng khi triển khai qua tailnet.

## Tóm tắt
- Panel vt-agents là một plugin client DSH Web đăng ký slot `main` + biểu tượng sidebar, gồm 6 tab: Overview, Source, Trigger, Eval, Execution, Settings; định tuyến có kiểu lưu lịch sử trong sessionStorage.
- Các màn hình chính: trạng thái/sức khỏe hệ thống, Nguồn và Kích hoạt bị bỏ, danh sách/chi tiết Luồng với Đánh giá lại và Hủy theo dõi, danh sách Quyết định Eval, danh sách/chi tiết Phiếu việc, và 5 nhóm cấu hình (Sources, Eval, Execution, Prompts, Deployment) cùng tab plugin mở rộng.
- Luồng người dùng chính: setup lần đầu; theo dõi theo ba câu hỏi; can thiệp Retry/Stop/Dừng xử lý; tạo Nhiệm vụ mới; sửa chính sách có phiên bản; sửa prompt có diff và cảnh báo default đổi; mở Session chính/worker.
- API là hợp đồng kiểu TypeScript giữa host và panel (`src/app/api.ts`), 26 endpoint đọc/ghi; HTTP routes ở `src/app/http.ts` (loopback không cần login, từ xa qua xác thực DSH); client gọi qua `src/client/api.ts`/`usePoll`.
- i18n hai ngôn ngữ Việt/Anh trong `src/client/locales.ts` (namespace `vtAgents`), mặc định tiếng Việt khi preference trống/zh, có bản dịch namespace `settings.agentPreset`; `locale/*.json` chỉ là metadata plugin; `tests/locales.spec.ts` kiểm tra độ phủ mã lý do/lỗi/health và placeholder.
- Tài liệu đánh số 000-009 theo thứ tự đọc (triết lý → miền → ủy quyền → thực thi → prompt → panel → triển khai → kiến trúc → cookbook → plugin), thêm README, SETUP và các báo cáo trong `plans/reports/`; `tests/docs.spec.ts` kiểm tra liên kết/tên tệp.
- `examples/` gồm demo 5 loại bộ nhớ (Python) và mẫu profile; `prompts/` có 15 tệp prompt (kể cả nhóm `team/`); `skills/` có một skill GitHub.
- `wireframes/` là demo TaskFlow của plugin wireframe, không phải giao diện vt-agents.
- `plugins/` có 7 plugin cục bộ (@local/dsh-*) chứng minh cơ chế mở rộng: tab settings qua registry `vtAgentsSettings`, route host riêng, và một số plugin phụ thuộc cấu hình DSH.
- Không có mã nguồn nào bị sửa trong quá trình phân tích; ghi chú này chỉ là tài liệu đọc-hiểu.
