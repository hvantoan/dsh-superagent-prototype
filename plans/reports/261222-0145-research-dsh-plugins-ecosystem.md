# Nghiên cứu: Hệ sinh thái plugin cho DeepSeek Harness (DSH)

**Thời điểm:** 2026-12-22 01:45 (Asia/Saigon) · **Người làm:** MausBot (CHEF, khối General) — yêu cầu "Nghiên cứu thêm về các plugin cho dsh bot"
**Phạm vi:** chỉ nghiên cứu (read-only), không cài/gỡ/tắt plugin nào trên máy.
**Dữ liệu:** catalog cộng đồng https://awesome-dsh-plugin.com/plugins.json (snapshot 2026-12-20, 16.705 plugin, 23 nhóm; lượt tải tính trên npm + npmmirror trong cửa sổ 2026-11-20 → 2026-12-19), đối chiếu npm registry và cấu hình thực tế các profile `~/.dsh/profiles/*` trên máy này. Không phải đánh giá bảo mật độc lập: cờ "red line" là chú thích tự động của registry.

## Kết luận ngắn

1. **Chợ plugin DSH rất lớn và đang nở nhanh:** 16.705 plugin (1.526 thêm từ 10/12), nhưng chất lượng rất lệch — plugin top có hàng trăm nghìn lượt tải, còn phần lớn gần như không ai dùng. Nên chọn theo nhu cầu cụ thể, không "cài cho đủ".
2. **Máy này đã có chợ và vài plugin tốt trên profile `web`** (`dshmarket` v1.88.7, `@liustack/modsearch`, `@tt-a1i/archify-dsh`, `@linxin666/dsh-web-all` + task-board); **profile chính `vt-agents` (agents.henmio.com) chưa có chợ** — chỉ có plugin tự viết + 3 plugin cộng đồng. Mọi thao tác cài đặt nên làm qua CLI `dsh plugin --profile vt-agents add <pkg>` sau khi thử ở profile `verify`/`web`.
3. **Rủi ro lớn nhất không phải chất lượng mà là quyền:** 1.708 plugin bị registry gắn cờ, 1.270 plugin "đọc được credential/bí mật VÀ có quyền mạng" — kể cả vài plugin top đầu (dsh-union-search, dsh-mnemon, dsh-vision-router, dsh-ops). Boot DSH là "tất cả hoặc không" — một plugin lỗi thời có thể chặn cả profile `vt-agents`. Vì vậy: ưu tiên plugin **không có red line**, kiểm tra capability trước, cài 1 cái một, có phương án gỡ (`dsh-undo-savepoint`, `dsh-plugin-health`).
4. **Đáng xem nhất cho hệ bot của anh Toàn:** `dsh-context` (quan sát ngữ cảnh/chi phí, được DSH chính thức giới thiệu), `billion-context` (nén ngữ cảnh, chính thức), `dsh-cost-meter` / `dsh-budget` (theo dõi & chặn chi phí), `cc-safety-net` / `dsh-permission-rules` (chặn lệnh nguy hiểm, khóa .env/SSH key), `dsh-rewind`, `dsh-undo-savepoint` (cứu hộ cấu hình), `dsh-sentry` (đọc Sentry read-only — hợp với Ops Watch), `dsh-drawai` / `archify` (sơ đồ), `dsh-univer-office` / `dsh-ppt` (tài liệu). Tích hợp Jira có nhưng đều đọc token + gọi mạng, ít người dùng → chưa nên thay quy trình Jira hiện tại. **Không có plugin Zalo nào** trong catalog.

## 1. Bức tranh tổng thể

