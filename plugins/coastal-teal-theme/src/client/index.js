/**
 * Client plugin for @local/dsh-coastal-teal-theme.
 * Registers a single Minimal UI Coastal Teal override layer on `ctx.theme`
 * so unloading/disabling the plugin cleanly restores DSH default tokens.
 */
import { THEME_SOURCE, TOKENS } from '../shared/tokens.js'

export const inject = ['theme']

export function apply(ctx) {
  ctx.effect(() => ctx.theme.overrideTokens(THEME_SOURCE, TOKENS), `${THEME_SOURCE}: token overrides`)
}
