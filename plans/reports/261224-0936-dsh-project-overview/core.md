# Phân tích lõi kiến trúc và mô hình miền — vt-agents (dsh-superagent)

> Phạm vi: chỉ đọc, không sửa mã nguồn. Mọi dẫn chiếu là `đường dẫn:dòng` trong repo `/home/vif/workspace/dsh-superagent`.
> Tài liệu đọc: `README.md`, `AGENTS.md`, `docs/000`–`005`, `docs/007`–`008`, `src/core/*`, `src/policy.ts`, `src/admission.ts`, `src/app/{engine→core/engine}.ts`, `store.ts`, `prompts.ts`, `role-models.ts`, `views/*`, `prompts/*`, `skills/*`.

## 1. Mục tiêu sản phẩm

- Sản phẩm là **agent lập trình chủ động cho repository GitHub**, đóng gói dưới dạng bundle cho DeepSeek Harness (DSH); một instance phục vụ nhiều repository, định tuyến mỗi repository về Project phù hợp (`README.md:7`).
- Nguyên tắc trung tâm: **“take as little human attention as possible, and give as much value as possible”** — mọi thành phần được đánh giá theo chi phí chú ý của con người (`README.md:9`, `docs/000-philosophy.md:5-7`).
- Cách vận hành: chỉ hành động khi được yêu cầu hoặc khi một **rule** do đội viết cho phép; chỉ nói khi con người cần hành động hoặc dùng được kết quả (`docs/000-philosophy.md:11-15`).
- Phản hồi bằng tiếng người trong đúng cuộc hội thoại gốc (comment, PR), panel web chỉ hiển thị việc cần người (`README.md:7-9`).
- Triết lý thiết kế: **ít khái niệm, ít cấu hình**, panel ưu tiên việc đang chờ người, tài liệu đọc theo thứ tự (`docs/000-philosophy.md:17-22`).

## 2. Kiến trúc tổng thể

### 2.1 Thành phần và trách nhiệm

| Lớp | Tệp | Trách nhiệm |
| --- | --- | --- |
| Composition root | `src/app/runtime.ts:29-35` | Dựng Store, Policy, SourceRegistry, MasterAssessor, DshExecutor, Outbox; startup/shutdown; khoá stateDir (chỉ một process được ghi state). |
| Engine (lõi) | `src/core/engine.ts:27-41` | Cửa vào giao dịch duy nhất của domain; uỷ quyền cho 5 part. |
| Intake | `src/core/intake.ts` | Trigger từ Source: lưu một lần, fan-out sang Ticket đã subscribe, xếp Eval. |
| Evals | `src/core/evals.ts:27-340` | Batch Trigger theo Thread, gate, deadline, Decision (accept/stop/ignore/unavailable). |
| Tickets | `src/core/tickets.ts:29-489` | Vòng đời Ticket, Mandate, Subscription, Input, resume/retry/stop/end. |
| Assignments | `src/core/assignments.ts:37-217` | Sự kiện Executor: started/delivered/read/turnEnded/report/verifyFinished. |
| Replies | `src/core/replies.ts` | Ghi Channel qua Outbox (ack, answer, result, attention). |
| Policy | `src/policy.ts` | Schema settings, `gate`, `revalidate`, `admitsInferred`, `policyVersion`, `policyEffects`. |
| Source layer | `src/sources/*` | `SourceKind` protocol, GitHub Source, registry, polling. |
| Executor | `src/executor/dsh.ts` | Một DSH Session + một thư mục cho mỗi Ticket; worker slots, RAM gate, verify gate. |
| Store | `src/app/store.ts:51-289` | Một SQLite (`<stateDir>/orchestrator.sqlite`), repository cho Trigger/Thread/Ticket/Decision, outbox, KV. |
| Effects | `src/app/effects.ts` | Hàng đợi side-effect bền vững (`assessment`, `launch`, `delivery`, `verify`, `relay`, `notice`, `reply`). |
| Panel (views) | `src/app/views/*` | Chỉ đọc từ Store, trả view cho API/panel (`src/app/api.ts`). |
| Client | `src/client/*` | React panel trong DSH Web sidebar. |