| Nhóm | Số plugin | Top đáng chú ý (lượt tải / ★) |
|---|---:|---|
| ui | 3.343 | — |
| tools | 2.450 | dsh-windows-mcp, dsh-mcp-connector (201k / 165★), dsh-ffmpeg, dsh-drawai (34k / 1.162★) |
| session | 1.323 | billion-context (3,38M / 9.568★), dsh-context-compression-improved (311k), dsh-manage-session (278k), dsh-rewind (99k / 359★) |
| workflow | 1.092 | dsh-agent-compare (461k / 583★), dsh-studio (42k / 43★, bảng đa agent theo vai trò), @nanmicoder/dsh-agent-teams (99k / 3.391★) |
| dev | 904 | dsh-mcp-registry (223k), dsh-skills-manager (165k / 690★), dsh-preset-doctor (132k), dsh-plugin-health, dsh-undo-savepoint (9,7k / 214★) |
| usage | 870 | dsh-context (737k / 5.668★), dsh-cost-meter (324k / 863★), balance-dsh (16k), dsh-budget (9,4k) |
| model | 848 | dsh-llm-openai-completions (367k, adapter gateway OpenAI-compatible), dsh-thinking-levels (301k) |
| memory | 681 | dsh-prime-memory (307k / 90★, không red line), dsh-mnemon (249k / 1.289★, có red line), dsh-auto-memory (17k / 217★) |
| skill | 611 | dsh-skill-harbor (265k, có audit bảo mật skill), dsh-agency-agents (79k / 316★) |
| theme / fun / notify | 591 / 547 / 511 | dsh-notify-me (56k / 206★), dsh-web-push-notification (đã có ở vt-agents) |
| remote | 450 | dsh-mobile-plugin (12,1M / 1.035★), ds-harness-remote (215k / 4.895★), dsh-pocket (43k / 3.370★), dsh-tg-bridge (17k) |
| security | 433 | dsh-perm-gate (356k), cc-safety-net (261k / 2.259★), dsh-trust-check (34k), dsh-permission-rules (11k / 139★), dsh-auto-review |
| docs | 353 | dsh-univer-office (118k / 813★), dsh-ppt (77k / 95★), archify-dsh (66k / 112k★), dsh-mermaid |
| browser / vision | 300 / 280 | dsh-browser-cdp (458k / 90★), dsh-union-search (381k), modlens (239k / 5.206★), dsh-vision-router (94k / 1.330★) |
| git | 245 | @michengai/dsh-code-review (37k), dsh-config-sync (33k), dsh-ide-git (29k) |
| voice / identity / market / agi / wsl | 244 / 199 / 191 / 148 / 91 | dsh-im (165k / 4.147★, 9 kênh IM), dshmarket (1,89M / 15,1k★), dsh-m v0.13.2, dsh-orchestrator (28k), dsh-proactive (7,5k) |

Ghi chú: con số tải là trong 30 ngày và gộp npm + mirror Trung Quốc; sao GitHub lấy ngày 20/12.

## 2. Hiện trạng trên máy (đã kiểm tra file cấu hình)

| Profile | Cổng / URL | Plugin đang bật |
|---|---|---|
| `web` | 3080 | `dshmarket` 1.88.7, `@liustack/modsearch`, `@tt-a1i/archify-dsh`, `@linxin666/dsh-web-all` 0.4.29 + task-board (đang tắt trong market state), `dsh-plugin` |
| `vt-agents` | 127.0.0.1:3082 · https://agents.henmio.com/ | nền `@deepseek-ai/dsh-base` + `dsh-web-app`, `vt-agents` (repo local), `dsh-session-auto-resume`, `dsh-client-ui-connectors`, `dsh-plugin`, `dsh-experimental-forge-bundle`, `dsh-notion`, `dsh-better-sidebar`, `dsh-web-push-notification`, và 4 plugin local: `agent-browser-sidebar`, `context-voice-input`, `single-user-auth`, `coastal-teal-theme` |
| `superagent`, `acp`, `verify` | — | chỉ nền, chưa thêm gì |

