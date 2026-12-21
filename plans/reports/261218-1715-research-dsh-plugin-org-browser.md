# Research dsh-plugin.org — plugin browser/agent-browser cho DSH

- **Thời điểm:** 2026-12-18 17:15 (Asia/Bangkok)
- **Phạm vi:** marketplace cộng đồng `https://dsh-plugin.org/` (DSH Plugin Hub), snapshot dữ liệu 29.727 plugin ngày 2026-12-17; đối chiếu GitHub API và README cho các plugin liên quan trình duyệt/agent-browser; deployment hiện tại: DSH `0.3.0-rc.3`, Node `v24.22.2`, profile `superagent`.
- **Mục tiêu:** trả lời câu hỏi "đã ai làm plugin built-in agent browser cho DSH chưa?" dựa trên dữ liệu thực của marketplace.

## Kết luận ngắn

Có — và không chỉ một vài plugin thử nghiệm. `dsh-plugin.org` hiện index **1.131 plugin khớp từ khóa "browser"**, trong đó **13 plugin nhắc trực tiếp `agent-browser`**, **111 plugin nhắc Playwright**, và hàng chục plugin đúng mô hình "agent điều khiển browser thật + hiển thị live trong sidebar + người dùng takeover" (như Claude Cowork). Điều này xác nhận đánh giá trước: **ý tưởng không mới, DSH đã có nhiều giải pháp trưởng thành; không nên tự xây từ đầu.**

Nếu cần chọn nhanh cho DSH Web:

1. **`omdsh-dev/dsh-ego-browser`** (643★, GPL-3.0, cập nhật 12-15, verified tới DSH 0.3.0-rc.2) — plugin trưởng thành nhất cùng hướng: browser Chromium thật, 35–38 tool `ego_*`, live sidebar, click/type/scroll takeover, cài đặt bundle runtime, `engines.dsh` không chặn trên. Lưu ý license GPL-3.0.
2. **`wqty123/dsh-browser` / npm `dsh-builtin-browser`** (226★, MIT, cập nhật 12-16, v1.3.0) — tên gọi đúng "dsh-builtin-browser", sidebar-first, shared browser; nhưng trên **Web không expose CDP** (chỉ Desktop sidebar hoặc local Chrome/Edge carrier có CDP), README ghi hỗ trợ tới 0.3.0-rc.2, badge DSH `>=0.2.2-rc.3 <0.3.0`, npm `engines.node` đòi `^24.22.3` trong khi host đang `v24.22.2` → cần kiểm tra kỹ tương thích.
3. **`shantanugoel/dsh-agent-browser`** (npm `dsh-agent-browser`, 1★, MIT, v0.2.7) — đúng cái đang hỏi: xây trực tiếp trên `agent-browser`, snapshot+ref, batch actions, live viewport panel (chip/float/sidebar), human takeover. Rất ít người dùng (1★, pushed 11-14), `engines.dsh: ^0.2.2-rc.1`, `node >=24.9.0` → thử nghiệm, chưa nên tin cậy cho production.
4. **`drscrewdriver/dsh-browser-cdp`** (79–84★, MIT, cập nhật 12-16, v?) — CDP browser cho nhiều engine (ego-lite, Tabbit, Chrome, Edge, Brave, Lightpanda), live view, takeover, tiết kiệm schema token (chỉ `bcdp_help` thường trú, 34 tool mở theo batch). DSH hỗ trợ `>=0.1.0-rc.2 <0.4.0-0` (phù hợp 0.3.0-rc.3).
5. **`Aphlita/dsh-agent-browser`** (0★, Apache-2.0, 11-19) — "Agent và người dùng dùng chung browser session: right pane live + structured snapshot + single-writer lease" — đúng concept nhất nhưng chưa có người dùng.

## Về `dsh-plugin.org`

- Là marketplace **cộng đồng, unofficial** (không liên kết DeepSeek AI), mã nguồn mở tại `github.com/dshplugin/dsh-plugin-hub`, MIT.
- Tự nhận: **29.727 plugin** (tất cả đang đánh dấu reviewed), 11 ngành: UI 4604, Sessions 2393, Memory 953, Tools 9846, Agents 1667, Workflow 886, Integrations 1904, Models 2948, Dev 2400, Knowledge 1200, Fun 926. Mỗi repo có metadata: stars, forks, license, ngôn ngữ, version, ngày push, install command, install reason, DSH compatibility ("verified").
- Bên cạnh web còn có plugin **DSH Plugin Hub** (`dshplugin/dsh-plugin-hub`, npm `dsh-plugin`, 606★, MIT, v2.4.5) nhúng marketplace vào **Settings → Plugin Market** và cài một click. Profile `superagent` hiện đã có dependency `dsh-plugin` nhưng chưa thấy dòng `dsh-plugin` trong profile `bundles`/patch; muốn dùng trong app cần enable/install đúng bundle.
- Dữ liệu tìm kiếm là static shards `/directory/en/<category>-<n>-<hash>.json`; web search box lọc client-side trên 29.727 item.
- Cảnh báo tin cậy: con số 29.727 và "human-reviewed" không đồng nghĩa an toàn; nhiều plugin 0★, repo nhỏ, trùng tên (nhiều `dsh-browser` khác nhau!). Luôn đọc README, license, ngày cập nhật, `engines.dsh`/peer deps, và test trong profile riêng.

