import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import {
  Bug,
  ChevronDown,
  ChevronRight,
  Clock3,
  List,
  Mail,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react'
import { Modal } from '../Modal'
import type { ReaderProps } from '../Reader'
import { chapters, topics, type Topic } from './replicationOutline'
import { WriteJourney } from './WriteJourney'
import { ReadExample } from './ReadExample'
import { usePlayback } from './Playback'

function LessonDuration() {
  return <time dateTime="PT7M">7 min</time>
}

export function ReplicationHeading({ topic }: { topic: Topic['id'] }) {
  const item = topics.find(({ id }) => id === topic)!
  const label = (
    <>
      <span className="heading-number">{item.number}</span> {item.title}
    </>
  )
  return 'children' in item ? (
    <h2>{label}</h2>
  ) : (
    <h3 id={item.id} tabIndex={-1}>
      {label}
    </h3>
  )
}

const outlineKey = 'beyond-syntax.prototype.05.08.outlineCollapsed'

function Outline({ enabled, record }: Pick<ReaderProps, 'enabled' | 'record'>) {
  const [active, setActive] = useState<Topic>(chapters[0]!)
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
    const blocks = document.querySelectorAll('.essay-column section > *')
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
    let last: Topic | undefined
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
      if (last || location.hash) record({ anchor: current.id })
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
  }, [enabled, record])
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

  function link(item: Topic) {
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
          <span title="Estimated time including experiments">
            <Clock3 />
            <LessonDuration />
          </span>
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

const fields = ['Steps to reproduce', 'Expected behavior', 'Actual behavior']
function Report({ close }: { close: () => void }) {
  const [answers, setAnswers] = useState(['', '', ''])
  const subject = 'Beyond Syntax · 05.08 Replication lag'
  const body = [
    'Lesson 05.08 · Replication lag',
    location.origin + '/lesson/05.08',
    ...fields.map((label, i) => '\n' + label + '\n' + answers[i]),
  ].join('\n')
  return (
    <Modal title="Report a bug" close={close}>
      <div className="mono">05.08 · Replication lag</div>
      <h2>Report a bug</h2>
      <p>You can review the report in your email app before sending it.</p>
      {fields.map((label, i) => (
        <div key={label}>
          <label htmlFor={'bug-' + i}>{label}</label>
          <textarea
            id={'bug-' + i}
            rows={i === 0 ? 3 : 2}
            value={answers[i]}
            onChange={(event) =>
              setAnswers(answers.map((answer, n) => (n === i ? event.target.value : answer)))
            }
          />
        </div>
      ))}
      <div className="actions">
        <a
          className="button small"
          href={
            'mailto:danieletortora.contact@gmail.com?subject=' +
            encodeURIComponent(subject) +
            '&body=' +
            encodeURIComponent(body)
          }
        >
          <Mail />
          Open email app
        </a>
      </div>
    </Modal>
  )
}

export function ReplicationEssay({
  entry,
  record,
  enabled,
  children,
  share,
  fromSample,
}: ReaderProps & { children: ReactNode; share: ReactNode }) {
  const [report, setReport] = useState(false)
  // A completed lesson opens for a fresh read without clearing its history.
  // Keep the landing sample and any interrupted playback in place.
  const [revisiting] = useState(() =>
    Boolean(entry?.end && entry.outcome && !entry.draft && !fromSample),
  )
  const [revealed, setRevealed] = useState(!revisiting && !!entry?.revealed)
  const player = usePlayback(
    {
      saved: revisiting ? undefined : entry?.outcome,
      draft: entry?.draft,
      onDraft: (draft) => record({ draft, anchor: draft.choice[0] < 2 ? 'decision' : 'pause' }),
      onResult: (outcome) => record({ outcome, anchor: outcome[0] < 2 ? 'decision' : 'pause' }),
    },
    '05.08',
  )
  return (
    <article className="replication-essay">
      <div className="essay-utilities">
        <a
          href="/map#section-05"
          aria-label="05 Architecture and distributed systems on the learning map"
        >
          05 <span>Architecture and distributed systems</span>
        </a>
        <ChevronRight />
        <span className="mono">05.08</span>
        <div>
          {share}
          <button onClick={() => setReport(true)}>
            <Bug />
            Report a bug
          </button>
        </div>
      </div>
      <div className="essay-layout">
        <Outline enabled={enabled} record={record} />
        <div className="essay-column">
          <section id="situation" tabIndex={-1}>
            <h1>Replication lag</h1>
            <div className="article-duration">
              <Clock3 /> About <LessonDuration /> including experiments
            </div>
            <aside className="previous-lesson" aria-labelledby="previous-lesson-title">
              <strong id="previous-lesson-title">From lesson 05.07 · Write skew</strong>
              <p>
                Two dispatchers each saw the other on duty, so both signed off. Serializable
                transactions can prevent that outcome. Even when only one person signs off, a copy
                of the roster can briefly show both names.
              </p>
            </aside>
            <p>
              A service with users on several continents can speed up reads by keeping a copy of its
              data near each group of users. Every write then has to travel to those copies. Until
              it arrives and takes effect, two people can read the same record and see different
              values.
            </p>
            <p>
              This lesson follows a single update across two machines. You’ll learn to decide when a
              local read is safe, when to wait and when to send the request back to the machine that
              accepted the write.
            </p>
            <ReplicationHeading topic="situation" />
            <p>
              In a single-writer system, one database accepts writes. We call it the{' '}
              <strong>primary</strong>. When it commits a transaction, it records the changes in an
              ordered log. Other copies, called <strong>replicas</strong>, receive those entries and
              apply them to their local data. Applying the entries is called <strong>replay</strong>
              .
            </p>
            <p>
              With <strong>asynchronous replication</strong>, the primary can confirm a commit
              before a replica has applied it. The time from that commit until a new query on the
              replica can see the change is the <strong>replication lag</strong> for that update.
            </p>
            <ReplicationHeading topic="replay" />
            <p>
              Follow one update from version 41 to version 42. Watch what a query can see on the
              replica between receiving the change and applying it.
            </p>
            <WriteJourney />
            <ReplicationHeading topic="lag" />
            <p>
              Two delays contribute. A slow connection can hold up delivery. A busy replica can also
              receive changes faster than it applies them. In the second case, even an empty network
              queue can coexist with stale reads.
            </p>
            <aside className="essay-note">
              <strong>What to measure</strong>Compare the last entry the replica received with the
              last one it applied. If the first keeps moving and the second falls behind,
              investigate replay capacity before adding network bandwidth.
            </aside>
          </section>
          <section id="decision" tabIndex={-1}>
            <ReplicationHeading topic="decision" />
            <p>
              You change your shipping address from 2 Pine St to <strong>8 Maple St</strong>. The
              store confirms the save. You refresh the page to check the postcode.
            </p>
            <p>
              The primary has committed v42. The nearby replica still has v41 and needs another 80
              ms to apply your change. In this example the primary stays healthy and nobody else
              edits the address.
            </p>
            <p>
              Start with the store’s usual route. What address do you expect the replica to return?
              You can repeat either read without changing the saved address.
            </p>
            <ReadExample revisiting={revisiting} player={player} entry={entry} />
            <p>
              Each run starts at the same instant, just after the save. The replica reads v41
              immediately and replies in 12 ms. By the time the change becomes visible there, the
              browser already has its answer.
            </p>
            <p>
              The primary takes 120 ms to answer, but it already has v42. Routing every refresh
              there would undo some of the benefit of keeping local copies. Only the person who just
              edited the address needs this particular guarantee.
            </p>
          </section>
          <section id="trade-off" tabIndex={-1}>
            <ReplicationHeading topic="trade-off" />
            <p>
              We can state a narrower rule. Once a session has successfully written a value, a later
              read of that record in the same session must see that write or a newer one. This is
              called <strong>read-your-writes consistency</strong>.
            </p>
            <p>
              The distinction matters. A colleague might update the address again. Returning that
              newer value still honors the rule. Returning the version from before your save would
              break it.
            </p>
            <ReplicationHeading topic="markers" />
            <ol>
              <li>
                <strong>Remember the commit.</strong> When the save succeeds, return a marker
                identifying its position in the change log. Here we’ll use v42.
              </li>
              <li>
                <strong>Pass it along.</strong> Include the marker with the next read. Another
                application server can then handle the refresh without knowing which server handled
                the save.
              </li>
              <li>
                <strong>Check replay progress.</strong> A replica that has applied changes through
                v42 can answer. Otherwise, wait for it or choose a machine that has caught up.
              </li>
            </ol>
            <p>
              This works because the example has one ordered stream of changes. In a partitioned
              system, the marker may only have meaning within the partition that accepted the write.
            </p>
            <ReplicationHeading topic="pause" />
            <p>
              Suppose the application simply sleeps for 100 ms before reading. Compare that with
              waiting for v42. Start with the usual 80 ms of lag, then increase the lag to 360 ms.
              Each local read takes 12 ms after it starts.
            </p>
            <ReadExample revisiting={revisiting} player={player} entry={entry} timing />
            <p>
              A timer measures how long the application has waited. A marker tells it whether the
              necessary change is visible. With 360 ms of lag, a 100 ms pause buys a slower answer
              that’s still stale. Waiting for the marker works, but the response takes 372 ms.
            </p>
            <ReplicationHeading topic="deadline" />
            <p>
              Suppose the refresh has a 200 ms deadline. A trip to the primary takes 120 ms, leaving
              at most 80 ms to wait locally if we want that fallback. In practice, reserve some of
              those 80 ms for processing and variation in travel time.
            </p>
            <p>
              For the address editor, I’d use a caught-up replica when one is available and
              otherwise go to the primary while there’s still time. If neither can satisfy the
              guarantee, the interface can keep the saved address visible and say that verification
              is pending.
            </p>
          </section>
          <section id="practice" tabIndex={-1}>
            <ReplicationHeading topic="practice" />
            <p>
              You approve a shipment at v42. A manager revokes the approval at v43. After the
              revocation completes, a colleague opens the record to decide whether to dispatch it.
            </p>
            <p>
              <strong>Would passing your v42 marker be enough?</strong> Consider what a replica that
              has applied exactly v42 is allowed to return.
            </p>
            <button
              className="text-link reveal"
              aria-controls="explanation"
              aria-expanded={revealed}
              onClick={() => {
                setRevealed(!revealed)
                record({ revealed: !revealed, anchor: 'practice' })
              }}
            >
              {revealed ? 'Hide explanation' : 'Reveal explanation'}
              <ChevronDown />
            </button>
            <div id="explanation" hidden={!revealed}>
              <p>
                That replica could show approval. It satisfies the marker and still misses the
                revocation. A marker sets a minimum version. It doesn’t tell you whether anyone else
                has changed the record since.
              </p>
              <p>
                For this single record, a <strong>linearizable read</strong> would reflect all
                writes that completed before the read began. If dispatch follows, the system must
                also check that the approval is still valid when it acts. A revocation could arrive
                between the check and the action.
              </p>
            </div>
          </section>
          {children}
        </div>
      </div>
      {report && <Report close={() => setReport(false)} />}
    </article>
  )
}
