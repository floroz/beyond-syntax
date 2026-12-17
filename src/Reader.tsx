import { SiteLink } from '#ui/SiteLink'
import { useRememberLesson } from './lastLesson'
import { Button } from '#ui/Button'
import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, Bug, Lightbulb, BookOpen, PanelsTopLeft } from 'lucide-react'
import { IntroductionLink } from './IntroductionLink'
import { lessonTitle, lessons, sections } from './catalog'
import { LessonBreadcrumb } from './LessonBreadcrumb'
import { updateEntry, type Entry, type Id, type Anchor } from './model'
import { essays } from './lessons/essays'
import { CopyAction } from './features/lesson-tools/CopyAction'
import { BugReport } from './features/lesson-tools/BugReport'
import { Textarea } from '#ui/TextField'
import { Compare } from './features/run-comparison/Compare'
import { Guide } from './Guide'
import { ReplicationEssay, ReplicationHeading } from './lessons/ReplicationEssay'

export type ReaderProps = {
  guidedStep?: Anchor
  id: Id
  entry?: Entry
  record: (patch: Entry) => void
}
export type ClassicProps = ReaderProps & { id: Exclude<Id, '05.08'> }

function Reflection({ id, entry, record }: ClassicProps) {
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
        <Textarea
          rows={4}
          maxLength={1200}
          id="note"
          placeholder={essay.hint}
          value={entry?.note ?? ''}
          onValueChange={(note) => record({ note })}
        />
        <div className="reflection-actions">
          <Button
            variant="text"
            aria-expanded={Boolean(entry?.revealed)}
            aria-controls="reasoning"
            onClick={() => record({ revealed: !entry?.revealed })}
          >
            {entry?.revealed ? 'Hide reasoning' : 'Compare reasoning'} <ArrowRight />
          </Button>
          <small>Cleared when you leave or reload</small>
        </div>
        <div id="reasoning" hidden={!entry?.revealed}>
          {essay.reasoning}
        </div>
      </div>
    </section>
  )
}
function End({ id, guidedStep }: ReaderProps) {
  const section = lessons[id].section
  const list = sections[section].lessons
  const after = list[list.indexOf(id) + 1]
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
      <footer>
        <div className="end-nav">
          {after ? (
            <>
              {id !== '05.08' && (
                <SiteLink className="text-link" href={'/recap/' + section}>
                  Recap & credits
                </SiteLink>
              )}
              <SiteLink
                href={'/lesson/' + after + (guidedStep ? '?view=guided' : '')}
                className="button"
              >
                {lessonTitle(after)}
                <ArrowRight />
              </SiteLink>
            </>
          ) : (
            <SiteLink className="button" href={'/recap/' + section}>
              Practice recap <ArrowRight />
            </SiteLink>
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

export function Reader({
  id,
  guidedStep,
  initial,
}: {
  id: Id
  guidedStep?: Anchor
  initial?: Entry
}) {
  useRememberLesson('/lesson/' + id)
  const [entry, setEntry] = useState<Entry>(initial ?? {})
  const props: ReaderProps = {
    id,
    guidedStep,
    entry,
    record: (patch) => setEntry((old) => updateEntry(old, patch)),
  }
  if (props.id === '05.08')
    return (
      <ReplicationEssay {...props}>
        <End {...props} />
      </ReplicationEssay>
    )
  return <ClassicReader {...props} id={props.id} />
}

function ClassicReader(props: ClassicProps) {
  const { id, entry, record, guidedStep } = props
  const [report, setReport] = useState(false)
  const lesson = lessons[id]
  const essay = essays[id]
  const { Lab } = essay
  const path = '/lesson/' + id
  const url =
    (globalThis.location?.origin ?? '') + path + (guidedStep ? '?view=guided#' + guidedStep : '')
  const [active, setActive] = useState<Anchor>('decision')
  useEffect(() => {
    if (guidedStep) return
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
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [guidedStep])
  return (
    <article className="reader">
      <div className="crumbs">
        <LessonBreadcrumb id={id} />
        {!guidedStep && (
          <nav className="chapter-nav" aria-label="Essay sections">
            {anchors.map(([key, label]) => (
              <SiteLink
                key={key}
                href={'#' + key}
                aria-current={active === key ? 'location' : undefined}
              >
                {label}
              </SiteLink>
            ))}
          </nav>
        )}
        <div className="reader-tools">
          <SiteLink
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
          </SiteLink>
          <CopyAction text={url} action="lesson" />
          <Button onClick={() => setReport(true)}>
            <Bug /> Report a bug
          </Button>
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
              <IntroductionLink
                title={sections[lesson.section].title}
                href={'/discipline/' + lesson.section}
              />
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
                  onDraft={(draft) => record({ draft })}
                  onResult={(outcome) => record({ outcome })}
                />
                <div className="lab-caption">
                  <Compare id={id} entry={entry} />
                  <SiteLink href="#practice">
                    Try a different case <ArrowUpRight />
                  </SiteLink>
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