Việc cài đặt đi qua pnpm trong thư mục profile: `dsh plugin --profile <tên> add <gói>`; plugin được khai trong `package.json` → `dsh.profile.bundles`. Các plugin local của `vt-agents` là link trực tiếp vào `~/workspace/dsh-superagent/plugins/*`.

## 3. Bảng gợi ý theo nhu cầu

Cột "Red line" = registry gắn cờ "đọc credential + có mạng" (R) hoặc cờ khác (⚠). Không có nghĩa là độc hại, nhưng phải coi là code bên thứ ba chạy toàn quyền trên máy.

### A. Vận hành & chi phí — ưu tiên cao cho bot chạy nền
| Plugin | Vì sao | Tín hiệu | Red line |
|---|---|---|---|
| **dsh-context** v0.98.0 (npm mới hơn snapshot) | Trang Insights: cơ cấu ngữ cảnh, token, cache hit, cost, heatmap hoạt động, tool/skill nào được nạp; tab Context theo phiên; Fleet cho cây agent–subagent; lệnh `/context`. npm `engines.dsh` ghi rõ tương thích `0.3.0-rc.2+`. "DSH chính thức giới thiệu". | 737k · 5.668★ | Không |
| **billion-context** | Nén ngữ cảnh chính thức, tiết kiệm token ~5×, phiên dài hàng tháng. | 3,38M · 9.568★ | Không |
| **dsh-cost-meter** | Chi phí theo phiên/ngày, ngân sách + %, số dư chính thức, dashboard lịch sử. (Snapshot có 2 bản trùng tên khác owner — kiểm tra kỹ gói trước khi cài.) | 324k · 863★ | Không |
| **dsh-budget** | Hạn mức theo model/phiên/tháng, chặn khi vượt. | 9,4k · 13★ | Không |
| **dsh-session-guard** | Tự tạm dừng phiên giờ cao điểm, tự chạy lại giờ thấp điểm — chỉ hữu ích nếu dùng tài khoản DeepSeek tính giá theo giờ. | 158k · 13★ | Không |
| **dsh-unlag** | Nút refresh UI web/desktop, thay code plugin đang chạy mà không mất phiên. | 48k · 145★ | Không |
| **dsh-proactive** | Model tự đặt báo thức (một lần/định kỳ/cron), đánh thức phiên nguội; có giới hạn giờ yên tĩnh + ngân sách/ngày. | 7,5k · 18★ | n/a |

### B. An toàn & kiểm soát — nên có trước khi mở cho nhiều người dùng
| Plugin | Vì sao | Tín hiệu | Red line |
|---|---|---|---|
| **cc-safety-net** v2.10.1 | Chặn trước khi chạy: lệnh Git/phá hủy file, truy cập SSH key, `.env`. Bản port từ Claude Code. | 261k · 2.259★ | R (tự thân nó đọc secret để chặn) |
| **dsh-permission-rules** | Luật allow/deny/ask kiểu Claude Code bằng YAML theo tên tool, tham số, đường dẫn, danh tính agent; có audit + dry-run. | 11k · 139★ | Không |
| **dsh-trust-check** | Liệt kê minh bạch capability, đích mạng, script cài của plugin đã cài kèm `file:line`; chỉ công bố, không phán xét. | 34k · 3★ | Không |
| **dsh-perm-gate** | Cổng quyền P0–P4 cơ học trước, có duyệt tay; nhưng bị gắn cờ IP `169.254.169.254` (metadata cloud). | 356k · 11★ | ⚠ |
| **dsh-credential-vault / dsh-vault / dsh-privacy-gateway** | Kho bí mật cục bộ / che secret, cookie, PII trước khi gửi model. | 7–8k | — |

