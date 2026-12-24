# Nghiên cứu: core chia sẻ artifact `.vt-agents/artifacts` qua link (Read / Write)

**Thời điểm:** 2026-12-24 10:36 (+07) · **Phạm vi:** nghiên cứu read-only; không sửa mã, không đổi profile.

**Dữ liệu:** repo `dsh-superagent`; DSH 0.3.0-rc.3 cài tại `/home/vif/.npm-global/lib/node_modules/@deepseek-ai/dsh`; probe HTTP tới DSH đang chạy `127.0.0.1:3083`; profile `vt-agents` (publicUrl `https://agents.henmio.com/`, `trustedHosts` gồm `agents.henmio.com`, `dsh.henmio.com`, `vif-1.tail5e6246.ts.net`); tài liệu web W3C/MDN/OWASP.

## Kết luận ngắn

- Nên làm **một plugin host riêng `vt-artifacts`** làm core, không nhét vào wireframe. Nó cung cấp service Cordis cho các feature plugin khác, một listener phục vụ link, và tool/API quản lý share. Wireframe và các tính năng sau chỉ gọi service này.
- Nội dung artifact nằm ở `.vt-agents/artifacts/<artifact>/` (thư mục chứa JSON/HTML/ảnh…). Quyền truy cập ngoài là **capability token 256-bit** đặt trong URL: mỗi token là một link, có quyền `read` hoặc `write` (write bao gồm read), lưu hash at-rest, thu hồi được, hết hạn tùy chọn. Không cần tài khoản hay đăng nhập cho người nhận link.
- **Rào cản lớn nhất nếu share link qua chính DSH:** DSH từ chối mọi request có `Sec-Fetch-Site: cross-site` bằng 403, kể cả route `auth: 'anonymous'`. Người nhận bấm link từ Gmail/Slack/Zalo web sẽ bị 403. Ngoài ra, HTML/SVG phục vụ cùng origin DSH có thể gọi API DSH bằng cookie owner nếu không sandbox.
- Vì vậy, để “share ra ngoài” thực sự dùng được: chạy **một listener riêng cho share** (port nội bộ khác), expose qua reverse proxy dưới subdomain hoặc origin riêng (ví dụ `share.agents.henmio.com`), kèm `Content-Security-Policy: sandbox` cho HTML/SVG. Nếu chỉ share nội bộ trong DSH hoặc dán link trực tiếp vào thanh địa chỉ thì route DSH cùng origin là bản MVP rẻ hơn, nhưng vẫn phải sandbox.
- Chưa có sẵn cơ chế DSH nào làm đúng việc này để tái dùng: `liveshare` chia sẻ *session* qua server riêng; attachment là input session, bất biến; `workspaceFiles` chỉ đọc và yêu cầu owner. Xây một core nhỏ là hợp lý.

## 1. Hiện trạng liên quan

| Bề mặt | Hiện tại | Hệ quả cho thiết kế |
| --- | --- | --- |
| Wireframe (`plugins/wireframe/`) | Skill ghi `wireframes/<name>.json`, render ra `.html` cạnh đó; editor lưu bằng File System Access API; route `/wireframe/*` là `auth: 'required'` và kiểm tra owner (`plugins/wireframe/index.js:30`). | Đây là feature đầu tiên nên dùng core; cần chuyển hoặc copy output vào `.vt-agents/artifacts/` trước khi share. Rule của skill cấm script/asset ngoài nên HTML wireframe an toàn hơn loại artifact tùy ý. |
| Single-user-auth (`plugins/single-user-auth/index.js`) | `/login`, `/account`, `/mcp` dùng `auth: 'anonymous'` và tự kiểm tra credential/cookie (`:180`, `:223`, `:366`). | Đã có tiền lệ route anonymous; core vẫn phải tự xác thực token và chịu source fence của Connection. |
| DSH WebServer (`dsh-host-webserver`) | Route exact/prefix; mặc định `auth: 'required'`; `anonymous` bỏ kiểm tra credential; `resource(request, peer)` chỉ GET/HEAD; `handler(req, res, peer)` nhận mọi method. | GET/HEAD đọc artifact dùng `resource` được; ghi bằng PUT bắt buộc dùng `handler` hoặc listener riêng. |
| Connection fence (`dsh-client-connection/src/api-request-trust.ts:143`, `dsh-client-connection/README.md:49`) | Chặn `Sec-Fetch-Site: cross-site` trước mọi kiểm tra credential, áp dụng cả route anonymous. | Link share mở từ trang web khác sẽ bị 403 nếu dùng route DSH. |
| Deploy thật | DSH `127.0.0.1:3082` sau reverse proxy `https://agents.henmio.com/`; `trustedHosts` đã có domain. | Có sẵn proxy để route thêm một subdomain/path sang listener share; cần cấu hình ngoài repo. |
| Lưu trữ hiện tại | `.artifacts/` là log/control của `scripts/vt-agents`, đã gitignore (`.gitignore:3`); chưa có `.vt-agents/`. | `.vt-agents/artifacts/` là quy ước mới, không đụng `.artifacts/`; cần quyết định có gitignore `.vt-agents/` hay không. |

