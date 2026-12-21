# Tích hợp built-in browser dựa trên agent-browser vào DSH Web — đánh giá và thị trường

- **Thời điểm:** 2026-12-18 16:00 (Asia/Bangkok)
- **Phạm vi:** DSH `0.3.0-rc.3` (Web profile `superagent`/`web`), `agent-browser 0.45.0` (Vercel Labs, Apache-2.0), thị trường sản phẩm agent browser/live view hiện có.
- **Câu hỏi:** có nên build-in một phần browser vào DSH Web dựa trên agent-browser không, và đã có sản phẩm tương tự chưa?

## Kết luận

**Nên làm, nhưng làm dưới dạng adapter/plugin live-view bám vào `agent-browser`, không tự viết browser engine hay streaming stack; và không thay thế tab Browser iframe hiện có.**

Lý do ngắn gọn:

1. `agent-browser` đã có đúng những mảnh cần thiết: CLI điều khiển Chrome qua CDP, accessibility snapshot cho agent, MCP server stdio, streaming WebSocket (frame JPEG + mouse/keyboard/touch), dashboard quan sát, session/auth vault/domain allowlist.
2. DSH Web đã có khung để gắn UI: plugin client + tab type trong right Sidebar, `ctx.sidebarRight.openTab`, slot system; host `dsh-host-webserver` hỗ trợ đăng ký HTTP route và WebSocket upgrade route có kiểm tra auth/Peer. Về mặt kiến trúc, một tab live-view + WS proxy nằm gọn trong chuẩn plugin hiện tại.
3. Khoảng trống thực sự của DSH không phải browser engine mà là **tích hợp session/chat/sidebar/quyền**: agent và người dùng cùng nhìn/cùng thao tác một browser sống cạnh conversation, có thể can thiệp khi agent gặp login/CAPTCHA, và giới hạn theo session DSH.
4. Thị trường đã rất đông sản phẩm tương tự ở cả lớp sản phẩm lẫn hạ tầng. Điểm khác biệt duy nhất hợp lý cho DSH là tích hợp sâu với DSH, không phải làm lại hạ tầng remote browser.

## Điểm mạnh nếu dựa trên agent-browser

- **Stream có sẵn:** `agent-browser stream enable [--port]` mở WebSocket server cục bộ, gửi `frame` (JPEG base64 + metadata), `status`, `tabs`, `url`, `console`; nhận `input_mouse`, `input_keyboard`, `input_touch`, `config` (maxFps, pacing), `ack`. Đúng mô hình "pair browsing": người xem và agent cùng thao tác một phiên.
- **Agent dùng cùng browser:** agent gọi CLI `agent-browser --session <name> ...` hoặc mount MCP `agent-browser mcp` vào DSH MCP client; UI chỉ cần xem cùng session/daemon. Không cần đồng bộ hai browser khác nhau.
- **Vượt giới hạn iframe:** chạy Chromium thật nên không bị `X-Frame-Options`/CSP `frame-ancestors`, mixed-content, download/top-navigation, và có thể đăng nhập, upload, in PDF, ghi video, xem network/console.
- **Tận dụng được nhiều thứ agent-browser đã làm:** snapshot `@eN`, semantic locator, wait, tab/frame/dialog, cookies/storage/auth, network route/HAR, state save/load, record, trace, `confirm/deny`, `--allowed-domains`.
- **Chi phí thấp cho MVP:** host plugin spawn/quản lý session; client tab nhận frame render lên canvas/img, gửi input ngược; toolbar đơn giản (URL, back/forward/reload, view-only/interactive).

## Điểm yếu, chi phí và rủi ro

**UX của stream kém hơn browser thật:**

- Frame là ảnh JPEG, không phải DOM: mất text selection/copy native, find-in-page, zoom, screen reader/accessibility, native context menu, hover status, IME tiếng Việt/tiếng Trung phức tạp, clipboard upload/download, kéo-thả file.
- Phải tự map tọa độ theo kích thước panel, tự xử lý focus, scroll, phím tắt, popup/tab, xử lý mất kết nối và reconnect.
- Băng thông/CPU: đo của agent-browser ~54 KB/frame ở 1280×720 quality 80 (busy page), ~9 KB/frame ở 640×360 quality 20; cần cap FPS và ack pacing cho sidebar hẹp. Server chỉ giữ frame mới nhất/client; không có audio.
- Stream chỉ bind `127.0.0.1`; browser client bị kiểm tra `Origin`/`Host` cùng authority. Muốn đi qua `https://agents.henmio.com` phải có WS reverse proxy giữ nguyên `Host` và xác thực bằng auth DSH. Dashboard agent-browser cũng có luật same-origin tương tự.

**Bảo mật và an toàn:**

