# Nghiên cứu: auth, expose network và PWA cho vt-agents (DSH 0.3.0-rc.3)

**Thời điểm:** 2026-12-17 14:17 (Asia/Saigon)
**Phạm vi:** repo `vt-agents` (profile DSH `vt-agents`/`superagent`), DeepSeek Harness `0.3.0-rc.3` đã cài trên máy (`~/.dsh`), plugin `@linxin666/dsh-remote-web-ui` đã cài trong profile `web`.
**Nguồn chính:** mã nguồn và tài liệu của DSH 0.3.0-rc.3 (`docs/user/guide/public-deployments.md`, `docs/subsystems/web-server.md`, README `dsh-web-app`, `dsh-client-connection`, `dsh-client-remote-connection`, `dsh-host-webserver`), frontend build `dsh-web-frontend/dist/index.html` + `manifest.webmanifest`, và mã repo (`src/app/http.ts`, `scripts/vt-agents`).

## Kết luận ngắn

1. **Auth: DSH 0.3 đã có sẵn, không cần tự viết.** Launch token trong URL → đổi thành signed cookie (mặc định 30 ngày); mọi RPC/WebSocket đều yêu cầu Peer đã xác thực. Ngoài ra có **Remote connection** chính thức: QR login một lần, pairing request chờ chủ máy duyệt, copy login link, danh sách thiết bị + đăng xuất từng máy.
2. **Expose: chỉ bind một IP cụ thể, không có `0.0.0.0`.** DSH 0.3 từ chối wildcard khi load (`webserver: host ... is an unspecified (wildcard) address`). Cách gọn nhất là giữ listener ở `127.0.0.1` và đặt một tunnel/reverse proxy HTTPS phía trước (Cloudflare Tunnel + Access, Tailscale Serve, hoặc Caddy/nginx), cấu hình `publicUrl` + `trustedHosts`.
3. **Repo này đang tự chặn expose và đang hở auth.** `src/app/http.ts:255` từ chối khởi động nếu `webServer.host !== '127.0.0.1'`; `sameOrigin()` (dòng 74–78) chỉ chấp nhận Host `127.0.0.1`/`localhost`; route `/orchestrator` đăng ký `auth: 'anonymous'` (dòng 258) nên khi đã expose, ai gọi được port với Host hợp lệ đều đọc/ghi được cấu hình (kể cả `blockedCommands`, execution environment) mà **không cần đăng nhập**. Phải chuyển route sang `auth: 'required'` (hoặc selector: loopback → anonymous, còn lại → required) và bỏ/đổi `sameOrigin()`.
4. **PWA: đã có sẵn trong DSH 0.3.** `dsh-web-frontend/dist/` ship `manifest.webmanifest` (`display: standalone`, icon 192/512/maskable, `start_url`/`scope` tương đối), `apple-touch-icon.png`, `mobile-web-app-capable`, `apple-mobile-web-app-title`. Không có service worker (không offline, nhưng vẫn cài được trên Android Chrome; iOS cài bằng Share → Add to Home Screen). Điều kiện thực tế để cài và để không mất cookie là **origin HTTPS ổn định**.

## 1. Auth có sẵn của DSH 0.3.0-rc.3

### 1.1 Token + cookie

- URL khởi động (`dsh web:`/`dsh --profile ...`) mang launch token của tiến trình. Browser mở URL, đổi token lấy signed session cookie (`cookieMaxAgeDays` mặc định 30), rồi redirect về URL sạch.
- Mọi method Remote và stream WebSocket đều yêu cầu authenticated Peer (`dsh-client-connection/README.md`). Cookie HTTPS có tên/audience gắn scheme `https:` nên cookie HTTP không dùng chéo được cho listener TLS.
- Token là credential của tiến trình: URL in ra chỉ chia sẻ với người dùng dự kiến.

### 1.2 Host/Origin fence (không phải auth)

- Trước khi xác thực, Connection áp `Host`/`Origin`: `Host` phải là loopback, IP literal của listener, hoặc khớp `trustedHosts` (entry không port khớp mọi port). `Origin` gắn phải cùng authority; `sec-fetch-site: cross-site` bị từ chối. Đây là chống DNS rebinding/CSRF, **không nhận diện người dùng**.
- `publicUrl` / `--public-url` chỉ là quảng bá (URL in ra, `DSH_WEB_URL`, prompt); **không cấp trust**. Phải khai báo authority phía browser trong `connection.trustedHosts` (profile config) hoặc `--trusted-host`.
- `dsh web --host 0.0.0.0` không được hỗ trợ; `webserver` chỉ nhận một IPv4/IPv6 cụ thể của interface cục bộ. Bind ngoài loopback mà không TLS sẽ cảnh báo khi khởi động và cookie không có `Secure`.

