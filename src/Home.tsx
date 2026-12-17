import { SiteLink } from '#ui/SiteLink'
import { ArrowRight, Play } from 'lucide-react'
import { Illustration } from './Illustrations'
import { journeys } from './journey/catalog'
import { curriculumLink, curriculumParent } from './journey/routes'
import type { LastLesson } from './lastLesson'
import { Example } from './features/replication-example/Example'
import type { Run } from './features/replication-example/model'

const homeTitle = [
  'Learn the software',
  'engineering principles',
  'that matter in the age of AI',
] as const

const disciplines = journeys.filter((group) => group.Introduction)
const incident = journeys.find((group) => !group.Introduction)?.lessons[0]
export const sampleLesson = journeys
  .flatMap((group) => group.lessons)
  .find((lesson) => lesson.slug === 'distributed/replication-and-read-consistency')!

function Curriculum() {
  return (
    <section id="curriculum" tabIndex={-1} aria-labelledby="curriculum-title">
      <h2 id="curriculum-title">What you’ll learn</h2>
      <ul className="subjects" role="list">
        {disciplines.map((group) => (
          <li key={group.slug}>
            <SiteLink href={curriculumParent(group)}>
              <Illustration section={group.slug} />
              <div>
                <h3>{group.title}</h3>
                <span className="subject-aim">{group.lessons[0]?.question ?? group.summary}</span>
              </div>
              <span className="subject-state">
                {group.lessons.length} lessons <ArrowRight />
              </span>
            </SiteLink>
          </li>
        ))}
      </ul>
      {incident && (
        <SiteLink className="landing-incident" href={curriculumLink(incident)}>
          <span>
            <strong>{incident.title}</strong>
            <span className="subject-aim">{incident.question}</span>
          </span>
          <ArrowRight />
        </SiteLink>
      )}
    </section>
  )
}

type Props = {
  current?: LastLesson
  onContinue: (sample?: Run) => void
}

export function Home({ current, onContinue }: Props) {
  return (
    <div className="landing">
      <header className="landing-intro">
        <div>
          <h1>
            {homeTitle[0]} <span>{homeTitle[1]}</span>{' '}
            <span className="ink-mark">{homeTitle[2]}.</span>
          </h1>
          <p>
            Through short interactive lessons, you’ll run experiments, see how systems respond to
            your choices and learn to explain the trade-offs.
          </p>
          <div className="landing-links">
            {current && (
              <SiteLink className="button resume" href={current.path}>
                Resume {current.label} <ArrowRight />
              </SiteLink>
            )}
            <SiteLink className={current ? 'text-link' : 'button'} href="/curriculum">
              Explore the curriculum <ArrowRight />
            </SiteLink>
            <SiteLink className="text-link" href="#example">
              <Play /> Try an example
            </SiteLink>
          </div>
        </div>
        <img src="/handbook.svg" width="480" height="340" alt="" />
      </header>
      <Curriculum />
      <Example href={curriculumLink(sampleLesson)} onContinue={onContinue} />
      <section className="landing-about">
        <h2>About Beyond Syntax</h2>
        <p>
          These lessons are for people who know the basics of programming and want to understand why
          a particular design works. You can follow the examples without knowing a specific language
          or framework.
        </p>
        <p>
          The scenarios are illustrative. You can start with a discipline introduction or go
          straight to a question you’ve faced at work.
        </p>
        <SiteLink className="text-link" href="/curriculum">
          View all lessons <ArrowRight />
        </SiteLink>
      </section>
    </div>
  )
}