- Phụ thuộc một chiều: `src/core` không import gì bên ngoài chính nó trừ băm của Node (`docs/007-architecture.md:263`). `src/sources` không import `src/app`; panel chỉ import type + vài giá trị thuần (`docs/007-architecture.md:263`).
- Cơ chế **một người ghi cho mỗi loại state** (`docs/007-architecture.md:264-276`): Engine là người ghi duy nhất cho Trigger/Thread/Decision/Ticket/Assignment; Source ghi read-position/meta; Outbox ghi receipt; Effects ghi effect row.
- Method gửi yêu cầu dùng thể mệnh lệnh (`stopTicket`, `bindThread`), method ghi nhận sự thật dùng quá khứ (`assignmentStarted`, `deliveryFailed`) (`docs/007-architecture.md:277`).
- Engine trả cho mỗi vai trò một `Pick` hẹp: `EngineForSources`, `EngineForMainSession`, `EngineForPeople`, `EngineForSettings`, `EngineForExecutor` (`src/core/engine.ts:324-335`).

### 2.2 Chạy nền và bền vững

- **Passes** chạy mỗi 2 giây (hoặc khi command yêu cầu): xử lý effect đến hạn rồi `Engine.evaluateDue` (`docs/007-architecture.md:40`, `src/core/engine.ts:78-88`).
- **Effects** đảm bảo việc sau Decision không mất khi crash: enqueue trong transaction, chạy sau commit, mỗi cặp `kind/key` một row, retry backoff (`docs/007-architecture.md:166-184`).
- **Outbox** là nơi duy nhất ghi receipt của message channel; giữ thứ tự theo (ticket, conversation) (`src/app/store.ts:30-44`, `docs/007-architecture.md:161`).
- Mã lỗi người/agent gây ra là `UserError(code, values)` từ `USER_ERRORS`; API trả 404 cho `missing`, 400 cho còn lại; panel dịch theo ngôn ngữ (`docs/007-architecture.md:279`).

## 3. Mô hình miền

### 3.1 Khái niệm chính (theo `docs/001-domain.md:25-37`)