## Nhóm 1 — Plugin DSH chính thức/trưởng thành có browser + live view + takeover

| Plugin | ★ / Fork | License | Cập nhật | Tóm tắt |
|---|---|---|---|---|
| `omdsh-dev/dsh-ego-browser` | 643 / 71 | GPL-3.0 | 12-15 (v0.17.3) | Đưa ego-lite Chromium vào DSH: 35–38 tool `ego_*` (snapshot text, click theo semantic target, form, screenshot, CDP, download, captcha), live sidebar, takeover click/type/scroll, pop-out window; bundle runtime, tự dò Chrome/Edge/Brave, headless/docker/root fallback; login persistence + `ego_login_import` từ Chrome qua extension bridge; verify DSH 0.3.0-rc.2 trên desktop, engines `>=0.1.2-rc.1` không chặn trên. |
| `wqty123/dsh-browser` (`dsh-builtin-browser`) | 226→230 / 21 | MIT | 12-17 (v1.3.0) | Browser cạnh chat, agent và người dùng xem cùng live page, tabs scoped theo task, web references, vault mật khẩu OS keychain + TOTP. Carrier: DSH desktop sidebar (cần thin host patch), local Chrome/Edge (CDP), standalone Electron; **DSH Web chỉ là browser iframe tĩnh, không CDP**. Có nhiều tool `dsh_browser_*` + `web_fetch`. |
| `drscrewdriver/dsh-browser-cdp` | 84 / 11 | MIT | 12-16 | Điều khiển Chrome/Edge/Brave/ego-lite/Tabbit/Lightpanda qua CDP; cửa sổ live xem/click/scroll/IME; tool `bcdp_*` mở theo batch để giảm token; human verification alerts; hỗ trợ DSH tới 0.4.0. |
| `guo6x/dsh-pilot` | 24 / 3 | MIT | 12-04 (v0.7.4) | Browser thật qua CDP với Node ≥22, zero runtime deps, mỗi session một browser, numbered element list + ref, live "cockpit" panel (screenshot, URL bar, action log, session switcher), human takeover. Cài `github:guo6x/dsh-pilot`. |
| `CJYLZS/dsh-browser` | 8 / 1 | MIT | 12-14 | Mỗi conversation một Chrome/Edge process với profile + CDP port riêng; sidebar mirror từng page, cả agent và người dùng đều thao tác; `browser_snapshot`, ref-driven click, evaluate; có skill hướng dẫn agent dừng và handover khi gặp login/CAPTCHA/payment; bật được ở cả Web và Desktop. |
| `RestRegular/dsh-visual-browser` (`@restregular/dsh-visual-browser`) | 3 / 2 | MIT | 12-08 (v0.17.0) | Tab Visual Browser trong sidebar dưới mục Browser có sẵn; CDP `Page.startScreencast` JPEG stream + canvas, pointer/wheel/key gửi CDP input, console panel, animated action overlay, cookie profile riêng; yêu cầu Chrome/Edge/Chromium + Node ≥22, không cần runtime deps. |
| `hesitate-p/dsh-sidebar-browser-agent` | 7 / 1 | MIT | 12-15 | Cho agent điều khiển chính right-sidebar browser native của DSH (đọc, click, type, scroll, screenshot, eval) — chỉ hoạt động trên Electron webview/DSH Desktop. |
| `noext/dsh-browser` | 1 / 0 | MIT | 11-12 | Chromium thật nhúng trong right sidebar, agent điều khiển, người dùng takeover để đăng nhập. |
| `restregular/dsh-visual-browser` (trên) | | | | |
| `tabbit-browser/dsh-tabbit` | 139 / 14 | MIT | 12-09 | Điều khiển Tabbit Browser qua `tabbit-cli` (browser thương mại, không phải browser nhúng). |

Ghi chú: các plugin "built-in sidebar browser control" như `hermes-ai-2026/dsh-browser-agent`, `clusterstar1229/dsh-sidebar-control`, `asakuraaoi/dsh-sidebrowser`, `regrevia/dsh-inner-browser-use`, `dax233/dsh-sidebar-browser-control`, `damijun/dsh-browser-automation` chỉ điều khiển tab Browser sidebar có sẵn của DSH (Electron Desktop), không chạy được trên Web profile — không dùng được cho deployment `agents.henmio.com` (Web) hiện tại.

