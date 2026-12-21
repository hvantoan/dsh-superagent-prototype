/**
 * Pure-React model combobox with grouped, filterable options and free-text fallback.
 * Uses only DSH `--dsw-*` design tokens (no third-party UI libraries).
 */
import { useEffect, useMemo, useRef, useState } from 'react'

export const MAX_RENDERED_OPTIONS = 80

function normalizeGroups(groups) {
  if (!Array.isArray(groups)) return []
  return groups.filter((group) => group && typeof group.label === 'string' && Array.isArray(group.items) && group.items.length > 0)
}

function matchesQuery(item, query) {
  if (!query) return true
  const id = typeof item?.id === 'string' ? item.id.toLowerCase() : ''
  const name = typeof item?.name === 'string' ? item.name.toLowerCase() : ''
  return id.includes(query) || name.includes(query)
}

export function ModelCombobox({
  id,
  label,
  meta = '',
  value = '',
  onChange,
  groups = [],
  disabled = false,
  placeholder = '',
  hint = '',
  loading = false,
  labels = {},
  listboxId = `${id}-listbox`,
}) {
  const [open, setOpen] = useState(false)
  const [filterMode, setFilterMode] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const rootRef = useRef(null)
  const inputRef = useRef(null)
  const listRef = useRef(null)

  const availableGroups = useMemo(() => normalizeGroups(groups), [groups])
  const text = typeof value === 'string' ? value : ''
  const query = filterMode ? text.trim().toLowerCase() : ''

  const { renderedGroups, flatOptions, totalMatched, knownValue } = useMemo(() => {
    const renderedGroups = []
    const flatOptions = []
    let totalMatched = 0
    for (const group of availableGroups) {
      const matched = query ? group.items.filter((item) => matchesQuery(item, query)) : group.items
      if (matched.length === 0) continue
      totalMatched += matched.length
      const visible = []
      for (const item of matched) {
        if (flatOptions.length >= MAX_RENDERED_OPTIONS) break
        const option = { item, group, index: flatOptions.length }
        flatOptions.push(option)
        visible.push(option)
      }
      if (visible.length > 0) {
        renderedGroups.push({
          key: `${group.label}-${group.tone || 'default'}`,
          label: group.label,
          tone: group.tone || 'default',
          matchedCount: matched.length,
          options: visible,
        })
      }
    }
    const trimmed = text.trim()
    const knownValue = availableGroups.some((group) => group.items.some((item) => item.id === trimmed))
    return { renderedGroups, flatOptions, totalMatched, knownValue }
  }, [availableGroups, query, text])

  useEffect(() => {
    if (!open) return undefined
    const onDocMouseDown = (event) => {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false)
        setActiveIndex(-1)
      }
    }
    document.addEventListener('mousedown', onDocMouseDown)
    return () => document.removeEventListener('mousedown', onDocMouseDown)
  }, [open])

  useEffect(() => {
    if (!open || activeIndex < 0) return
    const container = listRef.current
    const active = container?.querySelector(`[data-index="${activeIndex}"]`)
    if (!container || !active?.getBoundingClientRect) return
    const containerRect = container.getBoundingClientRect()
    const activeRect = active.getBoundingClientRect()
    if (activeRect.top < containerRect.top) container.scrollTop -= containerRect.top - activeRect.top
    else if (activeRect.bottom > containerRect.bottom) container.scrollTop += activeRect.bottom - containerRect.bottom
  }, [activeIndex, open])

  const close = () => {
    setOpen(false)
    setActiveIndex(-1)
  }

  const openFullList = () => {
    setOpen(true)
    setFilterMode(false)
    setActiveIndex(-1)
  }

  const choose = (nextValue) => {
    onChange?.(nextValue)
    setOpen(false)
    setFilterMode(false)
    setActiveIndex(-1)
  }

  const handleKeyDown = (event) => {
    if (disabled) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (!open) {
        setOpen(true)
        setFilterMode(false)
        setActiveIndex(flatOptions.length > 0 ? 0 : -1)
        return
      }
      setActiveIndex((prev) => (flatOptions.length > 0 ? (prev + 1) % flatOptions.length : -1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (!open) {
        setOpen(true)
        setFilterMode(false)
        setActiveIndex(flatOptions.length > 0 ? flatOptions.length - 1 : -1)
        return
      }
      setActiveIndex((prev) => (prev <= 0 ? flatOptions.length - 1 : prev - 1))
    } else if (event.key === 'Enter' && open) {
      event.preventDefault()
      let active
      if (activeIndex >= 0) active = flatOptions[activeIndex]
      if (!active && filterMode) active = flatOptions[0]
      if (active) choose(active.item.id)
      else close()
    } else if (event.key === 'Escape' && open) {
      event.preventDefault()
      close()
    } else if (event.key === 'Tab' && open) {
      close()
    }
  }

  const customValue = !loading && text.trim() && !knownValue
  const remaining = totalMatched - flatOptions.length
  let emptyText = labels.empty || 'No models loaded. You can still type a custom model ID.'
  if (availableGroups.length > 0) {
    emptyText = labels.noMatch ? labels.noMatch(text.trim()) : `No model matches "${text.trim()}".`
  }
  let hintText = hint
  if (customValue) {
    hintText = labels.customValue ? labels.customValue(text.trim()) : `Custom value: ${text.trim()} (not in the current model list — still saved as-is).`
  }

  return (
    <div className="cvi-field cvi-combo-field" ref={rootRef}>
      <div className="cvi-combo-head">
        <label className="cvi-label" htmlFor={id}>{label}</label>
        {meta && <span className="cvi-combo-meta">{meta}</span>}
      </div>
      <div className="cvi-combo-box" data-open={open ? 'true' : 'false'}>
        <input
          ref={inputRef}
          id={id}
          type="text"
          className="cvi-combo-input"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open ? 'true' : 'false'}
          aria-controls={listboxId}
          value={text}
          disabled={disabled}
          placeholder={placeholder}
          autoComplete="off"
          spellCheck={false}
          onChange={(event) => {
            onChange?.(event.target.value)
            setOpen(true)
            setFilterMode(true)
            setActiveIndex(-1)
          }}
          onFocus={openFullList}
          onKeyDown={handleKeyDown}
        />
        <button
          type="button"
          className="cvi-combo-chevron"
          aria-label={labels.openList || 'Open model list'}
          disabled={disabled}
          tabIndex={-1}
          onMouseDown={(event) => {
            event.preventDefault()
            if (disabled) return
            if (open) close()
            else {
              openFullList()
              inputRef.current?.focus()
            }
          }}
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 6l4 4 4-4" />
          </svg>
        </button>
        {open && (
          <div id={listboxId} className="cvi-combo-pop" role="listbox" ref={listRef}>
            {renderedGroups.length === 0 ? (
              <div className="cvi-combo-note cvi-combo-note-empty">{emptyText}</div>
            ) : (
              renderedGroups.map((group) => (
                <div className="cvi-combo-group" key={group.key}>
                  <div className="cvi-combo-group-label">
                    <span>{group.label}</span>
                    <span>{group.matchedCount}</span>
                  </div>
                  {group.options.map(({ item, index }) => (
                    <button
                      key={`${group.key}:${item.id}`}
                      type="button"
                      className="cvi-combo-opt"
                      role="option"
                      data-index={index}
                      data-active={index === activeIndex ? 'true' : 'false'}
                      aria-selected={item.id === text}
                      onMouseDown={(event) => {
                        event.preventDefault()
                        choose(item.id)
                      }}
                    >
                      <span className="cvi-combo-opt-id">{item.id}</span>
                      <span className="cvi-combo-opt-tags">
                        {item.audioInput === true && <span className="cvi-pill-mini cvi-pill-audio">audio</span>}
                        {group.tone === 'dsh' && <span className="cvi-pill-mini cvi-pill-dsh">ctx.llm</span>}
                        {group.tone === 'stt' && <span className="cvi-pill-mini">stt</span>}
                      </span>
                    </button>
                  ))}
                </div>
              ))
            )}
            {remaining > 0 && (
              <div className="cvi-combo-note">
                {labels.remaining ? labels.remaining(remaining) : `${remaining} more models — type to narrow down.`}
              </div>
            )}
          </div>
        )}
      </div>
      <div className={customValue ? 'cvi-combo-hint cvi-custom-hint' : 'cvi-combo-hint'}>
        {hintText}
      </div>
    </div>
  )
}