| Khái niệm | Định nghĩa ngắn | Bất biến/điểm mấu chốt trong code |
| --- | --- | --- |
| **Source** | Dòng sự kiện; kind tái dùng + instance cấu hình. | Lưu read position; bỏ tin của chính bot; bỏ ngoài phạm vi trước khi vào domain (`docs/001-domain.md:27`, `src/core/ports.ts:12-14`). |
| **Trigger** | Một sự kiện bất biến, có thể thuộc nhiều Thread. | Accept hai lần tạo một Ticket; lưu một lần (`docs/001-domain.md:28`; `src/core/model.ts:23-39`). |
| **Thread** | Trigger theo thứ tự thời gian; mỗi lúc tối đa một Eval. | Giữ subscriptions/context, evaluating, pending, expired, meta (`src/core/model.ts:159-184`). |
| **Correlation** | Nhiều Thread chia sẻ một Trigger. | Chỉ thêm ngữ cảnh, không định tuyến (`docs/001-domain.md:30`). |
| **Channel** | Mặt ghi của Thread; Ticket giữ tập Channel. | Ack, reply, PR, resolved review đều là write (`docs/001-domain.md:31`, `src/core/model.ts:8-9`). |
| **Policy** | Rule đánh giá có phiên bản + phần riêng mỗi Source (allowed, bots, admission). | Thay đổi ảnh hưởng Ticket đang sống thì gửi Input cảnh báo, **không thu hồi Mandate** (`docs/001-domain.md:32`, `docs/002-authorization.md:110-116`). |
| **Eval** | Phán xét batch Trigger: gate + assessment. | Không giữ state; xong bằng một Decision (`docs/001-domain.md:33`, `src/core/evals.ts:21-26`). |
| **Mandate** | Quyền được phép làm: policyVersion, scope, strength, matched rules, basis. | Bất biến; chỉ accept tạo, stop của người thu hồi, revalidation thất bại thu hồi (`src/core/model.ts:127-135`, `docs/002-authorization.md:128`). |
| **Ticket** | Đơn vị công việc được uỷ quyền; thuộc một Project, có thể phụ thuộc Ticket khác. | Chỉ Eval (hoặc panel) tạo; trạng thái riêng open→ended→resume (`src/core/model.ts:299-338`). |
| **Assignment** | Ràng buộc Ticket với một Executor instance. | pending→running→ended độc lập Ticket; chỉ report cuối mới kết thúc Ticket về phía Executor (`docs/001-domain.md:36`, `src/core/model.ts:235-255`). |
| **Subscription** | Quan hệ nhiều-nhiều Ticket–Thread do Thread giữ. | Fan-out không kiểm tra người gửi; tin người trên Thread không qua Eval; ended Ticket vẫn giữ Subscription trừ khi bị người stop (`docs/001-domain.md:37`, `docs/002-authorization.md:18-26`). |
| **Project** | Một dòng settings: repoRoot, executionRoot, prepare/test command, GitHub repo khi map, model worker. | Mỗi Project root riêng, Ticket không lẫn cấu hình nhau; Project tắt/không có test command thì không tạo/launch được Ticket (`docs/001-domain.md:97`, `src/policy.ts:102-137`). |
| **Dependency** | Ticket khác phải kết thúc `completed`/`merged` mới cho launch. | Chỉ hai outcome này thoả; còn lại giữ queued; chặn cycle/unknown/ended (`src/core/model.ts:358-365`, `src/core/tickets.ts:59-78`). |
| **Attention** | Câu hỏi trên Ticket đang chờ người trả lời. | Lưu `ticket.attention`; xoá khi worker/ready/end; rút reply chưa gửi khỏi outbox (`src/core/model.ts:297`, `src/core/assignments.ts:165-172`). |
| **Input** | Ngữ cảnh giao cho Ticket: Trigger, policy-changed, resume, text, note. | `undelivered` giữ id chưa giao; automated input bị giữ khi worker chờ người (`src/core/model.ts:257-280`, `src/core/tickets.ts:271-282`). |

### 3.2 Các `MandateBasis` được gate phân loại

`addressed` (người trong allowed list gọi tên agent), `followup` (tin trên Thread đã có Ticket), `admission` (ô của bảng admission), `bot` (bot trong danh sách), `panel` (task tạo từ panel) (`src/core/model.ts:116-125`). Code thực tế trả các basis này trong `settingsPolicy(...).gate` (`src/policy.ts:232-252`).

### 3.3 Aggregates và giao dịch

- Aggregate: Source giữ read position; Thread giữ Subscription/Eval/history; Ticket giữ Assignments, Channels, Inputs (`docs/001-domain.md:43`).
- `Engine` mọi method đều đồng bộ; mỗi command thay đổi aggregate trong một transaction; `evaluateDue` tách transaction cho từng Eval/Ticket (`docs/007-architecture.md:48`).
- `atomic()` của Store là SAVEPOINT lồng nhau, callback `afterCommit` bị bỏ khi rollback (`src/app/store.ts:140-162`).

## 4. Luồng vòng đời Ticket

### 4.1 Từ Trigger đến Ticket

1. Source tạo Trigger; `Engine.receive` lưu một lần, ghi disposition (`fanout`), fan-out cho các Ticket subscribed tới các Thread; nếu tin của người chạm Ticket thì không xếp Eval (`src/core/engine.ts:45-51`, `docs/007-architecture.md:68`).
2. Eval được xếp trên **primary thread** (`trigger.threads[0]`), batch các Trigger đang chờ, lấy strength/actor/basis từ gate của Trigger mạnh nhất (`src/core/evals.ts:71-119`).
3. Assessment (main Session) trả `accept/ignore/unavailable`; `assessmentOutcome` kiểm tra mọi rule enabled được đánh giá đúng một lần, direction chín, có rule khớp, có `intent_evidence`; ngoài `auto` thì inferred accept chỉ ghi `would_accept` (`src/policy.ts:41-62`).
4. Accept tạo Mandate + Ticket + Assignment + Subscription + ack trong một transaction (`src/core/evals.ts:306-315`, `src/core/tickets.ts:37-58`).
5. Ticket nhận `project` từ outcome/Project mapping/nhánh `default`; `prepareTicket` điền `execution` (tên worktree, thư mục, assignment text) (`src/core/tickets.ts:45-51`, `src/executor/dsh.ts:303-310`).

