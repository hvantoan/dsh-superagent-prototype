// Model-facing DSH agent tools for vt-wireframe v2 (Design-System-First workflow).
import {
  DEVICE_PRESETS,
  appendChildById,
  findNodeById,
  isValidId,
  resolveTree,
  selectVariant,
  summarizeProject,
  updateNodeById,
  validateComponentSet,
  validateNode,
  validateScreen,
  validateTokenMap,
} from '../core/index.js'
import { InputError } from './store.js'

export const SKILL_NAME = 'wireframe'

export const TOOL_NAMES = Object.freeze([
  'canvas_list_projects',
  'canvas_get_state',
  'canvas_get_node',
  'canvas_set_tokens',
  'canvas_upsert_component',
  'canvas_begin_screen',
  'canvas_upsert_screen',
  'canvas_update_node',
])

const SHALLOW_PATCH_KEYS = new Set([
  'name',
  'text',
  'hidden',
  'icon',
  'goto',
  'variant',
  'componentId',
  'label',
  'src',
  'size',
  'color',
  'width',
  'height',
  'direction',
  'gap',
  'padding',
  'align',
  'justify',
  'wrap',
  'sizing',
  'slotName',
])

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function assertOk(result, fallbackMessage) {
  if (!result?.ok) {
    const msg = Array.isArray(result?.errors) && result.errors.length > 0
      ? result.errors.join('; ')
      : fallbackMessage
    throw new InputError(msg)
  }
  return result.value
}

function requireProjectId(projectId) {
  if (typeof projectId !== 'string' || !isValidId(projectId)) {
    throw new InputError(`Invalid projectId: "${String(projectId)}"`)
  }
  return projectId
}

function findScreenById(project, screenId) {
  if (!Array.isArray(project?.screens)) return null
  return project.screens.find((s) => s && s.id === screenId) || null
}

function ensurePage(project, pageId) {
  const pages = Array.isArray(project.pages) ? project.pages : []
  if (pages.some((p) => p && p.id === pageId)) return pages
  return [...pages, { id: pageId, name: pageId.charAt(0).toUpperCase() + pageId.slice(1), mode: 'wireframe' }]
}

function formatJsonText(value) {
  return JSON.stringify(value, null, 2)
}

function buildCompactResolvedOutline(node) {
  if (!node || typeof node !== 'object') return null
  const out = { id: node.id, type: node.type }
  if (node.name) out.name = node.name
  if (node.hidden) out.hidden = true
  if (node.goto) out.goto = node.goto
  if (typeof node.text === 'string') out.text = node.text
  if (typeof node.icon === 'string') out.icon = node.icon
  if (node.sourceComponentId) out.sourceComponentId = node.sourceComponentId
  if (Array.isArray(node.children) && node.children.length > 0) {
    out.children = node.children.map(buildCompactResolvedOutline).filter(Boolean)
  }
  return out
}

function mergeStyle(existing, patchStyle) {
  const next = isPlainObject(existing) ? { ...existing } : {}
  for (const [k, v] of Object.entries(patchStyle)) {
    if (v === null) {
      delete next[k]
    } else {
      next[k] = v
    }
  }
  return next
}

function mergeOverrides(existing, patchOverrides) {
  const next = isPlainObject(existing) ? { ...existing } : {}
  for (const [path, override] of Object.entries(patchOverrides)) {
    if (override === null) {
      delete next[path]
    } else if (isPlainObject(override) && isPlainObject(next[path])) {
      const merged = { ...next[path], ...override }
      if (isPlainObject(override.style) && isPlainObject(next[path].style)) {
        merged.style = mergeStyle(next[path].style, override.style)
      }
      next[path] = merged
    } else {
      next[path] = override
    }
  }
  return next
}

function applyNodePatch(node, patch) {
  let next = { ...node }
  for (const [key, value] of Object.entries(patch)) {
    if (SHALLOW_PATCH_KEYS.has(key)) {
      if (value === null) {
        delete next[key]
      } else {
        next[key] = value
      }
    }
  }
  if (patch.style !== undefined) {
    if (!isPlainObject(patch.style)) {
      throw new InputError('patch.style must be a plain object')
    }
    next.style = mergeStyle(next.style, patch.style)
  }
  if (patch.overrides !== undefined) {
    if (!isPlainObject(patch.overrides)) {
      throw new InputError('patch.overrides must be a plain object')
    }
    next.overrides = mergeOverrides(next.overrides, patch.overrides)
  }
  if (patch.slotChildren !== undefined) {
    if (!isPlainObject(patch.slotChildren)) {
      throw new InputError('patch.slotChildren must be a plain object mapping slot names to node arrays')
    }
    next.slotChildren = patch.slotChildren
  }
  return next
}