### C. Chống "chết boot" & cứu hộ cấu hình
| Plugin | Vì sao | Tín hiệu |
|---|---|---|
| **dsh-undo-savepoint** | Mỗi thay đổi cấu hình tự chụp bản; undo/redo/khôi phục từ WebUI hoặc CLI offline kể cả khi boot hỏng. | 9,7k · 214★ |
| **dsh-plugin-health** | Sửa plugin bị bỏ lại sau nâng cấp DSH: diễn tập từng plugin trong home tạm, cấp miễn trừ đúng phiên bản, từ chối nếu không boot được. | 13k · 8★ |
| **dsh-drydock** | Quản lý plugin + lớp cứu hộ ngoài engine, undo 20 thao tác gần nhất. | 6k · 12★ |
| **dsh-plugin-gating-hub** (`@noob-stupid/dsh-plugin-console`) | Kiểm tra hợp đồng định dạng phiên trước khi nâng cấp DSH, tự rollback, tự cô lập plugin gây hỏng boot. | 27k · 139★ |
| **dsh-concierge** / **dsh-aupdate** | Tự kiểm tra & cập nhật plugin theo lịch, rollback được. | 15k / 20k |
| **dsh-config-sync** · **dsh-profile-config-sync** | Sao lưu cấu hình DSH (profile, prompt, skill, plugin, phiên) vào Git để đồng bộ nhiều máy. | 33k / 6,8k |

### D. Trợ lý & tài liệu (hợp cho PM/BA/UX trong hệ bot)
| Plugin | Vì sao | Tín hiệu | Red line |
|---|---|---|---|
| **dsh-univer-office** | Môi trường văn phòng thật: bảng tính, tài liệu, slide, canvas, bảng quan hệ trong một runtime. Do dream-num (Univer) phát hành. | 118k · 813★ | ⚠ http:// tới sharejs.org |
| **dsh-ppt** | 13 tool tạo slide HTML/PPTX sửa được, 24 theme, nhập PPTX/Word/Excel/CSV. | 77k · 95★ | ⚠ http:// tới schemas.openxmlformats.org |
| **dsh-drawai** v0.5.5 | Canvas sơ đồ .drawio trong sidebar + 2 tool agent đọc/sửa file vẽ tại chỗ, không mất định dạng. | 34k · 1.162★ | Không |
| **archify-dsh** | Sơ đồ kiến trúc/quy trình/tuần tự từ repo — đã cài ở `web`. | 66k | Không |
| **dsh-mermaid** | Render khối mermaid thành SVG trong chat. | ít | Không |
| **dsh-agent-compare** | So sánh 2–6 câu trả lời/trang/file, chọn mù hoặc công khai, duyệt thay đổi trước khi áp dụng. | 461k · 583★ | Không |
| **dsh-rewind** | Quay lại bất kỳ tin người dùng nào trong cùng cửa sổ, tùy chọn khôi phục file workspace. | 99k · 359★ | Không (chỉ fs-read) |
| **dsh-skill-harbor** · **dsh-skills-manager** | Quản lý, bật/tắt, xóa skill; harbor có audit bảo mật văn bản skill (bỏ ký tự ẩn zero-width/bidi) + kiểm tra ngân sách ký tự. | 265k / 165k | Không |
| **dsh-code-review** (`@michengai/dsh-code-review`) | `/review` sinh subagent độc lập soi diff Git theo phạm vi chọn. | 37k · 19★ | Không |