### 1.3 Remote connection chính thức (Settings → Remote connection)

- **QR login:** owner tạo mã một lần (256-bit credential nằm ở URL fragment, mặc định hết hạn 120s), QR dùng `publicUrl` (phải là HTTP(S) non-loopback mà điện thoại truy cập được và pass trusted-host). Không dùng launch token, không lộ token cho bên thứ ba.
- **Pairing request:** browser lạ mở trang đăng nhập, gửi yêu cầu kèm code hiển thị; owner duyệt/từ chối trong Settings.
- **Login link:** URL tokenized đọc từ `loginUrl()`, dùng lại được đến khi Host restart (chỉ hiển thị trong Settings, không log).
- **Thiết bị:** roster thiết bị, trạng thái online/offline, đăng xuất từng thiết bị (mặc định thu hồi cả phiên QR/pairing, kể cả khi tab đã đóng).
- **Giới hạn đã biết:** không tự tạo tunnel/wake-up — Host phải chạy và reachable; ai quét QR trước sẽ chiếm được mã; browser quét QR và PWA đã cài có cookie store tách biệt, nên **cài PWA xong phải đăng nhập lại trong PWA**; owner browser có toàn quyền.

### 1.4 Cấu hình mẫu (profile patch)

```yaml
- id: webserver
  config:
    host: 127.0.0.1        # hoặc một IP LAN cụ thể, KHÔNG 0.0.0.0
    port: 3082
    # tls: { certFile: ..., keyFile: ... }   # nếu muốn listener tự HTTPS
- id: connection
  config:
    trustedHosts: [ 'dsh.henmio.com' ]   # authority browser dùng khi qua proxy
    # cookieMaxAgeDays: 30
- id: web-runtime          # publicUrl nằm ở web-runtime (theo docs web-app)
  config:
    publicUrl: https://dsh.henmio.com/
```

> `~/.dsh/profiles/superagent/cordis.patch.yml` hiện đã có `connection.trustedHosts: ['dsh.henmio.com']` và comment "protect with Cloudflare Access". Nghĩa là bạn đã đi hướng proxy + CF Access; phần còn thiếu là `publicUrl` (để QR login dùng đúng domain) và sửa auth của repo.

## 2. Expose network: so sánh các cách

| Cách | Ưu | Nhược | Khuyến nghị |
|---|---|---|---|
| Reverse proxy/tunnel HTTPS → `127.0.0.1:3082` (Cloudflare Tunnel + Access, Tailscale Serve, Caddy/nginx) | Giữ listener loopback (các script local `scripts/vt-agents` chạy nguyên vẹn); TLS ở edge; domain ổn định cho PWA; CF Access/Tailscale thêm lớp danh tính | Qua Cloudflare thì traffic đi qua edge; CF Access phải cho WebSocket và giữ Cookie; script local vẫn gọi loopback | **Chọn cái này** |
| Bind IP LAN cụ thể (`--host 192.168.x.x --trusted-host ...`) | Không cần proxy | DSH 0.3 từ chối `0.0.0.0`; HTTP thuần trên LAN → cookie/QR bị lộ, trình duyệt không coi là secure context (PWA hạn chế); cần cert tin cậy trên điện thoại cho IP nội bộ; script local gọi `127.0.0.1:3082` sẽ fail vì listener không còn ở loopback | Chỉ khi không muốn proxy |
| Listener TLS trực tiếp (`--tls-cert/--tls-key`) | Không cần proxy | DSH không có ACME/self-signed; phải tự cấp/renew cert (vd. Caddy `internal`, mkcert — điện thoại cần cài root CA); vẫn chỉ bind 1 IP | Dùng chung với proxy hoặc LAN |
| Plugin `@linxin666/dsh-remote-web-ui` (đã có ở profile `web`) | QR pairing, nút bind LAN, Cloudflare quick/named tunnel, lớp mobile portrait, SW mở lại `/` | Dòng 0.1.2-alpha.2 (cũ hơn 0.3); ghi `host: 0.0.0.0` bằng managed block — **DSH 0.3 từ chối wildcard**; pairing trùng chức năng Remote connection chính thức; registry relay đi qua edge của tác giả | Không dùng cho profile này; nếu cần thì chỉ mượn ý tưởng mobile layer/SW |

