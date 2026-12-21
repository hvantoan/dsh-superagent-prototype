# Nghiên cứu: tự viết cơ chế đăng nhập cho DSH Web

**Thời điểm:** 2026-12-21 10:14 (Asia/Saigon)
**Phiên bản kiểm chứng:** DeepSeek Harness 0.3.0-rc.3 cài tại `/home/vif/.npm-global/lib/node_modules/@deepseek-ai/dsh`, profile đang dùng `superagent`.
**Phạm vi:** câu hỏi "có thể viết cơ chế đăng nhập cho DSH không" — chỉ đánh giá extension point của bản đang cài, không sửa code hay profile.

## Kết luận ngắn

**Có.** DSH không có sẵn tài khoản người dùng, nhưng có extension point chính thức để cắm một cơ chế xác thực riêng. Mức khả thi phụ thuộc vào mục tiêu:

| Mục tiêu | Khả thi | Khối lượng |
|---|---|---|
| Một cổng đăng nhập dùng chung (mật khẩu, OIDC/SSO), ai đăng nhập cũng là owner | Rất khả thi, khoảng một host plugin nhỏ | ~100–200 dòng + trang login |
| Nhiều người dùng, mỗi người principal riêng, giới hạn Session/Workspace | Khả thi nhưng phải tự thiết kế RBAC | Lớn: thêm principal kind, RemoteAccess policy, UI readonly |
| Không viết code DSH | Đặt OAuth proxy (Cloudflare Access, oauth2-proxy, Authelia…) trước listener | Cấu hình proxy |

Điểm cốt lõi: mọi request HTTP và upgrade WebSocket của Web UI đều đi qua `connection.authentication.authenticate(request)`; một provider xác thực cookie/token của bạn trả về `PeerScope` là đủ để toàn bộ `/api` và `/api/remote.mux` hoạt động. Không cần sửa Gateway, WebServer hay client.

## Cơ chế hiện có (điều kiện cần biết trước khi viết)

1. Request vào WebServer → kiểm tra Host/Origin → route `auth` (`required`/`anonymous`/`deny`) → `webserver/authorize` → Connection thử lần lượt các `AuthenticationProvider` đã đăng ký, lấy Peer sống đầu tiên; không có thì 401, provider ném lỗi thì 503.
2. Provider là một hàm **đồng bộ** `authenticate(request) => PeerScope | undefined`; nó chỉ thấy headers, method, URL, signal/socket, không thấy body. Kiểm tra mật khẩu phải nằm ở route login riêng; provider chỉ verify cookie/token đã ký.
3. Peer tạo bằng `ctx.connection.createPeer({ principal, interactions })`. Browser cần `interactions: 'answer'` để mở `$events`/WebSocket; `principal: { kind: 'owner' }` cho toàn quyền.
   - Với principal không phải owner, Gateway gọi `ctx.remoteAccess.decide()` cho từng method; chưa có policy thì `remote-access/denied` (`no-allow`). Route exact `/api/...` cũng 403 với non-owner.
4. Trang login mặc định tại `/` do plugin `remote-connection` (`@deepseek-ai/dsh-client-remote-connection`) sở hữu, chỉ có form Token và pairing/QR. Plugin của bạn không tự chen form vào đó; chọn một trong hai: (a) middleware `webserver/request` chuyển người chưa đăng nhập sang `/login` của bạn, hoặc (b) tắt row `remote-connection` và tự phục vụ trang `/`.
5. `authentication-token` (row trong Web bundle) vẫn là credential owner hợp lệ nếu còn bật — launch token, login link, QR và pairing đều cho quyền owner. Nếu thay hẳn bằng login riêng thì phải tắt/chặn các đường này, nếu không chúng là cửa hậu.
6. Row auth hiện tại trong Web bundle (`dsh-web-app/cordis.patch.yml`): `authentication-token` (dòng 274), `remote-connection` (dòng 395). Patch profile có thể đặt `disabled: true`.

## Mẫu tối thiểu (một mật khẩu, trả về owner Peer)

```ts
export const inject = ['webServer', 'connection']

export function apply(ctx: Context) {
  const logins = new Map<string, PeerScope>()

  ctx.webServer.register({
    kind: 'exact', path: '/login', auth: 'anonymous',
    handler: async (req, res) => {
      if (req.method === 'POST') {
        if (!checkPassword(await readForm(req))) { res.writeHead(401).end(); return }
        const id = randomUUID()
        const peer = ctx.connection.createPeer({
          principal: { kind: 'owner' },
          interactions: 'answer',
        })
        logins.set(id, peer)
        res.writeHead(303, {
          location: '/',
          'set-cookie': `dsh_login=${sign(id)}; HttpOnly; Secure; SameSite=Lax; Path=/`,
        }).end()
        return
      }
      res.writeHead(200, { 'content-type': 'text/html' }).end(loginHtml)
    },
  })

  ctx.connection.authentication.register({
    authenticate(request) {
      const id = verifyCookie(request.headers, 'dsh_login')
      return id === undefined ? undefined : logins.get(id)
    },
  })
}
```