### 4.2 Stage của Ticket (`src/core/stage.ts:12-29`; bảng `docs/003-execution.md:7-18`)

Thứ tự ưu tiên: `ended` → `person/delivery` → `person/answer` → `person/review` → `person/blocked|failed` (nếu chưa có tin người mới) → `working/queued` → `idle` → `working`.

- `waiting/review` = report `ready`; `person/blocked|failed` dùng `waitsForPerson` (`src/core/model.ts:394-398`).
- `canRetry` chỉ đúng khi Ticket mở và đang `waitsForPerson` hoặc `ticket.delivery` (`src/core/stage.ts:32-33`).

### 4.3 Chạy Ticket: Session, thư mục, slot, RAM, verify

- Mỗi Ticket có DSH Session tên `worker-<ticketId>` và một thư mục dưới executionRoot của Project (`src/executor/dsh.ts:29`, `docs/003-execution.md:27`).
- Trước Assignment đầu: Project `prepare` chạy một lần bằng `sh` ở repoRoot, timeout 10 phút; thất bại thì Ticket failed, không tự retry (`docs/003-execution.md:53-55`, `src/executor/dsh.ts:315-334`).
- **Worker slots**: launch/wake giữ slot; người gửi tin/nhận trạng thái có thêm 1 slot vượt `maxWorkers`, ưu tiên hơn launch mới (`docs/003-execution.md:59-65`, `docs/007-architecture.md:208`).
- **RAM gate**: `executor.ramBudgetMb` + `ramP90Mb` của Project, sampler p90 200 mẫu, host free memory phải phủ estimate; bị từ chối là `Later` nên row bền tự retry (`docs/003-execution.md:67-71`, `docs/007-architecture.md:208`).
- **Verify gate**: `orchestrator_report` với `ready` không ghi ngay mà lưu `verifyClaim` + `verifyToken` rồi xếp effect `verify`; Executor chạy `testCommand` của Project trong thư mục Ticket, exit 0 mới ghi `ready`, khác 0 ghi `blocked`, không chạy được ghi `failed`; claim mới thay claim cũ bằng token (`src/core/assignments.ts:106-148`, `docs/003-execution.md:108-110`).
- **Dependencies**: launch chỉ bắt đầu khi mọi dep kết thúc `completed`/`merged`; chưa xong thì effect tự hoãn và thử lại 5 giây (`docs/003-execution.md:75`, `src/core/tickets.ts:59-78`).
- **Report**: `progress/waiting/ready/blocked/failed/dropped`; `ready` không có Thread follow → `completed`; `ready` có PR → chờ PR close theo `followsDone` (`merged`/`closed`); `dropped` kết thúc không cần người (`src/core/assignments.ts:156-185`, `docs/003-execution.md:118-132`).

### 4.4 Resume, stop, retry, restart

