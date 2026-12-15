import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Bug, ChevronDown, ChevronRight, List, Mail } from 'lucide-react'
import { Modal } from '../Modal'
import type { ReaderProps } from '../Reader'
import type { Anchor } from '../model'
import { WriteJourney } from './WriteJourney'
import { ReadExample } from './ReadExample'
import { usePlayback } from './Playback'

const chapters = [
  ['situation', 'Replication lag'],
  ['decision', 'Reading after a write'],
  ['trade-off', 'Session guarantees'],
  ['practice', 'A different reader'],
  ['end', 'Choosing a policy'],
] as const

function Outline({ enabled, record }: Pick<ReaderProps, 'enabled' | 'record'>) {
  const [active, setActive] = useState<Anchor>('situation')
  const [open, setOpen] = useState(false)
  const nav = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!enabled) return
    const sections = chapters.map(([id]) => document.getElementById(id)!)
    const descending = sections.slice().reverse()
    let last: Anchor | undefined
    function update() {
      const selected = sections.find((element) => element.id === location.hash.slice(1))
      const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      // The last two anchors can have the same maximum scroll position.
      const selectedVisible =
        selected &&
        selected.getBoundingClientRect().top >= 0 &&
        selected.getBoundingClientRect().top < innerHeight
      const section =
        atEnd && selectedVisible
          ? selected
          : atEnd
            ? sections.at(-1)
            : descending.find(
                (el) => el.getBoundingClientRect().top <= Math.max(100, innerHeight * 0.23),
              )
      const current = (section?.id as Anchor | undefined) ?? 'situation'
      if (current === last) return
      if (last || location.hash) record({ anchor: current })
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
  return (
    <nav
      className="essay-outline"
      ref={nav}
      aria-label="In this lesson"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false)
          nav.current?.querySelector('button')?.focus()
        }
      }}
    >
      <button aria-expanded={open} aria-controls="essay-sections" onClick={() => setOpen(!open)}>
        <List />
        {chapters.find(([id]) => id === active)?.[1]}
        <ChevronDown />
      </button>
      <div id="essay-sections" className={open ? 'expanded' : ''}>
        <span>In this lesson</span>
        {chapters.map(([id, name]) => (
          <a
            key={id}
            href={'#' + id}
            aria-current={active === id ? 'location' : undefined}
            onClick={() => setOpen(false)}
          >
            {name}
          </a>
        ))}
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
      onDraft: (draft) => record({ draft, anchor: draft.choice[0] < 2 ? 'decision' : 'trade-off' }),
      onResult: (outcome) => record({ outcome, anchor: outcome[0] < 2 ? 'decision' : 'trade-off' }),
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
            <h2>How a change reaches a replica</h2>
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
            <p>
              Follow one update from version 41 to version 42. Watch what a query can see on the
              replica between receiving the change and applying it.
            </p>
            <WriteJourney />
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
            <h2>Reading after a write</h2>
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
            <h2>Read-your-writes consistency</h2>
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
            <h3>Carrying the guarantee across requests</h3>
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
            <h3>Is a fixed pause enough?</h3>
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
            <h3>Putting a limit on the wait</h3>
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
            <h2>A different reader</h2>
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