### E. Tích hợp nghiệp vụ — có nhưng còn mỏng, cân nhắc kỹ
| Nhu cầu | Plugin | Nhận xét |
|---|---|---|
| Sentry | **dsh-sentry** v0.1.1 (npm `engines.node` ok, bundle patch chuẩn) | Read-only: liệt kê project, tìm issue theo org/project, chi tiết issue, event mới nhất kèm stacktrace đã lược biến local, header, body, query string, tag giống secret. 715 tải, 2★, 27/8. Không red line (`network`, `env`). Hợp với nguyên tắc read-only của **Ops Watch**. |
| Sentry | dsh-sentry-plugin v0.5.0 (`dsh-plugins#sentry`) | Bộ tool của Sentry MCP + panel issue có resolve/ignore/assign → **có quyền ghi**, trái quy ước Ops Watch không resolve/ignore. 1,2k tải, 5★. |
| Jira | dsh-plugin-jira v0.1.12 | `/jira-do` lấy ticket rồi tạo branch, `/jira-comment` đăng comment; tool `jira_ticket`, `jira_comment`. Lưu site + email + API token. 2,2k tải, 5★. **Red line credential+network.** Nguy cơ bot tự comment Jira trái quy ước "chỉ khi anh Toàn yêu cầu". |
| Jira | @lornatang/dsh-atlassian v0.1.24 · @gabrielbav/dsh-connectors v0.2.3 · dsh-jira-tasks v1.5.0 | Atlassian Cloud + self-hosted, bảng issue; connector gộp Linear/Jira/Confluence/GitHub/GitLab…; jira-tasks là panel liệt kê issue được giao cho user hiện tại (lọc JQL) — gần với quy ước "chỉ task assign cho anh Toàn". Tất cả đều ~1,6–3k tải, 0–2★. |
| IM | dsh-im v5.14.1 (9 kênh: Feishu, WeChat, DingTalk, WeCom, QQ, Slack, Telegram, Discord, WhatsApp) | Không có **Zalo**, không có chat nội bộ kiểu OpenMausBot → không thay thế được kênh chat hiện tại. Red line. |
| Email | @kuanbandu/dsh-email v0.1.1 · dsh-email (`@mysterycode-liwen/dsh-mail`) v1.5.1 | IMAP/SMTP, đọc bằng PEEK không đánh dấu đã đọc; bản đầu ghi rõ HTTP route thiếu kiểm tra quyền truy cập. Red line. |

Không tìm thấy trong catalog: **zalo** (0 kết quả), **zapier** (0), **n8n** chỉ 2 plugin (dsh-n8n-plugin 1,5k tải).

### F. Bộ nhớ & đa agent — đọc cùng các báo cáo trước
- Trước đây đã kết luận (261217 research-agent-memory, 261219 org-memory): **chưa thêm framework memory/vector DB** cho `vt-agents`; ưu tiên memory phân tầng trên thứ đã có. Các plugin memory top hiện nay: `dsh-prime-memory` (L0–L3 distillation, 10 tool, không red line, 307k tải), `dsh-mnemon` (1.289★, 249k tải, bộ nhớ chia sẻ nhiều agent, nhưng red line credential+network + credentials + dynamic-code), `dsh-auto-memory` (markdown cục bộ, 17k tải, 217★), `dsh-plugin-memory` (markdown + SOUL.md, 34k tải, 52★).
- Đa agent: `dsh-agent-teams` có **hai nhánh trùng tên** (`@nanmicoder/dsh-agent-teams` 3.391★ / `@chenxu233/dsh-agent-teams` 3★) — cảnh báo của tác giả nhánh nhỏ: cài cả hai sẽ đụng cùng một hàng `agent-teams`. `dsh-orchestrator` (coordinator + phiên con, sổ SQLite bền), `dsh-studio` (bảng theo vai trò product/architect/dev/QA), `dsh-agency-agents` (danh bạ chuyên gia làm subagent).
- Browser/voice/theme: đã có báo cáo riêng (dsh-browser-cdp, dsh-ego-browser, dsh-chrome-use, voice mode, theme). Báo cáo này không lặp lại.

## 4. Rủi ro & quy tắc khi chọn plugin

