import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  Monitor,
  BookOpen,
  Pencil,
  RotateCcw,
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
import { sections, lessons, future, lessonNumber, lessonTitle } from './catalog'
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
            {future.map(([n, s]) => (
              <li key={n}>
                <span className="mono">{n}</span>
                {s}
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
export function Recap({ section, profile }: { section: Section; profile: Profile }) {
  const s = sections[section]
  const count = s.lessons.filter((id) => complete(profile.entries[id])).length
  return (
    <div className="recap">
      <a className="text-link back" href={'/map#section-' + section}>
        Learning map <ChevronRight /> Discipline {section}
      </a>
      <div className="recap-title">
        <div>
          <div className="eyebrow">Discipline recap / {count} of 2 complete</div>
          <h1>{s.title}</h1>
          <p>{s.recap}</p>
        </div>
        <Illustration section={section} />
      </div>
      <div className="takeaways">
        {s.lessons.map((id) => (
          <div key={id}>
            <div className="eyebrow">
              <Status entry={profile.entries[id]} />
              {lessonTitle(id)}
            </div>
            <p>{essays[id].takeaway}</p>
            {profile.entries[id]?.note?.trim() && (
              <details>
                <summary>
                  Your note <ChevronDown />
                </summary>
                <p>{profile.entries[id]?.note}</p>
              </details>
            )}
            <a className="text-link" href={resumeLink(profile, id)}>
              {complete(profile.entries[id]) ? (
                <>
                  <RotateCcw />
                  Revisit lesson
                </>
              ) : (
                <>
                  Open lesson <ArrowRight />
                </>
              )}
            </a>
          </div>
        ))}
      </div>
      <div className="credits">
        <h2>Intellectual foundations</h2>
        <p>These readings inform the concepts. The scenarios and numbers are illustrative.</p>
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
      </div>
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
