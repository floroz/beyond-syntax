import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  Monitor,
  BookOpen,
  Pencil,
  Clock3,
  NotebookPen,
} from 'lucide-react'
import {
  complete,
  ids,
  next,
  resume,
  resumeLink,
  type Entry,
  type Id,
  type Profile,
  type Section,
} from './model'
import { sections, lessons, curriculum, lessonNumber, lessonTitle } from './catalog'
import { Illustration } from './Illustrations'
import { essays } from './lessons/essays'

function Status({ entry }: { entry?: Entry }) {
  return (
    <span
      className={'status ' + (complete(entry) ? 'completed' : entry ? 'started' : 'untouched')}
      aria-label={complete(entry) ? 'Completed' : entry ? 'In progress' : 'Not started'}
      role="img"
    >
      {complete(entry) && <Check />}
    </span>
  )
}
function LessonRow({ id, profile }: { id: Id; profile: Profile }) {
  const entry = profile.entries[id]
  return (
    <a className="lesson-row" href={'/lesson/' + id}>
      <Status entry={entry} />
      <span className="mono">Lesson {lessonNumber(id)}</span>
      <div>
        <h3>{lessons[id].title}</h3>
        <p>{lessons[id].question}</p>
      </div>
      {entry && <span className="state-name">{complete(entry) ? 'Complete' : 'In progress'}</span>}
      <ChevronRight />
    </a>
  )
}

function Discipline({ section, profile }: { section: Section; profile: Profile }) {
  const info = sections[section]
  const total = info.lessons.filter((id) => complete(profile.entries[id])).length
  return (
    <section className="discipline" id={'section-' + section} tabIndex={-1}>
      <div>
        <Illustration section={section} />
        <div className="eyebrow">Discipline {section}</div>
        <h2>{info.title}</h2>
        <p>{info.summary}</p>
      </div>
      <div className="lesson-list">
        <div className="list-progress">
          <span className="mono">
            {total} of {info.lessons.length} complete
          </span>
          <div className="track">
            {info.lessons.map((id) => (
              <span className={complete(profile.entries[id]) ? 'filled' : ''} key={id} />
            ))}
          </div>
        </div>
        {info.lessons.map((id) => (
          <LessonRow key={id} id={id} profile={profile} />
        ))}
        <a className="text-link" href={'/recap/' + section}>
          <BookOpen />
          Recap & credits <ArrowRight />
        </a>
      </div>
    </section>
  )
}

export function LearningMap({ profile, edit }: { profile: Profile; edit: () => void }) {
  const current = resume(profile)
  const start = next(profile)
  const done = ids.filter((id) => complete(profile.entries[id])).length
  return (
    <div className="map-page">
      <div className="map-head">
        <div>
          <div className="eyebrow">
            <span className="slashes" />
            Learning map
          </div>
          <h1>
            {profile.name ? (
              <>
                {done === 4 ? 'Path complete' : 'Welcome back'}, <em>{profile.name}.</em>
              </>
            ) : (
              <>
                Choose a <em>lesson.</em>
              </>
            )}
          </h1>
          <p>
            Start anywhere. To complete an essay, run its experiment to the outcome and reach the
            end.
          </p>
        </div>
        <div className="progress-card">
          <div
            className="progress-meter"
            style={{ background: `conic-gradient(var(--primary) ${done * 25}%,#dcdcf0 0)` }}
          >
            <span>
              {done}
              <small>/4</small>
            </span>
          </div>
          <div>
            <div className="eyebrow">
              {current
                ? 'Pick up where you left off'
                : start
                  ? 'Suggested next'
                  : 'All four complete'}
            </div>
            <h3>{start ? lessons[start].title : 'Revisit a decision'}</h3>
            <a className="text-link" href={start ? resumeLink(profile, start) : '/recap/05'}>
              {start
                ? `${current ? 'Resume' : 'Start'} lesson ${lessonNumber(start)}`
                : 'Review recap'}
              <ArrowRight />
            </a>
          </div>
        </div>
      </div>
      <div className="map-sub">
        <Monitor />
        Progress is local to this browser.
        <button onClick={edit}>
          <Pencil />
          {profile.name ? 'Edit name' : 'Add name'}
        </button>
      </div>
      <Discipline section="01" profile={profile} />
      <Discipline section="05" profile={profile} />
      <div className="map-extra">
        <details>
          <summary>
            Five more disciplines in development <ChevronDown />
          </summary>
          <ul>
            {curriculum
              .filter((item) => !('lessons' in item))
              .map(({ id, title }) => (
                <li key={id}>
                  <span className="mono">{id}</span>
                  {title}
                </li>
              ))}
          </ul>
          <p>Only published lessons count toward progress.</p>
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
function RecapRow({ id, profile }: { id: Id; profile: Profile }) {
  const [expanded, setExpanded] = useState(false)
  const lesson = lessons[id]
  const entry = profile.entries[id]
  const done = complete(entry)
  const action = done ? 'Review' : entry ? 'Resume' : 'Start'
  const note = entry?.note?.trim()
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
            title={note ? 'Key takeaway and your note' : 'Key takeaway'}
          >
            <ChevronRight />
            <span className="lesson-index">Lesson {lessonNumber(id)}</span>
            <span>{lesson.title}</span>
            {note && <NotebookPen className="note-icon" aria-hidden="true" />}
          </button>
        </th>
        <td className="row-duration">
          <time dateTime={`PT${lesson.minutes}M`}>{lesson.minutes} min</time>
        </td>
        <td>
          <span className="row-progress">
            <span aria-hidden="true">
              <Status entry={entry} />
            </span>
            {done ? 'Completed' : entry ? 'In progress' : 'Not started'}
          </span>
        </td>
        <td className="row-action">
          <a
            className="text-link"
            href={resumeLink(profile, id)}
            aria-label={action + ' ' + lesson.title}
          >
            {action} <ArrowRight />
          </a>
        </td>
      </tr>
      <tr id={detailsId} hidden={!expanded} className="row-details">
        <td colSpan={4}>
          <strong>Key takeaway</strong>
          <p>{essays[id].takeaway}</p>
          {note && (
            <>
              <strong>Your note</strong>
              <p>{note}</p>
            </>
          )}
        </td>
      </tr>
    </tbody>
  )
}

export function Recap({ section, profile }: { section: Section; profile: Profile }) {
  const s = sections[section]
  const count = s.lessons.filter((id) => complete(profile.entries[id])).length
  const minutes = s.lessons.reduce((total, id) => total + lessons[id].minutes, 0)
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
          <div className="recap-progress">
            {count} of {s.lessons.length} complete
            <progress aria-label="Lessons completed" value={count} max={s.lessons.length} />
          </div>
        </div>
        <table className="recap-lessons" aria-labelledby="lessons-title">
          <thead>
            <tr>
              <th scope="col">Lesson</th>
              <th scope="col">Duration</th>
              <th scope="col">Status</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          {s.lessons.map((id) => (
            <RecapRow key={id} id={id} profile={profile} />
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
          <a
            href={profile.entries['01.03']?.guided ? '/lesson/05.08?view=guided' : '/lesson/05.08'}
            className="button"
          >
            Continue to {lessonTitle('05.08')} <ArrowRight />
          </a>
        )}
        <a className={section === '01' ? 'text-link' : 'button'} href="/map">
          Return to map <ArrowRight />
        </a>
      </div>
    </div>
  )
}
