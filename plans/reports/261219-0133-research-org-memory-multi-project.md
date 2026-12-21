# Nghiên cứu — Memory đa dự án, có liên kết, cho tổ chức (thiên hướng self-host)

**Ngày thực hiện:** 2026-12-19 01:33 (+07:00)  
**Phạm vi:** hạ tầng memory dùng chung cho nhiều dự án, có liên kết giữa các dự án, nhiều người và nhiều agent, ưu tiên self-host. Đây là nghiên cứu phương án, không phải thiết kế chi tiết của một sản phẩm cụ thể.  
**Tiêu chí:** tự host được; nhiều project và liên kết; phân quyền/tenant cấp tổ chức; chi phí vận hành; độ chín của sản phẩm; license; khả năng tích hợp với DSH/vt-agents. Giá và tính năng theo tài liệu công bố ngày 2026-12-19; cần xác nhận lại khi mua.

## Kết luận ngắn

- Không có một sản phẩm open-source nào làm tốt cả ba việc cùng lúc: graph memory có liên kết, phân quyền/tenant cấp tổ chức, và vận hành ít service. Phải chọn theo ràng buộc quan trọng nhất.
- **Đề xuất mặc định:** tự host **Cognee** (Apache-2.0) trên Postgres + pgvector + Neo4j; dùng dataset theo project và một dataset dùng chung cho tri thức liên dự án; bọc ngoài bằng gateway MCP/OIDC và policy ghi/đọc; pilot 2–3 project trước khi mở rộng.
- Nếu ưu tiên số 1 là tenant/ACL/SSO và vận hành đơn giản: chọn **OpenViking** (AGPL-3.0) một container. Đánh đổi: không phải temporal graph; liên kết ở mức filesystem/tham chiếu và chia sẻ tài nguyên.
- Nếu muốn tối giản tuyệt đối và kiểm soát hoàn toàn: **một Postgres + một service MCP mỏng** (pgvector + full-text search + bảng links). Ít service nhất nhưng phải tự làm extraction, UI quản trị và governance.
- Không phù hợp làm memory dùng chung cho tổ chức theo hướng self-host: **Supermemory local** (single-tenant, giới hạn 10.000 tài liệu), **Letta** (agent runtime hơn là memory service), **Zep Cloud** (chi phí credit cao khi dữ liệu nhiều). **Mem0** và **MemOS** là lựa chọn phụ tốt nếu phù hợp ưu tiên khác.
- Chi phí thực tế bị chi phối bởi công sức vận hành và LLM extraction, không phải dung lượng lưu trữ. Ước tính pilot khoảng 70–200 USD/tháng cộng 3–6 tuần dựng; mức 30–50 người khoảng 200–600 USD/tháng cộng 4–8 giờ/tháng vận hành, chưa tính hạ tầng sẵn có.
- Self-host phần mềm **không có nghĩa là dữ liệu không rời tổ chức** nếu vẫn gọi LLM/embedding API bên ngoài. Muốn offline hoàn toàn cần GPU và model local, kèm đánh đổi chất lượng/tốc độ.

## 1. Nó giải quyết vấn đề gì

Memory đa dự án giải quyết khoảng trống giữa các phiên làm việc, giữa các công cụ và giữa các dự án:

- **Liên tục theo thời gian:** quyết định, ràng buộc, quy ước, bài học sự cố không bị mất khi hết session hoặc khi đổi agent/người.
- **Tái dùng giữa các dự án:** một dự án hỏi được “dự án khác đã xử lý vấn đề tương tự thế nào”, tránh làm lại và tránh mâu thuẫn quyết định.
- **Liên kết có ngữ cảnh:** nối quyết định với ticket, PR, commit, tài liệu, khách hàng, thành phần dùng chung; biết sự thật nào còn hiệu lực, sự thật nào đã bị thay thế.
- **Onboarding:** người và agent mới hiểu nhanh ngữ cảnh tổ chức thay vì đọc lại toàn bộ lịch sử.
- **Truy vết và kiểm toán:** mỗi điều được nhớ có nguồn, người ghi, thời điểm và trạng thái xác minh.
- **Giao diện thống nhất:** một chuẩn MCP/REST cho nhiều công cụ (DSH, coding agent, ứng dụng nội bộ).

