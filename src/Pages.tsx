import { useState } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronRight, BookOpen, Clock3 } from 'lucide-react'
import { IntroductionLink } from './IntroductionLink'
import type { Id, Section } from './model'
import type { LastLesson } from './lastLesson'
import { sections, lessons, planned, disciplineMinutes, lessonNumber } from './catalog'
import { Pilot } from './journey/Preview'
import { Illustration } from './Illustrations'
import { essays } from './lessons/essays'

function LessonRow({ id }: { id: Id }) {
  return (
    <a className="lesson-row" href={'/lesson/' + id}>
      <span className="mono">Lesson {lessonNumber(id)}</span>
      <div>
        <h3>{lessons[id].title}</h3>
        <p>{lessons[id].question}</p>
      </div>
      <ChevronRight />
    </a>
  )
}

function Discipline({ section }: { section: Section }) {
  const info = sections[section]
  return (
    <section className="discipline" id={'section-' + section} tabIndex={-1}>
      <div>
        <Illustration section={section} />
        <div className="eyebrow">Discipline {section}</div>
        <h2>{info.title}</h2>
        <p>{info.summary}</p>
      </div>
      <div className="lesson-list">
        <IntroductionLink href={'/discipline/' + section} />
        {info.lessons.map((id) => (
          <LessonRow key={id} id={id} />
        ))}
        <a className="text-link" href={'/recap/' + section}>
          <BookOpen />
          Recap & credits <ArrowRight />
        </a>
      </div>
    </section>
  )
}

export function LearningMap({ current }: { current?: LastLesson }) {
  return (
    <div className="map-page">
      <div className="map-head">
        <div>
          <div className="eyebrow">
            <span className="slashes" />
            Learning map
          </div>
          <h1>
            Choose a <em>lesson.</em>
          </h1>
          <p>
            New to a subject? Start with its introduction. You can also open any lesson directly.
          </p>
        </div>
        {current && (
          <div className="resume-card">
            <div className="eyebrow">Last opened</div>
            <a className="text-link" href={current.path}>
              Resume {current.label} <ArrowRight />
            </a>
          </div>
        )}
      </div>
      <Pilot />
      <Discipline section="01" />
      <Discipline section="05" />
      <div className="map-extra">
        <details>
          <summary>
            {planned.length} more disciplines in development <ChevronDown />
          </summary>
          <ul>
            {planned.map(({ id, title }) => (
              <li key={id}>
                <span className="mono">{id}</span>
                {title}
              </li>
            ))}
          </ul>
        </details>
        <details>
          <summary>
            Reading code along the way <ChevronDown />
          </summary>
          <p>
            You’ll read Python, TypeScript and Go along the way. We choose the language that makes
            each idea easiest to see. We’ll explain any syntax you need. Your task is to follow the
            behavior and judge the design.
          </p>
          <p>These first four essays use diagrams. No coding is required.</p>
        </details>
      </div>
    </div>
  )
}
function RecapRow({ id }: { id: Id }) {
  const [expanded, setExpanded] = useState(false)
  const lesson = lessons[id]
  const detailsId = 'takeaway-' + id

  return (
    <tbody>
      <tr>
        <th scope="row">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={detailsId}
            onClick={() => setExpanded(!expanded)}
            title="Key takeaway"
          >
            <ChevronRight />
            <span className="lesson-index">Lesson {lessonNumber(id)}</span>
            <span>{lesson.title}</span>
          </button>
        </th>
        <td className="row-duration">
          <time dateTime={`PT${lesson.minutes}M`}>{lesson.minutes} min</time>
        </td>
        <td className="row-action">
          <a className="text-link" href={'/lesson/' + id} aria-label={'Open ' + lesson.title}>
            Open <ArrowRight />
          </a>
        </td>
      </tr>
      <tr id={detailsId} hidden={!expanded} className="row-details">
        <td colSpan={3}>
          <strong>Key takeaway</strong>
          <p>{essays[id].takeaway}</p>
        </td>
      </tr>
    </tbody>
  )
}

export function Recap({ section }: { section: Section }) {
  const s = sections[section]
  const minutes = disciplineMinutes(section)
  return (
    <div className="recap">
      <nav className="recap-path" aria-label="Breadcrumb">
        <a href={'/map#section-' + section}>Learning map</a>
        <ChevronRight />
        <span aria-current="page">Discipline {section}</span>
      </nav>
      <header className="recap-title">
        <div>
          <h1>{s.title}</h1>
          <p>{s.recap}</p>
        </div>
        <Illustration section={section} />
      </header>
      <section aria-labelledby="lessons-title">
        <div className="recap-overview">
          <h2 id="lessons-title">Lessons</h2>
          <span>
            <Clock3 /> <time dateTime={`PT${minutes}M`}>{minutes} min total</time>
          </span>
        </div>
        <table className="recap-lessons" aria-labelledby="lessons-title">
          <thead>
            <tr>
              <th scope="col">Lesson</th>
              <th scope="col">Duration</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          {s.lessons.map((id) => (
            <RecapRow key={id} id={id} />
          ))}
        </table>
      </section>
      <section className="credits">
        <h2>Sources and further reading</h2>
        <p>These sources inform the lessons. The scenarios and numbers are illustrative.</p>
        {s.credits.map(([author, title, locator, link]) => (
          <a target="_blank" rel="noreferrer" href={link} key={link}>
            <div>
              <b>{title}</b>
              <p>
                {author} · {locator}
              </p>
            </div>
            <ArrowUpRight />
          </a>
        ))}
      </section>
      <div className="actions">
        {section === '01' && (
          <a href="/discipline/05" className="button">
            Continue to {sections['05'].title} <ArrowRight />
          </a>
        )}
        <a className={section === '01' ? 'text-link' : 'button'} href="/map">
          Return to map <ArrowRight />
        </a>
      </div>
    </div>
  )
}