### Yêu cầu với reverse proxy (từ `docs/user/guide/public-deployments.md`)

- Giữ nguyên `Host` phía browser (đừng rewrite thành 127.0.0.1).
- Strip mount prefix nếu có, forward `Upgrade`/`Connection` cho WebSocket, TLS terminate ở proxy, rewrite cookie `Path`/`Secure` nếu mount dưới prefix.
- Chỉ nhắm `http://127.0.0.1:3082`, hạn chế port nội bộ.

## 3. Những gì repo này phải sửa

| Vị trí | Hiện tại | Vấn đề khi expose | Đề xuất |
|---|---|---|---|
| `src/app/http.ts:255` | `if (ctx.webServer.host !== '127.0.0.1') throw ...` | Chặn bind LAN; **không** chặn hướng proxy (host vẫn loopback) | Giữ nếu chọn proxy; bỏ và thay bằng kiểm tra `trustedHosts`/auth nếu chọn bind LAN |
| `src/app/http.ts:74-78` `sameOrigin()` | Chỉ chấp nhận `Host` = `127.0.0.1:<port>`/`localhost:<port>`, `Origin` = `http://<host>` | Mọi request qua domain/proxy HTTPS nhận 403 → panel không gọi API được từ điện thoại | Bỏ kiểm tra riêng, tin fence Host/Origin của DSH (đã áp cho mọi route khớp) và auth `required`; hoặc so `Origin` cùng authority với `Host` (chấp nhận scheme https khi đứng sau proxy) |
| `src/app/http.ts:258` | `auth: 'anonymous'` | Ai reach được server, đặt `Host` + header `x-orchestrator-request: 1` đều đọc được state và `PUT settings/*` (đổi `blockedCommands`, execution env — leo thang thực thi) mà không cần đăng nhập | Dùng selector `WebAuthenticationRule`: request loopback (`127.0.0.1`/`localhost:<port>`) giữ `anonymous` cho `scripts/vt-agents` và curl local; còn lại `required` (DSH cookie/Peer). Header `x-orchestrator-request` chỉ còn là marker, không phải auth |
| `src/client/api.ts:37` | `fetch` same-origin | Không đổi: same-origin fetch tự gửi cookie DSH | — |
| `scripts/vt-agents:83` + `SETUP.md` | Gọi `http://127.0.0.1:3082/orchestrator/api` với header | Nếu listener giữ loopback thì chạy nguyên vẹn nhờ nhánh selector | Giữ; nếu bind LAN phải truyền token/cookie hoặc đổi `--url` sang IP |
| `docs/006-deployment.md` (Management API) | Ghi "host must be 127.0.0.1/localhost" | Sai sau khi expose | Cập nhật: local loopback không cần cookie; remote cần đăng nhập DSH |

**Lưu ý:** DSH đã kiểm tra `Host`/`Origin` trước handler cho cả route `anonymous` và `required`; độ tin cậy của việc này đến từ việc trình duyệt không cho spoof `Host`/`Origin` và cookie không đi kèm cross-site. Với client không phải trình duyệt, `Host` spoof được, nên **chỉ auth `required` mới bảo vệ dữ liệu**.

## 4. PWA trên điện thoại

### Đã có sẵn

- `dsh-web-frontend/dist/index.html`: `<link rel="manifest" href="./manifest.webmanifest">`, `apple-touch-icon`, `mobile-web-app-capable`, `apple-mobile-web-app-title: DSH`, viewport, favicon.
- `manifest.webmanifest`: `name: DeepSeek Harness`, `short_name: DSH`, `start_url: "./"`, `scope: "./"`, `display: "standalone"`, `theme_color/background_color: #ffffff`, icon 192, 512, maskable 512.
- Không có service worker; không có offline mode. Android Chrome vẫn cho cài từ manifest khi có HTTPS; iOS Safari cài thủ công qua Share → Add to Home Screen (dùng `apple-touch-icon`, `apple-mobile-web-app-title`).