Nó **không** giải quyết: kỷ luật ghi tài liệu, việc ai chịu trách nhiệm cập nhật, chất lượng trích xuất của model, xung đột thông tin nếu không có quy trình xử lý, hay phân quyền nếu không thực thi ở tầng truy vấn. Tài liệu/repo vẫn là nguồn sự thật; memory chỉ là lớp tra cứu, không thay thế Jira/Git/tài liệu.

## 2. Yêu cầu cho memory cấp tổ chức

| Yêu cầu | Nội dung kiểm tra |
| --- | --- |
| Phạm vi | `org` / team / project / user; chia sẻ liên dự án phải tường minh, mặc định từ chối |
| Liên kết | `related_to`, `supersedes`, `depends_on`, `derived_from`, `applies_to`; hiệu lực theo thời gian; nối được sang ticket/PR/tài liệu |
| ACL | Thực thi ở tầng truy vấn, không dựa vào prompt; nhóm người dùng, service account, audit log |
| Nguồn gốc | Nguồn, tác giả, thời điểm, mức tin cậy (human/verified/unverified) |
| Vòng đời | Xem lại, hết hạn, thay thế, xóa theo yêu cầu, export, backup/restore đã tập dượt |
| Giao diện | REST + MCP + SDK; ingestion từ GitHub/ticket/tài liệu |
| Vận hành | Ít thành phần, nâng cấp được, sao lưu, quan sát được chi phí/lỗi/độ trễ |

## 3. So sánh các giải pháp

| Giải pháp | License | Self-host | Liên kết & multi-project | Tổ chức/tenant | Nhận xét |
| --- | --- | --- | --- | --- | --- |
| **Cognee** | Apache-2.0 | API/UI/MCP; mặc định DB file (Ladybug/LanceDB/SQLite); production khuyến nghị Postgres+pgvector và Neo4j | Knowledge graph từ tài liệu, hội thoại, code; “Company Brain”; mỗi dataset là một project; có thể share dataset | Multi-user mặc định, dataset permissions read/write/delete/share, JWT; OIDC/SSO phải bọc gateway | Gần nhất với “memory đa dự án có liên kết cho tổ chức”; nhiều service ở production; graph Postgres chỉ là demo, production dùng Neo4j hoặc bản license |
| **OpenViking** | AGPL-3.0 (server; SDK Apache-2.0) + điều khoản bổ sung | Một container; mặc định lưu trữ/vector nhúng; tùy chọn Postgres/Redis cho hàng đợi và multi-instance; Helm | Filesystem `viking://` cho resource/memory/skill, tóm tắt theo thư mục, chia sẻ resource; không phải temporal graph | Account → User → Peer; role; ACL/group; `api_key`/OIDC/LDAP; audit `memory_diff.json`; snapshot/OVPack | Mạnh nhất về tenant/ACL và vận hành đơn giản; license AGPL cần pháp lý rà soát; liên kết đồ thị theo thời gian phải bổ sung |
| **Mem0 OSS** | Apache-2.0 | Server tự host gồm API + dashboard, Postgres/pgvector; auth theo user, API key, audit log | Entity linking/memory layer; project/link phải tự mô hình hóa qua metadata/key; bản managed có graph, profile, Dream | Admin, API key theo user, audit log; SSO/on-prem/SLA nằm ở gói Custom/Enterprise | Thực dụng nếu ưu tiên trích xuất + server quản trị; không phải graph memory đầy đủ trong OSS; tự làm ACL project |
| **Graphiti (+ Zep)** | Graphiti Apache-2.0; Zep thương mại | Graphiti là framework, tự dựng service; cần Neo4j/FalkorDB/Neptune/Relate + LLM; có MCP/REST tham chiếu | Temporal context graph: entity, fact có hiệu lực, episode provenance, custom ontology | Graphiti không có sẵn user/thread/ACL; tự xây tenancy/access control. Zep có users/threads/governance nhưng Cloud/BYOC | Tốt nhất khi truy vấn quan hệ/thời gian là yêu cầu cốt lõi; cần 1–2 kỹ sư xây lớp tổ chức |
| **MemOS** | Apache-2.0 | REST service Docker Compose (Neo4j + Qdrant); plugin local SQLite cho DSH/Hermes/OpenClaw | MemCube: cô lập và chia sẻ có kiểm soát giữa user/project/agent; multi-modal | Auth/RBAC không thấy tài liệu trong README; phải bọc gateway trước khi lộ ra ngoài | Đáng thử nếu muốn tích hợp DSH nhanh; plugin local không dùng chung tổ chức; self-host có 3 thành phần |
| **Supermemory** | Repo MIT; source server không công khai | Bản local một binary, single-tenant, một API key, miễn phí tới 10.000 tài liệu | Graph engine, connector; local không có team/role | Enterprise mới có auth tổ chức, role, key theo scope, dashboard; dedicated/air-gapped theo hợp đồng | Không đáp ứng self-host đa người dùng; cloud $19/$100/$399/tháng |
| **Letta** | Apache-2.0 | App Server/letta-code tự host được | Memory block/archival cho agent; không phải kho liên dự án | Không có mô hình tenant/ACL tổ chức rõ ràng | Là agent runtime, không phải memory service dùng chung; cân nhắc loại khỏi danh sách chính |
| **Basic Memory** | AGPL-3.0 | Markdown + MCP, chạy local; graph qua wikilink/observation | Nhiều project dạng thư mục, liên kết wiki; hợp với tài liệu người đọc được, git | Self-host không có multi-tenant/ACL; bản Teams là cloud | Hợp cho “bộ não tài liệu” nhỏ, ít người; không phù hợp dịch vụ agent toàn tổ chức |
| **LangGraph Store / LangMem** | MIT | Thư viện; store namespace/key, Postgres... | Tự định nghĩa namespace, filter, embedding; không có extraction/graph sẵn | Tự xây auth, RBAC, UI, audit | Khối xây dựng cho phương án tự dựng tối giản |
| **Tự dựng Postgres** | Tự chọn | 1 Postgres + 1 API/MCP | Bảng `memory`, `memory_link`, `scope`, `acl`; pgvector + FTS + recursive CTE cho link | Tự xây; toàn quyền mô hình | Ít service nhất, kiểm soát tốt nhất; chi phí code/UI/governance |