## 2. Rào cản kỹ thuật đã kiểm chứng

### 2.1 DSH chặn link mở từ site khác

`isTrustedApiRequest()` trả `false` khi `sec-fetch-site: cross-site`, bất kể `Host` hợp lệ hay route là gì (`dsh-client-connection/src/api-request-trust.ts:143`). Giao thức Fetch Metadata gửi header này khi người dùng bấm link từ một trang khác site (webmail, chat web…). Tôi đã probe DSH đang chạy:

```text
GET /login (không header)                  -> 404 (profile 3083 không mount route /login)
GET /login + Sec-Fetch-Site: cross-site    -> 403 Forbidden, Cache-Control: no-store
```

403 xuất hiện trước khi router xử lý. Hệ quả: route share đặt trên DSH WebServer sẽ hoạt động khi mở bằng thanh địa chỉ (header `none`), từ UI DSH (same-origin), hoặc curl; nhưng không ổn định khi bấm từ web/chat. Các cách xử lý:

1. **Listener riêng + origin riêng** (khuyến nghị): plugin tự mở `node:http` trên `127.0.0.1:<port>`; reverse proxy expose thành subdomain riêng. Request không đi qua Connection fence, không dính cookie/API DSH, và cùng lúc giải quyết luôn rủi ro XSS cùng origin.
2. Route DSH cùng origin rồi để reverse proxy strip `Sec-Fetch-Site` cho riêng path share. Ít code hơn nhưng vẫn cùng origin với DSH, phụ thuộc cấu hình proxy, và HTML/SVG vẫn cần CSP sandbox. Chỉ nên chọn nếu bắt buộc dùng `agents.henmio.com`.
3. Presigned URL của object storage (S3/R2). Ngoài mô hình `.vt-agents/artifacts` trên đĩa, cần thêm credential/dịch vụ ngoài; để dành nếu sau này cần public internet/CDN.

### 2.2 Cùng origin DSH thì HTML/SVG artifact là lỗ hổng XSS