function makeOutput(renderFn) {
  return {
    schema: { type: 'object', additionalProperties: true },
    render: renderFn,
  }
}

/**
 * Create the 8 Cordis/DSH agent tools for `vt-wireframe` v2.
 */
export function createCanvasTools({ store, bus }) {
  async function loadOrCreateProject(projectId, name) {
    const existing = await store.getProject(projectId)
    if (existing) return existing
    return store.createProject({ id: projectId, name: name || projectId })
  }

  const listProjectsTool = {
    name: 'canvas_list_projects',
    host: 'independent',
    description: 'List all wireframe design-system projects stored globally in $DSH_HOME/state/vt-wireframe/.',
    guidance: {
      section: 'tool:canvas_list_projects',
      order: 'TOOL_COMPUTER_USE',
      text: 'For UI wireframing and design-system work, follow the Design-System-First workflow: canvas_list_projects / canvas_get_state → canvas_set_tokens → canvas_upsert_component → canvas_begin_screen → canvas_upsert_screen → canvas_update_node. Never hand-write preview HTML.',
    },
    parameters: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
    output: makeOutput((_args, value) => {
      const list = Array.isArray(value?.projects) ? value.projects : []
      if (list.length === 0) return [{ type: 'text', text: 'No wireframe projects found.' }]
      const lines = list.map((p) => `- ${p.id} (${p.name}) — ${p.screenCount} screens, ${p.componentCount} components, ${p.tokenCount} tokens`)
      return [{ type: 'text', text: `Projects:\n${lines.join('\n')}` }]
    }),
    async execute() {
      const projects = await store.listProjects()
      return { projects }
    },
  }

  const getStateTool = {
    name: 'canvas_get_state',
    host: 'independent',
    description: 'Return a compact summary of a wireframe project (token keys, component sets with axes/slots/variants, pages, and screen outlines) without dumping giant raw node trees.',
    parameters: {
      type: 'object',
      properties: {
        projectId: { type: 'string', description: 'Project ID.' },
      },
      required: ['projectId'],
      additionalProperties: false,
    },
    output: makeOutput((_args, value) => [{ type: 'text', text: formatJsonText(value) }]),
    async execute(args) {
      const projectId = requireProjectId(args?.projectId)
      const project = await store.getProject(projectId)
      if (!project) throw new InputError(`Project "${projectId}" not found`)
      return summarizeProject(project)
    },
  }

  const getNodeTool = {
    name: 'canvas_get_node',
    host: 'independent',
    description: 'Fetch the exact JSON for a single screen, component set, or node by ID. Includes a resolved outline for screens and nodes.',
    parameters: {
      type: 'object',
      properties: {
        projectId: { type: 'string', description: 'Project ID.' },
        kind: { type: 'string', enum: ['screen', 'component', 'node'], description: 'Target entity kind.' },
        id: { type: 'string', description: 'Screen ID, component ID, or node ID.' },
        screenId: { type: 'string', description: 'Optional screen ID to scope kind="node" lookup.' },
      },
      required: ['projectId', 'kind', 'id'],
      additionalProperties: false,
    },
    output: makeOutput((_args, value) => [{ type: 'text', text: formatJsonText(value) }]),
    async execute(args) {
      const projectId = requireProjectId(args?.projectId)
      const kind = args?.kind
      const id = args?.id
      if (typeof id !== 'string' || !isValidId(id)) {
        throw new InputError(`Invalid id: "${String(id)}"`)
      }
      const project = await store.getProject(projectId)
      if (!project) throw new InputError(`Project "${projectId}" not found`)

      if (kind === 'screen') {
        const screen = findScreenById(project, id)
        if (!screen) throw new InputError(`Screen "${id}" not found in project "${projectId}"`)
        const resolved = resolveTree(screen.root, project)
        return { kind: 'screen', screen, resolvedOutline: buildCompactResolvedOutline(resolved) }
      }

      if (kind === 'component') {
        const component = project.components?.[id]
        if (!component) throw new InputError(`Component "${id}" not found in project "${projectId}"`)
        return {
          kind: 'component',
          component,
          defaultVariant: selectVariant(component),
        }
      }

      if (kind === 'node') {
        if (args.screenId !== undefined) {
          if (typeof args.screenId !== 'string' || !isValidId(args.screenId)) {
            throw new InputError(`Invalid screenId: "${String(args.screenId)}"`)
          }
          const screen = findScreenById(project, args.screenId)
          if (!screen) throw new InputError(`Screen "${args.screenId}" not found in project "${projectId}"`)
          const node = findNodeById(screen.root, id)
          if (!node) throw new InputError(`Node "${id}" not found in screen "${args.screenId}"`)
          const resolved = resolveTree(node, project)
          return { kind: 'node', screenId: screen.id, node, resolvedOutline: buildCompactResolvedOutline(resolved) }
        }

        // Search all screens first, then component variants.
        for (const screen of project.screens || []) {
          const node = findNodeById(screen.root, id)
          if (node) {
            const resolved = resolveTree(node, project)
            return { kind: 'node', screenId: screen.id, node, resolvedOutline: buildCompactResolvedOutline(resolved) }
          }
        }
        for (const component of Object.values(project.components || {})) {
          for (const variant of component.variants || []) {
            const node = findNodeById(variant.root, id)
            if (node) {
              const resolved = resolveTree(node, project)
              return {
                kind: 'node',
                componentId: component.id,
                variantId: variant.id,
                node,
                resolvedOutline: buildCompactResolvedOutline(resolved),
              }
            }
          }
        }
        throw new InputError(`Node "${id}" not found in project "${projectId}"`)
      }

      throw new InputError('kind must be one of: screen, component, node')
    },
  }

  const setTokensTool = {
    name: 'canvas_set_tokens',
    host: 'independent',
    description: 'Validate and merge design tokens into a project theme (auto-creates the project if it does not exist yet).',
    parameters: {
      type: 'object',
      properties: {
        projectId: { type: 'string', description: 'Project ID.' },
        theme: { type: 'string', description: 'Theme name (defaults to "default").' },
        tokens: {
          type: 'object',
          description: 'Flat map of token key → safe CSS string value.',
          additionalProperties: { type: 'string' },
        },
        setActive: { type: 'boolean', description: 'Set this theme as the active theme.' },
        projectName: { type: 'string', description: 'Optional display name when auto-creating a new project.' },
      },
      required: ['projectId', 'tokens'],
      additionalProperties: false,
    },
    output: makeOutput((_args, value) => [{
      type: 'text',
      text: `Updated ${value.updatedKeys.length} token(s) in "${value.projectId}" theme "${value.theme}"${value.active ? ' (active)' : ''}.`,
    }]),
    async execute(args) {
      const projectId = requireProjectId(args?.projectId)
      const theme = typeof args?.theme === 'string' && args.theme.trim() ? args.theme.trim() : 'default'
      if (!isValidId(theme)) {
        throw new InputError(`Invalid theme name: "${theme}"`)
      }
      const validatedTokens = assertOk(
        validateTokenMap(args?.tokens, `tokens.${theme}`),
        'Invalid token map',
      )

      const saved = await store.applyProjectMutation(projectId, async () => {
        const project = await loadOrCreateProject(projectId, args?.projectName)
        const themes = { ...(project.tokens?.themes || {}) }
        themes[theme] = { ...(themes[theme] || {}), ...validatedTokens }
        const activeTheme = args?.setActive === true || !project.tokens?.activeTheme
          ? theme
          : project.tokens.activeTheme
        return store.saveProject({
          ...project,
          tokens: {
            activeTheme,
            themes,
          },
        })
      })

      bus.publish({
        type: 'project_updated',
        projectId: saved.id,
        updatedAt: saved.updatedAt,
      })

      return {
        projectId: saved.id,
        theme,
        active: saved.tokens.activeTheme === theme,
        updatedKeys: Object.keys(validatedTokens),
        updatedAt: saved.updatedAt,
      }
    },
  }

  const upsertComponentTool = {
    name: 'canvas_upsert_component',
    host: 'independent',
    description: 'Validate and create or update a reusable ComponentSet (with variantAxes, defaultVariant, slots, and variants) inside a project.',
    parameters: {
      type: 'object',
      properties: {
        projectId: { type: 'string', description: 'Project ID.' },
        component: {
          type: 'object',
          description: 'Complete ComponentSet object matching Scene Graph v2.',
          additionalProperties: true,
        },
      },
      required: ['projectId', 'component'],
      additionalProperties: false,
    },
    output: makeOutput((_args, value) => [{
      type: 'text',
      text: `Upserted component "${value.componentId}" (${value.variantCount} variant(s)) in project "${value.projectId}".`,
    }]),
    async execute(args) {
      const projectId = requireProjectId(args?.projectId)
      const component = assertOk(
        validateComponentSet(args?.component, 'component'),
        'Invalid component set',
      )

      const saved = await store.applyProjectMutation(projectId, async () => {
        const project = await store.getProject(projectId)
        if (!project) throw new InputError(`Project "${projectId}" not found`)
        const pages = component.pageId ? ensurePage(project, component.pageId) : project.pages
        return store.saveProject({
          ...project,
          pages,
          components: {
            ...(project.components || {}),
            [component.id]: component,
          },
        })
      })

      bus.publish({
        type: 'project_updated',
        projectId: saved.id,
        updatedAt: saved.updatedAt,
      })

      return {
        projectId: saved.id,
        componentId: component.id,
        variantCount: component.variants.length,
        updatedAt: saved.updatedAt,
      }
    },
  }

  const beginScreenTool = {
    name: 'canvas_begin_screen',
    host: 'independent',
    description: 'Start creating or regenerating a screen: writes a minimal placeholder screen with status="generating" and emits screen_generating with focus=true so the canvas pans to a live skeleton.',
    parameters: {
      type: 'object',
      properties: {
        projectId: { type: 'string', description: 'Project ID (auto-created if missing).' },
        screenId: { type: 'string', description: 'Screen ID.' },
        name: { type: 'string', description: 'Display name of the screen.' },
        pageId: { type: 'string', description: 'Target page ID (defaults to "screens").' },
        device: { type: 'string', enum: ['mobile', 'tablet', 'web', 'desktop', 'custom'], description: 'Device preset.' },
        width: { type: 'number', description: 'Optional screen width override in px.' },
        height: { type: 'number', description: 'Optional screen height override in px.' },
        x: { type: 'number', description: 'Optional canvas X coordinate.' },
        y: { type: 'number', description: 'Optional canvas Y coordinate.' },
      },
      required: ['projectId', 'screenId', 'name'],
      additionalProperties: false,
    },
    output: makeOutput((_args, value) => [{
      type: 'text',
      text: `Started generating screen "${value.screenId}" (${value.width}×${value.height}) in project "${value.projectId}". Call canvas_upsert_screen when ready.`,
    }]),
    async execute(args) {
      const projectId = requireProjectId(args?.projectId)
      const screenId = args?.screenId
      if (typeof screenId !== 'string' || !isValidId(screenId)) {
        throw new InputError(`Invalid screenId: "${String(screenId)}"`)
      }
      const name = typeof args?.name === 'string' && args.name.trim() ? args.name.trim() : ''
      if (!name) throw new InputError('name is required')
      const pageId = typeof args?.pageId === 'string' && args.pageId.trim() ? args.pageId.trim() : 'screens'
      if (!isValidId(pageId)) throw new InputError(`Invalid pageId: "${pageId}"`)

      const device = typeof args?.device === 'string' && args.device ? args.device : 'mobile'
      const preset = DEVICE_PRESETS[device] || DEVICE_PRESETS.mobile
      const width = args?.width !== undefined ? args.width : preset.width
      const height = args?.height !== undefined ? args.height : preset.height

      const { saved, screen } = await store.applyProjectMutation(projectId, async () => {
        const project = await loadOrCreateProject(projectId)
        const existingIndex = (project.screens || []).findIndex((s) => s && s.id === screenId)
        const existing = existingIndex >= 0 ? project.screens[existingIndex] : null

        const defaultX = existing ? existing.x : (project.screens.length * (width + 120))
        const defaultY = existing ? existing.y : 0
        const candidate = {
          id: screenId,
          name,
          pageId: args?.pageId ? pageId : (existing?.pageId || pageId),
          device,
          x: args?.x !== undefined ? args.x : defaultX,
          y: args?.y !== undefined ? args.y : defaultY,
          width,
          height,
          status: 'generating',
          root: {
            id: `${screenId}-root`,
            type: 'frame',
            name,
            width,
            height,
            style: { background: '$color.surface' },
            children: [],
          },
        }
        const validated = assertOk(validateScreen(candidate, 'screen'), 'Invalid screen placeholder')
        const nextScreens = [...(project.screens || [])]
        if (existingIndex >= 0) nextScreens[existingIndex] = validated
        else nextScreens.push(validated)

        const result = await store.saveProject({
          ...project,
          pages: ensurePage(project, validated.pageId),
          screens: nextScreens,
        })
        return { saved: result, screen: validated }
      })

      bus.publish({
        type: 'screen_generating',
        projectId: saved.id,
        screenId: screen.id,
        focus: true,
        updatedAt: saved.updatedAt,
      })

      return {
        projectId: saved.id,
        screenId: screen.id,
        status: screen.status,
        width: screen.width,
        height: screen.height,
        updatedAt: saved.updatedAt,
      }
    },
  }

  const upsertScreenTool = {
    name: 'canvas_upsert_screen',
    host: 'independent',
    description: 'Validate and publish a complete screen (sets status="ready"), auto-creates its page if missing, and emits screen_ready with focus=true.',
    parameters: {
      type: 'object',
      properties: {
        projectId: { type: 'string', description: 'Project ID.' },
        screen: {
          type: 'object',
          description: 'Complete Screen object matching Scene Graph v2.',
          additionalProperties: true,
        },
      },
      required: ['projectId', 'screen'],
      additionalProperties: false,
    },
    output: makeOutput((_args, value) => [{
      type: 'text',
      text: `Published screen "${value.screenId}" (${value.name}, status=ready) in project "${value.projectId}".`,
    }]),
    async execute(args) {
      const projectId = requireProjectId(args?.projectId)
      if (!isPlainObject(args?.screen)) {
        throw new InputError('screen must be a plain object')
      }
      const screen = assertOk(
        validateScreen({ ...args.screen, status: 'ready' }, 'screen'),
        'Invalid screen',
      )

      const saved = await store.applyProjectMutation(projectId, async () => {
        const project = await store.getProject(projectId)
        if (!project) throw new InputError(`Project "${projectId}" not found`)
        const nextScreens = [...(project.screens || [])]
        const idx = nextScreens.findIndex((s) => s && s.id === screen.id)
        if (idx >= 0) nextScreens[idx] = screen
        else nextScreens.push(screen)

        return store.saveProject({
          ...project,
          pages: ensurePage(project, screen.pageId),
          screens: nextScreens,
        })
      })

      bus.publish({
        type: 'screen_ready',
        projectId: saved.id,
        screenId: screen.id,
        focus: true,
        updatedAt: saved.updatedAt,
      })

      return {
        projectId: saved.id,
        screenId: screen.id,
        name: screen.name,
        pageId: screen.pageId,
        status: screen.status,
        updatedAt: saved.updatedAt,
      }
    },
  }

  const updateNodeTool = {
    name: 'canvas_update_node',
    host: 'independent',
    description: 'Patch a single node by ID inside either a screen tree (screenId) or a component variant tree (componentId, optional variantId). Supports shallow fields, style merge, overrides merge, slotChildren replace, and appendChild.',
    parameters: {
      type: 'object',
      properties: {
        projectId: { type: 'string', description: 'Project ID.' },
        screenId: { type: 'string', description: 'Target screen ID (mutually exclusive with componentId).' },
        componentId: { type: 'string', description: 'Target component ID (mutually exclusive with screenId).' },
        variantId: { type: 'string', description: 'Target variant ID when editing a component (defaults to default variant).' },
        nodeId: { type: 'string', description: 'ID of the node to update.' },
        patch: {
          type: 'object',
          description: 'Fields to update: shallow node fields, style (merged; null deletes key), overrides (merged; null deletes key), slotChildren (replace), appendChild (append SceneNode).',
          additionalProperties: true,
        },
      },
      required: ['projectId', 'nodeId', 'patch'],
      additionalProperties: false,
    },
    output: makeOutput((_args, value) => [{
      type: 'text',
      text: `Updated node "${value.nodeId}" in ${value.target} of project "${value.projectId}".`,
    }]),
    async execute(args) {
      const projectId = requireProjectId(args?.projectId)
      const nodeId = args?.nodeId
      if (typeof nodeId !== 'string' || !isValidId(nodeId)) {
        throw new InputError(`Invalid nodeId: "${String(nodeId)}"`)
      }
      if (!isPlainObject(args?.patch)) {
        throw new InputError('patch must be a plain object')
      }
      const { screenId, componentId, variantId, patch } = args
      const hasScreen = typeof screenId === 'string' && screenId.length > 0
      const hasComponent = typeof componentId === 'string' && componentId.length > 0
      if (hasScreen === hasComponent) {
        throw new InputError('Provide exactly one of screenId or componentId')
      }

      if (patch.appendChild !== undefined) {
        assertOk(validateNode(patch.appendChild, 'patch.appendChild'), 'Invalid appendChild node')
      }

      let targetLabel = ''
      const saved = await store.applyProjectMutation(projectId, async () => {
        const project = await store.getProject(projectId)
        if (!project) throw new InputError(`Project "${projectId}" not found`)

        if (hasScreen) {
          if (!isValidId(screenId)) throw new InputError(`Invalid screenId: "${screenId}"`)
          const idx = (project.screens || []).findIndex((s) => s && s.id === screenId)
          if (idx < 0) throw new InputError(`Screen "${screenId}" not found in project "${projectId}"`)
          const screen = project.screens[idx]
          if (!findNodeById(screen.root, nodeId)) {
            throw new InputError(`Node "${nodeId}" not found in screen "${screenId}"`)
          }
          let nextRoot = updateNodeById(screen.root, nodeId, (node) => applyNodePatch(node, patch))
          if (patch.appendChild !== undefined) {
            nextRoot = appendChildById(nextRoot, nodeId, patch.appendChild)
          }
          const nextScreen = assertOk(
            validateScreen({ ...screen, root: nextRoot }, `screen.${screenId}`),
            'Node patch produced an invalid screen',
          )
          const nextScreens = [...project.screens]
          nextScreens[idx] = nextScreen
          targetLabel = `screen "${screenId}"`
          return store.saveProject({ ...project, screens: nextScreens })
        }

        if (!isValidId(componentId)) throw new InputError(`Invalid componentId: "${componentId}"`)
        const component = project.components?.[componentId]
        if (!component) throw new InputError(`Component "${componentId}" not found in project "${projectId}"`)
        const targetVariant = variantId
          ? component.variants.find((v) => v.id === variantId)
          : selectVariant(component)
        if (!targetVariant) {
          throw new InputError(`Variant "${String(variantId)}" not found in component "${componentId}"`)
        }
        const vIdx = component.variants.findIndex((v) => v.id === targetVariant.id)
        if (!findNodeById(targetVariant.root, nodeId)) {
          throw new InputError(`Node "${nodeId}" not found in component "${componentId}" variant "${targetVariant.id}"`)
        }
        let nextRoot = updateNodeById(targetVariant.root, nodeId, (node) => applyNodePatch(node, patch))
        if (patch.appendChild !== undefined) {
          nextRoot = appendChildById(nextRoot, nodeId, patch.appendChild)
        }
        const nextVariants = [...component.variants]
        nextVariants[vIdx] = { ...targetVariant, root: nextRoot }
        const nextComponent = assertOk(
          validateComponentSet({ ...component, variants: nextVariants }, `component.${componentId}`),
          'Node patch produced an invalid component set',
        )
        targetLabel = `component "${componentId}" (variant "${targetVariant.id}")`
        return store.saveProject({
          ...project,
          components: { ...project.components, [componentId]: nextComponent },
        })
      })

      bus.publish({
        type: 'project_updated',
        projectId: saved.id,
        ...(hasScreen ? { screenId } : {}),
        updatedAt: saved.updatedAt,
      })

      return {
        projectId: saved.id,
        nodeId,
        target: targetLabel,
        updatedAt: saved.updatedAt,
      }
    },
  }

  return [
    listProjectsTool,
    getStateTool,
    getNodeTool,
    setTokensTool,
    upsertComponentTool,
    beginScreenTool,
    upsertScreenTool,
    updateNodeTool,
  ]
}
