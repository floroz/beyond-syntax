import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Bug,
  Check,
  ChevronRight,
  Copy,
  Lightbulb,
  BookOpen,
  PanelsTopLeft,
  Link2,
  Mail,
  RotateCcw,
} from 'lucide-react'
import { lessons, sections } from './catalog'
import { complete, type Entry, type Id, type Anchor } from './model'
import { essays } from './lessons/essays'
import { Modal } from './Modal'
import { Compare } from './Compare'
import { Guide } from './Guide'
import { ReplicationEssay, ReplicationHeading } from './lessons/ReplicationEssay'

function CopyAction({ text, action }: { text: string; action: 'lesson' | 'link' | 'draft' }) {
  const label = { lesson: 'Copy lesson link', link: 'Copy link', draft: 'Copy draft' }[action]
  const [state, setState] = useState<'ready' | 'copied' | 'manual'>('ready')
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (state === 'manual') ref.current?.select()
    if (state !== 'copied') return
    const timer = setTimeout(() => setState('ready'), 1800)
    return () => clearTimeout(timer)
  }, [state])
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setState('copied')
    } catch {
      setState('manual')
    }
  }
  if (state === 'manual')
    return action !== 'draft' ? (
      <input
        aria-label="Lesson link"
        readOnly
        value={text}
        ref={ref}
        onFocus={(e) => e.target.select()}
      />
    ) : (
      <span role="status">Select and copy the draft above.</span>
    )
  return (
    <button onClick={copy} className="copy-action" type="button" aria-live="polite">
      {state === 'copied' ? (
        <>
          <Check /> Copied
        </>
      ) : (
        <>
          {action !== 'draft' ? <Link2 /> : <Copy />}
          {label}
        </>
      )}
    </button>
  )
}

