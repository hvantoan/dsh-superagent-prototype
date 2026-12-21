# Nghiên cứu built-in browser cho DSH Web

- **Thời điểm:** 2026-12-18 15:40 (Asia/Bangkok)
- **Phạm vi:** DSH `0.3.0-rc.3`, web GUI (`@deepseek-ai/dsh-web-app`), deployment `agents.henmio.com` (profile `superagent`, port 3082) và profile `web` (port 3080).
- **Câu hỏi:** làm thế nào để có built-in browser trong DSH Web?

## Kết luận

DSH **đã có sẵn** built-in browser: package `@deepseek-ai/dsh-client-ui-sidebar-browser`, được đóng gói trong bundle `@deepseek-ai/dsh-web-app`. Nó đang **bị tắt mặc định trên mọi profile Web** và chỉ bật sẵn trên Desktop. Vì vậy không cần viết code mới: chỉ cần bật plugin này trong patch của profile.

Kiểm chứng trên máy:

- `dsh --version` → `0.3.0-rc.3`.
- `dsh --profile superagent --dump-config` cho thấy entry:
  ```yaml
  - id: ui-sidebar-browser
    name: '@deepseek-ai/dsh-client-ui-sidebar-browser'
    disabled: !!js ctx.get('profileContext')?.name !== 'desktop'
  ```
  nên với profile `superagent` (và `web`) nó đang disabled.
- Thêm overlay tạm `- id: ui-sidebar-browser` / `disabled: false` và chạy lại `dsh --profile superagent --patch ... --dump-config` cho kết quả `disabled: false`. Đã xác nhận cách override theo `id` hoạt động.

## Cách bật trên DSH Web

Thêm vào `$DSH_HOME/profiles/<profile>/cordis.patch.yml` (ở deployment này là `/home/vif/.dsh/profiles/superagent/cordis.patch.yml` nếu dùng `agents.henmio.com`, và `/home/vif/.dsh/profiles/web/cordis.patch.yml` nếu dùng profile `web` port 3080):

```yaml
- id: ui-sidebar-browser
  disabled: false
```

Sau đó **restart tiến trình DSH Web** của profile đó. Không cần cài thêm package vì `dsh-web-app` đã phụ thuộc và đóng gói sẵn plugin.

Cách dùng sau khi bật:

- Right Sidebar → guide **Browser** → nhập URL HTTP(S), kể cả loopback.
- **Settings → General → Open chat links in**: chọn *In-App Sidebar* để link HTTP(S) trong Chat mở bằng Browser tab; khi plugin chưa đăng ký, lựa chọn này không hiện và link mở bằng browser ngoài.
- Phím tắt `browser.new` (Web macOS/Windows: `Ctrl/Cmd+Alt+T`; Linux Web không bind mặc định) mở tab Browser mới.
- Tab Browser là tab nhiều instance (`multiple: true`, kiểu `browser`) trong dock; plugin khác có thể gọi `ctx.sidebarRight.openTab('browser', { params: { url } })`.

## Cách plugin hoạt động

### Kiến trúc tổng thể

- Là một **Cordis client plugin**: `src/index.ts` chỉ là host companion rỗng; code UI nằm ở `src/client/index.ts`, khai báo `dsh.client` (`platform: web`, inject `sidebar-right`, `ui-session`, `api-workspace-controller`) trong `package.json` để `dsh-client-modules` load bundle client qua `/plugins/...`.
- Đăng ký tab type `browser` qua `ctx.sidebarRightTabs.register(...)` và body/title qua hai keyed slot `sidebar.right.pane.tab`, `sidebar.right.pane.tab.title` (key là id package). Đây là pattern chuẩn để viết một tab sidebar mới.
- `BrowserController` và `BrowserFrame` tách logic điều hướng khỏi carrier; `BrowserPresentation` lo việc gắn DOM. Hai carrier:
  - **Web:** `IframeImpl` + `IframePresentation` dùng `<iframe>`.
  - **Desktop:** `ElectronWebViewImpl` dùng Electron `<webview>`, có history native, giữ trang khi đổi tab (`keepMounted`), main process cấp guest lease và kiểm soát quyền.

### Carrier Web (iframe)

- Sandbox mặc định:
  `sandbox="allow-scripts allow-forms allow-same-origin allow-popups allow-popups-to-escape-sandbox"`.
  Không có `allow-top-navigation` và không có download trong sandbox mặc định.
- URL policy (`url.ts`): chỉ nhận `http:`/`https:`; thêm `https://` nếu thiếu scheme; từ chối `file:`, `data:`, `blob:`, scheme lạ, URL có username/password, và chính origin của DSH Web; không proxy hay probe trang từ xa. Local file thuộc về Document Preview.
- Toolbar có Back/Forward/Reload/Go/Open in system browser và nút tắt sandbox tạm thời (không lưu, có cảnh báo màu hổ phách).
- History do ứng dụng tự quản lý vì iframe cross-origin không đọc được URL hiện tại. Khi iframe tự điều hướng sang URL không đọc được, trạng thái chuyển sang `unknown`: Back/Forward/Open external bị disable, Reload quay về URL ứng dụng biết cuối cùng. Thay đổi bằng History API hoặc fragment không tạo load nên không thấy được.
- Saved title/URL nằm trong layout của Sidebar để restore sau reload; đóng tab thì mất checkpoint.

