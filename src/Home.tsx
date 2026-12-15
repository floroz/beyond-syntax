import { ArrowRight, ArrowUpRight, ArrowLeft, ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { useEffect, useState } from 'react'
import { sections, lessons } from './catalog'
import { Illustration } from './Illustrations'
import { Replication } from './lessons/Replication'
import { ids, resume, type Choice, type Draft, type Profile, type Section } from './model'

type Props = {
  profile: Profile
  onSample: (choice: Choice) => void
  onDraft: (draft: Draft) => void
}
function Sample({ profile, onSample, onDraft }: Props) {
  return (
    <Replication
      sample
      saved={profile.sample}
      draft={profile.sampleDraft}
      onDraft={onDraft}
      onResult={onSample}
    />
  )
}
function Intro({ profile }: Props) {
  const current = resume(profile)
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
            <a className="button" href={resumeLink(profile, current)}>
              <Play /> Resume {current}
            </a>
            <a href="/map" className="text-link">
              Learning map <ArrowRight />
            </a>
          </>
        ) : (
          <a className="button" href="/map">
            Explore the curriculum <ArrowRight />
          </a>
        )}
      </div>
    </div>
  )
}
export function resumeLink(profile: Profile, id: (typeof ids)[number]) {
  const e = profile.entries[id]
  const draft = e?.note?.trim() || e?.revealed
  const anchor =
    e?.draft && e.anchor === 'decision'
      ? 'decision'
      : draft && !e?.outcome
        ? 'practice'
        : e?.end && !e.outcome
          ? 'decision'
          : e?.anchor
  return '/lesson/' + id + (anchor ? '#' + anchor : '')
}
function Shelf() {
  return (
    <section className="shelf" id="curriculum">
      <div className="section-rule">
        <h2>In the curriculum</h2>
        <a href="/map" className="text-link">
          View learning map <ArrowUpRight />
        </a>
      </div>
      <div className="books">
        {(['01', '05'] as Section[]).map((section) => (
          <a href={'/map#section-' + section} key={section} className="book">
            <Illustration section={section} />
            <div>
              <span className="eyebrow">
                Discipline {section} <span> / </span> 2 lessons
              </span>
              <h3>{sections[section].title}</h3>
              <p>{sections[section].summary}</p>
            </div>
            <ArrowUpRight className="book-arrow" />
          </a>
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
                <a key={id} href={'/lesson/' + id}>
                  <span className="mono">{id}</span>
                  {lessons[id].question}
                  <ArrowUpRight />
                </a>
              ))}
            </section>
          ))}
        </div>
      </div>
      <div className="hero index-excerpt">
        <div className="intro">
          <div className="eyebrow">An excerpt from 05.08</div>
          <h2>
            Try a decision <em>first.</em>
          </h2>
          <p>
            Choose where to send a request. You can replay it and compare routes before opening the
            full essay.
          </p>
          <a className="text-link" href="/map">
            View learning map <ArrowRight />
          </a>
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
            Interactive essay / 05.08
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
function Review(props: Props) {
  const [index, setIndex] = useState(
    Math.max(
      0,
      variants.findIndex(([key]) => key === new URLSearchParams(location.search).get('variant')),
    ),
  )
  function cycle(n: number) {
    const next = (index + n + variants.length) % variants.length
    setIndex(next)
    history.replaceState(null, '', '?variant=' + variants[next]![0])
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
        <a href="/" aria-label="Leave review">
          <ArrowLeft />
        </a>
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

export function Home(props: Props) {
  return import.meta.env.DEV && location.pathname === '/prototype' ? (
    <Review {...props} />
  ) : (
    <EssayFirst {...props} />
  )
}
