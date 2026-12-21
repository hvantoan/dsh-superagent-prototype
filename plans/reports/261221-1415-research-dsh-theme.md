# Nghiên cứu: Hệ thống Theme của DeepSeek Harness (DSH)

**Thời điểm:** 2026-12-21 14:15 (Asia/Saigon)
**Phiên bản kiểm chứng:** DeepSeek Harness `0.3.0-rc.3` cài tại `/home/vif/.npm-global/lib/node_modules/@deepseek-ai/dsh`, gói lõi `@deepseek-ai/dsh-client-ui-theme` và `@deepseek-ai/dsh-client-ui-layout`.
**Phạm vi:** Kiến trúc theme chính thức của DSH (Host bootstrap, `ThemeRuntime` API, hệ thống CSS design tokens `--dsw-*`, fonts, icons), hệ sinh thái plugin theme cộng đồng, và mức độ tương thích hiện tại của repo `dsh-superagent` (`vt-agents`). Chỉ nghiên cứu, không chỉnh sửa mã nguồn.

## Kết luận ngắn

DSH có sẵn một hệ thống theme chính thức, gọn và rõ ranh giới trong `@deepseek-ai/dsh-client-ui-theme`. Plugin bên thứ ba không cần sửa core hay ghi đè CSS toàn cục một cách mong manh: có thể **đăng ký theme mới** qua `ctx.theme.register(...)` (kèm thay thế product icon SVG) hoặc **xếp lớp ghi đè token** qua `ctx.theme.overrideTokens(source, tokens)` với cặp giá trị `{ light, dark }` bắt buộc cho từng token.

Điểm đáng lưu ý khi đối chiếu tài liệu cộng đồng với bản `0.3.0-rc.3` đang cài:
- Hook host-side thực tế để inject CSS/script trước khi shell load (chống FOUC) là **`webserver/index-inject`** (`ctx.on('webserver/index-inject', ...)`), không phải `webServer.tapIndex` như một số nguồn web cũ/tóm tắt bên ngoài nêu.
- Repo hiện tại (`src/client/client.css`) đã tuân thủ tốt hợp đồng `--dsw-alias-*` và `var(--ds-font-family-code, Menlo, monospace)`, nhưng nếu muốn tự làm plugin đổi theme/skin riêng hoặc đảm bảo 100% không lệch token khi user bật dark/custom theme thì vẫn có vài điểm nhỏ cần chú ý (nêu ở mục 6).

## Mục lục

