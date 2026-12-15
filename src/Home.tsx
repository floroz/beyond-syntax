import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Play,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { curriculum, homeTitle, sections, lessons, lessonNumber } from './catalog'
import { Illustration } from './Illustrations'
import { Replication } from './lessons/Replication'
import { resume, resumeLink, type Choice, type Draft, type Profile, type Section } from './model'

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
function Curriculum() {
  return (
    <section id="curriculum" tabIndex={-1} aria-labelledby="curriculum-title">
      <h2 id="curriculum-title">What you’ll learn</h2>
      <p>Follow the disciplines in order or start with a topic you’re curious about.</p>
      <ol className="subjects">
        {curriculum.map((item) => {
          const subject = (
            <>
              <span className="mono">{item.id}</span>
              <span>
                <strong>{item.title}</strong>
                <span className="subject-aim">{item.aim}</span>
              </span>
            </>
          )
          return (
            <li key={item.id}>
              {'lessons' in item ? (
                <a href={'/recap/' + item.id}>
                  {subject}
                  <span className="subject-state">
                    {item.lessons.length} lessons <ArrowRight />
                  </span>
                </a>
              ) : (
                <div>
                  {subject}
                  <span className="subject-state">In development</span>
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function Landing(props: Props) {
  const { profile } = props
  const current = resume(profile)
  return (
    <div className="landing">
      <header className="landing-intro">
        <div>
          <h1>{homeTitle}</h1>
          <p>
            Beyond Syntax is a collection of short lessons on the principles of software
            engineering. You’ll learn how systems behave and practice evaluating the code you write
            and the changes AI suggests.
          </p>
          <p>
            For example, an AI assistant might suggest reading from a nearby copy of a database to
            speed up your app. Will people still see their changes right after saving?
          </p>
          <div className="landing-links">
            {current ? (
              <a className="text-link" href={resumeLink(profile, current)}>
                Resume lesson {lessonNumber(current)} · {lessons[current].title} <ArrowRight />
              </a>
            ) : (
              <a className="text-link" href="#curriculum">
                Explore the curriculum <ArrowDown />
              </a>
            )}
            <a className="text-link" href="#example">
              Try an example <ArrowDown />
            </a>
          </div>
        </div>
        <img src="/handbook.svg" width="216" height="178" alt="" />
      </header>
      <Curriculum />
      <section id="example" tabIndex={-1} aria-labelledby="example-title">
        <h2 id="example-title">How the lessons work</h2>
        <p>
          Each lesson explains a principle, then puts it to work in a scenario. You can replay the
          experiment and compare outcomes as often as you like. There’s no score.
        </p>
        <p>
          In this example, the <strong>primary</strong> database accepts your changes. A nearby
          copy, the <strong>replica</strong>, applies them a little later. That delay is called{' '}
          <strong>replication lag</strong>.
        </p>
        <p>
          You’ve just changed your address from <strong>2 Pine St</strong> to{' '}
          <strong>8 Maple St</strong>. Choose where to read from when you refresh. Then try another
          route and compare both the address and the response time.
        </p>
        <Sample {...props} />
      </section>
      <section className="landing-about">
        <h2>About Beyond Syntax</h2>
        <p>
          These lessons are for people who know the basics of programming and want to understand why
          a particular design works. You can follow the examples without knowing a specific language
          or framework.
        </p>
        <p>
          The scenarios are illustrative. Each discipline includes sources and further reading so
          you can trace the ideas back to the original work.
        </p>
        <a className="text-link" href="/map">
          View learning map <ArrowRight />
        </a>
      </section>
    </div>
  )
}

// Keep the original three openings available for side-by-side review in development.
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
              <Play /> Resume lesson {lessonNumber(current)}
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
                  <span className="mono">Lesson {lessonNumber(id)}</span>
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
          <div className="eyebrow">An excerpt from lesson {lessonNumber('05.08')}</div>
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
    <Landing {...props} />
  )
}