Đây là sketch, chưa chạy: `handler` nhận `IncomingMessage`/`ServerResponse` và phải tự đọc body (route `resource` chỉ phục vụ GET/HEAD); `sign`/`verifyCookie` phải dùng HMAC hoặc JWT với secret lưu ngoài code, có hạn; cần thêm route `/logout` xoá cookie và dispose Peer. Không lưu mật khẩu plaintext. TLS là bắt buộc để cookie `Secure` hoạt động đúng.

Precedent chuẩn hơn là `dsh-host-authentication-token/src/index.ts` và `dsh-client-remote-connection/src/remote-sessions.ts`: cả hai đăng ký provider, giữ một Peer cho một login, đăng ký lại khi còn request/WebSocket mở và dispose khi logout/hết hạn.

## Nếu cần nhiều người dùng thật

- Khai báo principal kind riêng qua `declare module '@deepseek-ai/dsh-typert-protocol' { interface PrincipalMap { ... } }` (xem `viewer-principal.ts` của liveshare: kind `share-viewer`).
- Đăng ký policy bằng `ctx.remoteAccess.registerPolicy(kind, { bindings(principal), explain(request) })`, cấp role theo resource `global`, Workspace, Session; gọi `invalidate(principal)` khi quyền đổi. Liveshare đã làm đúng mô hình này (`share-host.ts` dòng 344).
- UI client đã có sẵn hook ẩn/hiện action theo grant (`ctx.remoteAccess.whenAccess`, `useSessionAccess`…), nhưng mọi phần đặc thù của bạn (ai thấy Workspace nào, ai gửi message vào Session nào, attachment store dùng chung) vẫn phải tự định nghĩa. Đây là phần chiếm phần lớn công sức, không phải phần đăng nhập.
- Lưu ý bảo mật: owner Peer = toàn quyền shell/file trên máy host. Không cấp owner cho người dùng không tin cậy; đừng log credential; cookie phải authority-bound và có hạn.

## Khuyến nghị

1. Nếu chỉ cần chặn người lạ: giữ Cloudflare Access/reverse proxy hiện tại — ít code nhất, không có rủi ro tự viết auth.
2. Nếu muốn trải nghiệm login ngay trong DSH cho một nhóm tin cậy: viết một host plugin nhỏ như trên, giữ nguyên Token làm cửa fallback (hoặc tắt nếu muốn single sign-on thuần), dùng SSO/OIDC nếu có.
3. Chỉ làm multi-user/RBAC khi thật sự cần phân quyền theo người; phạm vi đó nên có một plan riêng vì phải định nghĩa policy cho từng loại resource và kiểm thử các đường rò rỉ dữ liệu.

## Nguồn (bản cài 0.3.0-rc.3)

- [dsh-client-connection/src/rpc.ts:111](/home/vif/.npm-global/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-client-connection/src/rpc.ts#L111) — interface `AuthenticationProvider`.
- [dsh-client-connection/src/authentication.ts:27](/home/vif/.npm-global/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-client-connection/src/authentication.ts#L27) — registry `connection.authentication.register()`.
- [dsh-client-connection/src/rpc-host.ts:87](/home/vif/.npm-global/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-client-connection/src/rpc-host.ts#L87) và [:124](/home/vif/.npm-global/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-client-connection/src/rpc-host.ts#L124) — `webserver/authorize` và `createPeer()`.
- [dsh-host-webserver/README.md](/home/vif/.npm-global/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-host-webserver/README.md) — route `auth`, `anonymous`/`required`/`deny`.
- [dsh-host-authentication-token/README.md](/home/vif/.npm-global/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-host-authentication-token/README.md) — token → cookie và lifecycle API Peer.
- [dsh-client-remote-connection/README.md](/home/vif/.npm-global/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-client-remote-connection/README.md) và [src/index.ts:129](/home/vif/.npm-global/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-client-remote-connection/src/index.ts#L129) — trang login `/` và middleware QR.
- [dsh-api-remote-access/README.md](/home/vif/.npm-global/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-api-remote-access/README.md) — policy cho non-owner principal.
- [dsh-experimental-liveshare/src/host/viewer-principal.ts](/home/vif/.npm-global/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-experimental-liveshare/src/host/viewer-principal.ts) — precedent principal kind riêng.
- [dsh-web-app/cordis.patch.yml:274](/home/vif/.npm-global/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-web-app/cordis.patch.yml#L274) — row `authentication-token` và `remote-connection` (dòng 395).

## Câu hỏi còn mở

- Login dùng chung một mật khẩu hay tài khoản theo từng người?
- Xác thực local hay SSO/OIDC (Google, Cloudflare Access, Keycloak…)?
- Có cần giữ launch token/QR/pairing song song làm cửa owner không?
