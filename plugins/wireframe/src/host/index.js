// Host entry for vt-wireframe v2: global store, SSE event bus, owner-only routes, 8 tools, and skill.
import { readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createEventBus } from './events.js'
import { registerWireframeRoutes } from './routes.js'
import {
  HttpError,
  InputError,
  createWireframeStore,
  defaultStateDir,
} from './store.js'
import {
  SKILL_NAME,
  TOOL_NAMES,
  createCanvasTools,
} from './tools.js'

export const inject = ['webServer', 'tools']

export {
  TOOL_NAMES,
  SKILL_NAME,
  createWireframeStore,
  createEventBus,
  createCanvasTools,
  defaultStateDir,
  HttpError,
  InputError,
}

const DEFAULT_PLUGIN_ROOT = resolve(fileURLToPath(new URL('../..', import.meta.url)))

const FALLBACK_SKILL_CONTENT = [
  '# Wireframe (v2 — Design-System-First)',
  '',
  'Build multi-screen wireframes and lightweight design systems using the `canvas_*` tools:',
  '1. `canvas_list_projects` / `canvas_get_state`',
  '2. `canvas_set_tokens`',
  '3. `canvas_upsert_component`',
  '4. `canvas_begin_screen`',
  '5. `canvas_upsert_screen`',
  '6. `canvas_update_node`',
  '',
  'State is stored globally at `$DSH_HOME/state/vt-wireframe/` and exported as zero-CDN offline HTML.',
].join('\n')

function stripFrontmatter(markdown) {
  if (!markdown.startsWith('---')) return markdown.trim()
  const end = markdown.indexOf('\n---', 3)
  if (end === -1) return markdown.trim()
  return markdown.slice(end + 4).trim()
}

function loadSkillDefinition(pluginRoot) {
  let content = FALLBACK_SKILL_CONTENT
  try {
    const raw = readFileSync(join(pluginRoot, 'skill', 'SKILL.md'), 'utf8')
    const body = stripFrontmatter(raw)
    if (body) content = body
  } catch {
    // Use compact fallback text if skill markdown cannot be read.
  }
  return {
    name: SKILL_NAME,
    description: 'Design and edit multi-screen UI wireframes and lightweight design systems using the live vt-wireframe v2 canvas and agent tools.',
    whenToUse: 'Use whenever the user asks to design, sketch, wireframe, mock up, or iterate on web, mobile, or desktop screens, components, tokens, or interactive flows.',
    source: 'runtime',
    content,
  }
}

export function apply(ctx, config = {}) {
  const pluginRoot = typeof config?.pluginRoot === 'string' && config.pluginRoot.trim()
    ? resolve(config.pluginRoot.trim())
    : DEFAULT_PLUGIN_ROOT

  const stateDir = defaultStateDir(config)
  const store = createWireframeStore({ stateDir })
  const bus = createEventBus()

  // Ensure a starter design-system project exists on first run without unhandled rejections.
  void store.ensureSeeded().catch((error) => {
    ctx.logger?.warn?.(`wireframe: failed to seed initial project: ${error?.message || error}`)
  })

  ctx.effect(
    () => registerWireframeRoutes(ctx, { store, bus, pluginRoot }),
    'wireframe: routes & SSE',
  )

  for (const tool of createCanvasTools({ store, bus })) {
    ctx.effect(() => ctx.tools.register(tool), `wireframe: tool ${tool.name}`)
  }

  const registerSkill = (scope) => {
    try {
      const skill = loadSkillDefinition(pluginRoot)
      return scope.skills.register(skill)
    } catch (error) {
      ctx.logger?.warn?.(`wireframe: failed to register skill: ${error?.message || error}`)
      return () => {}
    }
  }

  if (typeof ctx.inject === 'function') {
    ctx.inject(['skills'], (scope) => {
      scope.effect(() => registerSkill(scope), 'wireframe: skill')
    })
  } else if (ctx.skills?.register) {
    ctx.effect(() => registerSkill(ctx), 'wireframe: skill')
  }

  ctx.effect(() => () => {
    bus.clear()
  }, 'wireframe: event bus cleanup')
}