- **Resume**: tin của người trên Thread của Ticket ended (không bị người stop) làm sống lại Ticket dưới cùng Mandate, không Eval/Decision, sau khi `revalidate` qua; có marker Input `resumed` xếp trước (`src/core/tickets.ts:289-307`, `docs/002-authorization.md:126-128`).
- **Stop**: `Engine.stopTicket` kết thúc Ticket `ended.by='human'`, `outcome='stopped'`, thu hồi Mandate; Ticket bị stop không nhận gì nữa (`src/core/engine.ts:160-163`, `src/core/tickets.ts:197-200`).
- **Retry**: chỉ với Ticket retryable, kết thúc Assignment cũ, requeue Input chưa đọc, tạo Assignment mới trong cùng Session/thư mục/PR (`src/core/tickets.ts:205-217`, `docs/003-execution.md:162-169`).
- **Restart**: Assignment chạy khi host dừng được `assignmentInterrupted`; nếu chưa settled thì `restart` với recovery note; nếu đã `waiting/ready/blocked/failed` và không có Input mới thì giữ Session (`src/core/assignments.ts:86-101`).

## 5. Phân quyền và duyệt

### 5.1 Gate — path cho Trigger (`src/policy.ts:208-252`)

- Trigger không phải người: `machineGate` cho bot chỉ khi nằm trong `bots` list (tối đa inferred) hoặc CI không có sender (`src/policy.ts:211-229`).
- Người: nếu trong **allowed list** của Source và **addressed** (mention/direct) → explicit (`src/policy.ts:238`).
- Ngược lại, dùng **admission table** theo receiving scope + membership + addressed; tin không addressed chỉ dùng bảng khi Source được phép quan sát mọi tin (`scope.observed`) (`src/policy.ts:239-251`, `docs/002-authorization.md:56-74`).
- Bảng admission: 3 ô (`listedUnaddressed`, `unlistedAddressed`, `unlistedUnaddressed`) với giá trị explicit/inferred/ignore, mặc định `inferred/ignore/ignore` (`src/admission.ts:9-13`, `docs/002-authorization.md:62-70`).
- Follow-up: người (trong hoặc ngoài list) nhắn trên Thread đã có Ticket → explicit/inferred theo luật, trừ tình huống direct message của người ngoài list (`src/policy.ts:244-250`, `docs/002-authorization.md:46-54`).

### 5.2 Accept mode và rule

- `off`: inferred không thành candidate; `observe` (mặc định): assessment chạy nhưng ghi `would_accept`; `auto`: inferred khớp rule được accept (`src/policy.ts:84-88`, `docs/002-authorization.md:92-100`).
- Rule proactivity do đội cấu hình (mặc định `copy`, `visual`); accept chủ động cần ít nhất một rule khớp (`src/policy.ts:63-69`, `docs/002-authorization.md:100-104`).
- Rule ghi trên Mandate và được chuyển thành chỉ dẫn cho Executor; rule có thể áp đặt reviewer/approval hoặc silence (`docs/002-authorization.md:102-104`, `docs/004-prompts.md:69`).

### 5.3 Policy version và revalidation

- `policyVersion` = hash của `POLICY_REVISION` + rules + accept mode + toàn bộ `policy.sources` (kể cả allowed/bots/admission) (`src/policy.ts:152-159`).
- Đổi version: Evals đang chạy bị reassess, Transfer gửi Input `policy-changed` cho Ticket bị ảnh hưởng; **không thu hồi ngay** (`src/core/evals.ts:218-221`, `src/core/tickets.ts:237-245`, `docs/002-authorization.md:106-116`).
- Revalidation trước resume kiểm tra theo basis: `panel` luôn qua; `followup` explicit luôn qua, inferred cần `auto` + rules enabled; `admission` cần cell hiện tại còn cấp ít nhất strength cũ; `bot` phải còn trong bot list; còn lại phải còn trong allowed list (`src/policy.ts:254-283`, `docs/002-authorization.md:132-143`).
- Panel task tạo Mandate `via: 'panel'`, explicit, không bị Source policy thu hồi; chỉ stop/end hoặc chính operator tác động (`src/core/engine.ts:181-204`, `docs/002-authorization.md:130`).

### 5.4 Các đường kiểm soát khác

