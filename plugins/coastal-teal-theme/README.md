# @local/dsh-coastal-teal-theme

Local theme override plugin for **DeepSeek Harness (DSH `0.3.0-rc.3`)** implementing the **Coastal Teal + Minimal UI Card** palette.

## Characteristics
- **Bright, crisp Light mode:** `#F6F8FA` base, `#FFFFFF` cards, hairline `rgba(..., 0.07–0.22)` borders.
- **Neutral Graphite Dark mode (accent giữ One Dark):** `#222222` base, `#2F2F2F` cards (1.19:1 lift over base), `#181818` sidebar/overlay, layers `#363636` / `#404040`, tile `#383838`, `#E0E0E0` / `#B0B0B0` text, borders trắng alpha 0.08–0.14, `#3D6BC4` primary button, `#61AFEF` links, `#98C379` success, `#E5C07B` warn, `#EA828B` error.
- **Minimal UI Card surfaces:** flat tonal hierarchy (`--dsw-alias-card-fill*`, `--dsw-alias-settings-card-*`) and quiet alpha borders instead of heavy shadows.
- **Typography included (non-destructive):** loads **Inter**, **Be Vietnam Pro** (crisp Vietnamese diacritics), and **Fira Code** (primary code font) via `webserver/index-inject` as `--dsh-font-family-*-default` so explicit overrides in **Settings → General → More font settings** still take precedence (recommended code size: `13 px`).
- **Clean Teal accent:** `#0D747A` (light) / `#4AC4BD` (dark), distinct from semantic `success` (green), `warn` (amber), `error` (red), and `business` (blue).
- **Anti-FOUC host bootstrap:** injects matching `--dsh-boot-bg` via `webserver/index-inject`.
- **Reversible:** uses `ctx.theme.overrideTokens(...)` inside `ctx.effect(...)`, so disabling/unloading immediately restores DSH defaults.

## Commands
```bash
npm run build   # builds index.js (host ESM) and client.js (browser CJS loader wrapper)
npm run check   # validates manifest, token pairs, WCAG contrast ratios, and mock lifecycle
```

## Manual install (not applied automatically)
```bash
dsh plugin --profile <your-profile> add ./plugins/coastal-teal-theme
```
