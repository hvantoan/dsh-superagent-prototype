# Chuyển Coolify local (192.168.1.75) sang Henmio

Trạng thái: **chờ điều kiện tiên quyết** · Ngày: 2026-12-21

## Mục tiêu và tiêu chí xong

Henmio là nơi quản lý duy nhất. Máy này trở thành một server trong Henmio, mọi resource đang chạy
được tạo lại trên Henmio với dữ liệu giữ nguyên, rồi Coolify local bị gỡ.

Xong khi: các resource bên dưới hiện trong Henmio ở trạng thái running/healthy, dữ liệu
pg-shared/rabbitmq/typesense/redis khớp bản sao lưu, `fmstest.henmio.com` trả về app, và các
container `coolify`, `coolify-db`, `coolify-redis` local đã dừng.

## Hiện trạng (kiểm kê 2026-12-21)

| Project local | Resource | Loại | Dữ liệu / cổng |
| --- | --- | --- | --- |
| fms-bot | fms-web-ai-chatbot | App Dockerfile, repo private `FMS-Software-Team/FMS.WebApp` nhánh `feat/ai-chat-panel`, deploy key | domain `fmstest.henmio.com`, 14 env |
| fms-bot | fms-ai-copilot | Service compose (7 container: app, man-api, operation-api-net, consumer-worker, report, typesense, operation-api) dùng image build tại máy | volume typesense; cổng 18080–18082; 17 env |
| shared-services | rabbitmq-shared | Service compose | volume rabbitmq-data; cổng 5672 |
| shared-services | pg-shared | DB timescaledb pg17 | volume postgres-data |
| intec-preview | tms-redis / redis-shared | DB redis 7 | volume redis-data |
| intec-preview | tms-be, tms-web | App Dockerfile, repo private | **không có container đang chạy** |
| My first project | inboxos-trial | App compose | **không có container đang chạy** |

- Henmio: Coolify 4.7.13 (cùng bản), một server "Inet" (máy cài Henmio), GitHub source chỉ có
  "Public GitHub". Token MCP hiện **chỉ đọc**.
- Máy này: sshd trên cổng 2222, IP LAN 192.168.1.75, Tailscale 100.68.212.15, IP public
  115.79.58.245 (sau NAT). Cổng 80/443 trên IP thường đang trống. Proxy Coolify local nghe 9080/9443.
- `fmstest.henmio.com` đi qua Cloudflare nhưng không có trong `/etc/cloudflared/config.yml` của máy
  này, nên chưa rõ đường vào (tunnel khác hoặc cấu hình trên dashboard).

## Rủi ro chính

- Henmio cài `coolify-proxy` và `coolify-sentinel` lên server mới. Hai tên này đang được Coolify
  local dùng, nên **phải dừng proxy/sentinel local trước khi validate server trong Henmio**.
- Resource tạo lại trên Henmio có UUID mới, nên tên volume mới. Dữ liệu phải chép từ volume cũ.
- Cổng 5672, 18080–18082 trùng giữa container cũ và mới: dừng cái cũ ngay trước khi deploy cái mới.
- Repo private cần deploy key hoặc GitHub App trên Henmio.
- Có thời gian gián đoạn cho fms-bot và các dịch vụ dùng pg-shared/rabbitmq.

## Các bước

1. **Sao lưu** (không gián đoạn): `pg_dumpall` pg-shared; tar các volume rabbitmq, typesense, redis;
   xuất compose raw của 2 service và env của từng resource ra thư mục quyền 600 ngoài repo;
   ghi lại deploy key đang dùng.
2. **Mở đường SSH** từ Henmio tới máy này (Tailscale, hoặc Cloudflare tunnel SSH mà Coolify hỗ trợ),
   thêm public key của Henmio vào `authorized_keys` của user có quyền docker.
3. **Dừng control plane local**: `coolify`, `coolify-db`, `coolify-redis`, `coolify-sentinel`,
   `coolify-proxy` (giữ nguyên `/data/coolify` để quay lại). Container app vẫn chạy.
4. **Thêm server vào Henmio**: private key, server (IP, cổng 2222, user), validate, kiểm tra proxy.
5. **Tạo lại resource theo thứ tự phụ thuộc**: pg-shared (khôi phục dump) → rabbitmq-shared
   (chép volume) → redis → fms-ai-copilot (compose raw, image có sẵn tại máy, chép volume
   typesense) → fms-web-ai-chatbot (git + deploy key, domain). Mỗi resource: dừng container cũ,
   deploy cái mới, kiểm tra health.
6. **Định tuyến**: trỏ `fmstest.henmio.com` vào proxy mới (80/443 trên máy này).
7. **Gỡ Coolify local** sau vài ngày chạy ổn: xóa container cũ và stack Coolify local.

Quay lại: khởi động lại stack Coolify local từ `/data/coolify`, chạy lại container cũ, xóa server
khỏi Henmio.

## Câu hỏi còn mở

- Henmio có kết nối được tới máy này không (máy Henmio có trong tailnet không)?
- Cấp token Henmio có quyền `write` + `deploy`, hay bạn tự làm các bước trong giao diện?
- Có chuyển cả tms-be, tms-web, inboxos-trial (đang không chạy) không?
- `fmstest.henmio.com` hiện đi vào máy này bằng đường nào?
- Khung giờ gián đoạn chấp nhận được?
