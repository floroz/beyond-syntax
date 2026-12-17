import { SiteLink } from '#ui/SiteLink'
import { ArrowRight } from 'lucide-react'
import { Illustration } from '../Illustrations'
import { IntroductionLink } from '../IntroductionLink'
import type { LastLesson } from '../lastLesson'
import { journeys } from './catalog'
import { curriculumLink, type Discipline } from './routes'

function CurriculumGroup({ group }: { group: Discipline }) {
  const { lessons, slug, title, Introduction } = group
  return (
    <section
      className="discipline curriculum-discipline"
      id={slug}
      tabIndex={-1}
      aria-labelledby={slug + '-title'}
    >
      <div className="curriculum-summary">
        {Introduction && <Illustration section={slug} />}
        <h2 id={slug + '-title'}>{title}</h2>
        {group.summary && <p>{group.summary}</p>}
      </div>
      <div className="lesson-list">
        {Introduction && <IntroductionLink href={curriculumLink(group)} />}
        {lessons.map((lesson, i) => (
          <SiteLink className="curriculum-row" key={lesson.slug} href={curriculumLink(lesson)}>
            <span className="mono">{String(i + 1).padStart(2, '0')}</span>
            <span>
              {lesson.title}
              {lesson.question && <span className="curriculum-question">{lesson.question}</span>}
            </span>
            <ArrowRight />
          </SiteLink>
        ))}
      </div>
    </section>
  )
}

export function Curriculum({ current }: { current?: LastLesson }) {
  return (
    <div className="curriculum-index">
      <header className="curriculum-head">
        <div className="eyebrow">
          <span className="slashes" />
          Beyond Syntax
        </div>
        <h1>
          <span className="ink-mark">Curriculum</span>
        </h1>
        <p>
          Start with a discipline introduction or go straight to a question you’ve faced at work.
          Make a prediction, then change one condition and see if it holds.
        </p>
        {current && (
          <SiteLink className="text-link" href={current.path}>
            Resume {current.label} <ArrowRight />
          </SiteLink>
        )}
        <nav className="curriculum-links" aria-label="Jump to a topic">
          {journeys.map((group) => (
            <SiteLink key={group.slug} href={'#' + group.slug}>
              {group.title}
            </SiteLink>
          ))}
        </nav>
      </header>
      {journeys.map((group) => (
        <CurriculumGroup key={group.slug} group={group} />
      ))}
    </div>
  )
}
