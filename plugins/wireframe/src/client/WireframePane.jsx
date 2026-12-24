/**
 * Main Wireframe v2 workspace: Toolbar, collapsible Layers/Assets/Tokens & Inspector panels,
 * React Flow infinite canvas, SSE auto-camera, and sandboxed Preview overlay.
 */
import React from 'react'
import {
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
} from '@xyflow/react'
import {
  appendChildById,
  autoArrangeProject,
  findNodeById,
  removeNodeById,
  sanitizeId,
  updateNodeById,
} from '../core/index.js'
import {
  autoArrangeProjectApi,
  createProject,
  deleteProject,
  getExportUrl,
  getProject,
  listProjects,
  saveProject,
  subscribeEvents,
} from './api.js'
import { Inspector } from './Inspector.jsx'
import { LayersAssetsTokens } from './LayersAssetsTokens.jsx'
import { nodeTypes } from './nodes.jsx'
import { PreviewOverlay } from './PreviewOverlay.jsx'

function getComponentsMap(project) {
  if (!project?.components || typeof project.components !== 'object' || Array.isArray(project.components)) {
    return {}
  }
  return project.components
}

function getComponentsArray(project) {
  return Object.values(getComponentsMap(project)).filter((cs) => cs && typeof cs === 'object')
}

function updateComponentInProject(prev, compId, updater) {
  const map = getComponentsMap(prev)
  const existing = map[compId]
  if (!existing || typeof existing !== 'object') return prev
  const nextComp = updater(existing)
  if (!nextComp || nextComp === existing) return prev
  return {
    ...prev,
    components: { ...map, [compId]: nextComp },
  }
}

function collectGotoTargets(node, out = new Set()) {
  if (!node || typeof node !== 'object') return out
  const target = node.goto || node.action?.goto || node.action?.target
  if (typeof target === 'string' && target) out.add(target)
  if (Array.isArray(node.children)) {
    for (const child of node.children) collectGotoTargets(child, out)
  }
  return out
}

function buildCanvasElements({ project, activePage, theme, selection, onSelectNode, onPreviewScreen }) {
  const nodes = []
  const edges = []
  if (!project) return { nodes, edges }

  if (activePage === 'components') {
    const components = getComponentsArray(project)
    components.forEach((cs, idx) => {
      nodes.push({
        id: cs.id,
        type: 'componentSet',
        position: {
          x: typeof cs.x === 'number' ? cs.x : 80 + (idx % 3) * 440,
          y: typeof cs.y === 'number' ? cs.y : 80 + Math.floor(idx / 3) * 340,
        },
        data: {
          componentSet: cs,
          project,
          theme,
          selection,
          onSelectNode,
        },
      })
    })
    return { nodes, edges }
  }

  const screens = Array.isArray(project.screens) ? project.screens : []
  const visibleScreens = activePage === 'screens'
    ? screens
    : screens.filter((s) => !s.pageId || s.pageId === activePage)

  const screenIds = new Set(visibleScreens.map((s) => s.id))

  visibleScreens.forEach((screen, idx) => {
    nodes.push({
      id: screen.id,
      type: 'artboard',
      position: {
        x: typeof screen.x === 'number' ? screen.x : 80 + (idx % 3) * 470,
        y: typeof screen.y === 'number' ? screen.y : 80 + Math.floor(idx / 3) * 920,
      },
      data: {
        screen,
        project,
        theme,
        selection,
        onSelectNode,
        onPreviewScreen,
      },
    })

    const targets = collectGotoTargets(screen.root || screen.tree)
    for (const targetId of targets) {
      if (targetId === screen.id || !screenIds.has(targetId)) continue
      edges.push({
        id: `goto:${screen.id}->${targetId}`,
        source: screen.id,
        target: targetId,
        animated: false,
        style: { stroke: '#2563eb', strokeWidth: 1.5, strokeDasharray: '4 3', opacity: 0.65 },
      })
    }
  })

  return { nodes, edges }
}