1. [Kiến trúc & vòng đời theme trong DSH 0.3.0-rc.3](#1-kiến-trúc--vòng-đời-theme-trong-dsh-030-rc3)
2. [API chính thức (`ctx.theme` & `useTheme`)](#2-api-chính-thức-ctxtheme--usetheme)
3. [Hệ thống CSS Design Tokens & Stylesheets](#3-hệ-thống-css-design-tokens--stylesheets)
4. [Font chữ & cỡ chữ (Typography)](#4-font-chữ--cỡ-chữ-typography)
5. [Hệ sinh thái plugin theme cộng đồng](#5-hệ-sinh-thái-plugin-theme-cộng-đồng)
6. [Hiện trạng repo `dsh-superagent` (`vt-agents`)](#6-hiện-trạng-repo-dsh-superagent-vt-agents)
7. [Mẫu tối thiểu: plugin override theme](#7-mẫu-tối-thiểu-plugin-override-theme)
8. [Bước tiếp theo đề xuất & câu hỏi mở](#8-bước-tiếp-theo-đề-xuất--câu-hỏi-mở)
9. [Nguồn tham chiếu](#9-nguồn-tham-chiếu)

---

## 1. Kiến trúc & vòng đời theme trong DSH 0.3.0-rc.3

Hệ thống theme được tách thành 3 tầng rõ rệt: **Host bootstrap** (chống FOUC khi tải trang), **Client `ThemeRuntime`** (sở hữu state, registry, override layers), và **Presenter trong `ui-layout`** (áp snapshot xuống DOM).

```mermaid
flowchart LR
  Settings["Host settings<br/>namespace: ui-theme<br/>(cordis.patch.yml)"] --> Host["ui-theme Host<br/>webserver/index-inject"]
  Host --> HTML["index.html<br/>head CSS + body script<br/>(data-ds-dark-theme, fonts)"]
  HTML --> Runtime["ui-theme Client<br/>ThemeRuntime (ctx.theme)"]
  Overrides["Third-party plugins<br/>register() / overrideTokens()"] --> Runtime
  Runtime -->|"theme/change (ThemeSnapshot)"| Layout["ui-layout Presenter<br/>theme-presenter.ts"]
  Runtime -->|"useTheme(selector)"| Slots["Slot Components"]
  Layout --> DOM["document.body<br/>data-ds-dark-theme + CSS vars"]
```

- **Chống FOUC (Pre-plugin palette):** Trong `src/index.ts` và `src/boot-theme.ts`, host lắng nghe `webserver/index-inject` với `{ prepend: true }` để chèn:
  1. `<style>` trong `<head>` đặt `color-scheme`, `background-color`, và `--dsh-boot-bg` (`#fff` cho light, `#151517` cho dark), kèm `@media(prefers-color-scheme:dark)` khi `preference === 'system'`.
  2. `<script>` trong `<body>` gán `document.documentElement.dataset.dsThemeSource`, toggle `body[data-ds-dark-theme]`, và set các biến `--dsh-content-font-size`, `--dsh-code-font-size`, `--dsh-terminal-font-size`, `--dsh-font-family-*`.
- **Áp xuống DOM:** `ThemeRuntime` **không** tự chạm vào DOM cho palette; `@deepseek-ai/dsh-client-ui-layout` (`src/client/theme-presenter.ts`) nghe sự kiện `theme/change` rồi cập nhật `body[data-ds-dark-theme]` và các biến inline `body.style.setProperty(...)`.
- **Lưu trữ bền vững:** Namespace `ui-theme` được lưu qua Host settings API (mặc định trong `$DSH_HOME/cordis.patch.yml`). Khi có write đang pending, client bỏ qua refetch để tránh echo cũ ghi đè thao tác mới của người dùng.

---

## 2. API chính thức (`ctx.theme` & `useTheme`)

Service `ctx.theme` (`ThemeRuntime`) được cung cấp bởi `@deepseek-ai/dsh-client-ui-theme/client`. Các method và hợp đồng chính:

| API | Chức năng | Ràng buộc quan trọng |
|---|---|---|
| `getTheme()` | Trả về `ThemeSnapshot` bất biến hiện tại (`preference`, `fontSizes`, `fontFamilies`, `active`, `themes`, `revision`). | Reference ổn định cho đến khi có thay đổi. |
| `setTheme(id)` | Đổi theme đang chọn (`'light'`, `'dark'`, `'system'`, hoặc id custom đã đăng ký). | Ném lỗi nếu `id` chưa được đăng ký. |
| `register(definition)` | Đăng ký `ThemeDefinition` mới (`id`, `colorScheme`, `tokens`, `icons?`). Trả về hàm `disposer`. | Id trùng sẽ throw. Theme custom là extension **in-process**, không tự persist vào built-in settings schema. |
| `overrideTokens(source, tokens)` | Xếp một lớp ghi đè token lên trên active theme mà không chạm vào registry. Trả về `disposer`. | Bắt buộc mỗi token map sang `{ light: string, dark: string }`. Truyền bare string sẽ ném `TypeError` (được `validateOverrides` kiểm tra). |
| `exportInspectTokens()` | Xuất danh sách `ThemeTokenInspection[]` JSON-safe (gồm 14 built-in inspection tokens + các token động từ theme/override đã đăng ký). | Không đọc DOM hay computed style. |
| `useTheme(selector, isEqual?)` | Global standard prop cho Slot component (cần `inject: ['theme']`). | Luôn nhánh theo `active.colorScheme` (`'light' \| 'dark'`), **không** nhánh theo `preference` (có thể là `'system'`) hay `active.id`. |
| Event `'theme/change'` | Phát `ThemeSnapshot` mỗi khi preference, registry, override layer hoặc OS scheme đổi. | Dùng cho presenter/tầng tích hợp DOM. |

### Thay thế Product Icons (`ThemeDefinition.icons`)
`register` cho phép thay thế các SVG icon trong `ICON_SYMBOLS` của `ui-primitives`. Mỗi icon phải là chuỗi `<svg>` có namespace SVG, có `viewBox`, **cấm** `<style>`/`<script>`, và mọi `id` bên trong phải bắt đầu bằng `<symbol id>-`. Sprite ẩn nằm đầu `<body>` nên icon dùng `currentColor` hoặc biến `--dsw-*` vẫn theo palette bình thường (riêng gradient/paint server resolve tại sprite nên không nhận override màu cục bộ tại nơi dùng).

### Hạn chế chính thức được tài liệu hóa
1. **Không validate tính đầy đủ** của bộ token override.
2. **Không persist custom theme id** qua built-in `ui-theme` settings schema (plugin tự quản lý persistence nếu cần nhớ custom theme sau refresh).
3. **Chỉ thay được product icons** trong `ICON_SYMBOLS`; icon file-type, plugin, site và brand SVG vẫn cố định.

---

## 3. Hệ thống CSS Design Tokens & Stylesheets

Gói `dsh-client-ui-theme` bundle 8 stylesheet theo đúng thứ tự trong `src/styles/`:
`base.css` → `corner-shape.css` → `design-platform.css` → `focus.css` → `onboarding.css` → `scrollbar.css` → `gradient-shadow-text.css` → `shiki.css` (ngoài ra có `brand-font.css` cho Montserrat offline).

Số lượng token đo trực tiếp trên mã nguồn `0.3.0-rc.3`:

| Stylesheet | Tổng biến `--ds*` | `--dsw-alias-*` | `--dsw-static-*` | `--dsw-specific-*` | Vai trò chính |
|---|---:|---:|---:|---:|---|
| `design-platform.css` | 240 | 135 | 82 | 22 | Nguồn màu & semantic tokens chính (light/dark) |
| `gradient-shadow-text.css` | 205 | 2 | 0 | 0 | Thang chữ Markdown, delta font size, shadows & elevation |
| `base.css` | 22 | 4 | 0 | 0 | Radius scale, font stacks mặc định, settings card material |
| `scrollbar.css` | 9 | 4 | 0 | 0 | Rebind `--dsh-scrollbar-thumb*` theo bề mặt |
| `focus.css` | 3 | 1 | 0 | 0 | Fallback `:focus-visible` (`--dsw-focus-ring-color`, `2px`) |
| `shiki.css` | 2 | 2 | 0 | 0 | Syntax highlighting |

Các nhóm `--dsw-alias-*` chính trong `design-platform.css` (135 tokens):
- `bg` (16): `--dsw-alias-bg-base`, `--dsw-alias-bg-layer-1/2/3`, `--dsw-alias-bg-overlay`, `--dsw-alias-bg-mask-1`, `--dsw-alias-bg-module-platform`, ...
- `button` (15): fill/hover/active/border cho primary, ghost, floating, contrast, elevated.
- `label` (14): `primary`, `secondary`, `tertiary`, `caption`, `dimmed`, `on-color`, `shimmer`, ...
- `state` (13): `business`, `done`, `error`, `idle`, `success`, `warn` (primary/tertiary).
- `border` (8): `l1`–`l4`, `inverted`, `selected`.
- `markdown` (8), `json` (7), `file-diff` (6), `hovercard` (6), `illustration` (6).
- `interactive` (5), `brand` (4), `scrollbar` (4), `card` (3), `chart` (3), `toast` (3), `tooltip` (3), `appearance` (2), `code-diff` (2), `menu` (2), `turn-trigger` (2), `link` (1), `switch` (1), `trajectory` (1).

**Lưu ý kỹ thuật nhỏ trong CSS:**
- `corner-shape.css` dùng `@supports (corner-shape: superellipse(1.5))` để làm mượt góc; các phần tử tròn `border-radius: 50%` hoặc pill nên đi kèm `corner-shape: round` để tránh méo hình.
- Modal mask mặc định trong DSH giữ nền tối mờ **không** dùng backdrop blur (theo `README.md` của `ui-theme`), dù một số plugin vẫn tự thêm `var(--dsw-mask-blur)`.
- `--dsh-hairline-width` được cài tự động theo `devicePixelRatio` (0.5px làm tròn xuống pixel vật lý, tối thiểu 1 device px).

---

## 4. Font chữ & cỡ chữ (Typography)

Trong `src/theme-settings.ts`, `ui-theme` quản lý 3 vai trò độc lập (`FONT_ROLES = ['text', 'code', 'terminal']`):

| Vai trò | Trường settings | Khoảng (px) | Mặc định (px) | Biến CSS font size | Biến CSS font list |
|---|---|---:|---:|---|---|
| `text` | `fontSize` / `textFontFamily` | 10–22 | 14 | `--dsh-content-font-size` | `--dsh-font-family-text` → `--dsw-font-family` |
| `code` | `codeFontSize` / `codeFontFamily` | 10–16 | 11 | `--dsh-code-font-size` | `--dsh-font-family-code` → `--ds-font-family-code` |
| `terminal` | `terminalFontSize` / `terminalFontFamily` | 10–20 | 13 | `--dsh-terminal-font-size` | `--dsh-font-family-terminal` |

Chuỗi font người dùng nhập sẽ được `normalizeFontFamily` làm sạch (loại bỏ quotes, `\`, `<`, `>`, ký tự điều khiển) và đặt trước built-in stack. Trên Desktop có phím tắt `Cmd`/`Ctrl` + `+`/`=`/`-` để tăng/giảm đồng thời cả 3 cỡ chữ trong giới hạn của từng role.

---

## 5. Hệ sinh thái plugin theme cộng đồng

Các plugin mã nguồn mở phổ biến cho DSH Web GUI (tất cả cài qua `dsh plugin --profile web add ...`):

| Repository / Gói | Trọng tâm | Tính năng nổi bật |
|---|---|---|
| `oil-oil/dsh-theme` | Live theme editor & typography | 15 preset (5 reading-oriented, *Carbon Code*), chỉnh riêng UI/code font & size, chỉnh màu accent/bg/fg/surface/sidebar theo light/dark/system, persist localStorage có version. |
| `SolvasHQ/dsh-theme` | Palette & editor gọn nhẹ | 14 preset (*Default, Warm, Mono, Claude, Catppuccin, Nord, Gruvbox, Tokyo Night...*), DIY editor, lưu custom theme theo tên, import/export `.json`, tách font Latin/Chinese. |
| `EternalNight996/dsh-theme` | Skin & background động | 3 chế độ loại trừ nhau: Built-in (Dark/Graphite/Light/Sakura + Aurora), ảnh nền tĩnh (`png`/`jpg`/`webp`), video nền động (360° theo chuột hoặc loop), chỉnh opacity/dimming. |
| `guillaumemeyer/dsh-themes` | Bộ preset dev quen thuộc | *Tokyo Night, Catppuccin Mocha, Dracula, Gruvbox dark, Nord, One Dark*. |
| `ink5897/dsh-theme-kit` | Bộ toolkit giao diện mở rộng | Nhiều bộ preset palette, wallpaper tĩnh/động, paper texture, text-depth, extras (desktop pet). |
| `awesome-dsh-themes` | Danh mục tổng hợp | Catalog index hàng trăm theme cộng đồng (`--dsw-*` token skins) cho DSH / DSH Desk. |

> **Cảnh báo tương thích:** Do DSH `0.3.0-rc.3` là bản RC mới và `ui-theme` từng đổi tên/hình dạng API giữa các bản (ví dụ host hook `webserver/index-inject` thay cho các cách nhắc đến `tapIndex`), khi dùng hoặc fork plugin cộng đồng cần kiểm tra `peerDependencies` và `src/` xem plugin có gọi đúng `ctx.theme.overrideTokens` / `register` và `webserver/index-inject` của bản `0.3.0-rc.3` hay không.

---

## 6. Hiện trạng repo `dsh-superagent` (`vt-agents`)

Kiểm tra nhanh [package.json](file:///home/vif/workspace/dsh-superagent/package.json), [client.css](file:///home/vif/workspace/dsh-superagent/src/client/client.css), và [styles.spec.ts](file:///home/vif/workspace/dsh-superagent/tests/styles.spec.ts):

- **Điểm làm tốt:**
  - `src/client/client.css` (388 dòng) dùng hoàn toàn semantic token `--dsw-alias-*`, `--dsw-elevation-*`, `--dsw-shadow-lv3`, và `var(--ds-font-family-code, Menlo, monospace)`. Không hardcode hex color cho UI panel.
  - `tests/styles.spec.ts` tự động kiểm tra không có class `dt-*` thừa và mỗi rule nằm trên một dòng, không lặp selector trong cùng block.
- **Điểm cần lưu ý nếu mở rộng theme:**
  - `package.json` chưa khai báo `@deepseek-ai/dsh-client-ui-theme` trong `peerDependencies` / `dsh.client.inject` (không bắt buộc nếu chỉ đọc CSS variables, nhưng **bắt buộc** nếu muốn gọi `ctx.theme` hoặc `useTheme`).
  - `client.css` có dùng `var(--dsw-static-neutral-bluish-00)` cho text trên `.dt-tooltip` và `.dt-toast` thay vì semantic token (ví dụ `--dsw-alias-tooltip-label` / `--dsw-alias-toast-label`), nên nếu một theme plugin đổi nền tooltip/toast sang màu sáng mà không đổi static token thì chữ có thể giảm độ tương phản.
  - `client.css` có dùng `var(--dsw-alias-label-primary-foreground)` và `var(--dsw-alias-button-primary-fill)`; khi viết custom theme override cần kiểm tra cặp tương phản của cả hai.

---

## 7. Mẫu tối thiểu: plugin override theme

Ví dụ tối thiểu (client plugin) dùng đúng API của DSH `0.3.0-rc.3` để đổi màu brand và nền, tự gỡ khi plugin unload nhờ `ctx.effect`:

```ts
import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-client-ui-theme/client'

export const inject = ['theme']

export function apply(ctx: Context) {
  ctx.effect(() => ctx.theme.overrideTokens('my-custom-brand', {
    '--dsw-alias-brand-primary': { light: '#0f766e', dark: '#2dd4bf' },
    '--dsw-alias-bg-base': { light: '#fafaf9', dark: '#141416' },
    '--dsw-alias-bg-layer-1': { light: '#ffffff', dark: '#1c1c1f' },
    '--dsw-alias-label-primary': { light: '#18181b', dark: '#f4f4f5' },
  }), 'my-custom-brand: token overrides')
}
```

Nếu cần **theme chọn được** thay vì áp cứng lên cả light/dark, dùng `ctx.theme.register({ id: 'teal', colorScheme: 'dark', tokens: { ... } })`. Lưu ý `register` không tự lưu `id: 'teal'` vào built-in `ui-theme` schema sau khi reload trang; plugin cần tự lưu lựa chọn (ví dụ `localStorage` hoặc settings namespace riêng) và gọi lại `ctx.theme.setTheme(...)` khi khởi động.

---

## 8. Bước tiếp theo đề xuất & câu hỏi mở

### Bước tiếp theo (nếu bạn muốn triển khai)
1. **Nếu chỉ cần cá nhân hóa giao diện nhanh:** Cài thử `oil-oil/dsh-theme` hoặc `SolvasHQ/dsh-theme` vào profile đang dùng và kiểm tra khả năng tương thích với DSH `0.3.0-rc.3`.
2. **Nếu muốn tự làm brand theme nội bộ cho `dsh-superagent`:** Tạo một local plugin trong `plugins/` (tương tự `plugins/context-voice-input` hoặc `plugins/single-user-auth`) dùng `ctx.theme.overrideTokens(...)` cho bộ màu Vietinfo/brand, và dùng `webserver/index-inject` nếu cần đồng bộ màu nền lúc boot tránh chớp màn hình.
3. **Cải thiện nhỏ cho `src/client/client.css`:** Cân nhắc đổi `--dsw-static-neutral-bluish-00` trong `.dt-tooltip` / `.dt-toast` sang `--dsw-alias-tooltip-label` / `--dsw-alias-toast-label` để tương thích tốt hơn với custom themes.

### Câu hỏi chưa chốt (cần bạn xác định nếu đi tiếp)
- Mục tiêu của bạn là **chọn/cài một theme có sẵn**, **tự viết plugin theme nội bộ cho DSH**, hay **làm tính năng theme switcher ngay trong `dsh-superagent`**?
- Có cần custom ảnh nền/glassmorphism hay chỉ đổi bảng màu & typography chuẩn qua `--dsw-alias-*`?

---

## 9. Nguồn tham chiếu

**Nguồn gốc nội bộ (đã đọc trực tiếp trên bản cài `0.3.0-rc.3`):**
- `/home/vif/.npm-global/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-client-ui-theme/README.md`
- `/home/vif/.npm-global/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-client-ui-theme/src/index.ts`
- `/home/vif/.npm-global/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-client-ui-theme/src/boot-theme.ts`
- `/home/vif/.npm-global/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-client-ui-theme/src/theme-settings.ts`
- `/home/vif/.npm-global/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-client-ui-theme/src/client/index.ts`
- `/home/vif/.npm-global/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-client-ui-theme/src/styles/` (`design-platform.css`, `gradient-shadow-text.css`, `base.css`, `scrollbar.css`, `focus.css`, `shiki.css`)
- `/home/vif/.npm-global/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-client-ui-layout/src/client/theme-presenter.ts`
- [src/client/client.css](file:///home/vif/workspace/dsh-superagent/src/client/client.css), [tests/styles.spec.ts](file:///home/vif/workspace/dsh-superagent/tests/styles.spec.ts), [package.json](file:///home/vif/workspace/dsh-superagent/package.json)

**Nguồn web bên ngoài (cộng đồng):**
- [oil-oil/dsh-theme](https://github.com/oil-oil/dsh-theme) — Live theme editor & typography controls
- [SolvasHQ/dsh-theme](https://github.com/SolvasHQ/dsh-theme) — Lightweight theme plugin với 14 presets & JSON I/O
- [EternalNight996/dsh-theme](https://github.com/EternalNight996/dsh-theme) — Theme/skin plugin hỗ trợ ảnh nền & video động
- [guillaumemeyer/dsh-themes](https://github.com/guillaumemeyer/dsh-themes) — Bộ preset dev (Tokyo Night, Catppuccin, Dracula, Gruvbox, Nord, One Dark)
- [awesome-dsh-themes](https://github.com/dshworks/awesome-dsh-themes) — Danh mục tổng hợp các DSH theme cộng đồng
- [ink5897/dsh-theme-kit](https://github.com/ink5897/dsh-theme-kit) — Appearance & customization toolkit
