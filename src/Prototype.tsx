import { SiteLink } from '#ui/SiteLink'
import { useRouter } from '@tanstack/react-router'
import { ArrowRight, ArrowUpRight, ArrowLeft, ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { useEffect, useState } from 'react'
import { sections, lessons, lessonNumber } from './catalog'
import { Illustration } from './Illustrations'
import { Replication } from './lessons/Replication'
import type { Choice, Draft, Entry, Section } from './model'
import type { LastLesson } from './lastLesson'

type Props = {
  current?: LastLesson
  sample?: Entry
  onSample: (choice: Choice) => void
  onDraft: (draft: Draft) => void
}
function Sample({ sample, onSample, onDraft }: Props) {
  return (
    <Replication
      sample
      saved={sample?.outcome}
      draft={sample?.draft}
      onDraft={onDraft}
      onResult={onSample}
    />
  )
}

// Keep the original three openings available for side-by-side review in development.
function Intro({ current }: Props) {
  return (
    <div className="intro">
      <div className="eyebrow">
        <span className="slashes" />
        Interactive engineering essays
      </div>
      <h1>
        Engineering
        <br />
        judgment takes
        <br />
        <em>practice.</em>
      </h1>
      <p>
        AI can write the code. You still make the calls. Work through real engineering decisions and
        see what each choice costs.
      </p>
      <div className="actions">
        {current ? (
          <>
            <SiteLink className="button" href={current.path}>
              <Play /> Resume {current.label}
            </SiteLink>
            <SiteLink href="/curriculum" className="text-link">
              Curriculum <ArrowRight />
            </SiteLink>
          </>
        ) : (
          <SiteLink className="button" href="/curriculum">
            Explore the curriculum <ArrowRight />
          </SiteLink>
        )}
      </div>
    </div>
  )
}
function Shelf() {
  return (
    <section className="shelf" id="curriculum">
      <div className="section-rule">
        <h2>In the curriculum</h2>
        <SiteLink href="/curriculum" className="text-link">
          View curriculum <ArrowUpRight />
        </SiteLink>
      </div>
      <div className="books">
        {(['01', '05'] as Section[]).map((section) => (
          <SiteLink href={'/curriculum#section-' + section} key={section} className="book">
            <Illustration section={section} />
            <div>
              <span className="eyebrow">
                Discipline {section} <span> / </span> 2 lessons
              </span>
              <h3>{sections[section].title}</h3>
              <p>{sections[section].summary}</p>
            </div>
            <ArrowUpRight className="book-arrow" />
          </SiteLink>
        ))}
      </div>
    </section>
  )
}

function EssayFirst(props: Props) {
  return (
    <>
      <div className="hero">
        <Intro {...props} />
        <Sample {...props} />
      </div>
      <Shelf />
    </>
  )
}
function IndexFirst(props: Props) {
  return (
    <>
      <div className="index-first">
        <div className="eyebrow">
          <span className="slashes" />
          04 essays / 02 disciplines
        </div>
        <h1>
          Which decision would
          <br />
          you like to <em>practice?</em>
        </h1>
        <p>
          Four interactive essays for engineers who want to explain the decisions behind their code.
        </p>
        <div className="index-grid">
          {(['01', '05'] as Section[]).map((s) => (
            <section key={s}>
              <Illustration section={s} />
              <div className="eyebrow">Discipline {s}</div>
              <h2>{sections[s].title}</h2>
              {sections[s].lessons.map((id) => (
                <SiteLink key={id} href={'/lesson/' + id}>
                  <span className="mono">Lesson {lessonNumber(id)}</span>
                  {lessons[id].question}
                  <ArrowUpRight />
                </SiteLink>
              ))}
            </section>
          ))}
        </div>
      </div>
      <div className="hero index-excerpt">
        <div className="intro">
          <div className="eyebrow">An excerpt from lesson {lessonNumber('05.08')}</div>
          <h2>
            Try a decision <em>first.</em>
          </h2>
          <p>
            Choose where to send a request. You can replay it and compare routes before opening the
            full essay.
          </p>
          <SiteLink className="text-link" href="/curriculum">
            View curriculum <ArrowRight />
          </SiteLink>
        </div>
        <Sample {...props} />
      </div>
    </>
  )
}
function LabFirst(props: Props) {
  return (
    <>
      <div className="lab-first">
        <header>
          <div className="eyebrow">
            <span className="slashes" />
            Interactive essay / Lesson {lessonNumber('05.08')}
          </div>
          <h1>
            You hit save. <em>What comes back?</em>
          </h1>
          <p>
            8 Maple St is now on the primary. The replica down the road still has 2 Pine St. Your
            browser just sent a refresh.
          </p>
        </header>
        <Sample {...props} />
      </div>
      <Shelf />
    </>
  )
}
const variants = [
  ['A', 'Essay', EssayFirst],
  ['B', 'Index', IndexFirst],
  ['C', 'Lab', LabFirst],
] as const
// Review three entry points at /prototype?variant=A, B or C in development.
export function Prototype(props: Props) {
  const router = useRouter()
  const [index, setIndex] = useState(
    Math.max(
      0,
      variants.findIndex(([key]) => key === new URLSearchParams(location.search).get('variant')),
    ),
  )
  function cycle(n: number) {
    const next = (index + n + variants.length) % variants.length
    setIndex(next)
    void router.navigate({
      to: '/prototype',
      search: { variant: variants[next]![0] },
      replace: true,
    })
    window.scrollTo(0, 0)
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        !(e.target instanceof HTMLElement) ||
        e.target.closest('input,textarea,select,[contenteditable]')
      )
        return
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') cycle(e.key === 'ArrowRight' ? 1 : -1)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })
  const [letter, name, Variant] = variants[index] ?? variants[0]
  return (
    <>
      <Variant {...props} />
      <div className="review">
        <SiteLink href="/" aria-label="Leave review">
          <ArrowLeft />
        </SiteLink>
        <button aria-label="Previous variant" onClick={() => cycle(-1)}>
          <ChevronLeft />
        </button>
        <span>
          {letter} · {name}
        </span>
        <button aria-label="Next variant" onClick={() => cycle(1)}>
          <ChevronRight />
        </button>
      </div>
    </>
  )
}