Một file HTML/SVG đặt trên cùng origin `agents.henmio.com` có thể chạy script và gọi `/api/...` bằng cookie owner. Với link Write có thể bị người khác sửa nội dung, rủi ro càng rõ. Nếu phục vụ chung origin, bắt buộc gửi `Content-Security-Policy: sandbox` (không có `allow-same-origin`) cho HTML và SVG; chỉ thêm `allow-scripts` nếu artifact cần JS, khi đó tài liệu chạy trong opaque origin và không đọc được cookie/API DSH. Kèm `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `Cache-Control: no-store`, `X-Robots-Tag: noindex`. Origin riêng là lớp phòng thủ mạnh hơn vì ngay cả khi header cấu hình sai, artifact vẫn không cùng origin với DSH. Wireframe hiện không sinh script (theo `plugins/wireframe/skill/SKILL.md`), nhưng core phải an toàn cho mọi feature.

## 3. Thiết kế đề xuất

### 3.1 Đóng gói và service

- Thư mục `plugins/artifacts/`, package `vt-artifacts` (đúng quy ước `vt-*`), plugin host-only; patch id `artifacts`, name `vt-artifacts`. CI tự pack mọi thư mục trong `plugins/` (`scripts/pack-packages.mjs`), nên không cần sửa script pack; có thể thêm vào vòng lặp self-check trong `.github/workflows/packages.yml`.
- Service Cordis `ctx.artifactShare` (tránh chiếm tên chung `ctx.artifacts`):

```js
// Plugin khác: ctx.inject(['artifactShare'], child => ...)
await ctx.artifactShare.share({ path, permission: 'read' | 'write', expiresInDays? })
// -> { id, url, permission, expiresAt? }
ctx.artifactShare.revoke(shareId)
ctx.artifactShare.list({ artifactPath? })
```

- Plugin không có UI vẫn dùng bình thường; wireframe hoặc feature khác chỉ cần `ctx.inject` service. Với model: thêm tool `artifact_share` (và `artifact_revoke`) đăng ký theo agent scope qua `agent/created` + `agent.ctx`, như pattern trong `docs/009-plugins.md`; hoặc CLI/skill script gọi qua service. Mức tối thiểu nên có tool vì đối tượng tạo artifact chính là agent (wireframe skill chạy `node render.mjs`).
- Quản lý cho owner (list/revoke) nên có API owner-only dưới prefix riêng (ví dụ `/__vt-artifacts`) hoặc UI ở giai đoạn sau; không bắt buộc cho MVP nếu đã có tool + file state sửa tay được.

### 3.2 Lưu trữ và định danh

- **Nội dung:** `<workspace>/.vt-agents/artifacts/<artifact-id>/...`; artifact là một thư mục, mặc định entry `index.html` (có thể cấu hình/suy ra từ manifest). Wireframe ghi `wireframe.json` + `index.html` trong thư mục này. Có thể hỗ trợ artifact là một file đơn lẻ nếu feature khác cần.
- **Share registry:** `$DSH_HOME/state/vt-artifacts/shares.json` (quyền 0600, ghi atomic) ánh xạ `sha256(token)` → `{ id, artifactRoot (absolute), permission, label?, createdAt, expiresAt?, revokedAt? }`. Registry tách khỏi workspace để link còn sống khi không có session nào mở; đổi lại nếu workspace bị di chuyển thì link gãy. Có thể nâng cấp sau để resolve theo `workspaceRegistry` thay vì lưu absolute path.
- **Token:** `randomBytes(32).toString('base64url')` (~43 ký tự); không bao giờ lưu plaintext, không log; so sánh bằng `timingSafeEqual` trên digest khi cần (tra cứu theo hash là đủ). Một artifact có thể có nhiều link (nhiều token, có label) để thu hồi riêng từng người; mỗi link gắn đúng một quyền. Token sai/thu hồi/hết hạn đều trả 404 như nhau.
- **URL:** `https://<share-origin>/s/<token>/` (redirect tới entry) và `/s/<token>/<relpath>`. Quyền nằm trong record, không nằm trong URL; cùng một endpoint xử lý đọc và ghi theo method + quyền của token. Link Read và Write là hai token/URL riêng (đúng gợi ý của W3C TAG về capability URL tách theo quyền).

### 3.3 Endpoint và quyền

| Chủ thể | Quyền | Cách xác thực |
| --- | --- | --- |
| Owner trong DSH | Đọc/ghi artifact, tạo/list/revoke link | Session owner hiện có (`auth: 'required'`, `principal.kind === 'owner'`) hoặc service/tool |
| Link Read | `GET`/`HEAD` mọi file trong artifact root, không directory listing | Bearer token trong path |
| Link Write | Như Read, cộng `PUT /s/<token>/<relpath>` tạo/ghi đè file trong artifact root | Bearer token trong path |

- Ghi bằng **PUT** (không dùng POST/GET cho mutation): trình duyệt không thể submit form HTML thành PUT nên giảm CSRF; cross-origin fetch sẽ bị CORS preflight và ta không mở CORS. Listener share không đọc/không đặt cookie, không trả CORS `*`.
- Chỉ cho phép ghi file trong artifact root: resolve path, kiểm tra prefix, reject `..`/absolute/null byte, không đi theo symlink ra ngoài, không phục vụ dotfile. Giới hạn body (ví dụ 10 MB/file, 50 MB/artifact, cấu hình qua `Config`), stream ra file tạm cùng thư mục rồi `rename` atomic; ghi xong mới thay bản cũ.
- Liệt kê file/tên artifact giới hạn trong owner; ngoài link không lộ tên artifact khác. CORS không bật, `Content-Type` theo allowlist phần mở rộng; loại lạ trả `application/octet-stream` + `Content-Disposition: attachment`.
- Nếu giai đoạn 1 dùng route DSH thay vì listener riêng: `GET/HEAD` có thể dùng `resource()`, `PUT` dùng `handler()`; mọi kiểm tra token và header bảo mật vẫn giống hệt, nhưng chấp nhận hai hạn chế ở mục 2.1/2.2.