function CanvasStage({
  project,
  activePage,
  theme,
  selection,
  onSelectNode,
  onClearSelection,
  onPreviewScreen,
  onMoveItem,
  focusRequest,
  onFocusConsumed,
}) {
  const { fitView } = useReactFlow()
  const [nodes, setNodes] = React.useState([])
  const draggingIdsRef = React.useRef(new Set())

  const { nodes: baseNodes, edges } = React.useMemo(
    () => buildCanvasElements({ project, activePage, theme, selection, onSelectNode, onPreviewScreen }),
    [project, activePage, theme, selection, onSelectNode, onPreviewScreen]
  )

  // Sync controlled React Flow nodes from project while preserving measured dimensions,
  // selection state, and live position of any node currently being dragged.
  React.useEffect(() => {
    setNodes((prev) => {
      const prevById = new Map(prev.map((n) => [n.id, n]))
      return baseNodes.map((n) => {
        const old = prevById.get(n.id)
        if (!old) return n
        const isDragging = draggingIdsRef.current.has(n.id)
        return {
          ...n,
          position: isDragging ? old.position : n.position,
          measured: old.measured,
          selected: old.selected,
          dragging: old.dragging,
        }
      })
    })
  }, [baseNodes])

  React.useEffect(() => {
    draggingIdsRef.current.clear()
  }, [activePage, project?.id])

  React.useEffect(() => {
    if (!focusRequest?.nodeId) return
    const timer = window.setTimeout(() => {
      try {
        fitView({ nodes: [{ id: focusRequest.nodeId }], padding: 0.2, duration: 350 })
      } catch {
        // Ignore if node isn't mounted yet.
      }
      onFocusConsumed?.()
    }, 60)
    return () => window.clearTimeout(timer)
  }, [focusRequest, fitView, onFocusConsumed])

  // @xyflow/react v13 passes a NodeChangeset (not an Array) with `.applyTo(nodes)`.
  const handleNodesChange = React.useCallback((changes) => {
    if (!changes) return
    setNodes((prev) => {
      if (typeof changes.applyTo === 'function') {
        return changes.applyTo(prev)
      }
      return prev
    })
  }, [])

  const handleNodeDragStart = React.useCallback((_event, node) => {
    if (node?.id) draggingIdsRef.current.add(node.id)
  }, [])

  const handleNodeDragStop = React.useCallback((_event, node) => {
    if (!node?.id || !node?.position) return
    draggingIdsRef.current.delete(node.id)
    const x = Math.round(node.position.x)
    const y = Math.round(node.position.y)
    setNodes((prev) => prev.map((n) => (n.id === node.id ? { ...n, position: { x, y }, dragging: false } : n)))
    onMoveItem?.(activePage === 'components' ? 'componentSet' : 'screen', node.id, x, y)
  }, [activePage, onMoveItem])

  if (nodes.length === 0) {
    return (
      <div className="wf-empty-canvas">
        <p className="wf-empty-title">
          {activePage === 'components' ? 'No ComponentSets yet' : 'No screens on this page'}
        </p>
        <p style={{ margin: 0, fontSize: 12 }}>
          Create screens via the Wireframe API / skill or add elements once a screen is created.
        </p>
      </div>
    )
  }

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      onNodesChange={handleNodesChange}
      onNodeDragStart={handleNodeDragStart}
      onNodeDragStop={handleNodeDragStop}
      onPaneClick={onClearSelection}
      nodeDragThreshold={4}
      minZoom={0.12}
      maxZoom={2.5}
      fitView
      fitViewOptions={{ padding: 0.16 }}
      proOptions={{ hideAttribution: true }}
    >
      <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#d4d8df" />
      <Controls showInteractive={false} />
      <MiniMap
        pannable
        zoomable
        nodeColor={(n) => (n.type === 'componentSet' ? '#7c3aed' : '#94a3b8')}
      />
    </ReactFlow>
  )
}

function triggerDownload(url) {
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', '')
  link.style.display = 'none'
  document.body.appendChild(link)
  link.click()
  window.setTimeout(() => link.remove(), 250)
}