## Giới hạn và rủi ro cần biết

- **Nhiều site từ chối nhúng iframe**: `X-Frame-Options` hoặc CSP `frame-ancestors` chặn hiển thị; DSH không bypass. Iframe còn bị chặn mixed content nếu DSH Web chạy HTTPS mà target là HTTP (kể cả một số URL loopback), và private-network policy của browser vẫn áp dụng.
- **Giới hạn tương tác**: sandbox mặc định không cho download, top navigation, modal dialogs, input lock; popup escape sandbox vẫn giữ opener và có thể điều hướng top-level application.
- **Bỏ sandbox là đánh đổi bảo mật**: trang không sandbox có thể điều hướng top-level app khi có browser activation, dùng download/modal/input lock; cookie của origin không được cô lập riêng theo tab, và trang có thể tự chọn URL kế tiếp. Chỉ tắt sandbox cho site tin cậy.
- **Không cô lập cookie theo tab**: mỗi tab dùng chung cookie jar của origin theo browser profile; cross-origin không đọc được DOM/storage/API của DSH, nhưng site đã đăng nhập vẫn dùng cookie của chính nó.
- **Lỗi iframe bị che**: DNS, TLS, mixed-content, CSP, X-Frame-Options thường chỉ phát `load` hoặc không có event hữu ích; thông báo lỗi tải chỉ là best-effort.
- **Model không dùng được tab này**: `Model Experience: None` — browser tab là UI cho người dùng, không đăng ký tool/prompt/Session event. Agent không thể đọc trang, click hay scrape qua tab Browser này. Nếu cần agent điều khiển browser, phải làm lớp khác (xem dưới).

## Nếu cần hơn thế (build/custom)

1. **Chỉ cần người dùng xem cạnh chat:** dùng plugin có sẵn ở trên; rẻ nhất, không code.
2. **Cần tab browser riêng/custom UI:** viết plugin client theo pattern của `ui-sidebar-browser` (`sidebarRightTabs.register` + slot `sidebar.right.pane.tab`), đóng gói bundle `dsh.bundle` hoặc đặt overlay trong profile. Vẫn bị giới hạn same-origin của iframe nếu muốn đọc/nội suy nội dung trang.
3. **Cần vượt X-Frame-Options/CSP, download, DevTools, hoặc agent điều khiển trang:** chạy browser thật ở backend (Chromium headless + Playwright/CDP) rồi stream hình ảnh/input về DSH Web qua viewer kiểu noVNC hoặc WebRTC, hoặc dùng dịch vụ remote browser (Browserbase/Browserless...). Cách này tốn hạ tầng, cần xác thực chặt cho CDP endpoint và cô lập profile; đây là dự án lớn hơn nhiều so với bật plugin có sẵn.
4. **Agent tự đọc/điều khiển web:** DSH Computer Use hiện chỉ hỗ trợ macOS/Windows và điều khiển app desktop (kể cả browser desktop), không hoạt động trên Linux host và không phải browser nhúng trong DSH Web. Có thể dùng browser automation tool qua MCP/CLI (ví dụ Playwright MCP, `agent-browser`, Chrome DevTools MCP), tách khỏi plugin tab Browser.

## Nguồn

- Local docs & source (DSH `0.3.0-rc.3`):
  - `node_modules/@deepseek-ai/dsh-client-ui-sidebar-browser/README.md`
  - `node_modules/@deepseek-ai/dsh-client-ui-sidebar-browser/src/client/index.ts`, `definition.tsx`, `browser/url.ts`, `browser/IframeImpl.ts`, `view/IframePresentation.ts`
  - `node_modules/@deepseek-ai/dsh-web-app/cordis.patch.yml` (dòng 372–375)
  - `docs/subsystems/sidebar-right.md`, `docs/subsystems/slots.md`, `docs/subsystems/client-modules.md`
  - `node_modules/@deepseek-ai/dsh-client-ui-chat/README.md` (link preference)
  - `docs/subsystems/computer-use.md`, `docs/user/guide/computer-use.md`
- External:
  - MDN, X-Frame-Options: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Frame-Options
  - Playwright remote browser / CDP: https://remote-browser.dev/blog/playwright-remote-browsers
  - Ví dụ pattern Playwright MCP + noVNC: https://github.com/xtr-dev/mcp-playwright-novnc

## Câu hỏi còn mở

- Có muốn bật plugin này cho profile `superagent` (agents.henmio.com) hay chỉ `web` (port 3080) không? Việc bật cần restart tiến trình DSH Web nên sẽ làm gián đoạn giao diện đang chạy một lúc.
- Nhu cầu chính là để người dùng xem trang cạnh chat, hay để agent tự đọc/điều khiển trang? Nếu là agent thì cần chọn hướng tool/MCP hoặc remote browser thay vì tab iframe.