- Chỉ Source ghi được Trigger/Thread meta qua `SourceContext`; chỉ Engine được thay Ticket (`docs/007-architecture.md:264-276`).
- Follow-up đang thuộc Executor: main Session chỉ được **stop**, các lệnh accept/attach/ignore/requeue bị từ chối (`docs/002-authorization.md:26`, `src/core/tickets.ts:143-152`).
- Worker không thể tự tuyên bố người yêu cầu dừng; stop phải qua gate và do Eval quyết định strength (`docs/002-authorization.md:145`, `src/core/evals.ts:293-301`).
- Setup field (account/repo) chỉ `panel` origin được đổi; Settings khác origin là `tool`/`sync` (`docs/007-architecture.md:224-228`).
- Auto-merge không phải logic host: thuộc prompt **Delivery requirements**; mặc định chỉ bật auto-merge cho PR của Ticket, ready, đủ approval, và <200 dòng thay đổi (`docs/003-execution.md:96-104`, `prompts/team/delivery.md:1-10`).

## 6. Prompt và Skill

- Prompt gồm 3 phần đội viết: **Communication**, **Ticket scope**, **Delivery requirements** (`src/app/prompts.ts:14-17`, `docs/004-prompts.md:9-16`).
- Có thể override các part built-in (`runtime/shared`, `runtime/orchestrator`, `runtime/worker`, `runtime/subscriptions`, `runtime/replies`, `runtime/dispatch`, `runtime/work`, `runtime/admission`, `runtime/handoff/*`, `runtime/environment`, `runtime/policy*`, `skill/github`) (`src/app/prompts.ts:24-27`).
- Thứ tự lắp prompt: shared + role → 3 team section → subscriptions/replies → dispatch (main) hoặc work (worker) → admission (main) → handoff → environment → policy (main, cuối cùng) (`src/app/prompts.ts:101-118`, `docs/004-prompts.md:46-59`).
- `runtime/environment` và `runtime/policy` là template sinh động mỗi request; policy gồm version, accept mode, danh sách rule enabled (`src/app/prompts.ts:82-96`, `docs/004-prompts.md:30-35`).
- Prompt version hoá thành các revision bất biến, lưu `base` của built-in để phát hiện “Default updated” khi nâng cấp; xung đột revision bị từ chối (`src/app/prompts.ts:184-214`, `docs/004-prompts.md:91-96`).
- Team skills + skill GitHub ý kiến: `composeSkill` và `Prompts.skills` đăng ký `github` rồi danh sách skill đội (`src/app/prompts.ts:119-146`).
- Executor không nhận tool hỏi/trình bày/chỉnh profile như `ask_user_question`, `present`, `plugin_manager` (`docs/004-prompts.md:63`); main Session có guard `noWait` chặn `sleep`, timeout >30s, job wait >5s (`docs/007-architecture.md:521`).
- Model theo vai trò: `EvalConfigSchema.model` và `ExecutorConfigSchema.model` / Project model; chỉ seed model khi tạo Session mới, không sửa DSH global default (`src/app/role-models.ts:14-44`, `src/policy.ts:84-115`).

## 7. Dữ liệu, View và Panel

