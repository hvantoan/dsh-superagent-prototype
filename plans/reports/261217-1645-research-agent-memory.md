# Research — Phương pháp quản lý memory cho vt-agents (orchestrator + worker)

**Ngày thực hiện:** 2026-12-17 16:45 (+07:00)  
**Phạm vi:** cách quản lý bộ nhớ dài hạn cho hệ agent `vt-agents` (main Session orchestrator + Executor worker, state SQLite, GitHub tickets, prompts/skills), chưa phải triển khai code.  
**Tiêu chí đánh giá:** độ phù hợp với kiến trúc hiện tại, chi phí vận hành, mức độ kiểm chứng được, bảo mật, và khả năng bắt đầu nhỏ rồi mở rộng.

## Kết luận ngắn

Không nên thêm ngay một framework memory hay vector DB. Với `vt-agents`, thứ phù hợp nhất là **memory phân tầng dựa trên những gì đã có**: session transcript + prompt/skill (working memory), `orchestrator.sqlite` (episodic: ticket/report/decision), và repo `docs/` + `plans/` + `AGENTS.md` (project memory). Nâng cấp trước tiên nên là một lớp **curated memory nhỏ, có scope theo project, ghi có chủ đích, có provenance và thời hạn**, đọc on-demand; chỉ thêm embeddings/graph khi dữ liệu đủ lớn hoặc câu hỏi cần quan hệ/thời gian mà tìm kiếm từ khoá không trả lời được.

## Mục lục

