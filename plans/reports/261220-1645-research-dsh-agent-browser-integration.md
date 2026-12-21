# Nghiên cứu chuyên sâu: Năng lực hỗ trợ của DSH và tích hợp với `agent-browser`

- **Thời điểm:** 2026-12-20 16:45 (Asia/Bangkok)
- **Phạm vi & phiên bản kiểm chứng:** DeepSeek Harness (`DSH 0.3.0-rc.3`), `agent-browser 0.45.0` (Vercel Labs, Apache-2.0, đã cài trên host), Node `v24.22.2`, repository `dsh-superagent` (plugin [agent-browser-sidebar](file:///home/vif/workspace/dsh-superagent/plugins/agent-browser-sidebar/index.js) và runtime `vt-agents`).
- **Tài liệu liên quan trước đó:** [Đánh giá & thị trường agent-browser trong DSH Web](261218-1600-research-agent-browser-in-dsh-web-market.md) và [Khảo sát dsh-plugin.org](261218-1715-research-dsh-plugin-org-browser.md). Báo cáo này đi sâu vào **kiến trúc kỹ thuật và năng lực SDK thực tế** để nâng cấp tích hợp lên mức sản phẩm.

## Kết luận cốt lõi

**Plugin `plugins/agent-browser-sidebar` hiện tại mới khai thác khoảng 15% năng lực sẵn có của cả DSH lẫn `agent-browser 0.45.0`.** Phía `agent-browser` mới chỉ dùng 6 thao tác (`open`, `back`, `forward`, `reload`, `viewport`, `stream`), còn phía DSH mới chỉ chạm tới `ctx.webServer`, `ctx.sidebarRightTabs`, `ctx.slots` và một tool `local_browser_open` không đọc được nội dung trang.

Thực tế, **DSH `0.3.0-rc.3` đã cung cấp đủ toàn bộ bề mặt mở rộng cần thiết** để xây dựng một bàn làm việc pair-browsing và QA trực tiếp ngay trong sidebar phải: registry tool typed có `guidance`/`deferLoading`/`ImageBlock` (`@deepseek-ai/dsh-tools`), nhúng skill trực tiếp trong plugin (`@deepseek-ai/dsh-skill`), lưu bền vững ảnh chụp/HAR/trace (`@deepseek-ai/dsh-attachment`), custom tool card trong chat (`tool.call.toolview`), và proxy HTTP/SSE/WS có xác thực (`@deepseek-ai/dsh-host-webserver`).

**Đừng mount nguyên MCP server 35+ tool của `agent-browser` và cũng đừng phó mặc cho agent tự chạy bash CLI trần.** MCP gây phình schema (đặc biệt khi bật nhiều profile; để đối chiếu, Playwright MCP tốn ~13k–14k token schema đầu phiên) và khó khóa chặt mapping 1-1 giữa từng DSH Session với session `abs-<hash>` của sidebar. Ngược lại, bash CLI trần dễ khiến agent quên cờ `--session`, chạy lệch sang browser ẩn ngoài sidebar, và không có lớp duyệt quyền theo hành động trình duyệt. **Kiến trúc tối ưu nhất là 4–5 tool cô đọng viết thẳng trong plugin (chung session `abs-<hash>` với sidebar) + 1 embedded skill đăng ký qua `ctx.skills.register()` + khóa Single-Writer Lease cho takeover.**

## Mục lục

1. [Bề mặt mở rộng của DSH `0.3.0-rc.3`](#1-be-mat-mo-rong-cua-dsh-030-rc3)
2. [Năng lực thực tế của `agent-browser 0.45.0`](#2-nang-luc-thuc-te-cua-agent-browser-0450)
3. [Kiến trúc mục tiêu & So sánh 3 phương án tích hợp](#3-kien-truc-muc-tieu--so-sanh-3-phuong-an-tich-hop)
4. [Thiết kế bộ tool cô đọng & Cơ chế tự động chọn browser](#4-thiet-ke-bo-tool-co-dong--co-che-tu-dong-chon-browser)
5. [Lộ trình nâng cấp theo 3 tầng](#5-lo-trinh-nang-cap-theo-3-tang)
6. [Rủi ro, Giới hạn & Câu hỏi chưa quyết](#6-rui-ro-gioi-han--cau-hoi-chua-quyet)
7. [Nguồn tham khảo](#7-nguon-tham-khao)

---

## 1. Bề mặt mở rộng của DSH `0.3.0-rc.3`

Dưới đây là các gói SDK đã được xác minh trực tiếp trong `node_modules/@deepseek-ai/` cùng giá trị cụ thể cho tích hợp trình duyệt.

| Gói SDK / Service | Khả năng đã xác minh | Giá trị khi tích hợp `agent-browser` | Ràng buộc / lưu ý kỹ thuật |
| --- | --- | --- | --- |
| `@deepseek-ai/dsh-tools` (`ctx.tools`) | `defineTool()` với schema DSL, `output.render()` trả `ContentBlock[]` (bao gồm `ImageBlock`), `guidance`, `deferLoading: true`, `tools/pre-execute`, `ctx.tools.guard()`, `tools/execute`, `tools/post-execute`, `tools/result`. | Cho phép định nghĩa tool cô đọng, kiểm soát duyệt quyền theo URL/hành động, bọc ranh giới chống prompt injection ở `post-execute`, và trả ảnh chụp màn hình trực tiếp cho vision model. Hỗ trợ cả Native root và PTC root (`run_code`). | `timeoutMs` chỉ mang tính khai báo (cần wrapper thực thi deadline). `tools/pre-execute` không sửa được `exec.arguments`. `guidance` chỉ nên thật ngắn theo khuyến nghị của DSH; việc dùng `deferLoading` phụ thuộc route provider có hỗ trợ hay không. |
| `@deepseek-ai/dsh-skill` (`ctx.skills`) | `ctx.skills.register(...)` nhúng skill trong bộ nhớ (provider `runtime`) với policy `{ modelInvocable, userInvocable }`. | Dạy agent quy trình test web chuẩn qua catalog skill có sẵn mà không cần chép file `SKILL.md` vào từng workspace và không làm phình system prompt nền. | Trùng tên skill trong cùng layer tuân theo cơ chế first-wins. `ctx.skills` chỉ tự xóa cache khi gọi `invalidate()` hoặc đăng ký/gỡ bỏ runtime skill. |
| `@deepseek-ai/dsh-system-prompt` (`ctx.systemPrompt`) | Section có `order`, biến `{{name}}`, lifecycle `replacement`/`retirement`, chỉ gửi phần thay đổi để giữ KV-cache. | Chỉ cần dùng một section rất ngắn (hoặc `guidance` của tool) để nhắc agent ưu tiên `local_browser_*` khi người dùng muốn test trực tiếp trên sidebar. | Không nhồi tài liệu dài về lệnh CLI vào `systemPrompt.section()` vì tốn token ở mọi turn không dùng trình duyệt. |
| `@deepseek-ai/dsh-attachment` (`ctx.attachments`) | Chuẩn hóa ảnh PNG/JPEG/WebP/GIF thành `ImageAttachmentRef` (`ImageBlock`), lưu file nhị phân bất kỳ qua `saveFile`/`saveFileStream` thành `FileBlock` read-only. | Lưu bền vững screenshot (kèm `--annotate`), file HAR, Chrome trace, PDF hoặc video quay lại mà không nhét raw base64 vào session log; xem lại được sau restart/fork. | **Không có garbage collection tự động.** Tuyệt đối không tự chụp screenshot ở mọi bước thao tác; chỉ chụp khi kiểm tra visual/canvas hoặc theo yêu cầu. |
| `@deepseek-ai/dsh-host-webserver` (`ctx.webServer`) | `register()` hỗ trợ exact/prefix HTTP và stream/SSE; `registerUpgrade()` hỗ trợ WS proxy với `auth: 'required'` và kiểm tra `peer`. | Giữ proxy WS stream sau auth DSH, đồng thời thay thế vòng polling `GET /agent-browser-sidebar/pending` mỗi 1 giây bằng **SSE hoặc WS điều khiển** để reveal tab tức thì và đẩy log hành động của agent lên UI. | WebServer tự không xác minh credential; cần listener auth của Connection để bảo vệ route. Trùng đường dẫn sẽ throw khi khởi động. |
| `@deepseek-ai/dsh-client-ui-slots` & `sidebarRight` | Đăng ký tab/guide/close handler ở right sidebar, `sidebar.right.pane.tab.title`, và `tool.call.toolview` (Web tool UI). | Cập nhật tiêu đề tab theo trang hiện tại và vẽ **custom tool card** trong khung chat cho từng lệnh `local_browser_*` (URL, hành động, pass/fail, nút *Focus Sidebar*). | Built-in Web Client không đọc `presentCall()`/`presentResult()` ở phía host mà render hoàn toàn qua `tool.call.toolview`. |
| `@deepseek-ai/dsh-session` (`ctx.sessions`) & `dsh-permission-presets` | Theo dõi `session/event`, liên kết preset quyền (`sandbox` + `approval`: `ask`/`never`). | Dọn dẹp hoặc thu hồi daemon khi phiên đóng; đồng bộ hành vi hỏi xác nhận (`ask`) trong `tools/pre-execute` khi agent truy cập domain ngoài `localhost`. | Client chỉ được import `@deepseek-ai/dsh-session/types`, không import root entry. |

### Điểm nghẽn quan trọng đã xác minh trong `vt-agents`

Trong [src/app/sessions.ts](file:///home/vif/workspace/dsh-superagent/src/app/sessions.ts#L267), worker session của `vt-agents` khóa cứng danh sách tool được phép gọi:

```ts
agent.ctx.tools.restrict({
  allow: ['skill', 'bash', 'read', 'read_image', 'job_output', 'job_list', 'job_kill'],
})
```

Hệ quả thực tế là mọi tool `local_browser_*` đăng ký ở plugin toàn cục **sẽ hoạt động bình thường trong khung chat DSH Web thông thường**, nhưng **sẽ bị ẩn hoàn toàn trong worker `vt-agents`** cho tới khi tên tool đó được bổ sung vào danh sách `allow`. Do `guidance` của `dsh-tools` gắn liền với khả năng truy cập tool, phần hướng dẫn cũng tự động biến mất với agent bị restrict.

---

## 2. Năng lực thực tế của `agent-browser 0.45.0`

Đối chiếu trực tiếp từ `agent-browser --help` và bộ tài liệu nhúng (`agent-browser skills get core --ref commands|streaming|trust-boundaries`):

| Nhóm tính năng | Đã dùng trong plugin hiện tại | Năng lực `0.45.0` chưa khai thác nhưng rất giá trị |
| --- | --- | --- |
| **Điều hướng & Tương tác** | `open`, `back`, `forward`, `reload`, `set viewport` | `snapshot -i -c --delta` (chỉ trả thay đổi sau lần đầu), `batch` (nhiều bước trong 1 lời gọi, hỗ trợ `--omit-command`), `click @eN` (kiểm tra che khuất `covered by`, hidden, disabled, `dialogOpened`), `fill`, `type`, `select --by value|label`, `check/uncheck`, `upload`, `press`, `wait`, `find` (`role/label/testid/text`). |
| **Kiểm chứng & QA** | Chưa có | `diff snapshot` và `diff screenshot` (so sánh trạng thái trước/sau), `screenshot --annotate` (gắn nhãn ref trực quan lên ảnh cho vision model), `console`, `errors`, `network requests`, `network route --abort|--body` (mock API), `har start/stop`, `vitals` (Core Web Vitals), `react` (khi bật `--enable react-devtools`), `trace`, `profiler`, `record` (quay video có cursor overlay). |
| **Tự động hóa nâng cao** | Chưa có | **WebMCP** (`webmcp list/invoke` — gọi thẳng tool có schema mà web app công bố), **Saved Flows** (`flow save/run` — chạy HTTP-first fallback UI cho kịch bản lặp lại), và bộ skill tích hợp sẵn trong binary (`dogfood`, `modern-web-guidance`, `derive-client`). |
| **Live Stream WebSocket** | `frame`, `status`, `url`, `tabs` (chỉ lấy URL active), `input_mouse/keyboard`, `config` (`pacing: ack`, `maxFps: 12`) | **Luồng `console` trực tiếp trên WS** (client hiện đang bỏ qua!), **danh sách `tabs`** để dựng thanh chuyển tab trên sidebar, `metadata.timestamp` để đo độ trễ frame, biến môi trường `AGENT_BROWSER_STREAM_QUALITY` (~54 KB/frame @ Q80 → ~25 KB @ Q20 ở 1280×720) và `AGENT_BROWSER_STREAM_MAX_WIDTH/HEIGHT`. |
| **Bảo mật & Xác thực** | Profile cô lập mỗi session, validate URL HTTP(S), owner-only check | `auth save/login --no-navigate` (vault credential riêng, không lộ mật khẩu vào chat), `cookies set --curl <file>`, `state save/load`, `AGENT_BROWSER_ACTION_POLICY`, `AGENT_BROWSER_CONFIRM_ACTIONS`, `AGENT_BROWSER_NO_AUTO_DIALOG`, và `--allowed-domains` (chặn HTTP/WS/EventSource/sendBeacon/WebRTC/worker bypass). |
| **MCP Server tích hợp** | Chưa dùng | `agent-browser mcp --tools <profiles>` với 7 profile (`core`, `network`, `state`, `debug`, `tabs`, `react`, `mobile`, `all`) và `mcp call` single-shot. |

### Ràng buộc kỹ thuật quan trọng về `--allowed-domains`

Theo `references/trust-boundaries.md` của `agent-browser 0.45.0`, tùy chọn `--allowed-domains` **bị từ chối chạy chung** với `--profile`, `--restore`, `state` replay, `--auto-connect`, hoặc session `--cdp` có sẵn. Lý do là engine cần cài đặt cơ chế containment trước khi bất kỳ script nào của trang web chạy. Điều này buộc phải tách rõ 2 chế độ phiên khi cần bảo mật chặt:

- **Chế độ dev/persistent profile** (giữ cookie đăng nhập localhost/staging): dùng `--profile` + kiểm soát URL/action ở tầng `tools/pre-execute` của DSH.
- **Chế độ ephemeral/untrusted test** (test site ngoài không tin cậy): khởi chạy phiên tươi không gắn `--profile` để bật được `--allowed-domains`.

---

## 3. Kiến trúc mục tiêu & So sánh 3 phương án tích hợp

```mermaid
flowchart LR
  subgraph Client["DSH Web Client"]
    Chat["Khung chat + tool.call.toolview"]
    Sidebar["Right Sidebar: Local web<br/>Canvas + Console + Takeover"]
  end

  subgraph Host["DSH Host (plugin agent-browser-sidebar)"]
    Tools["ctx.tools: 4-5 Slim Tools<br/>(open, snapshot, act, inspect, handoff)"]
    Skill["ctx.skills: local-browser-testing"]
    Policy["tools/pre-execute & post-execute<br/>(Approval + Content Boundary)"]
    Attach["ctx.attachments<br/>(Screenshot / HAR / Trace)"]
    Server["ctx.webServer<br/>HTTP + SSE/WS Proxy (auth: required)"]
  end

  subgraph Runtime["agent-browser 0.45.0 Daemon"]
    Session["--session abs-&lt;hash&gt;<br/>Isolated Chromium Profile"]
    Stream["Loopback WS Stream<br/>(frame, console, tabs, url, input)"]
  end

  Chat -->|gọi tool| Tools
  Skill -.->|dẫn luồng QA| Chat
  Tools --> Policy --> Session
  Tools --> Attach --> Chat
  Tools -->|push reveal & state| Server
  Server <-->|SSE + WS proxy| Sidebar
  Sidebar <-->|frame / input / console| Stream
  Session --- Stream
```

### So sánh 3 phương án tích hợp agent với sidebar

| Tiêu chí | Phương án 1: Slim Plugin Tools (4–5 tool) + Embedded Skill *(Khuyên dùng)* | Phương án 2: Mount `agent-browser mcp --tools core,debug` | Phương án 3: CLI `agent-browser` qua `bash` |
| --- | --- | --- | --- |
| **Đồng bộ với tab sidebar `abs-<hash>`** | **Tuyệt đối.** Cả tool và sidebar dùng chung `identityOf(sessionId, SIDEBAR_CONTENT_ID)`. | **Khó.** MCP server chạy chung tiến trình stdio, phải ép tham số `session` cho từng tool call và không tự đẩy sự kiện reveal tab. | **Dễ lệch.** Agent dễ quên `--session <name>` và mở nhầm session mặc định ngoài sidebar. |
| **Chi phí schema token mỗi turn** | **Thấp (~1.2k–2k token)** cho 4–5 tool cô đọng; có thể gắn `deferLoading: true`. | **Trung bình–Cao** tùy số profile bật (so sánh: Playwright MCP ~13k–14k token schema đầu phiên). | **Gần như bằng 0** (chỉ tốn token khi đọc skill). |
| **Kiểm soát quyền & Prompt Injection** | **Mạnh.** Bọc được `tools/pre-execute` (auto-allow localhost, `ask` với domain ngoài/`eval`) và `post-execute` (content boundary). | **Trung bình.** Phụ thuộc flag/env cố định lúc khởi tạo MCP server. | **Yếu.** Đi lẫn vào quyền `bash` chung, khó phân biệt lệnh test web an toàn với thao tác phá hoại. |
| **Tích hợp UI DSH (`ImageBlock`, `toolview`, takeover)** | **Tự nhiên.** Trả `ImageBlock` qua `ctx.attachments`, có custom card trong chat, khóa Single-Writer Lease khi user click takeover. | Không tích hợp sẵn với `sidebarRight` hay khóa takeover của plugin. | Không tích hợp sẵn với `sidebarRight`, người dùng không biết lúc nào agent đang click. |
| **Tương thích worker `vt-agents`** | Cần thêm tên tool vào allowlist ở `src/app/sessions.ts:267`. | Cũng bị allowlist của `vt-agents` chặn. | Chạy được ngay nếu `bash` thấy được daemon trên host (không bị cô lập container). |

---

## 4. Thiết kế bộ tool cô đọng & Cơ chế tự động chọn browser

### Đề xuất 4 tool cốt lõi + 1 tool phối hợp người dùng

Tất cả chạy qua một hàm nội bộ duy nhất dùng `identityOf(sessionId, SIDEBAR_CONTENT_ID)` để đảm bảo **mọi hành động của agent đều hiện live trên đúng canvas sidebar**:

```ts
// 1. Mở hoặc điều hướng trang; tự động đẩy sự kiện reveal sidebar.
local_browser_open({
  url: string,                     // chấp nhận localhost:3000 (tự thêm http://)
  viewport?: { width: number, height: number },
})

// 2. Đọc cấu trúc tương tác tiết kiệm token (accessibility tree + @eN refs).
local_browser_snapshot({
  interactive?: boolean,           // mặc định true (-i)
  compact?: boolean,               // mặc định true (-c)
  delta?: boolean,                 // dùng --delta để chỉ trả phần thay đổi
  selector?: string,               // giới hạn phạm vi (-s)
  diff?: boolean,                  // chạy diff snapshot với lần trước
})

// 3. Thực thi 1 bước hoặc chuỗi bước (batch) trong một lời gọi.
local_browser_act({
  steps: Array<
    | { op: 'click' | 'dblclick' | 'hover' | 'check' | 'uncheck', target: string }
    | { op: 'fill' | 'type', target: string, text: string }
    | { op: 'select', target: string, values: string[], by?: 'value' | 'label' }
    | { op: 'press', key: string }
    | { op: 'scroll', direction: 'up' | 'down' | 'left' | 'right', px?: number }
    | { op: 'wait', target?: string, text?: string, ms?: number }
    | { op: 'viewport', width: number, height: number }
    | { op: 'back' | 'forward' | 'reload' }
  >
})

// 4. Kiểm chứng lỗi, mạng, hiệu năng hoặc chụp ảnh gửi vision model.
local_browser_inspect({
  kind: 'console' | 'errors' | 'network' | 'text' | 'url' | 'vitals' | 'screenshot' | 'eval',
  selector?: string,
  script?: string,                 // chỉ cho kind === 'eval' (có thể gắn ask policy)
  annotate?: boolean,              // vẽ @eN lên ảnh screenshot cho vision model
  fullPage?: boolean,
})

// 5. (Tùy chọn) Yêu cầu người dùng can thiệp login / 2FA / CAPTCHA trên sidebar.
local_browser_handoff({
  reason: string,                  // hiện banner trên tab Local web để người dùng thao tác
})
```

### Cơ chế để nói "test trang web" là agent tự chọn đúng browser sidebar

1. **Đăng ký embedded skill `local-browser-testing` bằng `ctx.skills.register()`** trong chính plugin `agent-browser-sidebar` (dựa trên tinh thần của skill `dogfood` đi kèm `agent-browser`):
   - Khi người dùng yêu cầu test/verify UI hoặc kiểm tra luồng tương tác trên web app, ưu tiên dùng bộ tool `local_browser_*` thay vì `curl` hay Playwright ẩn để người dùng theo dõi trực tiếp trên sidebar phải.
   - Quy trình chuẩn: `local_browser_open` → `local_browser_snapshot` (lấy `@eN`) → `local_browser_act` (gom chuỗi hợp lý bằng `steps`) → `local_browser_snapshot` với `delta`/`diff` → `local_browser_inspect` (`errors`, `console`, `network`) → báo cáo pass/fail ngắn gọn. Chỉ gọi `screenshot` khi kiểm tra layout/canvas hoặc khi người dùng yêu cầu.
2. **Sửa mô tả (`description`) của tool:** chuyển từ giọng bị động ("returns no page content") sang nêu rõ mục đích sử dụng cho kiểm thử UI và quan sát trực tiếp trên tab `Local web`.
3. **Bọc nội dung trả về bằng ranh giới rõ ràng:** mọi dữ liệu DOM, console, network và WebMCP đều là *untrusted page data* — cần đánh dấu biên dữ liệu ở `tools/post-execute` để giảm nguy cơ prompt injection.

---

## 5. Lộ trình nâng cấp theo 3 tầng

### Tầng 1 — Core Live Testing (Ưu tiên triển khai ngay)
1. Bổ sung `local_browser_snapshot`, `local_browser_act`, và `local_browser_inspect` vào [plugins/agent-browser-sidebar/index.js](file:///home/vif/workspace/dsh-superagent/plugins/agent-browser-sidebar/index.js), nối `screenshot` qua `ctx.attachments` để trả `ImageBlock`.
2. Đăng ký embedded skill `local-browser-testing` qua `ctx.skills.register()` (kiểm tra tùy chọn tương thích nếu deployment tắt `dsh-skill`).
3. Thêm **Single-Writer Lease / Takeover Indicator** ở host và sidebar: khi agent đang chạy chuỗi action, hiện badge *Agent đang điều khiển*; khi người dùng click vào canvas hoặc bấm nút *Take over*, tạm dừng quyền gửi input của agent (tránh xung đột click kép) cho tới khi bàn giao lại.
4. Nối sự kiện `message.type === 'console'` (đã có sẵn trên WebSocket stream của `agent-browser`) vào một ngăn Console/Error thu gọn dưới đáy tab sidebar.

### Tầng 2 — Trải nghiệm & Độ mượt (Polish)
5. Thay polling `GET /agent-browser-sidebar/pending` mỗi 1 giây bằng kênh **SSE hoặc WS điều khiển** để mở tab và cập nhật trạng thái agent tức thì.
6. Đăng ký custom card **`tool.call.toolview`** trong chat cho các lời gọi `local_browser_*`, hiển thị ngắn gọn URL/bước/trạng thái kèm nút *Xem trên Sidebar*.
7. Tận dụng `message.type === 'tabs'` từ WS stream để thêm thanh chuyển multi-tab tối giản ngay trên header sidebar.
8. Bổ sung tùy chọn `diff`, `vitals`, `annotate` và `record` (lưu file `.mp4` qua `ctx.attachments`) cho các báo cáo QA phức tạp.

### Tầng 3 — Bảo mật & Vận hành Production
9. Phân tầng duyệt quyền qua **`tools/pre-execute`**: tự cho phép với `localhost` / `127.0.0.1` / `::1`; chuyển sang `ask` khi truy cập domain ngoài, gọi `eval`, `upload`, hoặc thao tác nhạy cảm (đăng nhập/thanh toán).
10. Bọc content-boundary chống prompt injection ở `tools/post-execute` cho toàn bộ text lấy từ DOM, console, và WebMCP.
11. Quản lý tài nguyên daemon: giới hạn số session Chromium mở đồng thời, idle timeout, tự đóng khi DSH session bị xóa; tách chế độ ephemeral (không `--profile`) khi cần bật `--allowed-domains` cho site ngoài không tin cậy.

---

## 6. Rủi ro, Giới hạn & Câu hỏi chưa quyết

### Rủi ro & giới hạn đã xác minh
- **Prompt injection vào coding agent:** Một coding agent thường có quyền `bash` và đọc/ghi repository. Khi agent đọc nội dung trang web ngoài qua `snapshot`/`console`/`eval`, nội dung độc hại có thể dẫn dụ agent thực thi lệnh nguy hiểm nếu thiếu ranh giới `untrusted data` và approval gate.
- **Xung đột `--allowed-domains` và `--profile`:** `agent-browser 0.45.0` không cho phép dùng đồng thời hai cơ chế này. Muốn giữ login persistent thì phải dựa thêm vào kiểm soát URL tại tầng DSH hoặc egress firewall ở OS/container.
- **Dung lượng lưu trữ không tự thu hồi:** `@deepseek-ai/dsh-attachment` lưu vĩnh viễn mọi ảnh/file đã attach; nếu agent lạm dụng screenshot/HAR/video sẽ gây phình ổ đĩa.
- **Giới hạn stream ảnh JPEG:** Dù nâng cấp UX tốt tới đâu, canvas stream vẫn không hỗ trợ bôi đen copy text native, screen reader đọc trang đích, hay bộ gõ IME tiếng Việt hoàn chỉnh (dán qua clipboard vẫn hoạt động).

### Câu hỏi chưa quyết cần chốt trước khi triển khai
1. **Phạm vi web mục tiêu:** Bạn chủ yếu muốn agent test **app `localhost`/staging nội bộ**, hay cần duyệt và test cả **website công khai bên ngoài** (quyết định mức độ chặt của `tools/pre-execute` và chế độ `--allowed-domains`)?
2. **Phạm vi agent sử dụng:** Có cần các **worker session của `vt-agents`** cũng gọi được bộ tool `local_browser_*` không (phải cập nhật allowlist ở [src/app/sessions.ts](file:///home/vif/workspace/dsh-superagent/src/app/sessions.ts#L267)), hay chỉ cần dùng trong phiên chat DSH Web trực tiếp?
3. **Bước tiếp theo:** Bạn có muốn triển khai luôn **Tầng 1** (3 tool test mới + embedded skill + takeover indicator + console drawer) vào `plugins/agent-browser-sidebar` không?

---

## 7. Nguồn tham khảo

### Nguồn nội bộ đã đọc trực tiếp
- `plugins/agent-browser-sidebar/index.js`, `src/client/index.jsx`, `README.md` (plugin hiện tại)
- `src/app/sessions.ts` (dòng 267 — allowlist tool của worker `vt-agents`)
- `node_modules/@deepseek-ai/dsh-tools/README.md`, `src/contracts.ts`, `src/schema.ts`, `src/index.ts`
- `node_modules/@deepseek-ai/dsh-system-prompt/README.md`
- `node_modules/@deepseek-ai/dsh-skill/README.md`
- `node_modules/@deepseek-ai/dsh-attachment/README.md`
- `node_modules/@deepseek-ai/dsh-host-webserver/README.md`
- `node_modules/@deepseek-ai/dsh-session/README.md`
- `node_modules/@deepseek-ai/dsh-permission-presets/README.md`
- `node_modules/@deepseek-ai/dsh-client-ui-slots/README.md`
- `agent-browser 0.45.0` CLI (`--help`, `skills list`, `skills get core`, `--ref commands`, `--ref streaming`, `--ref trust-boundaries`)
- Báo cáo nội bộ trước đó: [261218-1600-research-agent-browser-in-dsh-web-market.md](261218-1600-research-agent-browser-in-dsh-web-market.md), [261218-1715-research-dsh-plugin-org-browser.md](261218-1715-research-dsh-plugin-org-browser.md)

### Nguồn bên ngoài đã đối chiếu
- `vercel-labs/agent-browser` (GitHub & tài liệu chính thức): https://github.com/vercel-labs/agent-browser và https://agent-browser.dev/
- Phân tích hiệu suất token `agent-browser` (CLI) vs Playwright MCP (`@playwright/mcp`):
  - https://test-lab.ai/
  - https://dev.to/
  - https://www.reddit.com/
- Hệ sinh thái DeepSeek Harness & `dsh-ego-browser`:
  - https://github.com/omdsh-dev/dsh-ego-browser
  - https://dsh-plugin.org/
