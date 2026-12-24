//#region src/shared/tokens.js
const BOOT_BACKGROUNDS = Object.freeze({
	light: "#F6F8FA",
	dark: "#222222"
});
const GOOGLE_FONTS_URL = "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Fira+Code:wght@400;500;600&family=Inter:wght@400;500;600;700&display=swap";
const FONT_STACKS = Object.freeze({
	text: `'Inter', 'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif`,
	code: `'Fira Code', 'JetBrains Mono', 'SF Mono', Consolas, 'Liberation Mono', Menlo, Courier, 'PingFang SC', 'Microsoft YaHei'`
});
Object.freeze({
	"--dsw-alias-bg-base": {
		light: "#F6F8FA",
		dark: "#222222"
	},
	"--dsw-alias-bg-layer-1": {
		light: "#FFFFFF",
		dark: "#2F2F2F"
	},
	"--dsw-alias-bg-layer-2": {
		light: "#EEF2F5",
		dark: "#363636"
	},
	"--dsw-alias-bg-layer-3": {
		light: "#E6ECF1",
		dark: "#404040"
	},
	"--dsw-alias-bg-overlay": {
		light: "#FFFFFF",
		dark: "#181818"
	},
	"--dsw-alias-bg-module-platform": {
		light: "#EEF2F5",
		dark: "#181818"
	},
	"--dsw-specific-sidebar-fill": {
		light: "#EEF2F5",
		dark: "#181818"
	},
	"--dsw-alias-card-fill": {
		light: "#FFFFFF",
		dark: "#2F2F2F"
	},
	"--dsw-alias-card-fill-hover": {
		light: "#F2F5F8",
		dark: "#363636"
	},
	"--dsw-alias-card-tile-fill": {
		light: "#F0F4F7",
		dark: "#383838"
	},
	"--dsw-alias-settings-card-fill": {
		light: "#FFFFFF",
		dark: "#2F2F2F"
	},
	"--dsw-alias-settings-card-stroke": {
		light: "rgba(26, 34, 43, 0.11)",
		dark: "#404040"
	},
	"--dsw-alias-border-l1": {
		light: "rgba(26, 34, 43, 0.07)",
		dark: "rgba(255, 255, 255, 0.08)"
	},
	"--dsw-alias-border-l2": {
		light: "rgba(26, 34, 43, 0.11)",
		dark: "rgba(255, 255, 255, 0.12)"
	},
	"--dsw-alias-border-l3": {
		light: "rgba(26, 34, 43, 0.15)",
		dark: "#404040"
	},
	"--dsw-alias-border-l4": {
		light: "rgba(26, 34, 43, 0.22)",
		dark: "#5A5A5A"
	},
	"--dsw-alias-border-selected": {
		light: "#0D747A",
		dark: "#528BFF"
	},
	"--dsw-alias-interactive-bg-hover": {
		light: "rgba(26, 34, 43, 0.05)",
		dark: "rgba(255, 255, 255, 0.08)"
	},
	"--dsw-alias-interactive-bg-active": {
		light: "rgba(26, 34, 43, 0.09)",
		dark: "rgba(255, 255, 255, 0.14)"
	},
	"--dsw-alias-label-primary": {
		light: "#1A222B",
		dark: "#E0E0E0"
	},
	"--dsw-alias-label-secondary": {
		light: "#4B5868",
		dark: "#B0B0B0"
	},
	"--dsw-alias-label-tertiary": {
		light: "#5F6D7E",
		dark: "#A0A0A0"
	},
	"--dsw-alias-label-caption": {
		light: "#6E7C8D",
		dark: "#969696"
	},
	"--dsw-alias-label-primary-foreground": {
		light: "#FFFFFF",
		dark: "#FFFFFF"
	},
	"--dsw-alias-label-on-color": {
		light: "#FFFFFF",
		dark: "#FFFFFF"
	},
	"--dsw-alias-brand-primary": {
		light: "#0D747A",
		dark: "#528BFF"
	},
	"--dsw-alias-brand-primary-invert": {
		light: "#56B6C2",
		dark: "#0D747A"
	},
	"--dsw-alias-link": {
		light: "#0B6670",
		dark: "#61AFEF"
	},
	"--dsw-alias-button-primary-fill": {
		light: "#0D747A",
		dark: "#3D6BC4"
	},
	"--dsw-alias-button-primary-hover": {
		light: "#0A5E63",
		dark: "#4D78CC"
	},
	"--dsw-alias-button-info-fill": {
		light: "#0D747A",
		dark: "#3D6BC4"
	},
	"--dsw-alias-button-info-hover": {
		light: "#0A5E63",
		dark: "#4D78CC"
	},
	"--dsw-alias-state-success-primary": {
		light: "#16794F",
		dark: "#98C379"
	},
	"--dsw-alias-state-warn-primary": {
		light: "#A15C07",
		dark: "#E5C07B"
	},
	"--dsw-alias-state-error-primary": {
		light: "#C03434",
		dark: "#EA828B"
	},
	"--dsw-alias-state-business-primary": {
		light: "#2B62C4",
		dark: "#61AFEF"
	},
	"--dsw-alias-tooltip-bg": {
		light: "#1E2630",
		dark: "#181818"
	},
	"--dsw-alias-tooltip-label": {
		light: "#F6F8FA",
		dark: "#E0E0E0"
	},
	"--dsw-alias-toast-bg": {
		light: "#1E2630",
		dark: "#181818"
	},
	"--dsw-alias-toast-label": {
		light: "#F6F8FA",
		dark: "#E0E0E0"
	}
});
//#endregion
//#region src/host/index.js
/**
* Host plugin for @local/dsh-coastal-teal-theme.
* - Aligns the pre-plugin boot background (`--dsh-boot-bg`) via `webserver/index-inject`
*   so the first paint matches Coastal Teal with zero flash before the client plugin loads.
* - Loads Inter, Be Vietnam Pro (Vietnamese diacritics), and JetBrains Mono and sets them
*   as `--dsh-font-family-*-default` so explicit user choices in Settings still win.
*/
const name = "coastal-teal-theme";
function buildBootCss() {
	return `${`:root{--dsh-font-family-text-default:${FONT_STACKS.text};--dsh-font-family-code-default:${FONT_STACKS.code}}`}${`body{background-color:${BOOT_BACKGROUNDS.light};--dsh-boot-bg:${BOOT_BACKGROUNDS.light}}`}${`body[data-ds-dark-theme]{background-color:${BOOT_BACKGROUNDS.dark};--dsh-boot-bg:${BOOT_BACKGROUNDS.dark}}`}${`@media(prefers-color-scheme:dark){:root[data-ds-theme-source="system"] body{background-color:${BOOT_BACKGROUNDS.dark};--dsh-boot-bg:${BOOT_BACKGROUNDS.dark}}}`}[class*="_timestamp"]{font-size:11px!important}[class*="_runningText"] [class*="_text"]{font-size:12px!important}`;
}
function buildFontLinksHtml() {
	return [
		"<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">",
		"<link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>",
		`<link rel="stylesheet" href="${GOOGLE_FONTS_URL}">`
	].join("");
}
function apply(ctx) {
	ctx.on("webserver/index-inject", (table) => {
		table.push({
			kind: "html",
			placement: "head",
			html: buildFontLinksHtml()
		}, {
			kind: "style",
			text: buildBootCss()
		});
	});
}
//#endregion
export { apply, buildBootCss, buildFontLinksHtml, name };