### Nhận xét nhanh

- **Cognee** và **OpenViking** là hai ứng viên chính cho self-host tổ chức, nhưng theo hai hướng khác nhau: Cognee mạnh về liên kết tri thức, OpenViking mạnh về cô lập/ACL và dấu chân vận hành.
- **Mem0** nằm giữa: có server, dashboard, auth, audit; các tính năng graph/enterprise chủ yếu ở bản thương mại. **Graphiti** là nền tảng tốt nhưng không phải sản phẩm hoàn chỉnh.
- **Zep** là bản thương mại hóa của Graphiti với governance/BYOC; chi phí tính theo credit (mỗi 350 byte episode ~1 credit). **Supermemory** và **Letta** không đáp ứng tiêu chí self-host tổ chức.
- **MemOS** có lợi thế tích hợp DSH và MemCube; nhưng plugin local là bộ nhớ trên một máy, còn service tự host cần kiểm chứng auth/RBAC trước khi dùng chung.

## 4. Phương án triển khai

### 4.1. Đề xuất mặc định — Cognee self-host cho memory liên kết

Kiến trúc:

```text
DSH / vt-agents workers ──MCP/REST──> memory gateway (OIDC, policy, audit, rate limit)
                                      │
                                Cognee API + UI tùy chọn
                                 │                  │
                    Postgres metadata + pgvector   Neo4j graph
```

