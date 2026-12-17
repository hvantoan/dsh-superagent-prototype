# 009 Viết plugin cho DSH

DSH (DeepSeek Harness) không có registry trung tâm cho plugin: **mỗi plugin là một Cordis plugin**, và mọi thứ nó cung cấp (tool, service, HTTP route, prompt section, skill) đều được đăng ký vào `Context` của agent hoặc của host. Tài liệu này lấy chính repo này làm mẫu; số dòng là vị trí thật trong mã.

## 1. Hình dạng tối thiểu

Một plugin là một module ESM export bốn thứ, tất cả đều tuỳ chọn trừ `apply`:

```ts
import type { Context } from '@deepseek-ai/cordis'
import s from '@deepseek-ai/schemastery'

export const name = 'my-plugin'                       // id trong patch, dùng để bật/tắt/tắt tạm
export const inject = ['tools']                       // service phải có trước khi apply chạy
export const Config = s.object({                      // schema cấu hình; form settings sinh từ đây
  greeting: s.string().default('hi'),
})
export function apply(ctx: Context, config: ReturnType<typeof Config>): void {
  ctx.logger.info('my-plugin ready: %s', config.greeting)
}
```

Mẫu đầy đủ trong repo: `src/index.ts:6-26` (plugin chính) và `src/sources/github.ts:110-121` (plugin Source, không có `Config`, đọc cấu hình qua host service).

Quy ước:
- `export const name` **phải** khớp `id`/`name` trong patch, nếu không DSH không tìm thấy entry để mount.
- `inject` là danh sách service bắt buộc. Thiếu một cái thì `apply` không chạy (và plugin nằm im, không lỗi) — đây là hành vi Cordis, không phải bug.
- `apply` có thể `async`; DSH chờ nó xong trước khi coi plugin là ready (`src/index.ts:26`).

## 2. Đăng ký plugin vào host

Hai cách, cùng một cú pháp patch:

```yaml
- insert:
    - id: vt-agents
      name: vt-agents                      # = export const name
      config:                                  # khớp Config schema
        stateDir: /var/lib/vt-agents
    - id: vt-agents-feishu
      name: vt-agents/feishu-watch        # subpath export, xem package.json "exports"
      disabled: true
```

- Bundle của một package khai patch qua `package.json` → `dsh.bundle.patch` (`package.json:38-42`), và patch đó được profile `insert` vào (`cordis.patch.yml:1-10`). Patch của bundle **không** chứa config bí mật; profile mới là nơi đặt `stateDir` (`docs/006-deployment.md`).
- Plugin con nằm ở subpath export riêng (`./github-watch`, `./feishu-watch` trong `package.json:20-23`) — đó là cách tách một plugin thành nhiều entry độc lập, mỗi entry bật/tắt riêng.
- `disabled: true` và `!!js <biểu thức>` được phép trong patch (`cordis.patch.yml:74`, `:77`) — dùng để bật tool theo `process.platform`.

## 3. Config: schemastery cho plugin, zod cho tool

Hai thư viện, hai mục đích, đừng trộn:

| Dùng cho | Thư viện | Ví dụ |
| --- | --- | --- |
| Config của plugin (form settings, patch YAML, restart policy) | `@deepseek-ai/schemastery` | `src/deployment.ts:15-22` |
| Tham số tool của model | `zod` | `src/app/tools/tool.ts:6-10` |

Điểm cần biết ở schemastery:
- `.volatile()` = đổi giá trị **không** cần remount plugin; plugin đọc lại mỗi lần dùng (`src/deployment.ts:13`, `:17-21`). Không có `.volatile()` thì sửa config = restart cả plugin.
- Field `.required()` mà thiếu thì plugin không mount — dùng khi không có giá trị mặc định hợp lý (`stateDir`).
- Tự chặn key lạ trong `apply` nếu schema không làm được, và nói rõ key đó đã chuyển đi đâu: `src/deployment.ts:39-42`. Đây là cách giữ upgrade không im lặng.
- Chỉ khai default **vô hại**: Source mặc định không nhận gì (`docs/008-cookbook.md`, mục 2), vì registry tạo instance enabled từ default trước khi người vận hành lưu.

## 4. Service: nhận vào và cung cấp ra