1. [Các cách quản lý memory phổ biến](#1-các-cách-quản-lý-memory-phổ-biến)
2. [Khuôn mẫu memory theo loại](#2-khuôn-mẫu-memory-theo-loại)
3. [Benchmark và bằng chứng](#3-benchmark-và-bằng-chứng)
4. [Rủi ro bảo mật](#4-rủi-ro-bảo-mật)
5. [Đối chiếu với vt-agents](#5-đối-chiếu-với-vt-agents)
6. [Đề xuất phương án](#6-đề-xuất-phương-án)
7. [Câu hỏi chưa ngã ngũ](#7-câu-hỏi-chưa-ngã-ngũ)
8. [Nguồn](#8-nguồn)

## 1. Các cách quản lý memory phổ biến

### 1.1 Phân tầng kiểu hệ điều hành — MemGPT / Letta

MemGPT coi context window như "RAM" và thêm bộ nhớ ngoài như "đĩa": agent tự chuyển dữ liệu giữa main context và external storage bằng function calls, dùng interrupt để điều phối. Letta (triển khai thương mại hoá của MemGPT) tách rõ:

- **Memory blocks**: các khối văn bản có label/description, nằm thường trực hoặc gắn vào agent; có thể sửa qua API, chia sẻ giữa nhiều agent, hoặc detach khỏi context mà không xoá.
- **Archival memory**: dữ liệu dài hạn do agent *chủ động* ghi vào (facts, knowledge, reference), tìm kiếm khi cần.
- **Conversation search**: tìm trong lịch sử hội thoại thật, không cần agent tự trích xuất — dùng cho "trước đây đã nói gì".

Điểm đáng học: tách **memory chủ động (curated)** khỏi **lịch sử thô (historical)**; context thường trực nên nhỏ và có nhãn rõ.

- https://arxiv.org/abs/2310.08560 (MemGPT)
- https://docs.letta.com/v1-sdk/memory/memory-blocks/
- https://docs.letta.com/v1-sdk/memory/archival-memory/
- https://www.letta.com/

### 1.2 Trích xuất + hợp nhất + truy xuất — Mem0

Mem0 động hoá việc **extract, consolidate, retrieve** thông tin nổi bật từ hội thoại, có biến thể graph để lưu quan hệ giữa các phần tử. Trên LOCOMO, nhóm tác giả báo cáo cải thiện tương đối 26% LLM-as-a-Judge so với OpenAI memory, graph memory thêm ~2% điểm, p95 latency thấp hơn 91% và tiết kiệm >90% token so với full-context.

Cảnh báo: đây là benchmark và kết quả do nhóm tác giả/ nhà cung cấp công bố; cách đo "OpenAI memory" là một baseline tự chọn, không nên đọc là so sánh tuyệt đối cho mọi workload.

- https://arxiv.org/abs/2504.19413
- https://github.com/mem0ai/mem0

### 1.3 Temporal knowledge graph — Zep / Graphiti

Zep dùng Graphiti làm engine knowledge graph có tính thời gian: tổng hợp dữ liệu phi cấu trúc (hội thoại) và có cấu trúc (business data) đồng thời giữ quan hệ lịch sử — tức là biết "sự thật này đúng từ lúc nào, thay đổi thế nào". Trên DMR: 94.8% vs 93.4% của MemGPT; trên LongMemEval: cải thiện tới 18.5% và giảm 90% latency so với baseline (theo paper).

Hợp khi fact hay đổi theo thời gian hoặc cần truy vấn quan hệ (ai làm gì, từ khi nào). Không nên là lựa chọn đầu tiên nếu chỉ cần nhớ vài quy ước dự án.

- https://arxiv.org/abs/2501.13956
- https://help.getzep.com/graphiti/getting-started/welcome

### 1.4 Hot-path vs background + namespace — LangMem / LangChain long-term memory

LangMem phân biệt:

- **Conscious formation** (hot-path): agent chủ động gọi tool ghi memory ngay trong lúc làm việc.
- **Subconscious formation** (background): trích xuất/ cập nhật memory sau, không chặn tác vụ chính.

Lưu trữ theo **namespace + key** (ví dụ `("org", user_id, "project")`), hỗ trợ direct access, semantic search và **metadata filter**. Tài liệu LangChain cũng nhấn mạnh namespace thường gắn project/org/user để tách dữ liệu.

- https://langchain-ai.github.io/langmem/concepts/conceptual_guide/
- https://docs.langchain.com/oss/python/langchain/long-term-memory

### 1.5 File-based memory trong coding agent — Claude Code

Claude Code tách hai lớp rất thực dụng:

- **CLAUDE.md** (instructions dự án, user, policy; nạp đầu mỗi session, scope theo cây thư mục, khuyến nghị gọn ~<200 dòng, coi là context chứ không phải config cưỡng chế).
- **Auto memory**: thư mục riêng theo project (theo git repo, dùng chung cho các worktree), gồm `MEMORY.md` làm **index** (nạp đầu session, giới hạn 200 dòng / 25KB) và các topic file đọc on-demand. Bốn loại note: `user`, `feedback`, `project`, `reference`. Bỏ qua thứ đã suy ra được từ code hoặc đã có trong CLAUDE.md; ghi timestamp `modified`; user sửa/xoá trực tiếp được.

Điểm đáng học nhất: **index nhỏ luôn nạp + nội dung chi tiết tải theo nhu cầu**, và chỉ lưu cái không tự suy ra được từ code.

- https://code.claude.com/docs/en/memory
- https://agents.md (AGENTS.md — "README cho agent", chuẩn mở được nhiều coding agent hỗ trợ)

### 1.6 Session history layer — OpenAI Agents SDK

OpenAI Agents SDK tách `Session` lưu lịch sử hội thoại (ví dụ `SQLiteSession`, có `get_items(limit)`, `add_items`, `pop_item`, `clear_session`). Đây là **short-term/session memory**, không phải semantic memory dài hạn. Hữu ích như khuôn mẫu lưu transcript có giới hạn và thao tác rõ ràng.

- https://openai.github.io/openai-agents-python/ref/memory/

## 2. Khuôn mẫu memory theo loại

LangMem tổng hợp 3 loại kinh điển:

- **Semantic**: facts/knowledge — collection (nhiều record, tìm kiếm lúc chạy) hoặc profile (schema cố định, tra nhanh). Cần reconcile khi có thông tin mới: xoá/vô hiệu hoá hoặc cập nhật/hợp nhất; tránh over-extract (giảm precision) và under-extract (giảm recall). Độ liên quan nên kết hợp similarity + importance + strength (gần đây/dùng thường xuyên).
- **Episodic**: trải nghiệm thành công trước đó (tình huống → suy nghĩ → hành động → kết quả) để tái sử dụng cách xử lý.
- **Procedural**: system prompt/instructions tiến hoá theo feedback — gần với **prompt override/skill** hơn là memory dữ liệu.

- https://langchain-ai.github.io/langmem/concepts/conceptual_guide/

## 3. Benchmark và bằng chứng

- **LongMemEval** (500 câu hỏi, lịch sử chat có thể mở rộng): 5 năng lực — trích xuất thông tin, suy luận đa session, suy luận thời gian, cập nhật knowledge, abstention. Chia thiết kế thành 3 giai đoạn indexing → retrieval → reading; gợi ý session decomposition, fact-augmented key expansion, time-aware query expansion. Thấy rõ rằng memory tốt là bài toán retrieval + đọc hiểu, không chỉ "có vector store".
- **LongMemEval-V2** (agent web, 451 câu hỏi, tới 500 trajectory/115M token): so sánh RAG-based memory (AgentRunbook-R) với cách lưu trajectory thành file + coding agent truy xuất trong sandbox (AgentRunbook-C): 72.5% vs 48.5% (RAG mạnh nhất) / 69.3% (coding agent off-the-shelf). Gợi ý rằng với dữ liệu lớn, truy xuất bằng công cụ/agent trên file có thể mạnh hơn RAG thuần — nhưng đây là benchmark web-agent, cần tự đánh giá lại cho code agent.

- https://arxiv.org/abs/2410.10813
- https://arxiv.org/abs/2605.12493

## 4. Rủi ro bảo mật

Memory là dữ liệu do nội dung bên ngoài (hội thoại, issue, web, PR comment) sinh ra → có thể bị **memory poisoning**: kẻ tấn công chèn chỉ thị độc hại để agent lưu vào memory lâu dài và ảnh hưởng các turn sau. OWASP xếp "Memory & Context Poisoning" thành một rủi ro agentic (ASI06). Nghiên cứu 2026 cho thấy tấn công kiểu MINJA đạt >95% injection success / 70% attack success trong điều kiện lý tưởng; điều kiện thực tế có sẵn memory hợp lệ làm giảm mạnh hiệu quả, và các biện pháp moderation/trust scoring giúp phòng thủ.

Nguyên tắc bắt buộc nếu thêm memory:

- Memory là **dữ liệu**, không phải quyền hạn: không bao giờ để memory ghi đè policy, prompt hệ thống, permission hay trigger authorization.
- Ghi có nguồn (provenance: ticket/PR/commit/thread) và ngày; ưu tiên nguồn đáng tin (human decision, repo docs, test kết quả) hơn nội dung do bot/web chèn.
- Không lưu secret/PII; sửa/xoá được bởi người; có review định kỳ.

- https://genai.owasp.org/agentic-applications-2026/asi06-memory-context-poisoning/
- https://arxiv.org/abs/2601.05504

## 5. Đối chiếu với vt-agents

Hiện có (đã kiểm tra repo `dsh-superagent`):

| Thành phần | Vai trò với trí nhớ |
| --- | --- |
| DSH session transcripts | Lịch sử hội thoại ngắn hạn của từng session; DSH có compaction sẵn |
| `orchestrator.sqlite` (KV/store) | Ticket, trigger, decision, assignment, report, settings, policy, prompt override — **episodic + cấu hình** đã tồn tại bền |
| `prompts/` + settings prompt | Persona/quy ước tĩnh (gần procedural memory + "soul"), sửa qua `orchestrator_prompts_save` |
| `skills/` từ catalog | Kiến thức thủ tục nạp on-demand |
| Repo `AGENTS.md`, `docs/`, `plans/reports/` | Project memory mà worker đọc được trong worktree |
| GitHub issue/PR/comment | Nguồn sự kiện ngoài; đã được trigger/subscription đưa vào context đúng scope |

Khoảng trống:

- Không có kho memory dữ liệu dài hạn kiểu semantic/profile (preferences, lessons, decisions) tách khỏi transcript/ticket.
- Không có cơ chế recall tự động "đã từng làm tương tự trong ticket X / gặp lỗi Y" ngoài việc worker tự grep repo/ticket liên quan.
- Persona/soul hiện là prompt tĩnh; chưa có học từ feedback (procedural evolution).
- Không có chính sách ghi/đọc/xoá memory, provenance hay chống poisoning.

## 6. Đề xuất phương án

Nguyên tắc: **YAGNI trước** — không thêm service ngoài (vector DB, graph DB, framework memory) cho tới khi có bằng chứng cần. Tận dụng SQLite + file + prompt sẵn có.

### Giai đoạn 0 — dùng tốt cái đã có (0 code mới)

- Worker khi bắt đầu ticket đọc `AGENTS.md` + docs liên quan (đã làm) và tra report/ticket cũ theo từ khoá liên quan khi cần.
- Khi kết thúc ticket đáng nhớ, ghi lesson/decision vào `plans/reports/` hoặc docs ngắn gọn, có link tới PR/commit — giống episodic memory có nguồn.

### Giai đoạn 1 — curated memory store nhỏ (SQLite, cùng file state)

Nếu cần chia sẻ giữa các ticket/session, thêm bảng nhỏ trong store (không thêm dependency):

- `scope`: `project:<id>` / `user:<operator>` / `global`
- `kind`: `user` (preference/role), `feedback` (correction/confirmed approach), `project` (decision/deadline/context not derivable from code), `reference` (link nguồn ngoài)
- `text`: ngắn gọn, 1 fact/record
- `source`: ticket id / PR / commit / thread; `created_at`, `updated_at`, `status` (active/superseded)
- `trust`: human / verified / unverified (mặc định unverified)

Quy tắc ghi:

- Ghi có chủ đích (conscious), không auto-extract mọi cuộc trò chuyện; bỏ qua thứ suy ra được từ code/git hoặc đã có trong `AGENTS.md`/prompt.
- Chỉ write từ nguồn đáng tin hoặc sau verify; không cho nội dung untrusted tự ghi mà không có bước kiểm.
- Dedupe/consolidate cùng kind + scope; khi mâu thuẫn → đánh dấu cũ `superseded`, giữ lịch sử.

Quy tắc đọc:

- Nạp một **index ngắn** (giống `MEMORY.md`: mỗi record 1 dòng, giới hạn ~200 dòng) vào prompt khi bắt đầu session; chi tiết đọc on-demand khi liên quan.
- Lọc theo scope project trước; kết hợp từ khoá/FTS (SQLite FTS5 đã có sẵn trong SQLite) + metadata; chỉ thêm embedding khi FTS không đủ.
- Memory chỉ là context; authority vẫn từ policy/trigger như hiện tại.

### Giai đoạn 2 — chỉ khi có nhu cầu thực

- Embedding/vector search (tự tính vector, lưu trong SQLite) hoặc graph/temporal (Graphiti) nếu cần truy vấn quan hệ/thời gian mà FTS không đáp ứng.
- Background consolidation (subconscious formation) để gộp/đánh giá stale records — chỉ khi dữ liệu đủ nhiều và có eval phát hiện vấn đề.
- Procedural memory (cập nhật prompt/skill từ feedback): đề xuất diff + người duyệt; không tự sửa prompt.

### Đánh giá trước khi triển khai

- Bộ câu hỏi vàng nhỏ cho repo này (kiểu LongMemEval): extraction, đa ticket, temporal (fact đã đổi), knowledge update, abstention ("không có thông tin") — đo recall/precision, tỉ lệ fact stale, kích thước prompt, thời gian trả lời.
- Kiểm thử tấn công: nội dung PR/issue/web chưa tin cậy cố chèn memory; kiểm tra memory không vượt quyền và không lưu secret.

### Về "soul"

Tách rõ: "soul"/persona nên nằm ở **prompt override + skill/communication section** (đã có cơ chế save qua `orchestrator_prompts_save`), không trộn vào memory dữ liệu. Memory chỉ chứa fact/preference/lesson có nguồn; persona là policy/identity. Muốn "soul học dần" thì là thay đổi prompt có review, không phải tự động đổi theo từng ticket.

## 7. Câu hỏi chưa ngã ngũ

1. Memory phạm vi nào: theo project (booking, dsh-superagent), theo operator, hay dùng chung? Namespace cần chọn trước khi ghi record đầu tiên.
2. Có cần chia sẻ memory giữa orchestrator và worker không, hay worker chỉ ghi report và orchestrator/ticket report là nguồn?
3. Ai được duyệt record `verified`: chỉ người, hay worker sau khi test pass?
4. Chấp nhận SQLite FTS trước hay cần embedding ngay từ đầu (phụ thuộc khối lượng report/ticket thực tế)?
5. Có cần background consolidation không, hay chỉ ghi hot-path và prune thủ công?

## 8. Nguồn

- MemGPT paper: https://arxiv.org/abs/2310.08560
- Letta memory docs: https://docs.letta.com/v1-sdk/memory/memory-blocks/ , https://docs.letta.com/v1-sdk/memory/archival-memory/ , https://docs.letta.com/
- Mem0 paper: https://arxiv.org/abs/2504.19413
- Mem0 repo: https://github.com/mem0ai/mem0
- Zep paper: https://arxiv.org/abs/2501.13956
- Graphiti docs: https://help.getzep.com/graphiti/getting-started/welcome
- LangMem concepts: https://langchain-ai.github.io/langmem/concepts/conceptual_guide/
- LangChain long-term memory: https://docs.langchain.com/oss/python/langchain/long-term-memory
- Claude Code memory: https://code.claude.com/docs/en/memory
- AGENTS.md: https://agents.md
- OpenAI Agents SDK memory: https://openai.github.io/openai-agents-python/ref/memory/
- LongMemEval: https://arxiv.org/abs/2410.10813
- LongMemEval-V2: https://arxiv.org/abs/2605.12493
- OWASP ASI06 Memory & Context Poisoning: https://genai.owasp.org/agentic-applications-2026/asi06-memory-context-poisoning/
- Memory Poisoning Attack and Defense: https://arxiv.org/abs/2601.05504
