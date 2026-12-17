import { SiteLink } from '#ui/SiteLink'
import { ArrowRight, BookOpen } from 'lucide-react'
import { Illustration } from '../Illustrations'
import { IntroductionLink } from '../IntroductionLink'
import { lessons, published } from '../catalog'
import type { LastLesson } from '../lastLesson'
import { journeys } from './catalog'
import { curriculumLink } from './routes'

type Group = {
  slug: string
  title: string
  summary?: string
  introduction?: string
  recap?: string
  entries: { href: string; title: string; question?: string }[]
}

const disciplines: Group[] = journeys.map((group) => ({
  ...group,
  introduction: group.Introduction && curriculumLink(group),
  entries: group.lessons.map(({ title, question, slug }) => ({
    title,
    question,
    href: curriculumLink({ slug }),
  })),
}))

const practice: Group[] = published.map(({ id, title, summary, lessons: ids }) => ({
  slug: 'section-' + id,
  title,
  summary,
  introduction: '/discipline/' + id,
  recap: '/recap/' + id,
  entries: ids.map((id) => ({ ...lessons[id], href: '/lesson/' + id })),
}))

function CurriculumGroup({ group }: { group: Group }) {
  const { entries, slug, title, introduction, recap } = group
  return (
    <section
      className="discipline curriculum-discipline"
      id={slug}
      tabIndex={-1}
      aria-labelledby={slug + '-title'}
    >
      <div className="curriculum-summary">
        {introduction && <Illustration section={slug.replace('section-', '')} />}
        <h2 id={slug + '-title'}>{title}</h2>
        {group.summary && <p>{group.summary}</p>}
      </div>
      <div className="lesson-list">
        {introduction && <IntroductionLink href={introduction} />}
        {entries.map((lesson, i) => (
          <SiteLink className="curriculum-row" key={lesson.href} href={lesson.href}>
            <span className="mono">{String(i + 1).padStart(2, '0')}</span>
            <span>
              {lesson.title}
              {lesson.question && <span className="curriculum-question">{lesson.question}</span>}
            </span>
            <ArrowRight />
          </SiteLink>
        ))}
        {recap && (
          <SiteLink className="text-link" href={recap}>
            <BookOpen /> Recap & credits <ArrowRight />
          </SiteLink>
        )}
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
          {disciplines.map((group) => (
            <SiteLink key={group.slug} href={'#' + group.slug}>
              {group.title}
            </SiteLink>
          ))}
          <SiteLink href="#practice">Additional practice</SiteLink>
        </nav>
      </header>
      {disciplines.map((group) => (
        <CurriculumGroup key={group.slug} group={group} />
      ))}
      <section id="practice" tabIndex={-1} aria-labelledby="practice-title">
        <header className="curriculum-head">
          <h2 id="practice-title">Additional practice</h2>
          <p>
            Try four more decisions. Compare two runs of an experiment and explain what made the
            difference.
          </p>
        </header>
        {practice.map((group) => (
          <CurriculumGroup key={group.slug} group={group} />
        ))}
      </section>
    </div>
  )
}