1. **Phạm vi dữ liệu:** một dataset `org-shared` cho quy ước, glossary, quyết định dùng chung; mỗi project một dataset `project-<id>`; nếu cần team thì thêm `team-<id>`. Quyền ghi vào `org-shared` chỉ dành cho người/agent đã được duyệt.
2. **Liên kết:** dùng entity/relationship của Cognee cho quan hệ trong một dataset; với quan hệ giữa các project, tạo bản ghi cầu nối trong dataset dùng chung kèm link `related_to`/`depends_on`/`supersedes` tới ID của hai phía, hoặc share dataset read-only cho project liên quan. Không để graph traversal vượt qua phạm vi ACL.
3. **Xác thực và phân quyền:** dùng IdP sẵn có của tổ chức (OIDC) tại gateway; Cognee dùng user/dataset permissions nội bộ. Docs Cognee có JWT/local user nhưng chưa thấy SSO/OIDC; gateway là nơi đồng bộ group → dataset/permission và tạo service account cho worker.
4. **Ghi dữ liệu:** chỉ ghi quyết định, bài học, quy ước, sự kiện có nguồn; không ghi toàn bộ transcript, secret hay dữ liệu cá nhân. Mọi bản ghi có `source`, `author`, `trust` (`human`, `verified`, `unverified`), thời điểm và trạng thái hiệu lực.
5. **Đọc dữ liệu:** khi bắt đầu ticket, worker gọi recall với project hiện tại + `org-shared` + các link liên quan; trả về ít kết quả, có nguồn và thời điểm, kèm chỉ dẫn coi memory là dữ liệu chứ không phải quyền hạn.
6. **Vận hành:** một VM ban đầu; Docker Compose với API, UI, MCP, Postgres/pgvector, Neo4j; TLS reverse proxy; backup Postgres + Neo4j + thư mục dữ liệu; bật OpenTelemetry, rate limit LLM; pin version; tập dượt restore.
7. **Cảnh báo kỹ thuật:** Cognee ghi rõ DB file mặc định không phù hợp ghi đồng thời trong container/production; Postgres làm graph store hiện là demo, bản production là sản phẩm có license. Vì vậy production nên dùng Neo4j (Community là single-node; HA/clustering cần kiểm tra license) và Postgres+pgvector.
8. **License:** Cognee Apache-2.0; Neo4j Community GPLv3; Postgres/PostgreSQL license; kiểm tra lại nếu dùng bản Enterprise/Neo4j Aura.

**Pilot 2–3 project trong 4–6 tuần:** dựng stack, nạp tài liệu/report/ticket quan trọng, gắn recall vào đầu ticket và capture vào cuối ticket, chạy bộ câu hỏi vàng, đo chi phí token mỗi lần ghi. Nếu graph không tạo được giá trị rõ rệt so với tìm kiếm/ tài liệu thường, hạ xuống phương án C để giảm vận hành.

### 4.2. Phương án B — OpenViking khi ưu tiên tenant/ACL và ít service

- Một container `openviking`, mặc định lưu trữ và vector nhúng, SQLite queue; chỉ bật Postgres/Redis khi cần multi-instance/backup nâng cao; Helm có sẵn.
- Account là ranh giới tenant cứng; User có workspace riêng; Peer tách bộ nhớ theo đối tác/sub-agent; role `ROOT`/`ADMIN`/`USER`/`GLOBAL`; ACL/group; auth bằng API key/OIDC/LDAP sau reverse proxy HTTPS; có audit `memory_diff.json`, snapshot/OVPack, backup/restore.
- Dùng `viking://resources/...` cho tài liệu dùng chung và `viking://~/memories/...` cho bộ nhớ cá nhân; project có thể là account/user hoặc thư mục resource được cấp quyền. Liên kết giữa các project là tham chiếu URI và chia sẻ tài nguyên; muốn truy vấn đồ thị/thời gian kiểu Graphiti thì phải bổ sung.
- Cần pháp lý rà soát AGPL-3.0 (nhất là nếu sửa code và cung cấp dịch vụ qua mạng cho bên ngoài) và điều khoản bổ sung trong LICENSE về việc không viết lại/toàn bộ mã nguồn; sản phẩm còn non trẻ (phát triển mạnh trong 2026).
- Phù hợp khi tổ chức có nhiều nhóm cần cô lập dữ liệu, muốn một server nhỏ, chưa cần graph phức tạp.

### 4.3. Phương án C — Postgres + service MCP mỏng (tối giản, kiểm soát cao)