- Đây là Chromium thật chạy trên host, có quyền truy cập mạng/host filesystem theo quyền tiến trình DSH. Khác với iframe sandbox, agent có thể truy cập loopback/internal network (SSRF), tải file, dùng cookie thật nếu dùng chung profile. Phải dùng profile/session tách biệt, không attach vào Chrome hằng ngày của người dùng; cân nhắc egress/allowlist.
- Cần phân quyền rõ giữa **view-only** và **interactive** (takeover). Token xem session phải ngắn hạn, gắn user/session, không log/analytics.
- Prompt injection từ trang web vẫn có thể khiến agent làm việc xấu; cần approval cho action nhạy cảm (mua hàng, gửi form, đăng nhập, thanh toán) và cảnh báo không dùng cho tài khoản tài chính/y tế.
- Chạy nhiều session = nhiều Chromium/daemon; cần lifecycle cleanup (idle timeout mặc định 1 giờ), giới hạn RAM/CPU, tránh rò rỉ process.

**Tương thích DSH:**

- `agent-browser` cần Chrome for Testing + deps trên Linux host (đã cài sẵn trong môi trường này: binary `/home/vif/.npm-global/bin/agent-browser`, v0.45.0).
- Nếu agent DSH chạy trong vt-agents worker session, tool MCP có thể bị allow-list của vt-agents chặn (đã gặp với TaskManager); agent gọi được CLI qua `bash` nếu allow-list cho phép, còn MCP hiện không tự hiện trong session. Cần quyết định rõ tool exposure.
- Nếu làm tab trong right Sidebar, cần tuân thủ vòng đời plugin Cordis và auth của webserver; không nên mở port stream ra ngoài.

## Kiến trúc đề xuất (MVP tối giản)

1. **Không đụng browser engine.** Dùng `agent-browser --session <id> ...` + `agent-browser stream enable`.
2. **Host plugin DSH:** quản lý mapping DSH session ↔ agent-browser session; lấy port/status; đăng ký route WebSocket dưới origin DSH (dùng `registerUpgrade`, auth `required` của `dsh-host-webserver`), proxy tới `ws://127.0.0.1:<port>` và preserve Host/Origin; dọn session khi DSH session kết thúc.
3. **Client plugin DSH:** thêm tab type `agent-browser` vào `ctx.sidebarRightTabs`; render frame lên canvas, gửi mouse/keyboard/touch; toolbar URL/back/forward/reload, chuyển view-only ↔ interactive, nút "take over"/"hand back".
4. **Agent integration:** cho agent gọi agent-browser CLI trong cùng session name (hoặc mount MCP `agent-browser mcp`), không tự viết thêm browser tool trùng lặp.
5. **An toàn tối thiểu trước khi dùng thật:** tách profile Chrome, bật `--allowed-domains` nếu phù hợp, không dùng cookie cá nhân ngoài nhu cầu, log action, xác thực WS bằng session DSH, rate limit frame.

**Việc nên làm trước khi viết code:** thử `agent-browser dashboard start` (port 4848) và stream trực tiếp trên máy để đánh giá UI/độ trễ; nếu chỉ bản thân dùng và chấp nhận mở dashboard qua tunnel/reverse proxy thì có thể chưa cần plugin UI vội. Nếu cần trải nghiệm nằm trong Sidebar của DSH thì mới làm plugin.

**Phương án rẻ hơn nếu chấp nhận cloud:** dùng remote browser có embed URL sẵn (Browserbase/Steel/Browserless/Browser Use/Hyperbrowser/Anchor) và mở live view URL đó trong tab Browser iframe hiện có; gần như không cần code DSH nhưng tốn phí và dữ liệu phiên qua bên thứ ba.

## Thị trường: ai đã làm sản phẩm tương tự?

### 1) Sản phẩm AI có browser nhúng cạnh chat (gần ý tưởng nhất)

- **Claude Cowork built-in browser (Anthropic, 8/2026):** browser nằm ngay side panel cạnh task trong Claude Desktop; Claude mở trang, đọc, click, gõ, điền form; người dùng xem và can thiệp; dùng session/login riêng, có tùy chọn import cookie từ browser khác; chạy được từ Cowork web/mobile khi desktop online. Đây gần như chính xác mô hình "built-in browser dựa trên agent browser".
- **Claude Code desktop Browser pane:** pane browser trong Claude Desktop để preview app localhost, agent tự verify thay đổi, mở site ngoài; có bật/tắt "Let Claude use the built-in browser".
- **Manus Cloud Browser / Browser Operator:** cloud browser cho agent thao tác web, có operator extension dùng session thật của người dùng.
- **ChatGPT Atlas (OpenAI)** và **Perplexity Comet**: hướng ngược lại — browser AI-native với agent mode/sidebar AI; không phải nhúng browser vào app chat, nhưng cùng nhu cầu "agent điều khiển web có người quan sát".
- **Claude in Chrome / browser extension agents (WebBrain, Nanobrowser, BrowserOS...)**: dùng browser của người dùng qua extension thay vì browser riêng.

### 2) Hạ tầng remote browser có live view nhúng được (đã thành ngành)