function BugReport({ id, url, close }: { id: Id; url: string; close: () => void }) {
  const to = 'danieletortora.contact@gmail.com'
  const subject = `Beyond Syntax · ${id} ${lessons[id].title}`
  const [body, setBody] = useState(
    `Lesson ${id} · ${lessons[id].title}\n${url}\n\nSteps to reproduce\n1. \n\nExpected behavior\n\n\nActual behavior\n`,
  )
  return (
    <Modal title="Report a bug" close={close}>
      <div className="eyebrow">Lesson {id}</div>
      <h2>Report a bug</h2>
      <p>Review your draft before sending it to {to} in your email app.</p>
      <label htmlFor="draft">Message</label>
      <textarea id="draft" rows={10} value={body} onChange={(e) => setBody(e.target.value)} />
      <div className="actions">
        <a
          className="button small"
          href={`mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}
        >
          <Mail />
          Open email app
        </a>
        <CopyAction action="draft" text={`To: ${to}\nSubject: ${subject}\n\n${body}`} />
      </div>
    </Modal>
  )
}

export type ReaderProps = {
  fromSample?: boolean
  guidedStep?: Anchor
  id: Id
  entry?: Entry
  enabled: boolean
  record: (patch: Entry) => void
  available: boolean
}
export type ClassicProps = ReaderProps & { id: Exclude<Id, '05.08'> }

function Reflection({ id, entry, record, available }: ClassicProps) {
  const essay = essays[id]
  return (
    <section className="reflection" id="practice" tabIndex={-1}>
      <div>
        <div className="eyebrow">
          <span className="slashes" />A different case
        </div>
        <h2>{essay.change}</h2>
        <p>{essay.question}</p>
      </div>
      <div>
        <label htmlFor="note">
          How would you explain your decision? <span>Optional</span>
        </label>
        <textarea
          rows={4}
          maxLength={1200}
          id="note"
          placeholder={essay.hint}
          value={entry?.note ?? ''}
          onChange={(e) => record({ note: e.target.value, anchor: 'practice' })}
        />
        <div className="reflection-actions">
          <button
            className="text-link"
            aria-expanded={Boolean(entry?.revealed)}
            aria-controls="reasoning"
            onClick={() => record({ revealed: !entry?.revealed, anchor: 'practice' })}
          >
            {entry?.revealed ? 'Hide reasoning' : 'Compare reasoning'} <ArrowRight />
          </button>
          <small>
            {available
              ? entry?.note
                ? 'Saved in this browser'
                : 'Private to this browser'
              : 'Temporary note'}
          </small>
        </div>
        <div id="reasoning" hidden={!entry?.revealed}>
          {essay.reasoning}
        </div>
      </div>
    </section>
  )
}
function End({ entry, id, record, enabled, guidedStep }: ReaderProps) {
  const ref = useRef<HTMLElement>(null)
  const section = lessons[id].section
  const list = sections[section].lessons
  const after = list[list.indexOf(id) + 1]
  const done = complete(entry)
  useEffect(() => {
    if (!enabled || entry?.end) return
    const observer = new IntersectionObserver(
      ([event]) => {
        if (event && event.intersectionRatio >= 0.55) {
          observer.disconnect()
          record({ end: true })
        }
      },
      { threshold: 0.55 },
    )
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [enabled, entry?.end, record])
  return (
    <section id="end" tabIndex={-1} className="lesson-end">
      {id === '05.08' ? (
        <>
          <ReplicationHeading topic="end" />
          <p>
            Use a replica for reads that can tolerate older data. When someone needs to see their
            own edit, carry the commit marker and check that the replica has applied it. If waiting
            would cost too much, route that read to the primary.
          </p>
          <p>
            Waiting takes up part of a request’s time budget. In the next available lesson, we’ll
            trace what happens when several services respond to a timeout by trying again.
          </p>
        </>
      ) : (
        <>
          <div className="eyebrow">Take it with you</div>
          <h2>{essays[id].takeaway}</h2>
        </>
      )}
      <footer ref={ref}>
        <div role="status">
          {done ? (
            <span className="done">
              <Check />
              Lesson complete
            </span>
          ) : entry?.outcome ? (
            <span>Experiment complete</span>
          ) : (
            <a className="text-link" href="#decision">
              <RotateCcw />
              Run the experiment to finish
            </a>
          )}
        </div>
        <div className="end-nav">
          {after ? (
            <>
              {id !== '05.08' && (
                <a className="text-link" href={'/recap/' + section}>
                  Recap & credits
                </a>
              )}
              <a href={'/lesson/' + after + (guidedStep ? '?view=guided' : '')} className="button">
                {id === '05.08' ? '05.11 · Retry amplification' : <>Next lesson · {after}</>}
                <ArrowRight />
              </a>
            </>
          ) : (
            <a className="button" href={'/recap/' + section}>
              Discipline recap <ArrowRight />
            </a>
          )}
        </div>
      </footer>
    </section>
  )
}

const anchors = [
  ['decision', 'Experiment'],
  ['trade-off', 'Trade-off'],
  ['practice', 'New case'],
  ['end', 'Takeaway'],
] as const

export function Reader(props: ReaderProps) {
  if (props.id === '05.08')
    return (
      <ReplicationEssay
        {...props}
        share={<CopyAction text={location.origin + '/lesson/05.08'} action="lesson" />}
      >
        <End {...props} />
      </ReplicationEssay>
    )
  return <ClassicReader {...props} id={props.id} />
}

function ClassicReader(props: ClassicProps) {
  const { id, entry, record, enabled, guidedStep } = props
  const [report, setReport] = useState(false)
  const lesson = lessons[id]
  const essay = essays[id]
  const { Lab } = essay
  const path = '/lesson/' + id
  const url = location.origin + path + (guidedStep ? '?view=guided#' + guidedStep : '')
  const [active, setActive] = useState<Anchor>('decision')
  useEffect(() => {
    if (!enabled || guidedStep) return
    let previous: Anchor | undefined
    function update() {
      let current: Anchor = 'decision'
      for (const [id] of anchors) {
        if (document.getElementById(id)!.getBoundingClientRect().top <= window.innerHeight * 0.36)
          current = id
      }
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = 'end'
      if (current === previous) return
      previous = current
      setActive(current)
      // Going back to the header to leave shouldn't lose the reader's place.
      if (current === 'trade-off' || current === 'practice') record({ anchor: current })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [enabled, record, guidedStep])
  return (
    <article className="reader">
      <div className="crumbs">
        <a
          aria-label={
            lesson.section + ' ' + sections[lesson.section].title + ' on the learning map'
          }
          href={'/map#section-' + lesson.section}
        >
          {lesson.section} <span>{sections[lesson.section].title}</span>
        </a>
        <ChevronRight />
        <span className="mono">{id}</span>
        {!guidedStep && (
          <nav className="chapter-nav" aria-label="Essay sections">
            {anchors.map(([key, label]) => (
              <a key={key} href={'#' + key} aria-current={active === key ? 'location' : undefined}>
                {label}
              </a>
            ))}
          </nav>
        )}
        <div className="reader-tools">
          <a
            className="switch-view"
            href={
              guidedStep
                ? path + (guidedStep === 'situation' ? '' : '#' + guidedStep)
                : path +
                  '?view=guided' +
                  (active === 'decision' && !entry?.draft && !entry?.outcome
                    ? ''
                    : '#' + (active === 'end' ? 'practice' : active))
            }
          >
            {guidedStep ? (
              <>
                <BookOpen />
                Full essay
              </>
            ) : (
              <>
                <PanelsTopLeft />
                Guided view
              </>
            )}
          </a>
          <CopyAction text={url} action="link" />
          <button onClick={() => setReport(true)}>
            <Bug /> Report a bug
          </button>
        </div>
      </div>
      {guidedStep ? (
        <Guide {...props} step={guidedStep}>
          <Reflection {...props} />
          <End {...props} />
        </Guide>
      ) : (
        <>
          <div className="reading-grid">
            <div className="opening">
              <div className="eyebrow">
                <span className="slashes" />
                {lesson.title}
              </div>
              <h1>{lesson.question}</h1>
              <div className="prose">{essay.opening}</div>
              <div className="invitation">
                <Lightbulb />
                {essay.invitation}
              </div>
            </div>
            <div className="lab-slot" id="decision" tabIndex={-1}>
              <div className="sticky-lab">
                <Lab
                  saved={entry?.outcome}
                  draft={entry?.draft}
                  onDraft={(draft) => record({ draft, anchor: 'decision' })}
                  onResult={(outcome) => record({ outcome, anchor: 'decision' })}
                />
                <div className="lab-caption">
                  <Compare id={id} entry={entry} />
                  <a href="#practice">
                    Try a different case <ArrowUpRight />
                  </a>
                </div>
              </div>
            </div>
            <div className="prose trade" id="trade-off" tabIndex={-1}>
              {essay.trade}
            </div>
          </div>
          <Reflection {...props} />
          <End {...props} />
        </>
      )}
      {report && <BugReport url={url} id={id} close={() => setReport(false)} />}
    </article>
  )
}
