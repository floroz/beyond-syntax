import { ArrowRight, ChevronRight } from 'lucide-react'
import type { LastLesson } from '../lastLesson'
import { journeys, type JourneyLesson } from './catalog'

export const previewLink = (lesson: JourneyLesson) => '/preview/' + lesson.slug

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
  return (group === pilot ? '/map#' : '/preview#') + group.slug
}

function PreviewDiscipline({ group, featured = false }: { group: Discipline; featured?: boolean }) {
  const { lessons, slug, title } = group
  const start = lessons[0]
  return (
    <section
      className="discipline preview-discipline"
      id={slug}
      tabIndex={-1}
      aria-labelledby={slug + '-title'}
    >
      <div>
        {featured && (
          <div className="eyebrow">
            <span className="slashes" />
            Discipline preview
          </div>
        )}
        <h2 id={slug + '-title'}>{title}</h2>
        {featured && (
          <p>
            Follow a request from arrival to completion. Which resource sets the pace, and when will
            you need more of it?
          </p>
        )}
        {featured && start && (
          <a className="text-link" href={previewLink(start)}>
            Start the preview <ArrowRight />
          </a>
        )}
      </div>
      <div className="lesson-list">
        {lessons.map((lesson, i) => (
          <a className="preview-row" key={lesson.slug} href={previewLink(lesson)}>
            <span className="mono">{String(i + 1).padStart(2, '0')}</span>
            <span>{lesson.title}</span>
            <ChevronRight />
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
      <div className="map-head">
        <div>
          <div className="eyebrow">
            <span className="slashes" />
            Beyond Syntax
          </div>
          <h1>
            Lesson <em>previews.</em>
          </h1>
          <p>Choose any essay. Some exercises are still in development.</p>
          {current?.path.startsWith('/preview/') && (
            <a className="text-link" href={current.path}>
              Resume {current.label} <ArrowRight />
            </a>
          )}
        </div>
      </div>
      {journeys.map((group) => (
        <PreviewDiscipline key={group.slug} group={group} />
      ))}
      <a href="/map" className="text-link">
        Return to learning map <ArrowRight />
      </a>
    </div>
  )
}