- Store một file SQLite: bảng `trigger`, `disposition`, `trigger_thread`, `thread`, `ticket`, `decision`, `effect`, `outbox`, `kv` (`docs/007-architecture.md:459-473`); generated column `open/active/subscribed` cho working set để pass chỉ quét việc sống (`src/app/store.ts:30-43`).
- Read query cho view/tool/Source poll nằm ở `storeReads` (`src/app/store-read.ts`), không bao giờ ghi (`docs/007-architecture.md:157-159`).
- Views: `overview` tổng hợp problem/ticket cần người/flow 24h/executor load (`src/app/views/overview.ts:38-79`); `tickets` phân theo stage và trả mandate basis facts (`src/app/views/tickets.ts:18-93`); `threads` timeline + decision + search (`src/app/views/threads.ts:9-93`); `records` shape dùng chung (`src/app/views/records.ts:89-212`).
- Panel 6 tab: Overview, Source, Trigger, Eval, Execution, Settings; 3 câu hỏi mở đầu (`docs/005-panel.md:7-24`).
- Search tìm Trigger theo text/id/message id/link, Thread theo reference (#N, URL), Ticket theo title/Thread (`docs/005-panel.md:44-48`, `src/app/views/threads.ts:58-85`).
- i18n hai ngôn ngữ; glossary song ngữ trong panel (`docs/001-domain.md:75-77`, `src/client/locales.ts`).

## 8. Trạng thái hiện tại (quan sát tại thời điểm phân tích)

- `package.json` name `vt-agents`, version `0.2.0`, private, mô tả bundle DSH đa Project và verify gate (`package.json:1-12`).
- Git HEAD `d52c8ca` (`fix(browser-sidebar): release takeover lock when the last tab closes`); nhiều commit gần đây: multi-repo GitHub Source (#8), i18n tiếng Việt, CI build/pack (`git log`).
- Working tree **đang có thay đổi chưa commit** ở `docs/006`, `docs/007`, `package.json`, `plugins/coastal-teal-theme/*`, `scripts/vt-agents`, `src/app/migration.ts` (README/detail đang khớp code thay đổi gần nhất).
- Có 65 tệp test trong `tests/`; docs liệt kê bộ test theo tầng lõi/domain/panel (`docs/007-architecture.md:403-455`).
- Quy ước kiểm tra: `pnpm check` = typecheck + test + build (`README.md:36`).
- Docs đánh số 000–009, trong đó `006-deployment.md`, `007-architecture.md`, `008-cookbook.md`, `009-plugins.md` là tài liệu vận hành/kiến trúc hiện có.

## Tóm tắt 8-12 gạch đầu dòng

- vt-agents là agent lập trình chủ động cho GitHub, đóng gói làm bundle DSH, một instance chạy nhiều Project/repository (`README.md:7`).
- Nguyên tắc thiết kế xuyên suốt là tối thiểu hoá attention người dùng, chỉ nói/hành động khi cần (`docs/000-philosophy.md:5-15`).
- Lõi domain gồm Source → Trigger → Thread → Eval → Decision → Ticket → Assignment, với Mandate là quyền tất biến (`docs/001-domain.md:7-43`).
- Engine là cửa vào giao dịch duy nhất; Intake/Evals/Tickets/Assignments/Replies là 5 part phụ thuộc một chiều (`src/core/engine.ts:27-41`, `docs/007-architecture.md:44-60`).
- Store là SQLite nội bộ với repository cho aggregate, outbox receipt, KV và generated column cho working set (`src/app/store.ts:30-43`, `docs/007-architecture.md:457-475`).
- Ticket có stage tất định (person/delivery, answer, review, blocked/failed; working/queued; idle; working) và dùng `waitingForPerson` để khoá tự động input (`src/core/stage.ts:12-29`).
- Phân quyền có hai lớp: gate tất định (allowed list, bot list, admission table) + assessment rule; `off/observe/auto` quyết định inferred có được accept (`src/policy.ts:208-252`, `docs/002-authorization.md:9-118`).
- Mandate được revalidate trước resume; đổi Policy không thu hồi ngay mà gửi Input cảnh báo tới Ticket bị ảnh hưởng (`src/policy.ts:254-283`, `docs/002-authorization.md:124-143`).
- Mỗi Ticket chạy trong DSH Session `worker-<id>` + thư mục riêng của Project; prepare command tạo worktree, test command làm verify gate (`src/executor/dsh.ts:29`, `docs/003-execution.md:27-55,108-110`).
- Mọi việc sau quyết định đi qua Effects bền vững (assessment/launch/delivery/verify/relay/notice/reply) và được retry có backoff (`docs/007-architecture.md:166-184`).
- Prompt chia 3 phần đội viết + nhiều built-in part override được, version bất biến, sinh environment/policy động; skill GitHub kèm theo (`src/app/prompts.ts:14-27,101-118`, `docs/004-prompts.md`).
- Trạng thái hiện tại: phiên bản 0.2.0, 65 tệp test, working tree có thay đổi chưa commit (docs/plugin/scripts/migration), cần xác nhận ý định trước khi coi docs là chuẩn (`git status`).