## Nhóm 2 — Plugin xây trên `agent-browser` (đúng câu hỏi)

| Plugin | ★ | License | Cập nhật | Ghi chú |
|---|---|---|---|---|
| `shantanugoel/dsh-agent-browser` | 1 | MIT | 11-14 (npm 0.2.7) | Native tools dựa trực tiếp trên `agent-browser`: snapshot+ref, batch action, live viewport panel (chip/float/sidebar), multi-session tab, human takeover. `engines.dsh: ^0.2.2-rc.1`, node `>=24.9.0`. Là repo duy nhất có panel sống dựa trên agent-browser. |
| `j62268781-alt/dsh-agent-browser` | 2 | MIT | 10-27 | Tool surface hẹp quanh `agent-browser` CLI (Rust+CDP), DOM candidate extraction, settings UI, vòng lặp quyết định có giới hạn; chủ ý không dùng MCP vì sợ nhồi schema vào context. |
| `shantanugoel` ở trên + `Aphlita/dsh-agent-browser` | 0 | Apache-2.0 | 11-19 | Shared browser cho agent và user: right pane live + snapshot + **single-writer lease** (chống agent và người cùng thao tác một lúc). Mới, 0★. |
| `win10ogod/dsh-agent-browser` | 0 | Apache-2.0 | 12-15 | Load Rust engine của agent-browser như Node native addon, không CLI/MCP; tool `browser_open/snapshot/read/click/fill/action/close`. |
| `xiaoyuqina/dsh-vercel-agent-browser` | 0 | — | 11-16 | Nối `agent-browser` vào DSH qua MCP, toolset core+mobile. |
| `kasenri/dsh-browser` | 0 | MIT | 09-19 | `agent_browser` tool gọi CLI agent-browser, chống stale refs, tab drift, secret leakage. |
| `j62268781-alt`, `shantanugoel`, ... | | | | Ngoài ra `dsh-ego-browser` dùng ego-lite chứ không dùng agent-browser, nhưng cùng kiến trúc. |

Nhận xét: **chưa có plugin agent-browser nào đạt traction** (≤2★), tất cả đều nhỏ, dựa trên CLI hoặc MCP của agent-browser. Đây là khoảng trống thật nhưng cũng là tín hiệu cho thấy plugin dùng browser engine chuyên biệt (`ego-lite`, CDP trực tiếp) hoặc cài đặt qua npm phổ thông đang thắng.

## Nhóm 3 — Nhóm Playwright / browser automation / CDP khác

- **Playwright**: `anweat/dsh-browser` (34★, plugin runtime tự chứa, Playwright/Patchright + OpenCLI), `clizo1209/dsh-playwright-browser` (17★), `chenyuheee/dsh-browser-playwright` (10★), `zseven-w/dsh-browser` (11★), `kyo615/dsh-browser-control` (8★, Playwright MCP + live view), ...
- **Chrome extension / browser thật của người dùng**: `tao1020/dsh-chrome-use` (28★), `sheepofsheep/dsh-doyourweb` (73★, nối tab Chrome/Edge đang đăng nhập qua @), `caob23/dsh-browser-control` (83★), `angelky7/dsh-browser-control` (83★), `l1818346/dsh-browser-takeover` (0★), `bill9109/dsh-webbridge`.
- **Vision/computer-use tổng quát**: `dsh-windows-mcp` (3797★), `dsh-vision-router` (1322★), `dsh-computer-use` (104★ win), `dsh-cua` (31★), ...
- **Search/scrape/MCP**: `dsh-free-search`, `dsh-web-search-pro`, `dsh-patchright`, `dsh-mcp-bridge`, `dsh-chrome-devtools` (9★)...
- **Browser panel / DevTools / debug**: `hakureimonika/dsh-browser-scope` (10★, full Chromium DevTools workbench trong sidebar), `guo6x/dsh-pilot`, `RestRegular/dsh-visual-browser`, `cjylzs/dsh-browser`.

## Đối chiếu với deployment hiện tại