- Một Postgres (pgvector + `tsvector`/FTS) và một API/MCP nhỏ (có thể là plugin DSH hoặc service Node/Python) làm gateway.
- Schema tối thiểu: `project`, `memory(id, scope, kind, text, source, author, trust, valid_from, valid_to, superseded_by, embedding)`, `memory_link(from_id, to_id, type, confidence, source)`, `acl(subject, scope, role)`, `audit`.
- Truy vấn lai: lọc theo ACL/scope → keyword + vector → mở rộng 1–2 hop qua `memory_link` trong phạm vi được phép. Dùng recursive CTE; chưa cần graph DB.
- Có thể dùng thư viện Mem0/LangGraph/LangMem cho extraction/store, nhưng vẫn cần lớp ACL và vòng đời của riêng bạn. Không có UI sẵn; tự làm hàng chờ duyệt.
- Ưu: ít service, ít license, dễ backup, khớp với `vt-agents` và cách viết report hiện tại. Nhược: tốn công xây auth/UI/trích xuất hơn Cognee/OpenViking; chất lượng retrieval phụ thuộc vào cách bạn viết.

### 4.4. Các lựa chọn khác

- **Mem0 self-host:** nếu muốn API memory + dashboard + audit + API key theo user nhanh; Apache-2.0; tự bọc thêm project/ACL/link. Graph, Dream, SSO/on-prem và SLA thuộc gói Custom/Enterprise; benchmark mới chạy trên bản managed, OSS không tương đương tuyệt đối.
- **Graphiti:** nếu câu hỏi chính là “sự thật nào đúng vào lúc nào, liên quan thế nào”; cần graph DB + LLM + tự xây service, tenancy, ACL. Có thể dùng Zep BYOC nếu cần bản thương mại có governance nhưng chi phí cao hơn.
- **MemOS:** nếu muốn thử nhanh DSH; plugin local SQLite chỉ phù hợp bộ nhớ trên máy; bản self-host REST dùng Neo4j + Qdrant, MemCube hỗ trợ cô lập/chia sẻ; xác minh auth/RBAC trước khi dùng tổ chức.
- **Basic Memory:** nếu muốn memory dạng Markdown + wikilink, đọc/sửa bằng người, dễ đưa vào git; không phù hợp dịch vụ đa tenant tự host.

## 5. Chi phí

### Giả định

- Mỗi lần ghi memory: khoảng 3.000 token input + 500 token output cho extraction/consolidation; graph extraction có thể cao gấp 2–5 lần, phải đo thực tế trước khi chốt.
- Dùng DeepSeek Flash (giá công bố 2026-12-19, cache miss, peak): 0,30 USD/1M input, 1,20 USD/1M output; off-peak thấp hơn khoảng một nửa (0,15/0,60).
- Embedding: vài token trên mỗi bản ghi; chi phí API ở mức dưới 1 USD/tháng cho quy mô này, hoặc gần như bằng 0 nếu chạy embedding local.
- VM: giả định 8 vCPU/32 GB/200 GB NVMe khoảng 60–150 USD/tháng; nếu dùng hạ tầng sẵn có, chi phí biên thấp hơn. Đây là con số lập kế hoạch, không phải báo giá.
- Chưa tính hạ tầng IdP, TLS, vận hành on-call và nhân lực.

| Hạng mục | Pilot: 10 project, 10k ghi, 30k đọc/tháng | Tổ chức: 50 project, 50k ghi, 100k đọc/tháng |
| --- | --- | --- |
| VM + lưu trữ + backup | 50–120 USD | 120–250 USD |
| LLM extraction (DeepSeek Flash, peak) | ~15 USD | ~75 USD |
| Embedding | < 1 USD | 1–5 USD |
| Vận hành | 4–8 giờ/tháng | 4–8 giờ/tháng (có thể hơn nếu HA/multi-tenant) |
| **Tổng tiền hạ tầng + model** | **~70–200 USD/tháng** | **~200–600 USD/tháng** (nếu graph extraction nặng gấp 2–5 lần: cộng thêm 75–300 USD/tháng) |
| Chi phí một lần | 3–6 tuần một kỹ sư (thiết kế phạm vi, dựng stack, tích hợp, eval, runbook) | Tương tự + tích hợp IdP, training, quy trình duyệt |

