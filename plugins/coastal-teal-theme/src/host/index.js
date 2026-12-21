/**
 * Host plugin for @local/dsh-coastal-teal-theme.
 * - Aligns the pre-plugin boot background (`--dsh-boot-bg`) via `webserver/index-inject`
 *   so the first paint matches Coastal Teal with zero flash before the client plugin loads.
 * - Loads Inter, Be Vietnam Pro (Vietnamese diacritics), and JetBrains Mono and sets them
 *   as `--dsh-font-family-*-default` so explicit user choices in Settings still win.
 */
import { BOOT_BACKGROUNDS, FONT_STACKS, GOOGLE_FONTS_URL } from '../shared/tokens.js'

export const name = 'coastal-teal-theme'

export function buildBootCss() {
  const fonts = `:root{--dsh-font-family-text-default:${FONT_STACKS.text};--dsh-font-family-code-default:${FONT_STACKS.code}}`
  const light = `body{background-color:${BOOT_BACKGROUNDS.light};--dsh-boot-bg:${BOOT_BACKGROUNDS.light}}`
  const dark = `body[data-ds-dark-theme]{background-color:${BOOT_BACKGROUNDS.dark};--dsh-boot-bg:${BOOT_BACKGROUNDS.dark}}`
  const sysDark = `@media(prefers-color-scheme:dark){:root[data-ds-theme-source="system"] body{background-color:${BOOT_BACKGROUNDS.dark};--dsh-boot-bg:${BOOT_BACKGROUNDS.dark}}}`
  // Lift DSH core micro-text above readability floors (11px functional, 12px running status text)
  const legibility = `[class*="_timestamp"]{font-size:11px!important}[class*="_runningText"] [class*="_text"]{font-size:12px!important}`
  return `${fonts}${light}${dark}${sysDark}${legibility}`
}

export function buildFontLinksHtml() {
  return [
    '<link rel="preconnect" href="https://fonts.googleapis.com">',
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
    `<link rel="stylesheet" href="${GOOGLE_FONTS_URL}">`,
  ].join('')
}

export function apply(ctx) {
  ctx.on('webserver/index-inject', (table) => {
    table.push(
      { kind: 'html', placement: 'head', html: buildFontLinksHtml() },
      { kind: 'style', text: buildBootCss() },
    )
  })
}