- **Browserbase:** Session Live View, nhúng bằng `<iframe>` live view URL, read-only hoặc interactive, hỗ trợ human-in-the-loop.
- **Steel:** embed live browser bằng `debugUrl` trong iframe, interactive/view-only; headful stream dùng WebRTC (theo docs/repo), có recording.
- **Browserless:** Live URLs là HTTPS page nhúng iframe, view-only hoặc interactive, server-side `interactable` cố định theo link.
- **Browser Use:** mỗi cloud browser trả `liveUrl` để mở/nhúng iframe, read-only hoặc human takeover, recording mp4.
- **Hyperbrowser / Anchor Browser / Cloudflare Browser Run:** đều có Live View/Live UI nhúng.
- **AWS Bedrock AgentCore Browser Live View:** component React `BrowserLiveView`, stream video DCV qua WebSocket bằng presigned URL; stream đi trực tiếp từ AWS tới browser người dùng; agent điều khiển cùng session qua Playwright/CDP.
- **Hyperbeam:** API nhúng "virtual computer/browser" bằng iframe + đồng bộ audio/video, multi-user control; phù hợp co-browsing nhưng hướng hạ tầng chứ không phải agent tool.

### 3) Thư viện/CLI/mã nguồn mở cho agent browser

- **agent-browser (Vercel Labs, Apache-2.0)** — đúng cái đang cài: CLI + MCP + WebSocket stream + dashboard.
- **browser-use, Playwright MCP, Stagehand, Chrome DevTools MCP, browser-use live view** — lớp điều khiển agent hoặc live viewer; nhiều sản phẩm trong nhóm 2 là hạ tầng chạy phía sau các thư viện này.
- **Kasm/noVNC/WebRTC/DCV** — công nghệ stream desktop/browser phổ biến mà các sản phẩm trên đóng gói lại.

### Nhận định cạnh tranh

- Không có sản phẩm nào công khai làm "live agent browser trong right Sidebar của DSH"; nhưng mọi thành phần (browser riêng cho agent, side panel, live view, takeover, recording) đã được Anthropic, OpenAI, Manus, Browserbase, Steel, Browserless, Browser Use, AWS và Hyperbeam làm và chuẩn hóa.
- Cạnh tranh về UI/stream sẽ khó thắng và tốn công; lợi thế nằm ở **tích hợp với DSH**: chat/session/workspace/permission/plugin ecosystem, chạy local/self-host, đồng bộ với agent DSH và vt-agents.
- Vì vậy chiến lược đúng là **mỏng, composable, dùng agent-browser**: một tab live-view + WS proxy + session mapping, giữ nguyên tab iframe cho nhu cầu xem nhanh; tránh xây dashboard/stream engine riêng hay hứa "browser đầy đủ như Chrome".

## Việc chưa quyết / câu hỏi mở

- Bạn muốn agent DSH dùng browser này cho công việc thật (đăng nhập, form, mua hàng?) hay chỉ để người dùng xem/kiểm chứng agent? Mức độ quyết định kiến trúc bảo mật.
- Chấp nhận UX stream ảnh (không copy text/accessibility) hay cần browser thật trong DSH Desktop/Electron `<webview>` (đã có sẵn cho desktop)?
- Có chấp nhận phụ thuộc binary Chrome/agent-browser trên host DSH Web không, và ai được quyền mở interactive takeover?
- Nếu cần agent dùng browser qua MCP trong session DSH, xử lý allow-list của vt-agents thế nào?

## Nguồn

- Local: `agent-browser skills get core --ref streaming` và `--ref commands`; `/home/vif/.npm-global/lib/node_modules/agent-browser/README.md` (v0.45.0, Apache-2.0); `agent-browser.dev/streaming`, `agent-browser.dev/dashboard`.
- DSH local docs/source: `node_modules/@deepseek-ai/dsh-host-webserver/README.md`, `docs/subsystems/sidebar-right.md`, `docs/subsystems/slots.md`, `node_modules/@deepseek-ai/dsh-client-ui-sidebar-browser/README.md`, `node_modules/@deepseek-ai/dsh-mcp-client/README.md`.
- Anthropic:
  - https://claude.com/changelog/cowork-built-in-browser
  - https://claude.com/docs/cowork/built-in-browser
  - https://support.claude.com/en/articles/16607400-use-the-built-in-browser-in-claude-cowork
  - https://code.claude.com/docs/en/desktop (Browser pane)
- OpenAI Atlas: https://openai.com/index/introducing-chatgpt-atlas/
- Manus: https://manus.im/docs/features/cloud-browser ; https://manus.im/features/manus-browser-operator
- Browserbase: https://docs.browserbase.com/platform/browser/observability/session-live-view
- Steel: https://steel.dev/docs/observability/embed-a-live-browser
- Browserless: https://docs.browserless.io/baas/monitor-sessions/embedding-live-url
- Browser Use: https://browser-use.com/live-view ; https://docs.browser-use.com/cloud/browser/live-preview
- Hyperbrowser: https://www.hyperbrowser.ai/docs/sessions/live-view
- Anchor Browser: https://docs.anchorbrowser.io/advanced/browser-live-view
- AWS Bedrock AgentCore Live View: https://aws.amazon.com/blogs/machine-learning/embed-a-live-ai-browser-agent-in-your-react-app-with-amazon-bedrock-agentcore/
- Hyperbeam: https://docs.hyperbeam.com/home/introduction
- agent-browser upstream: https://github.com/vercel-labs/agent-browser