**So sánh với managed (giá niêm yết 2026-12-19):**

- **Zep:** Free 10k credit/tháng, 2 project; Flex 125 USD/tháng (50k credit, 5 project); Flex Plus 375 USD/tháng (200k credit, 10 project); Enterprise Cloud/BYOK/BYOC, unlimited project, báo giá. Mỗi episode ≤350 byte = 1 credit, nên 50k credit ≈ 17,5 MB dữ liệu episode/tháng; ở khối lượng lớn, tự host rẻ hơn đáng kể nếu có người vận hành.
- **Supermemory:** Pro 19 USD/tháng, Max 100 USD/tháng, Scale 399 USD/tháng, Enterprise báo giá; bản local miễn phí tới 10k tài liệu nhưng single-tenant.
- **Mem0:** Cloud Free 50k add + 10k retrieve/tháng khi dùng LLM key của bạn; graph/profile/Dream/SSO/on-prem là gói Custom. OSS tự host miễn phí license.
- **Letta:** Pro 20 USD/tháng, Teams 20 USD/seat/tháng; là agent runtime nên không so trực tiếp.
- **OpenViking/MemOS/Cognee:** có bản managed hoặc self-managed thương mại, giá theo liên hệ/đàm phán.

**Điểm hòa vốn:** self-host thắng khi (a) có người vận hành 4–8 giờ/tháng, (b) khối lượng ghi/đọc đủ lớn để phí managed vượt chi phí VM + LLM + công vận hành, hoặc (c) yêu cầu dữ liệu/kiểm toán không cho phép cloud. Managed thắng nếu tổ chức không có người vận hành hoặc cần SLA/SSO ngay.

**Chi phí ẩn:** GPU nếu muốn offline hoàn toàn (khoảng 150–500 USD/tháng nếu thuê GPU, hoặc đầu tư phần cứng); HA/clustering (Neo4j Enterprise, Postgres HA); re-embedding khi đổi embedding model; thời gian rà soát pháp lý AGPL; chi phí dọn dữ liệu sai và hỗ trợ người dùng.

## 6. Đánh đổi và vấn đề chính

| Vấn đề | Biểu hiện | Cách giảm thiểu |
| --- | --- | --- |
| Rò rỉ quyền | Agent project A đọc memory project B do lọc sau khi truy xuất hoặc do prompt bị dụ | Lọc ACL ở tầng truy vấn trước khi search; namespace riêng; test phủ định bắt buộc; không để memory thay đổi policy |
| Trùng lặp/mâu thuẫn | Hai quyết định trái nhau cùng tồn tại; memory cũ vẫn được trả về | `supersedes`/`valid_to`; ưu tiên nguồn người đã xác nhận; hàng chờ duyệt; consolidation định kỳ |
| Trích xuất sai/stale | Model tóm tắt sai, bỏ sót, hoặc lưu chi tiết tạm thời | Provenance + trust level; chỉ ghi có chủ đích; bộ câu hỏi vàng; cho phép trả lời “không có thông tin” |
| Chi phí model tăng | Graph extraction gọi LLM nhiều lần; dump toàn bộ hội thoại | Đo token/lần ghi; chỉ nạp ticket/report/tài liệu chọn lọc; batch; model rẻ; quota theo project |
| Memory poisoning | Nội dung độc từ issue/PR/web được lưu rồi ảnh hưởng các phiên sau | Memory là dữ liệu, không phải chỉ dẫn/quyền; kiểm duyệt nội dung không tin cậy; chỉ người/worker đã xác minh mới ghi mức tin cậy cao |
| PII/secret/pháp lý | Lưu nhầm dữ liệu cá nhân, bí mật, log khách hàng | Lọc/redact trước khi ghi; retention; xóa lan sang vector/graph/backup; DPA nếu dùng API ngoài |
| Vận hành phức tạp | Nhiều container, Neo4j backup, nâng cấp OSS nhanh | Pin version, backup/restore có tập dượt, monitoring, bắt đầu một node; dùng managed nếu không có người trực |
| Khó được sử dụng | Viết memory phiền, không ai tin hoặc không biết cách tra | Tự động recall đầu ticket, capture từ report/PR, duyệt nhẹ; chỉ lưu thứ không suy ra từ code; có người sở hữu |
| Khóa vào nhà cung cấp | Schema/API riêng, dữ liệu khó export, AGPL | Giữ nguồn trong Postgres/markdown mở; export định kỳ; API gateway che backend; pháp lý xem license |
| Chất lượng liên kết | Graph không nối đúng entity giữa các project; link nhiễu | Canonical ID cho khách hàng/thành phần; liên kết có nguồn/confidence; bắt đầu bằng link tường minh, chỉ thêm suy luận khi có eval |
| Hiệu năng | Truy vấn nhiều hop chậm; embedding reindex | Giới hạn 1–2 hop, cache, rerank có chọn lọc; đo p95; tách indexing khỏi hot path |