- Host: DSH `0.3.0-rc.3`, Node `v24.22.2`, profile chạy `superagent` (port 3082, domain `agents.henmio.com`, web mode; **không phải DSH Desktop/Electron**).
- Hệ quả:
  - Các plugin chỉ dùng DSH Desktop sidebar / Electron webview (`hesitate-p`, `hermes-ai-2026`, `clusterstar1229`, `noext`, ...) sẽ **không hoạt động** hoặc chỉ có phần hạn chế trên Web profile.
  - `wqty123/dsh-builtin-browser`: trên Web chỉ là browser iframe tĩnh không CDP; thêm nữa `engines.node` npm đòi `^24.22.3 || >=26.13.1` trong khi host là `24.22.2` → có thể bị từ chối cài.
  - `dsh-ego-browser`: engines chỉ yêu cầu `dsh >=0.1.2-rc.1`, `node >=22`; README xác nhận verified trên desktop 0.3.0-rc.2 (chưa ghi 0.3.0-rc.3). Có khả năng chạy trên Web profile vì dùng `ctx.webServer.register` + sidebar plugin, nhưng cần thử nghiệm thật; lưu ý GPL-3.0.
  - `drscrewdriver/dsh-browser-cdp`: tuyên bố host `>=0.1.0-rc.2 <0.4.0-0` (production) → phù hợp dải 0.3.x; Node >=22 (thỏa).
  - `guo6x/dsh-pilot` và `CJYLZS/dsh-browser` dùng Node built-in WebSocket, Chrome/Edge cục bộ → Node 24.22.2 thỏa, chạy được trên Web profile; cần cài Chrome/Chromium trên host (đã có sẵn theo agent-browser).
  - `shantanugoel/dsh-agent-browser` cần `dsh ^0.2.2-rc.1`; cài trên host 0.3.0-rc.3 có thể lệch peer/version gate của DSH, phải thử ở profile thử nghiệm trước.
- Lưu ý bảo mật/vận hành giữ nguyên từ research trước: Chromium thật trên host = bề mặt SSRF/credential/prompt-injection; cần profile Chrome riêng, domain allowlist, không attach Chrome cá nhân, và kiểm tra plugin có mở route HTTP/SSE không auth (ego-browser từng có lỗ hổng `/api/ego/*` ở bản cũ, đã fix v0.8.3 — càng cho thấy cần đọc changelog trước khi cài).

## Khuyến nghị thực tế

- **Dùng ngay, không viết code:** thử `dsh-ego-browser` hoặc `drscrewdriver/dsh-browser-cdp` hoặc `guo6x/dsh-pilot` trong một profile/workspace thử nghiệm, đối chiếu trên chính DSH 0.3.0-rc.3 Web của bạn; chọn plugin có live view + takeover + cập nhật gần đây. Nếu bạn cần đúng `agent-browser` (snapshot+ref, MCP/CLI, stream sẵn) thì `shantanugoel/dsh-agent-browser` là repo duy nhất làm đủ, nhưng là bản ít người dùng nên coi là thử nghiệm.
- **Chỉ viết plugin mới nếu:** bạn cần tính năng cụ thể không plugin nào có (ví dụ tích hợp sâu session DSH/vt-agents, MCP quyền hạn theo ticket, hoặc dùng đúng engine agent-browser với lease mạnh như Aphlita đề xuất). Khi đó phần DSH làm mỏng như đã đề xuất: tab live-view + WS proxy + mapping session; không viết lại engine/stream.
- **Cài đặt thử:** DSH Web profile hiện tại đã có `dsh-plugin` dependency; có thể add plugin trực tiếp bằng `dsh plugin --profile superagent add ...` hoặc bật `dsh-plugin-hub` để browse/cài từ Settings → Plugin Market. Mình chưa cài gì trong research này (read-only).

## Nguồn

- `https://dsh-plugin.org/` — homepage, `/plugins`, `/about`, `/tutorials/install`, shard dữ liệu `/directory/en/*.json` (29.727 plugin, snapshot 2026-12-17)
- Plugin detail pages: `/plugins/omdsh-dev/dsh-ego-browser`, `/plugins/wqty123/dsh-browser`, `/plugins/drscrewdriver/dsh-browser-cdp`, `/plugins/shantanugoel/dsh-agent-browser`, `/plugins/guo6x/dsh-pilot`, `/plugins/cjylzs/dsh-browser`, `/plugins/restregular/dsh-visual-browser`, `/plugins/dshplugin/dsh-plugin-hub`
- GitHub API cho các repo trên (stars/forks/updated/archived/license)
- README: `wqty123/dsh-browser`, `omdsh-dev/dsh-ego-browser`, `drscrewdriver/dsh-browser-cdp`, `shantanugoel/dsh-agent-browser`, `guo6x/dsh-pilot`, `CJYLZS/dsh-browser`, `RestRegular/dsh-visual-browser`, `Aphlita/dsh-agent-browser`, `win10ogod/dsh-agent-browser`, `xiaoyuqinA/dsh-vercel-agent-browser`

## Câu hỏi còn mở

- Bạn muốn thử plugin nào trước trên profile `superagent` (cần cài + restart DSH Web, có thể gián đoạn GUI đang chạy)? Hoặc muốn giữ research read-only và chỉ cài `dsh-plugin-hub` để tự bấm trong Settings → Plugin Market?
