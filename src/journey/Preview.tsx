import { ArrowRight, ChevronRight } from 'lucide-react'
import { Illustration } from '../Illustrations'
import { IntroductionLink } from '../IntroductionLink'
import type { LastLesson } from '../lastLesson'
import { journeys } from './catalog'

export function previewLink({ slug }: { slug: string }) {
  return '/preview/' + slug
}

export type Discipline = (typeof journeys)[number]
const pilot = journeys.find((group) => group.slug === 'performance')!

export function previewRoute(path: string) {
  if (!path.startsWith('/preview/')) return
  const slug = path.slice('/preview/'.length)
  for (const group of journeys) {
    const lesson = group.lessons.find((item) => item.slug === slug)
    if (lesson) return { lesson, group }
  }
}

export function previewParent(group: Discipline) {
  return '/preview#' + group.slug
}

function PreviewDiscipline({ group, featured = false }: { group: Discipline; featured?: boolean }) {
  const { lessons, slug, title } = group
  return (
    <section
      className="discipline preview-discipline"
      id={slug}
      tabIndex={-1}
      aria-labelledby={slug + '-title'}
    >
      <div className="preview-summary">
        {!featured && group.Introduction && <Illustration section={slug} />}
        {featured && (
          <div className="eyebrow">
            <span className="slashes" />
            Discipline preview
          </div>
        )}
        <h2 id={slug + '-title'}>{title}</h2>
        {group.summary && <p>{group.summary}</p>}
      </div>
      <div className="lesson-list">
        {group.Introduction && <IntroductionLink href={previewLink(group)} />}
        {lessons.map((lesson, i) => (
          <a className="preview-row" key={lesson.slug} href={previewLink(lesson)}>
            <span className="mono">{String(i + 1).padStart(2, '0')}</span>
            <span>
              {lesson.title}
              {lesson.question && <span className="preview-question">{lesson.question}</span>}
            </span>
            {featured ? <ChevronRight /> : <ArrowRight />}
          </a>
        ))}
        {featured && (
          <a href="/preview" className="text-link">
            Browse all previews <ArrowRight />
          </a>
        )}
      </div>
    </section>
  )
}

export function Pilot() {
  return <PreviewDiscipline group={pilot} featured />
}

export function PreviewIndex({ current }: { current?: LastLesson }) {
  return (
    <div className="preview-index">
      <header className="preview-head">
        <div className="eyebrow">
          <span className="slashes" />
          Beyond Syntax
        </div>
        <h1>
          Lesson <span className="ink-mark">previews.</span>
        </h1>
        <p>
          Start with a discipline introduction or go straight to a lesson. Make a prediction, then
          change one condition and see if it holds.
        </p>
        {current && (
          <a className="text-link" href={current.path}>
            Resume {current.label} <ArrowRight />
          </a>
        )}
      </header>
      {journeys.map((group) => (
        <PreviewDiscipline key={group.slug} group={group} />
      ))}
      <a href="/map" className="text-link">
        Browse earlier essays <ArrowRight />
      </a>
    </div>
  )
}
