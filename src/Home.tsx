import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { journeys } from './journey/catalog'
import { ExerciseHost } from './journey/Exercise'
import { previewLink, previewParent } from './journey/Preview'
import type { LastLesson } from './lastLesson'

export const homeTitle = 'Engineering judgment takes practice'

const disciplines = journeys.filter(({ slug }) => slug !== 'reopening')
const lessonCount = disciplines.reduce((count, { lessons }) => count + lessons.length, 0)
const incident = journeys.find(({ slug }) => slug === 'reopening')?.lessons[0]
const replicationSlug = 'distributed/replication-and-read-consistency'

function Sample() {
  return (
    <section className="landing-sample" id="example" tabIndex={-1} aria-labelledby="example-title">
      <div className="sample-intro">
        <p className="eyebrow">Try a lesson · Distributed Systems</p>
        <h2 id="example-title">You saved York. What will a refresh show?</h2>
        <p>
          You change your profile city from Leeds to York. East, a copy of the main database, has
          your edit on disk as change 820. It still shows Leeds until it applies the edit.
        </p>
      </div>
      <ExerciseHost
        slug={replicationSlug}
        id="query-start"
        title="Choose when to refresh your profile"
      />
      <div className="sample-next">
        <a className="text-link" href={previewLink({ slug: replicationSlug })}>
          Read the replication lesson <ArrowRight />
        </a>
      </div>
    </section>
  )
}

function Curriculum() {
  return (
    <section
      className="landing-curriculum"
      id="curriculum"
      tabIndex={-1}
      aria-labelledby="curriculum-title"
    >
      <div className="curriculum-header">
        <div>
          <h2 id="curriculum-title">Choose a discipline</h2>
          <p>
            {lessonCount} lessons across {disciplines.length} disciplines. Start wherever you have a
            question.
          </p>
        </div>
        <a className="text-link" href="/preview">
          View all lessons <ArrowRight />
        </a>
      </div>
      <ul className="discipline-grid" role="list">
        {disciplines.map((group) => (
          <li key={group.slug}>
            <a href={previewParent(group)}>
              <span className="discipline-card-top">
                <span className="mono">{group.lessons.length} lessons</span>
                <ArrowUpRight aria-hidden="true" />
              </span>
              <h3>{group.title}</h3>
              <p>{group.summary}</p>
            </a>
          </li>
        ))}
      </ul>
      {incident && (
        <a className="landing-incident" href={previewLink(incident)}>
          <span>
            <strong>{incident.title}</strong>
            <span>{incident.question}</span>
          </span>
          <ArrowRight />
        </a>
      )}
    </section>
  )
}

export function Home({ current }: { current?: LastLesson }) {
  return (
    <div className="landing">
      <div className="landing-hero">
        <header className="landing-intro">
          <p className="eyebrow">
            <span className="slashes" /> Interactive essays for engineers
          </p>
          <h1>
            Engineering judgment <em>takes practice.</em>
          </h1>
          <p className="landing-lede">
            Make a prediction about how a system will behave. Change one condition, see what happens
            and work out when you’d make a different call.
          </p>
          <div className="landing-links">
            <a className="button" href="/preview">
              Explore the curriculum <ArrowRight />
            </a>
            <a className="text-link" href="#example">
              Try an example <ArrowDown />
            </a>
          </div>
          {current && (
            <a className="text-link landing-resume" href={current.path}>
              Resume {current.label} <ArrowRight />
            </a>
          )}
        </header>
        <Sample />
      </div>
      <Curriculum />
    </div>
  )
}