### 3.4 Bảo mật và vận hành

| Rủi ro | Kiểm soát |
| --- | --- |
| Token lộ qua Referer, lịch sử, log proxy, crawler | `Referrer-Policy: no-referrer` trên mọi response artifact; `Cache-Control: no-store`; `X-Robots-Tag: noindex`; không log URL share; hash token at-rest; revoke; hết hạn tùy chọn. Lưu ý: token trong URL vẫn có thể nằm trong log của reverse proxy — hạn chế quyền đọc log hoặc scrub path `/s/<token>` nếu cần. |
| XSS từ HTML/SVG | Origin riêng nếu có thể; tối thiểu `Content-Security-Policy: sandbox` cho HTML/SVG, không `allow-same-origin`; `nosniff`; không cho upload/serve file thực thi phía server. |
| CSRF ghi | PUT + không simple form, không cookie, không CORS; token bí mật. |
| Path traversal/symlink | Chuẩn hóa đường dẫn và kiểm tra nằm dưới artifact root; reject dotfile; không follow symlink; chỉ phục vụ file thường. |
| Đầy đĩa/DoS | Giới hạn body/file/artifact, timeout, trả 413; ghi atomic; dọn file tạm khi lỗi. |
| Artifact bị xóa/chuyển | Owner revoke khi xóa; link trỏ artifact không tồn tại trả 404; dọn record hết hạn định kỳ (hoặc lazy khi đọc). |
| Link preview của chat tự fetch | Người có link có quyền đọc nên bot fetch là đúng bản chất capability; nếu không muốn preview, chỉ chia sẻ link có hết hạn/đặt sau bước mở. |

### 3.5 Tích hợp wireframe và feature khác

- Wireframe: sau khi render, ghi hoặc copy bộ `wireframe.json` + `index.html` vào `.vt-agents/artifacts/wireframes/<name>/`; gọi `artifactShare.share({ path, permission: 'read' })` để có link preview. Link Write dùng cho API/agent cập nhật file; nếu muốn người nhận sửa trên trình duyệt thì cần một editor page trong artifact hoặc route riêng (giai đoạn 2 — editor hiện tại dùng File System Access API và owner route, không tự động có qua link Write).
- Feature khác: bất kỳ plugin nào tạo file trong `.vt-agents/artifacts/` đều gọi cùng service; không cần biết về wireframe. Có thể thêm một skill ngắn dạy agent đặt artifact vào đúng thư mục rồi gọi `artifact_share`.
- Chat/UI: link là markdown link bình thường; có thể hiển thị card bằng `present` sau này, không bắt buộc cho MVP.

## 4. Phương án so sánh

| Phương án | Ưu | Nhược | Kết luận |
| --- | --- | --- | --- |
| Core plugin + listener riêng + subdomain share | Không dính fence DSH, tách origin chống XSS, link ổn định từ mọi nơi, không đụng DSH auth | Thêm port nội bộ + cấu hình reverse proxy/DNS/TLS | **Chọn** cho “share ra ngoài” thật sự |
| Route DSH cùng origin | Ít hạ tầng nhất, tận dụng `ctx.webServer` | 403 khi bấm từ site khác; XSS cùng origin phải sandbox; cần strip header ở proxy nếu muốn link ngoài | Phù hợp nội bộ/dán trực tiếp, hoặc bản MVP |
| Tái dùng `dsh-experimental-liveshare` | Đã có link/OAuth/viewer tier read-write, revoke, audit | Chia sẻ Session chứ không phải file artifact; cần server Liveshare riêng; nặng và lệch mô hình `.vt-agents/artifacts` | Không chọn, chỉ tham khảo mô hình tier |
| Object storage presigned URL | Public/CDN tốt, không tự phục vụ file | Cần credential/dịch vụ ngoài; không phải file hệ thống; khó đồng bộ `.vt-agents/artifacts` | Để sau nếu cần public quy mô lớn |

## 5. Việc nên làm tiếp