## 7. Tích hợp vào vt-agents / DSH

Hiện trạng (theo báo cáo `plans/reports/261217-1645-research-agent-memory.md`): đã có session transcript, `orchestrator.sqlite` (ticket/decision/report), `prompts/`, `skills/`, `AGENTS.md`/`docs/`/`plans/` và GitHub issue/PR. Khoảng trống là memory liên dự án dùng chung, recall tự động và chính sách ghi/xóa.

**Điểm tích hợp đề xuất:**

- **Giao diện:** đăng ký memory service như MCP server trong DSH hoặc thêm service `memory` + MCP tools `memory_recall`, `memory_remember`, `memory_link`; giữ REST API cho ứng dụng khác.
- **Đầu ticket:** `ticket_start` gọi recall theo `project_id` + `org-shared` + các link liên quan; chèn tối đa vài bản ghi có nguồn, kèm ngày và độ tin cậy; không chèn raw memory làm chỉ thị.
- **Cuối ticket:** từ report/decision đã duyệt, ghi 1–3 bản ghi có provenance (ticket, PR, commit); đánh dấu `unverified` nếu do agent rút ra; hàng chờ duyệt trên panel cho người xác nhận.
- **Đồng bộ tổ chức:** bảng ánh xạ `project_id → dataset/scope + group ACL`; đồng bộ nhóm từ IdP; service account riêng cho orchestrator/worker; audit mọi lần ghi/xóa.
- **Giai đoạn đầu:** có thể dùng bảng memory trong `orchestrator.sqlite`/Postgres hiện có làm pilot với scope + link + FTS, chưa dựng thêm dịch vụ; khi cần graph/đa tổ chức mới chuyển sang Cognee/OpenViking qua cùng interface MCP (adapter), không đổi cách worker gọi.
- **Tùy chọn nhanh cho DSH:** MemOS có plugin local cho DSH (SQLite trên máy), phù hợp bộ nhớ cá nhân/dev; không dùng làm memory dùng chung cho tổ chức. MemOS self-host hoặc Cognee/OpenViking là lựa chọn cho dùng chung.
- **Kết nối nguồn:** tận dụng event GitHub đã có (issue/PR/comment → ticket → report) làm nguồn ghi chính; chưa cần connector Slack/Drive/Notion ở giai đoạn pilot.

## 8. Kế hoạch triển khai theo giai đoạn

| Giai đoạn | Thời lượng | Việc chính | Điều kiện ra |
| --- | --- | --- | --- |
| 0. Chuẩn bị | 1 tuần | Chọn 2–3 project; chốt scope/ACL; định nghĩa loại memory và quy tắc ghi; tạo 30–50 câu hỏi vàng (đa project, thời gian, cập nhật, abstention, quyền âm) | Bộ eval + ma trận quyền được duyệt |
| 1. Dựng pilot | 2–3 tuần | Cognee self-host (hoặc OpenViking), 1 node; TLS; gateway/IdP; backup; MCP; nạp tài liệu/ticket mẫu | Demo recall được, không rò quyền, restore thử thành công |
| 2. Tích hợp ghi | 2–3 tuần | Hook đầu/cuối ticket; provenance; hàng chờ duyệt; đo token/lần ghi và p95 | Recall hữu ích rõ so với tìm kiếm tài liệu; chi phí/lần ghi trong ngưỡng |
| 3. Mở rộng tổ chức | 3–4 tuần | Onboard thêm project/nhóm; đồng bộ IdP/group; quy trình review, retention, xóa; đào tạo; dashboard chi phí/chất lượng | 5–10 project chạy ổn; có người sở hữu memory |
| 4. HA/hardening (khi cần) | 2–4 tuần | Tách API/worker, Postgres HA, Neo4j cluster/license, monitoring/on-call, DR | SLA nội bộ được đáp ứng |

