import { ArrowRight, ChevronRight } from 'lucide-react'
import { IntroductionLink } from '../IntroductionLink'
import type { LastLesson } from '../lastLesson'
import { journeys, originals, type Version } from './catalog'

export function previewLink({ slug, version }: { slug: string; version?: Version }) {
  return '/preview/' + slug + (version === 'original' ? '?version=original' : '')
}

export function VersionSwitch({ slug, version }: { slug: string; version?: Version }) {
  if (!version) return null
  return (
    <nav className="version-switch" aria-label="Reading version">
      <a href={previewLink({ slug })} aria-current={version === 'revised' ? 'page' : undefined}>
        Revised
      </a>
      <a
        href={previewLink({ slug, version: 'original' })}
        aria-current={version === 'original' ? 'page' : undefined}
      >
        Original
      </a>
    </nav>
  )
}

export type Discipline = (typeof journeys)[number]
const pilot = journeys.find((group) => group.slug === 'performance')!

export function previewRoute(path: string, version?: string | null) {
  if (!path.startsWith('/preview/')) return
  const slug = path.slice('/preview/'.length)
  // The pilot's two archived tournament exercises share a live playback variant.
  const archived =
    version === 'original' ||
    (version === 'live' && slug === 'performance/tail-latency-and-throughput')
  for (const group of archived ? [...originals, ...journeys] : journeys) {
    const lesson = group.lessons.find((item) => item.slug === slug)
    if (lesson) return { lesson, group }
  }
}

export function previewParent(group: Discipline) {
  return (group.slug === pilot.slug ? '/map#' : '/preview#') + group.slug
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
      <div>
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
          <p>
            Start with a discipline introduction or go straight to a lesson. Make a prediction, then
            change one condition and see if it holds.
          </p>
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