1. Chốt các câu hỏi ở mục 6, chủ yếu là `.vt-agents/artifacts` theo workspace hay global, và có sẵn subdomain/port cho share origin không.
2. Scaffold `plugins/artifacts` (`vt-artifacts`): Config (`shareHost`, `sharePort`, `publicBaseUrl`, `maxFileBytes`, `tokenTtlDays`?), storage + share registry, listener với các header bảo mật, service `ctx.artifactShare`, `check.mjs` kiểm tra quyền read/write/traversal/revoke; thêm self-check vào CI.
3. Thêm tool `artifact_share` / `artifact_revoke` (và owner API nếu cần); cài vào profile `vt-agents` qua `plugin_manager`/link như các plugin khác.
4. Tích hợp wireframe: xuất vào `.vt-agents/artifacts/wireframes/<name>/`, gọi share; cập nhật `SKILL.md`; giữ tương thích `wireframes/` nếu muốn.
5. Cấu hình reverse proxy cho share origin (ví dụ `share.agents.henmio.com` → `127.0.0.1:<sharePort>`), TLS; kiểm thử thực tế: mở link từ site khác, đọc bằng Read, PUT bằng Write, thử path traversal/symlink, kiểm tra header CSP, revoke; cập nhật tài liệu (`docs/009-plugins.md` hoặc tài liệu riêng).

**Ghi chú ngoài phạm vi:** sau lần đổi tên package sang `vt-*`, profile `~/.dsh/profiles/vt-agents/package.json` vẫn khai báo dependency/bundle `@local/dsh-*` cho 7 plugin; cần cập nhật profile trước khi restart DSH nếu không plugin sẽ không resolve. Việc này chưa được sửa trong nghiên cứu này.

## 6. Câu hỏi còn mở

1. `.vt-agents/artifacts` là **theo từng workspace/project** (mỗi repo một kho) hay một kho global? Nếu theo workspace, chấp nhận registry lưu absolute path và link gãy khi di chuyển workspace chứ?
2. Link share có phải mở được khi **bấm từ web/chat** (cần subdomain/origin riêng) không, hay chỉ cần dán link trong DSH/trình duyệt?
3. Quyền Write có bao gồm Read không (đề xuất: có)? Write được tạo/ghi đè file, có được xóa file không, và người nhận Write sửa qua web UI hay chỉ qua API/agent?
4. Mỗi artifact có cần nhiều link (mỗi người một link, có label) hay chỉ một link Read + một link Write? Có mặc định hết hạn không?
5. Artifact là thư mục với entry mặc định `index.html`, hay cũng cần artifact một file? Có cần manifest mô tả tiêu đề/entry không?
6. Tên “core”: dùng package `vt-artifacts` là đủ, hay muốn tách tên `vt-core`/`vt-core-artifacts`? Có cần UI quản lý link trong Settings ngay giai đoạn 1 không?

## Nguồn

- Repo: `plugins/wireframe/skill/SKILL.md`, `plugins/wireframe/index.js`, `plugins/single-user-auth/index.js`, `docs/009-plugins.md`, `scripts/pack-packages.mjs`, `.github/workflows/packages.yml`, `.gitignore`.
- DSH cài đặt: `dsh-host-webserver/README.md` (route, auth, resource/handler); `dsh-client-connection/README.md:49` và `src/api-request-trust.ts:143` (cross-site fence); `dsh-client-connection/src/rpc-host.ts` (`webserver/authorize`); `dsh-host-authentication-token/README.md`; `dsh-api-workspace-files/README.md`; `dsh-attachment/README.md`; `dsh-experimental-liveshare/README.md`; `docs/user/guide/public-deployments.md`.
- Profile `~/.dsh/profiles/vt-agents/cordis.patch.yml` (webserver port 3082, trustedHosts, publicUrl) — chỉ đọc, không in token.
- W3C TAG, [Good Practices for Capability URLs](https://w3ctag.github.io/capability-urls/): capability URL cấp quyền cho ai có URL, cần revoke/expiry, tách URL theo quyền, cảnh báo lộ qua Referer/lịch sử/log.
- MDN, [Content-Security-Policy: sandbox](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/sandbox): sandbox không `allow-same-origin` đưa tài liệu về opaque origin, không đọc được cookie/localStorage/API cùng origin.
- OWASP, [File Upload Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html): không tin Content-Type/filename, giới hạn kích thước, lưu ngoài webroot/tách server, chống CSRF.
- Probe local: `curl -H 'Sec-Fetch-Site: cross-site' http://127.0.0.1:3083/login` → 403 `forbidden`; không header → 404 (profile 3083 không mount `/login`).