export function WireframePane() {
  const rootRef = React.useRef(null)
  const saveTimerRef = React.useRef(null)
  const pendingProjectRef = React.useRef(null)
  const savingInFlightRef = React.useRef(null)
  const lastSavedUpdatedAtRef = React.useRef(null)
  const loadSeqRef = React.useRef(0)
  const projectRef = React.useRef(null)
  const autoCollapsedRef = React.useRef(false)

  const [projects, setProjects] = React.useState([])
  const [project, setProject] = React.useState(null)
  projectRef.current = project
  const [loading, setLoading] = React.useState(true)
  const [saveState, setSaveState] = React.useState('idle') // idle | saving | saved | error
  const [error, setError] = React.useState('')

  const [activePage, setActivePage] = React.useState('screens')
  const [mode, setMode] = React.useState('canvas') // canvas | preview
  const [previewScreenId, setPreviewScreenId] = React.useState('')
  const [theme, setTheme] = React.useState('default')
  const [selection, setSelection] = React.useState(null)
  const [focusRequest, setFocusRequest] = React.useState(null)

  const customPages = React.useMemo(() => {
    if (!Array.isArray(project?.pages)) return []
    return project.pages.filter((p) => p && typeof p === 'object' && p.id !== 'screens' && p.id !== 'components')
  }, [project?.pages])

  const [leftOpen, setLeftOpen] = React.useState(true)
  const [rightOpen, setRightOpen] = React.useState(true)
  const [exportOpen, setExportOpen] = React.useState(false)
  const [newProjectOpen, setNewProjectOpen] = React.useState(false)
  const [newProjectName, setNewProjectName] = React.useState('')
  const [deleteConfirmOpen, setDeleteConfirmOpen] = React.useState(false)
  const [newPageOpen, setNewPageOpen] = React.useState(false)
  const [newPageName, setNewPageName] = React.useState('')

  // Auto-collapse side panels in narrow right sidebar width (< 720px)
  React.useEffect(() => {
    const el = rootRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const check = (width) => {
      if (width > 0 && width < 720 && !autoCollapsedRef.current) {
        autoCollapsedRef.current = true
        setLeftOpen(false)
        setRightOpen(false)
      } else if (width >= 960 && autoCollapsedRef.current) {
        autoCollapsedRef.current = false
        setLeftOpen(true)
        setRightOpen(true)
      }
    }
    check(el.getBoundingClientRect().width)
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) check(entry.contentRect.width)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const refreshProjectsList = React.useCallback(async () => {
    const list = await listProjects()
    setProjects(list)
    return list
  }, [])

  const cancelPendingSave = React.useCallback(() => {
    if (saveTimerRef.current) {
      window.clearTimeout(saveTimerRef.current)
      saveTimerRef.current = null
    }
    pendingProjectRef.current = null
  }, [])

  const loadProjectById = React.useCallback(async (id, { isSseRefresh = false } = {}) => {
    const seq = ++loadSeqRef.current
    if (!isSseRefresh) {
      cancelPendingSave()
    }
    if (!id) {
      projectRef.current = null
      lastSavedUpdatedAtRef.current = null
      setProject(null)
      setSaveState('idle')
      return null
    }
    const loaded = await getProject(id)
    // Discard stale out-of-order responses from earlier switches or SSE refreshes.
    if (seq !== loadSeqRef.current) return null
    // Never overwrite unsaved local edits during an SSE refresh.
    if (
      isSseRefresh &&
      (pendingProjectRef.current || saveTimerRef.current || savingInFlightRef.current?.id === id)
    ) {
      return null
    }
    lastSavedUpdatedAtRef.current = loaded?.updatedAt || null
    projectRef.current = loaded
    setProject(loaded)
    setSaveState('idle')
    if (loaded?.tokens?.activeTheme) {
      setTheme(loaded.tokens.activeTheme)
    }
    return loaded
  }, [cancelPendingSave])

  // Initial load
  React.useEffect(() => {
    let alive = true
    ;(async () => {
      try {
        setLoading(true)
        setError('')
        const list = await refreshProjectsList()
        if (!alive) return
        if (list.length > 0) {
          await loadProjectById(list[0].id)
        }
      } catch (err) {
        if (alive) setError(err?.message || 'Failed to load wireframe projects')
      } finally {
        if (alive) setLoading(false)
      }
    })()
    return () => { alive = false }
  }, [refreshProjectsList, loadProjectById])

  // Debounced save (400ms)
  const scheduleSave = React.useCallback((nextProject) => {
    pendingProjectRef.current = nextProject
    setSaveState('saving')
    if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current)
    saveTimerRef.current = window.setTimeout(async () => {
      saveTimerRef.current = null
      const target = pendingProjectRef.current
      if (!target?.id) return
      savingInFlightRef.current = target
      try {
        const saved = await saveProject(target)
        if (saved?.updatedAt && projectRef.current?.id === target.id) {
          lastSavedUpdatedAtRef.current = saved.updatedAt
        }
        if (pendingProjectRef.current === target) {
          pendingProjectRef.current = null
          setSaveState('saved')
          setError('')
        }
      } catch (err) {
        if (pendingProjectRef.current === target) {
          setSaveState('error')
          setError(err?.message || 'Failed to save project')
        }
      } finally {
        if (savingInFlightRef.current === target) {
          savingInFlightRef.current = null
        }
      }
    }, 400)
  }, [])

  React.useEffect(() => {
    return () => {
      cancelPendingSave()
    }
  }, [cancelPendingSave])

  const mutateProject = React.useCallback((updater) => {
    const prev = projectRef.current
    if (!prev) return
    const next = updater(prev)
    if (!next || next === prev) return
    const stamped = { ...next, updatedAt: new Date().toISOString() }
    projectRef.current = stamped
    setProject(stamped)
    scheduleSave(stamped)
  }, [scheduleSave])

  // Live SSE updates + auto-camera focus
  const activeProjectIdRef = React.useRef(project?.id)
  activeProjectIdRef.current = project?.id

  React.useEffect(() => {
    return subscribeEvents(async (event) => {
      if (!event?.type) return
      if (event.type === 'project_deleted') {
        try {
          const list = await refreshProjectsList()
          if (event.projectId === activeProjectIdRef.current) {
            if (list.length > 0) await loadProjectById(list[0].id)
            else {
              cancelPendingSave()
              projectRef.current = null
              setProject(null)
              setSaveState('idle')
            }
            setSelection(null)
          }
        } catch {
          // Ignore transient SSE refresh errors.
        }
        return
      }

      if (['project_updated', 'screen_generating', 'screen_ready'].includes(event.type)) {
        try {
          await refreshProjectsList()
          if (!event.projectId) return
          const isActive = !activeProjectIdRef.current || event.projectId === activeProjectIdRef.current
          if (!isActive) return
          // Suppress self-SSE echoes from our own saves.
          if (
            event.type === 'project_updated' &&
            event.updatedAt &&
            event.updatedAt === lastSavedUpdatedAtRef.current
          ) {
            return
          }
          // Protect unsaved or in-flight local edits from being clobbered by SSE refreshes.
          if (pendingProjectRef.current || saveTimerRef.current || savingInFlightRef.current?.id === event.projectId) {
            return
          }
          const refreshed = await loadProjectById(event.projectId, { isSseRefresh: true })
          if (refreshed && event.focus && event.screenId) {
            setActivePage('screens')
            setMode('canvas')
            setFocusRequest({ nodeId: event.screenId, nonce: Date.now() })
          }
        } catch {
          // Ignore transient SSE refresh errors.
        }
      }
    })
  }, [refreshProjectsList, loadProjectById, cancelPendingSave])

  const handleSelectNode = React.useCallback((sel) => {
    setSelection(sel)
  }, [])

  const handleFocusNode = React.useCallback((nodeId) => {
    if (!nodeId) return
    setFocusRequest({ nodeId, nonce: Date.now() })
  }, [])

  const handleFocusConsumed = React.useCallback(() => {
    setFocusRequest(null)
  }, [])

  const handleMoveItem = React.useCallback((kind, id, x, y) => {
    mutateProject((prev) => {
      if (kind === 'componentSet') {
        return updateComponentInProject(prev, id, (cs) => ({ ...cs, x, y }))
      }
      const screens = (prev.screens || []).map((s) => (s.id === id ? { ...s, x, y } : s))
      return { ...prev, screens }
    })
  }, [mutateProject])

  const handleUpdateScreen = React.useCallback((screenId, updater) => {
    mutateProject((prev) => ({
      ...prev,
      screens: (prev.screens || []).map((s) => (s.id === screenId ? updater(s) : s)),
    }))
  }, [mutateProject])

  const handleDeleteScreen = React.useCallback((screenId) => {
    mutateProject((prev) => ({
      ...prev,
      screens: (prev.screens || []).filter((s) => s.id !== screenId),
    }))
    setSelection(null)
  }, [mutateProject])

  const handleUpdateNode = React.useCallback((sel, nodeId, updater) => {
    if (!sel || !nodeId) return
    mutateProject((prev) => {
      if (sel.ownerKind === 'componentSet') {
        return updateComponentInProject(prev, sel.ownerId, (cs) => {
          if (Array.isArray(cs.variants) && cs.variants.length > 0) {
            return {
              ...cs,
              variants: cs.variants.map((v) => {
                if (v.id !== sel.variantId) return v
                const nextRoot = typeof updateNodeById === 'function'
                  ? updateNodeById(v.root, nodeId, updater)
                  : v.root
                return { ...v, root: nextRoot }
              }),
            }
          }
          if (cs.root) {
            return { ...cs, root: updateNodeById(cs.root, nodeId, updater) }
          }
          return cs
        })
      }

      return {
        ...prev,
        screens: (prev.screens || []).map((s) => {
          if (s.id !== sel.ownerId) return s
          const rootKey = s.root ? 'root' : 'tree'
          const nextRoot = updateNodeById(s[rootKey], nodeId, updater)
          return { ...s, [rootKey]: nextRoot }
        }),
      }
    })
  }, [mutateProject])

  const handleToggleHidden = React.useCallback((sel) => {
    handleUpdateNode(sel, sel.nodeId, (n) => ({ ...n, hidden: !n.hidden }))
  }, [handleUpdateNode])

  const handleAddChild = React.useCallback((sel, parentId, child) => {
    if (!sel || !parentId || !child) return
    mutateProject((prev) => {
      if (sel.ownerKind === 'componentSet') {
        return updateComponentInProject(prev, sel.ownerId, (cs) => {
          if (Array.isArray(cs.variants) && cs.variants.length > 0) {
            return {
              ...cs,
              variants: cs.variants.map((v) => (
                v.id === sel.variantId
                  ? { ...v, root: appendChildById(v.root, parentId, child) }
                  : v
              )),
            }
          }
          return cs.root ? { ...cs, root: appendChildById(cs.root, parentId, child) } : cs
        })
      }

      return {
        ...prev,
        screens: (prev.screens || []).map((s) => {
          if (s.id !== sel.ownerId) return s
          const rootKey = s.root ? 'root' : 'tree'
          return { ...s, [rootKey]: appendChildById(s[rootKey], parentId, child) }
        }),
      }
    })
    setSelection({ ...sel, nodeId: child.id, instancePath: '', isInstanceChild: false })
  }, [mutateProject])

  const handleDeleteNode = React.useCallback((sel, nodeId) => {
    if (!sel || !nodeId) return
    mutateProject((prev) => {
      if (sel.ownerKind === 'componentSet') {
        return updateComponentInProject(prev, sel.ownerId, (cs) => {
          if (Array.isArray(cs.variants) && cs.variants.length > 0) {
            return {
              ...cs,
              variants: cs.variants.map((v) => (
                v.id === sel.variantId
                  ? { ...v, root: removeNodeById(v.root, nodeId) }
                  : v
              )),
            }
          }
          return cs.root ? { ...cs, root: removeNodeById(cs.root, nodeId) } : cs
        })
      }

      return {
        ...prev,
        screens: (prev.screens || []).map((s) => {
          if (s.id !== sel.ownerId) return s
          const rootKey = s.root ? 'root' : 'tree'
          return { ...s, [rootKey]: removeNodeById(s[rootKey], nodeId) }
        }),
      }
    })
    setSelection(null)
  }, [mutateProject])

  const handleInsertInstance = React.useCallback((componentSet) => {
    if (!project || !componentSet) return
    const firstVariant = componentSet.variants?.[0]
    const instanceNode = {
      id: `inst-${Math.random().toString(36).slice(2, 7)}`,
      type: 'instance',
      name: componentSet.name || componentSet.id,
      componentId: componentSet.id,
      variant: { ...(firstVariant?.props || {}) },
      overrides: {},
      slotChildren: {},
    }

    // Insert into selected container node if it's a screen frame/stack/slot; otherwise active screen root
    const targetScreen = (selection?.ownerKind === 'screen'
      ? (project.screens || []).find((s) => s.id === selection.ownerId)
      : null) || (project.screens || [])[0]

    if (!targetScreen) {
      setError('Create a screen first before inserting component instances.')
      return
    }
    const root = targetScreen.root || targetScreen.tree
    let parentId = root?.id
    if (selection?.ownerKind === 'screen' && selection.ownerId === targetScreen.id && !selection.isInstanceChild) {
      try {
        const found = findNodeById(root, selection.nodeId)
        if (found && ['frame', 'stack', 'slot'].includes(found.type || 'frame')) {
          parentId = found.id
        }
      } catch {
        // Fallback to screen root.
      }
    }
    if (!parentId) return
    setActivePage('screens')
    handleAddChild({ ownerKind: 'screen', ownerId: targetScreen.id, variantId: null, nodeId: parentId }, parentId, instanceNode)
  }, [project, selection, handleAddChild])

  const handleUpdateToken = React.useCallback((name, value, targetTheme) => {
    mutateProject((prev) => {
      const tokens = prev.tokens && typeof prev.tokens === 'object' ? prev.tokens : {}
      const themes = tokens.themes && typeof tokens.themes === 'object'
        ? { ...tokens.themes }
        : { default: {}, dark: {} }
      const themeKey = targetTheme || tokens.activeTheme || 'default'
      themes[themeKey] = { ...(themes[themeKey] || {}), [name]: value }
      return {
        ...prev,
        tokens: {
          ...tokens,
          activeTheme: tokens.activeTheme || themeKey,
          themes,
        },
      }
    })
  }, [mutateProject])

  const handleAddToken = React.useCallback(({ name, value, theme: targetTheme }) => {
    mutateProject((prev) => {
      const tokens = prev.tokens && typeof prev.tokens === 'object' ? prev.tokens : {}
      const themes = tokens.themes && typeof tokens.themes === 'object'
        ? { ...tokens.themes }
        : { default: {}, dark: {} }
      const nextDefault = { ...(themes.default || {}), [name]: value }
      const nextDark = { ...(themes.dark || {}) }
      if (!(name in nextDark) || targetTheme === 'dark') {
        nextDark[name] = value
      }
      return {
        ...prev,
        tokens: {
          ...tokens,
          activeTheme: tokens.activeTheme || 'default',
          themes: { ...themes, default: nextDefault, dark: nextDark },
        },
      }
    })
  }, [mutateProject])

  const handleThemeChange = React.useCallback((nextTheme) => {
    setTheme(nextTheme)
    mutateProject((prev) => {
      const tokens = prev.tokens && typeof prev.tokens === 'object' ? prev.tokens : { themes: { default: {}, dark: {} } }
      return {
        ...prev,
        tokens: { ...tokens, activeTheme: nextTheme },
      }
    })
  }, [mutateProject])

  const handleAutoArrange = async () => {
    const current = projectRef.current
    if (!current) return
    try {
      setError('')
      cancelPendingSave()
      const arranged = await autoArrangeProjectApi(current.id)
      projectRef.current = arranged
      setProject(arranged)
      setSaveState('idle')
    } catch {
      mutateProject((prev) => (typeof autoArrangeProject === 'function' ? autoArrangeProject(prev) : prev))
    }
  }

  const handleCreateProject = async (e) => {
    e.preventDefault()
    const name = newProjectName.trim()
    if (!name) return
    try {
      setError('')
      cancelPendingSave()
      const created = await createProject({ name })
      await refreshProjectsList()
      projectRef.current = created
      setProject(created)
      setSaveState('idle')
      setSelection(null)
      setActivePage('screens')
      setMode('canvas')
      setNewProjectName('')
      setNewProjectOpen(false)
    } catch (err) {
      setError(err?.message || 'Failed to create project')
    }
  }

  const handleDeleteProject = async () => {
    const currentId = projectRef.current?.id
    if (!currentId) return
    try {
      setError('')
      cancelPendingSave()
      await deleteProject(currentId)
      const list = await refreshProjectsList()
      setDeleteConfirmOpen(false)
      setSelection(null)
      if (list.length > 0) await loadProjectById(list[0].id)
      else {
        projectRef.current = null
        setProject(null)
        setSaveState('idle')
      }
    } catch (err) {
      setError(err?.message || 'Failed to delete project')
    }
  }

  const handleAddPage = (e) => {
    e.preventDefault()
    const name = newPageName.trim()
    if (!name) return
    const currentPages = Array.isArray(projectRef.current?.pages) ? projectRef.current.pages : []
    const existingIds = new Set(['screens', 'components', ...currentPages.map((p) => p?.id).filter(Boolean)])
    const baseId = typeof sanitizeId === 'function'
      ? sanitizeId(name, 'page')
      : (name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'page')
    let id = baseId
    let suffix = 2
    while (existingIds.has(id)) {
      const tail = `-${suffix}`
      id = `${baseId.slice(0, 64 - tail.length)}${tail}`
      suffix += 1
    }
    const page = { id, name, mode: 'wireframe' }
    mutateProject((prev) => ({
      ...prev,
      pages: [...(Array.isArray(prev.pages) ? prev.pages : []), page],
    }))
    setActivePage(page.id)
    setNewPageName('')
    setNewPageOpen(false)
  }

  const openPreview = React.useCallback((screenId) => {
    setPreviewScreenId(screenId || project?.screens?.[0]?.id || '')
    setMode('preview')
  }, [project?.screens])

  const activeScreenIdForExport = selection?.ownerKind === 'screen'
    ? selection.ownerId
    : project?.screens?.[0]?.id

  return (
    <div ref={rootRef} className="wf-root">
      {/* Top Toolbar */}
      <header className="wf-toolbar">
        <div className="wf-toolbar-group">
          <button
            type="button"
            className={`wf-btn wf-btn-icon ${leftOpen ? 'wf-btn-active' : ''}`}
            title="Toggle Layers / Assets / Tokens"
            onClick={() => setLeftOpen((v) => !v)}
          >
            ◧
          </button>

          <select
            className="wf-select wf-project-select"
            value={project?.id || ''}
            onChange={(e) => {
              const id = e.target.value
              if (id === '__new__') {
                setNewProjectOpen(true)
                return
              }
              setSelection(null)
              setMode('canvas')
              void loadProjectById(id).catch((err) => setError(err?.message || 'Failed to load project'))
            }}
          >
            {projects.length === 0 ? <option value="">No projects</option> : null}
            {projects.map((p) => (
              <option key={p.id} value={p.id}>{p.name || p.id}</option>
            ))}
            <option value="__new__">+ New Project…</option>
          </select>

          <button
            type="button"
            className="wf-btn wf-btn-icon"
            title="New Project"
            onClick={() => setNewProjectOpen(true)}
          >
            +
          </button>

          {project ? (
            <button
              type="button"
              className="wf-btn wf-btn-icon wf-btn-danger"
              title="Delete Project"
              onClick={() => setDeleteConfirmOpen(true)}
            >
              ×
            </button>
          ) : null}
        </div>

        <span className="wf-toolbar-divider" />

        {/* Page Tabs */}
        <div className="wf-segmented">
          <button
            type="button"
            className={`wf-segmented-btn ${activePage === 'screens' ? 'is-active' : ''}`}
            onClick={() => { setActivePage('screens'); setMode('canvas') }}
          >
            Screens
          </button>
          <button
            type="button"
            className={`wf-segmented-btn ${activePage === 'components' ? 'is-active' : ''}`}
            onClick={() => { setActivePage('components'); setMode('canvas') }}
          >
            Components
          </button>
          {customPages.map((pg) => (
            <button
              key={pg.id}
              type="button"
              className={`wf-segmented-btn ${activePage === pg.id ? 'is-active' : ''}`}
              onClick={() => { setActivePage(pg.id); setMode('canvas') }}
            >
              {pg.name}
            </button>
          ))}
          <button
            type="button"
            className="wf-segmented-btn"
            title="Add Page"
            onClick={() => setNewPageOpen(true)}
          >
            + Page
          </button>
        </div>

        <div className="wf-toolbar-spacer" />

        {saveState !== 'idle' ? (
          <span className={`wf-save-badge ${saveState === 'saving' ? 'is-saving' : saveState === 'error' ? 'is-error' : ''}`}>
            {saveState === 'saving' ? 'Saving…' : saveState === 'error' ? 'Save failed' : 'Saved'}
          </span>
        ) : null}

        {/* Mode Toggle */}
        <div className="wf-segmented">
          <button
            type="button"
            className={`wf-segmented-btn ${mode === 'canvas' ? 'is-active' : ''}`}
            onClick={() => setMode('canvas')}
          >
            Canvas
          </button>
          <button
            type="button"
            className={`wf-segmented-btn ${mode === 'preview' ? 'is-active' : ''}`}
            disabled={!project?.screens?.length}
            onClick={() => openPreview(activeScreenIdForExport)}
          >
            Preview
          </button>
        </div>

        <button
          type="button"
          className="wf-btn"
          disabled={!project}
          onClick={handleAutoArrange}
        >
          Auto-Arrange
        </button>

        {/* Export HTML Dropdown */}
        <div className="wf-dropdown-wrap">
          <button
            type="button"
            className="wf-btn wf-btn-primary"
            disabled={!project}
            onClick={() => setExportOpen((v) => !v)}
          >
            Export HTML ▾
          </button>
          {exportOpen && project ? (
            <div className="wf-dropdown-menu">
              <button
                type="button"
                className="wf-dropdown-item"
                disabled={!activeScreenIdForExport}
                onClick={() => {
                  triggerDownload(getExportUrl(project.id, { screenId: activeScreenIdForExport, download: true }))
                  setExportOpen(false)
                }}
              >
                <span>Active Screen</span>
                <span className="wf-dropdown-hint">.html</span>
              </button>
              <button
                type="button"
                className="wf-dropdown-item"
                onClick={() => {
                  triggerDownload(getExportUrl(project.id, { download: true }))
                  setExportOpen(false)
                }}
              >
                <span>Whole Project</span>
                <span className="wf-dropdown-hint">offline .html</span>
              </button>
            </div>
          ) : null}
        </div>

        <button
          type="button"
          className={`wf-btn wf-btn-icon ${rightOpen ? 'wf-btn-active' : ''}`}
          title="Toggle Inspector"
          onClick={() => setRightOpen((v) => !v)}
        >
          ◨
        </button>
      </header>

      {error ? (
        <div className="wf-banner">
          <span>{error}</span>
          <button type="button" className="wf-btn wf-btn-sm" onClick={() => setError('')}>Dismiss</button>
        </div>
      ) : null}

      {/* Main Content */}
      {mode === 'preview' && project ? (
        <PreviewOverlay
          project={project}
          initialScreenId={previewScreenId || activeScreenIdForExport}
          theme={theme}
          onClose={() => setMode('canvas')}
        />
      ) : (
        <div className="wf-workspace" onClick={() => exportOpen && setExportOpen(false)}>
          {leftOpen && project ? (
            <LayersAssetsTokens
              project={project}
              activePage={activePage}
              theme={theme}
              onThemeChange={handleThemeChange}
              selection={selection}
              onSelectNode={handleSelectNode}
              onToggleHidden={handleToggleHidden}
              onInsertInstance={handleInsertInstance}
              onUpdateToken={handleUpdateToken}
              onAddToken={handleAddToken}
              onFocusNode={handleFocusNode}
            />
          ) : null}

          <div className="wf-canvas-wrap">
            {loading ? (
              <div className="wf-empty-canvas">Loading wireframe projects…</div>
            ) : !project ? (
              <div className="wf-empty-canvas">
                <p className="wf-empty-title">No Wireframe Project Yet</p>
                <p style={{ margin: 0, fontSize: 12 }}>
                  Create your first project to design screens, components, variants, and tokens.
                </p>
                <button
                  type="button"
                  className="wf-btn wf-btn-primary"
                  onClick={() => setNewProjectOpen(true)}
                >
                  + Create Project
                </button>
              </div>
            ) : (
              <ReactFlowProvider>
                <CanvasStage
                  project={project}
                  activePage={activePage}
                  theme={theme}
                  selection={selection}
                  onSelectNode={handleSelectNode}
                  onClearSelection={() => setSelection(null)}
                  onPreviewScreen={openPreview}
                  onMoveItem={handleMoveItem}
                  focusRequest={focusRequest}
                  onFocusConsumed={handleFocusConsumed}
                />
              </ReactFlowProvider>
            )}
          </div>

          {rightOpen && project ? (
            <Inspector
              project={project}
              theme={theme}
              selection={selection}
              onUpdateScreen={handleUpdateScreen}
              onUpdateNode={handleUpdateNode}
              onAddChild={handleAddChild}
              onDeleteNode={handleDeleteNode}
              onDeleteScreen={handleDeleteScreen}
              onPreviewScreen={openPreview}
            />
          ) : null}
        </div>
      )}

      {/* New Project Modal */}
      {newProjectOpen ? (
        <div className="wf-modal-backdrop" onClick={() => setNewProjectOpen(false)}>
          <form className="wf-modal" onSubmit={handleCreateProject} onClick={(e) => e.stopPropagation()}>
            <h3 className="wf-modal-title">New Wireframe Project</h3>
            <div className="wf-field">
              <span className="wf-field-label">Project Name</span>
              <input
                autoFocus
                className="wf-input"
                placeholder="e.g. Mobile Checkout Flow"
                value={newProjectName}
                onChange={(e) => setNewProjectName(e.target.value)}
                required
              />
            </div>
            <div className="wf-modal-actions">
              <button type="button" className="wf-btn" onClick={() => setNewProjectOpen(false)}>Cancel</button>
              <button type="submit" className="wf-btn wf-btn-primary">Create</button>
            </div>
          </form>
        </div>
      ) : null}

      {/* Delete Confirm Modal */}
      {deleteConfirmOpen && project ? (
        <div className="wf-modal-backdrop" onClick={() => setDeleteConfirmOpen(false)}>
          <div className="wf-modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="wf-modal-title">Delete Project</h3>
            <p style={{ margin: 0, fontSize: 12, color: 'var(--wf-text-muted)' }}>
              Delete <strong>{project.name || project.id}</strong>? This action cannot be undone.
            </p>
            <div className="wf-modal-actions">
              <button type="button" className="wf-btn" onClick={() => setDeleteConfirmOpen(false)}>Cancel</button>
              <button type="button" className="wf-btn wf-btn-danger" onClick={handleDeleteProject}>Delete</button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Add Page Modal */}
      {newPageOpen ? (
        <div className="wf-modal-backdrop" onClick={() => setNewPageOpen(false)}>
          <form className="wf-modal" onSubmit={handleAddPage} onClick={(e) => e.stopPropagation()}>
            <h3 className="wf-modal-title">Add Page</h3>
            <div className="wf-field">
              <span className="wf-field-label">Page Name</span>
              <input
                autoFocus
                className="wf-input"
                placeholder="e.g. Onboarding"
                value={newPageName}
                onChange={(e) => setNewPageName(e.target.value)}
                required
              />
            </div>
            <div className="wf-modal-actions">
              <button type="button" className="wf-btn" onClick={() => setNewPageOpen(false)}>Cancel</button>
              <button type="submit" className="wf-btn wf-btn-primary">Add Page</button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  )
}
