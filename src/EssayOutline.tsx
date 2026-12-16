import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { ChevronDown, Clock3, List, PanelLeftClose, PanelLeftOpen } from 'lucide-react'

type Topic<Id extends string> = { id: Id; number: string; title: string }
type Chapter<Id extends string> = Topic<Id> & { children: readonly Topic<Id>[] }
type OutlineProps<Id extends string> = {
  chapters: readonly Chapter<Id>[]
  enabled: boolean
  record: (patch: { anchor: Id }) => void
  outlineKey: string
  duration?: ReactNode
}

export function EssayOutline<Id extends string>({
  chapters,
  enabled,
  record,
  outlineKey,
  duration,
}: OutlineProps<Id>) {
  const topics = useMemo(
    () => chapters.flatMap<Topic<Id>>((chapter) => [chapter, ...chapter.children]),
    [chapters],
  )
  const [active, setActive] = useState<Topic<Id>>(chapters[0]!)
  const [open, setOpen] = useState(false)
  const nav = useRef<HTMLElement>(null)
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem(outlineKey) === 'true'
    } catch {
      return false
    }
  })
  const position = useRef<{ block: Element; top: number } | null>(null)
  const toggleLabel = collapsed ? 'Show lesson navigation' : 'Hide lesson navigation'
  function toggleOutline() {
    // When the column changes width, keep the current paragraph or diagram in place.
    const blocks = document.querySelectorAll('.essay-column > :is(header, section, .mdx-body) > *')
    const block = Array.from(blocks).find((element) => element.getBoundingClientRect().bottom > 64)
    if (block && window.scrollY > 0)
      position.current = { block, top: block.getBoundingClientRect().top }
    setCollapsed(!collapsed)
    try {
      localStorage.setItem(outlineKey, String(!collapsed))
    } catch {
      // The control still works when browser storage is unavailable.
    }
  }
  useLayoutEffect(() => {
    if (!position.current) return
    const { block, top } = position.current
    position.current = null
    window.scrollBy(0, block.getBoundingClientRect().top - top)
  }, [collapsed])
  useEffect(() => {
    if (!enabled) return
    const sections = topics.map((topic) => ({ topic, element: document.getElementById(topic.id)! }))
    const descending = sections.slice().reverse()
    let last: Topic<Id> | undefined
    function update() {
      const selected = sections.find(({ topic }) => topic.id === location.hash.slice(1))
      const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      // The last two anchors can have the same maximum scroll position.
      const selectedVisible =
        selected &&
        selected.element.getBoundingClientRect().top >= 0 &&
        selected.element.getBoundingClientRect().top < innerHeight
      const section =
        atEnd && selectedVisible
          ? selected
          : atEnd
            ? sections.at(-1)
            : descending.find(
                ({ element }) =>
                  element.getBoundingClientRect().top <=
                  Math.min(160, Math.max(100, innerHeight * 0.2)),
              )
      const current = section?.topic ?? chapters[0]!
      if (current === last) return
      // Scrolling above the first heading to leave via the header should keep the saved place.
      if (section && (last || location.hash)) record({ anchor: current.id })
      setActive(current)
      last = current
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('route', update)
    window.addEventListener('popstate', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('route', update)
      window.removeEventListener('popstate', update)
    }
  }, [enabled, record, topics, chapters])
  useEffect(() => {
    const panel = nav.current?.querySelector<HTMLElement>('#essay-sections')
    if (!panel?.clientHeight) return
    const list = panel.scrollHeight > panel.clientHeight ? panel : panel.querySelector('ol')!
    const link = list.querySelector('a[aria-current]')
    if (!link) return
    const box = list.getBoundingClientRect()
    const row = link.getBoundingClientRect()
    if (row.top < box.top) list.scrollTop += row.top - box.top
    if (row.bottom > box.bottom) list.scrollTop += row.bottom - box.bottom
  }, [active, open, collapsed])

  // A pointer click in WebKit need not focus the menu. Handle dismissal
  // independently of focus so blurring the trigger never swallows a link.
  useEffect(() => {
    if (!open) return
    function dismiss(event: Event) {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) setOpen(false)
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpen(false)
      nav.current?.querySelector<HTMLButtonElement>('.mobile-outline-toggle')?.focus()
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  function link(item: Topic<Id>) {
    return (
      <a
        href={'#' + item.id}
        aria-current={active.id === item.id ? 'location' : undefined}
        onClick={() => setOpen(false)}
      >
        <span className="topic-number">{item.number}</span>
        <span>{item.title}</span>
      </a>
    )
  }
  return (
    <nav className="essay-outline" ref={nav} aria-label="In this lesson">
      <button
        className="mobile-outline-toggle"
        aria-expanded={open}
        aria-controls="essay-sections"
        onClick={() => setOpen(!open)}
      >
        <List />
        <span>
          {active.number} {active.title}
        </span>
        <ChevronDown />
      </button>
      <button
        className="outline-toggle"
        aria-label={toggleLabel}
        title={toggleLabel}
        aria-controls="essay-sections"
        aria-expanded={!collapsed}
        onClick={toggleOutline}
      >
        {collapsed ? (
          <>
            <PanelLeftOpen /> {toggleLabel}
          </>
        ) : (
          <PanelLeftClose />
        )}
      </button>
      <div id="essay-sections" className={open ? 'expanded' : ''}>
        <div className="outline-title">
          <strong>In this lesson</strong>
          {duration && (
            <span title="Estimated time including experiments">
              <Clock3 />
              {duration}
            </span>
          )}
        </div>
        <ol role="list">
          {chapters.map((chapter) => (
            <li key={chapter.id}>
              {link(chapter)}
              {chapter.children.length > 0 && (
                <ol role="list">
                  {chapter.children.map((child) => (
                    <li key={child.id}>{link(child)}</li>
                  ))}
                </ol>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  )
}
