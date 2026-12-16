import { ArrowRight, Check, ChevronRight } from 'lucide-react'
import type { Profile } from '../model'
import { journeys, type JourneyLesson } from './catalog'
import { finished, previewLink } from './progress'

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

function PreviewDiscipline({
  group,
  profile,
  featured = false,
}: {
  group: Discipline
  profile: Profile
  featured?: boolean
}) {
  const { lessons, slug, title } = group
  const progress = (lesson: JourneyLesson) => profile.preview?.[lesson.slug]
  const complete = (lesson: JourneyLesson) => finished(lesson, progress(lesson))
  const count = lessons.filter(complete).length
  const current = lessons
    .filter((lesson) => progress(lesson) && !complete(lesson))
    .sort((a, b) => progress(b)!.visited - progress(a)!.visited)[0]
  const start = current ?? lessons.find((lesson) => !complete(lesson))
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
        {start && (current || featured) && (
          <a className="text-link" href={previewLink(start, progress(start))}>
            {current ? 'Resume ' + current.title : 'Start the preview'} <ArrowRight />
          </a>
        )}
        {count === lessons.length && (
          <span className="done">
            <Check />
            Discipline complete
          </span>
        )}
      </div>
      <div className="lesson-list">
        <div className="list-progress">
          <span className="mono">
            {count} of {lessons.length} complete
          </span>
          <div className="track">
            {lessons.map((lesson) => (
              <span key={lesson.slug} className={complete(lesson) ? 'filled' : ''} />
            ))}
          </div>
        </div>
        {lessons.map((lesson, i) => {
          const done = complete(lesson)
          const entry = progress(lesson)
          return (
            <a className="preview-row" key={lesson.slug} href={previewLink(lesson)}>
              <span className="mono">{String(i + 1).padStart(2, '0')}</span>
              <span>{lesson.title}</span>
              {entry && <span className="state-name">{done ? 'Complete' : 'In progress'}</span>}
              <ChevronRight />
            </a>
          )
        })}
        {featured && (
          <a href="/preview" className="text-link">
            Browse all previews <ArrowRight />
          </a>
        )}
      </div>
    </section>
  )
}

export function Pilot({ profile }: { profile: Profile }) {
  return <PreviewDiscipline group={pilot} profile={profile} featured />
}

export function PreviewIndex({ profile }: { profile: Profile }) {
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
          <p>
            Choose any essay. Some exercises are still in development. Preview progress stays
            separate from the four lessons on the learning map.
          </p>
        </div>
      </div>
      {journeys.map((group) => (
        <PreviewDiscipline key={group.slug} group={group} profile={profile} />
      ))}
      <a href="/map" className="text-link">
        Return to learning map <ArrowRight />
      </a>
    </div>
  )
}