### Việc cần làm để chạy trên điện thoại

1. **HTTPS + origin ổn định** (proxy domain hoặc Tailscale HTTPS). Cookie DSH gắn authority; đổi host/port/scheme = phải đăng nhập lại. PWA đã cài cũng cố định origin.
2. **Đăng nhập trong PWA:** mở URL → pairing request (duyệt trên máy đã đăng nhập) hoặc dán login link/token trong trang đăng nhập → lưu cookie.
3. **Không cần viết manifest/SW** cho repo này vì panel vt-agents chạy bên trong shell DSH web.
4. **Hạn chế cần lưu ý:** CSS panel vt-agents (`src/client/client.css`, 385 dòng) gần như không có breakpoint responsive (chỉ có `@media (hover: none)`); layout chính do DSH responsive đảm nhiệm (sidebar tự thu <1024px). Có thể phải chỉnh riêng nếu bảng/biểu mẫu quá chật trên màn hình dọc. Lớp mobile portrait của `dsh-remote-web-ui` chỉ ẩn các plugin desktop cụ thể và không bao gồm vt-agents.
5. **Tuỳ chọn:** thêm service worker (mô hình `/pair-app.sw.js` của remote-web-ui) chỉ hữu ích cho HTTPS và mục đích mở lại app từ bookmark/history — không cần cho việc cài đặt; DSH vốn trả trang đăng nhập khi chưa cookie chứ không phải 401 chết.

## 5. Lộ trình đề xuất

1. Dựng HTTPS edge cho `127.0.0.1:3082` (Cloudflare Tunnel + Access nếu giữ domain `dsh.henmio.com`, hoặc Tailscale Serve):
   - thêm `publicUrl: https://dsh.henmio.com/` vào row web-runtime;
   - giữ `connection.trustedHosts: ['dsh.henmio.com']`, bật Access policy cho host đó (đảm bảo WebSocket đi qua).
2. Sửa `src/app/http.ts`: bỏ `sameOrigin()` cũ, đổi `auth` thành selector loopback→`anonymous` / còn lại→`required`. Thêm test cho: loopback + header → 200; remote Host không cookie → 401; remote Host có cookie → 200.
3. Cập nhật `docs/006-deployment.md`, `examples/profile.cordis.patch.yml` (ví dụ publicUrl/trustedHosts), giữ `scripts/vt-agents` không đổi.
4. Trên desktop đã đăng nhập: Settings → Remote connection → tạo QR → quét/pair điện thoại → Add to Home Screen (iOS) hoặc Install app (Android) → đăng nhập lại trong PWA.

## Nguồn

- DSH local docs (bản cài `@deepseek-ai/dsh@0.3.0-rc.3`):
  - `docs/user/guide/public-deployments.md`
  - `docs/subsystems/web-server.md`
  - `node_modules/@deepseek-ai/dsh-web-app/README.md`
  - `node_modules/@deepseek-ai/dsh-client-connection/README.md`
  - `node_modules/@deepseek-ai/dsh-client-remote-connection/README.md`
  - `node_modules/@deepseek-ai/dsh-host-webserver/src/index.ts` (wildcard rejection, `WebAuthenticationRule`)
  - `node_modules/@deepseek-ai/dsh-web-frontend/dist/index.html`, `manifest.webmanifest`
- Profile trên máy: `~/.dsh/profiles/superagent/cordis.patch.yml`, `~/.dsh/profiles/web/cordis.patch.yml`
- Repo: `src/app/http.ts`, `src/client/api.ts`, `src/client/client.css`, `scripts/vt-agents`, `docs/006-deployment.md`
- Third-party: `@linxin666/dsh-remote-web-ui@0.3.22` README (trong profile `web`)

## Câu hỏi chưa chốt

- Chọn edge nào: Cloudflare Tunnel + Access (bạn đã có domain và comment Access) hay Tailscale Serve (khỏi phụ thuộc edge bên thứ ba, nhưng máy điện thoại cần cài Tailscale)?
- Khi ở xa nhà, bạn muốn CF Access là lớp đăng nhập bắt buộc (hai lớp: CF + DSH) hay chỉ dựa vào DSH Remote connection (QR/pairing)?
- Có cần tối ưu riêng layout panel vt-agents cho màn hình dọc không, hay chấp nhận layout desktop thu gọn của DSH?