Nhận service có sẵn — khai trong `inject` rồi dùng trực tiếp, có type:

```ts
export const inject = ['agents', 'sessionController', 'modelController', 'tools', 'systemPrompt', 'skills', 'webServer', 'llm', 'subprocess']
export async function apply(ctx: Context) { ctx.webServer.register({ kind: 'prefix', path: '/orchestrator', auth: 'anonymous', handler }) }
```

Service tuỳ chọn hoặc đến muộn — `ctx.inject` tạo scope con, callback chạy lại mỗi lần service (re)mount, và trả về `dispose()`:

```ts
ctx.inject(['settings'], child => { child.effect(() => child.settings.configure({ auto: false }, ctx.fiber)) })
```

Service chưa có type — `ctx.get('agentPresets')` và tự kiểm tra hình dạng (`src/app/sessions.ts:270-276`). Cách này chỉ dùng khi phải tương thích nhiều phiên bản DSH.

Cung cấp service cho plugin khác — kế thừa `Service` và khai type qua module augmentation:

```ts
declare module '@deepseek-ai/cordis' { interface Context { orchestrator: SourceHost } }

export class Runtime extends Service implements SourceHost {
  constructor(ctx: Context, machine: Machine) {
    super(ctx, 'orchestrator')     // tên service = key mà plugin khác `inject`
    ...
  }
}
```

`src/app/runtime.ts:50-51`, `:88`. Quy tắc: **interface hẹp, không expose class**. Runtime công bố `SourceHost` (`src/sources/host.ts:24-28`) chứ không phải toàn bộ `Store`/`Engine`; nhờ vậy plugin Source không chạm được vào state.

## 5. Vòng đời và dọn dẹp

Mọi thứ đăng ký ra ngoài phải trả về disposer. Cordis gom disposer theo scope, nên `ctx.effect` là dạng chuẩn:

```ts
ctx.effect(() => ctx.orchestrator.sources.register(githubKind), 'github: source kind')

ctx.effect(() => {
  const controller = new AbortController()
  const running = watch(controller.signal).catch(error => source.report('github', { state: 'error', detail: String(error) }))
  return async () => { controller.abort(); await running }   // cleanup chạy khi unmount/reload
})
```

`src/sources/github.ts:113-120`. Vài luật rút ra từ chính repo:

- **Không để promise treo không bắt lỗi.** Unhandled rejection giết cả tiến trình DSH, nên vòng lặp nền phải tự báo lỗi qua health thay vì ném ra (`src/sources/github.ts:116-119`).
- **Disposer phải idempotent** — DSH có thể reload, restart, hoặc dispose agent giữa lúc `await`. Sau mỗi `await` dài, kiểm tra binding còn hiệu lực không rồi mới dùng (`src/app/sessions.ts:253-258`).
- Muốn tự restart plugin (đổi tài khoản, đổi đường dẫn state): `ctx.fiber.restart()` (`src/index.ts:18-20`). Sau restart, gọi `describe()` để form settings đang mở vẫn sửa được — đây là workaround có TODO ghi rõ trong code, đừng copy mà không đọc comment.

## 6. Đăng ký tool cho model

Đây là phần hay bị hỏi nhất. Tool đăng ký **theo từng agent scope**, qua service `tools`:

```ts
agent.ctx.tools.register({
  name,
  description,
  parameters: z.toJSONSchema(schema),        // zod -> JSON Schema cho model
  output: {
    schema: { type: 'object', additionalProperties: true },
    render: (_args, value) => [{ type: 'text', text: JSON.stringify(value) }, ...],
  },
  execute: (args, execution) => execute(schema.parse(args), execution.signal),
})
```

Bản dựng thật là `src/app/sessions.ts:206-220`. `register()` trả về disposer; repo gom vào `binding.disposers` để gỡ khi agent bị dispose (`src/app/sessions.ts:110-111`, `:260-261`).

Ba thứ đi kèm, không tách rời:

1. **`restrict({ allow })`** — whitelist tên tool. Main Session chỉ giữ `skill, bash, read, read_image, job_*` (`src/app/sessions.ts:263`). Chỉ được liệt kê tool **đã tồn tại** trong profile hoặc tool tự đăng ký; tool local như `subagent` không được nêu tên (comment `src/app/sessions.ts:286-291`).
2. **`guard(execution => string | undefined)`** — trả string = từ chối lời gọi kèm lý do. Worker bị khoá khi ticket đã kết thúc (`src/app/sessions.ts:293-296`); main Session bị chặn `sleep`/wait quá lâu (`noWait`, `src/app/sessions.ts:74-95`).
3. **Preset trong patch** — tool built-in là plugin `@deepseek-ai/dsh-tool-*` khai trong preset agent (`cordis.patch.yml:70-95`). Không có dòng nào trong preset thì `register` cũng vô nghĩa với model.

Thứ tự thêm một tool mới: viết `Tool` trong `src/app/tools/main.ts` hoặc `executor.ts` → đưa vào `SessionsHost.tools(agent, ticket)` → thêm/bớt tên trong `WORK_TOOLS` (`src/app/sessions.ts:68`) hoặc list `restrict` → nếu cần chặn theo runtime thì dùng `guard`, đừng filter trong `execute`.

## 7. Prompt, skill, HTTP, event

Cùng một mẫu: đăng ký, nhận disposer, đặt vào scope phù hợp.

| Việc | API | Mẫu |
| --- | --- | --- |
| Thêm section system prompt | `ctx.systemPrompt.section({ name, order, interpolate, text })` | `src/app/sessions.ts:244-250` |
| Tắt nội suy `${{ }}` cho text có ký tự đó | `interpolate: false` | `src/app/sessions.ts:243` |
| Đăng ký skill | `scope.skills.register({ name, description, content, source })` | `src/app/sessions.ts:323` |
| Route HTTP | `ctx.webServer.register({ kind: 'prefix', path, auth: 'anonymous', handler })` | `src/app/http.ts:258-265` |
| Nghe event | `ctx.on('agent/created', handler)`, `ctx.on('session/event', ...)` | `src/app/sessions.ts:110-133` |
| Tự khai event mới | `declare module '@deepseek-ai/cordis' { interface Events { 'agent-preset/selected'(...): void } }` | `src/app/sessions.ts:42-46` |

Route HTTP của plugin chạm được state ghi, nên phải tự kiểm tra: loopback-only và same-origin, thủ công, ngay đầu handler (`src/app/http.ts:258-265`). Từ DSH 0.3 route mặc định `auth: 'required'`; route quản lý khai `auth: 'anonymous'` và tự kiểm tra same-origin, không dựa vào lớp auth nào khác.

## 8. Checklist trước khi coi là xong

- [ ] `name` khớp id trong patch; patch có `config` khớp `Config`, không chứa secret.
- [ ] Mọi thứ đăng ký đều nằm trong `ctx.effect` hoặc có disposer được lưu; không có listener rò rỉ sau reload.
- [ ] Vòng lặp nền tự bắt lỗi và báo health; không ném ra ngoài (unhandled rejection = DSH chết).
- [ ] Trạng thái chỉ đọc/ghi qua service hẹp, không import class nội bộ của host.
- [ ] Config key lạ bị từ chối kèm gợi ý chuyển chỗ (`src/deployment.ts:39-42`).
- [ ] `pnpm check` (typecheck + test + build) xanh.

## 9. Cạm bẫy đã gặp thật

- **Nhầm "đã register" với "model thấy".** Thiếu dòng trong preset hoặc thiếu tên trong `restrict` thì tool tồn tại mà không gọi được.
- **Tool đăng ký ở scope global rồi tưởng là của agent.** `ctx.tools.get(name)` không thấy tool của preset; phải đọc qua `scopeParentOf(agent)` (comment `src/app/sessions.ts:286-291`).
- **Quên rằng preset giữ nguyên từ lúc tạo Session.** Đổi preset không ảnh hưởng Session đang chạy (`docs/003-execution.md:27-29`).
- **Đọc config bằng `ctx.get(...)` trong `apply` khi service có thể chưa mount.** Dùng `ctx.inject` để nó chạy lại khi service xuất hiện.

## Câu hỏi còn mở

- `docs/` chưa có mục nói về việc **publish** một plugin DSH độc lập (không phải Source): versioning, migration state khi đổi schema service. Hiện repo chỉ minh hoạ plugin nội bộ bundle.