1. **Red line phổ biến nhất:** đọc credential/bí mật + có mạng (1.270 plugin). Capability hay gặp: fs-read (11,5k), fs-write (9,4k), env (9,3k), network (9,3k), shell (6k), credentials (1,5k), llm (1,4k), dynamic-code (896), host-runtime (622), subagent (297). Một plugin "đọc `.env` + gọi mạng" thực chất là một kênh đưa bí mật ra ngoài nếu code xấu.
2. **Tương thích:** bản cài là `0.3.0-rc.3` (bản rc). Trong catalog rất ít plugin khai rõ tương thích rc.3; chỉ xác nhận được qua npm: `dsh-context` (>=0.3.0-rc.2), `dsh-sentry` (bundle patch, không khai `engines.dsh`). Những plugin khác trong báo cáo cần đọc `engines.dsh`/`dsh.compatibility` trước khi cài. Báo cáo org-browser trước đây ghi nhận `dsh-builtin-browser` đòi Node ^24.22.3 trong khi máy đang chạy v24.22.2 — lệch phiên bản là có thật.
3. **Boot all-or-nothing:** cài vào `vt-agents` (đang phục vụ agents.henmio.com) có thể làm sập cả profile. Quy trình an toàn: thử ở `verify` → chạy ổn → mới thêm vào `vt-agents`; cài từng gói để biết gói nào gây lỗi; sao lưu `package.json` + `cordis.patch.yml` trước (hoặc dùng `dsh-undo-savepoint`).
4. **Marketplace cũng là bề mặt rủi ro:** `dshmarket` cài trực tiếp từ registry trên; plugin có HTTP route riêng mà thiếu kiểm tra quyền (registry ghi rõ ở `dsh-email`, `dsh-video-gen`, `dsh-llm-gateway`, `dsh-mail`) thì một trang web mở trong trình duyệt cũng gọi được.
5. **Giấy phép & bảo trì:** cột ★/tải thấp + cập nhật cũ là plugin thử nghiệm; hợp đồng API DSH còn đổi trong dải 0.3.0-rc → dễ vỡ khi nâng cấp.

## 5. Đề xuất bước tiếp theo (chờ anh Toàn chốt, em chưa cài gì)

- **Đợt 1 — quan sát, rủi ro thấp:** `dsh-context`, `dsh-cost-meter` (hoặc `dsh-budget`) trên profile `verify` rồi `web`; xem token/chi phí thực tế của các phiên bot trước khi lên `vt-agents`.
- **Đợt 2 — lá chắn:** `cc-safety-net` + `dsh-permission-rules` + `dsh-trust-check` cho `vt-agents` trước khi mở cổng cho người dùng khác; kèm `dsh-undo-savepoint`.
- **Đợt 3 — chức năng:** `dsh-sentry` (read-only) vào profile phục vụ giám sát; `dsh-rewind`, `dsh-drawai`, `dsh-mermaid`, `archify` cho công việc PO/UX.
- **Không làm ngay:** tự động hóa Jira qua plugin (red line + dễ vi phạm quy ước comment), memory framework, IM bridge (không có Zalo).
- Mỗi đợt: cài 1 plugin → `dsh --profile verify` khởi động lại → kiểm tra log → nếu xanh mới sang bước sau. Cần anh Toàn đồng ý vì đây là thay đổi trên máy chủ/agent đang chạy.

## 6. Nguồn

- Registry: https://awesome-dsh-plugin.com/plugins.json (bản tải lúc nghiên cứu, `updated: 2026-12-20`, `count: 16705`).
- npm registry: `registry.npmjs.org/<gói>/latest` cho `dsh-context`, `dsh-sentry`.
- File trên máy: `~/.dsh/profiles/{web,vt-agents,superagent,acp,verify}/package.json`, `cordis.patch.yml`; `~/.dsh/profiles/web/.dsh-market/state.json`.
- Báo cáo cùng thư mục: `261218-1715-research-dsh-plugin-org-browser.md`, `261217-1645-research-agent-memory.md`, `261219-0133-research-org-memory-multi-project.md`, `261220-1645-research-dsh-agent-browser-integration.md`, `261221-0044-research-dsh-context-aware-voice-input.md`, `261221-1415-research-dsh-theme.md`, `261221-1014-research-dsh-login-mechanism.md`.