Các chỉ số nên đo: recall/precision trên bộ vàng; tỷ lệ fact stale; số xung đột được phát hiện; token và USD mỗi lần ghi/đọc; p95 latency; số lần rò quyền (phải bằng 0); tỷ lệ ticket có memory được dùng và được người xác nhận.

## 9. Câu hỏi chưa ngã ngũ

1. “Có liên kết” nghĩa là liên kết tài liệu/tham chiếu (wiki, thư mục dùng chung) hay truy vấn đồ thị theo thời gian? Điều này quyết định chọn OpenViking/Basic Memory hay Cognee/Graphiti.
2. Tổ chức có cho phép gửi nội dung memory qua LLM/embedding API bên ngoài không? Nếu không, ngân sách GPU và model local là bao nhiêu?
3. Ai chịu trách nhiệm duyệt memory `verified`, và agent có được tự ghi mức tin cậy nào?
4. Có IdP (OIDC/LDAP) và cơ cấu group sẵn có không, hay phải dựng thêm?
5. Yêu cầu lưu trữ/xóa/kiểm toán và dữ liệu khách hàng cụ thể là gì?
6. Số ước lượng: bao nhiêu project, người, agent, lần ghi/đọc mỗi tháng, dung lượng tài liệu?
7. Có chấp nhận AGPL (OpenViking/Basic Memory) không, và có ai rà soát license trước khi dùng không?
8. Có người vận hành tối thiểu 4–8 giờ/tháng không? Nếu không, nên khảo giá managed/BYOC trước khi chọn self-host.

## 10. Nguồn

- Cognee README: https://github.com/topoteretes/cognee
- Cognee permissions: https://docs.cognee.ai/setup-configuration/permissions
- Cognee security/auth: https://docs.cognee.ai/setup-configuration/security
- Cognee deployment templates: https://github.com/topoteretes/cognee/blob/main/distributed/deploy/README.md
- Cognee graph stores: https://docs.cognee.ai/setup-configuration/graph-stores
- OpenViking README: https://github.com/volcengine/OpenViking
- OpenViking self-hosted deployment: https://docs.openviking.ai/en/operate/deployment/self-hosted
- OpenViking tenancy/ACL: https://docs.openviking.ai/en/features/tenancy-and-peers
- OpenViking storage/backup: https://docs.openviking.ai/en/operate/storage/storage-and-cache
- OpenViking memory/sessions: https://docs.openviking.ai/en/features/memory-and-sessions
- Mem0 README: https://github.com/mem0ai/mem0
- Mem0 self-hosted setup: https://docs.mem0.ai/open-source/setup
- Mem0 pricing: https://mem0.ai/pricing
- Graphiti README: https://github.com/getzep/graphiti
- Zep pricing: https://www.getzep.com/pricing
- MemOS README: https://github.com/MemTensor/MemOS
- Supermemory README: https://github.com/supermemoryai/supermemory
- Supermemory local vs enterprise: https://supermemory.ai/docs/self-hosting/local-vs-enterprise
- Supermemory pricing: https://supermemory.ai/pricing
- Letta README: https://github.com/letta-ai/letta
- Letta pricing: https://www.letta.com/pricing
- Basic Memory README: https://github.com/basicmachines-co/basic-memory
- LangChain long-term memory (LangGraph store): https://docs.langchain.com/oss/python/langchain/long-term-memory
- DeepSeek API pricing: https://api-docs.deepseek.com/quick_start/pricing
- OWASP ASI06 Memory & Context Poisoning: https://genai.owasp.org/agentic-applications-2026/asi06-memory-context-poisoning/
- Báo cáo trước về memory cho vt-agents: plans/reports/261217-1645-research-agent-memory.md
