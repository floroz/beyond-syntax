import { lazy, Suspense } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, ChevronRight } from 'lucide-react'
import { lessonNumber, lessons, published } from './catalog'
import { EssayUtilities } from './EssayUtilities'
import { journeys, originals } from './journey/catalog'
import { previewLink, previewParent, VersionSwitch } from './journey/Preview'
import './introduction.css'

const publishedIntros = {
  '01': lazy(() => import('./lessons/introductions/01.mdx')),
  '05': lazy(() => import('./lessons/introductions/05.mdx')),
}

const introductions = [
  ...published.map(({ id, title, lessons: entries }) => ({
    path: '/discipline/' + id,
    group: undefined,
    parent: '/map#section-' + id,
    title,
    Body: publishedIntros[id],
    entries: entries.map((id) => ({
      href: '/lesson/' + id,
      number: lessonNumber(id),
      title: lessons[id].title,
      question: lessons[id].question,
    })),
  })),
  ...[...journeys, ...originals].flatMap((group) =>
    group.Introduction
      ? [
          {
            path: previewLink(group),
            group,
            parent: previewParent(group),
            title: group.title,
            Body: group.Introduction,
            entries: group.lessons.map((lesson, i) => ({
              href: previewLink(lesson),
              number: i + 1,
              title: lesson.title,
              question: lesson.question,
            })),
          },
        ]
      : [],
  ),
]

export function introductionRoute(path: string, version: string | null) {
  if (version === 'original') {
    const original = introductions.find((item) => item.path === path + '?version=original')
    if (original) return original
  }
  return introductions.find((item) => item.path === path)
}

export function Introduction({
  path,
  group,
  parent,
  title,
  Body,
  entries,
}: (typeof introductions)[number]) {
  const first = entries[0]!
  const label = 'Introduction to ' + title
  return (
    <article className="discipline-intro">
      <EssayUtilities path={path} title={label} label={label}>
        <a className="intro-parent" href={parent}>
          <ArrowLeft /> {parent.startsWith('/map') ? 'Learning map' : 'Lesson previews'}
        </a>
      </EssayUtilities>
      <div className="intro-layout">
        <div>
          {group && <VersionSwitch slug={group.slug} version={group.version} />}
          <div className="eyebrow">
            <span className="slashes" /> Discipline introduction
          </div>
          <h1>{title}</h1>
          <Suspense fallback={<p role="status">Loading introduction…</p>}>
            <div className="intro-body prose">
              <Body />
            </div>
            <a className="button intro-next" rel="next" href={first.href}>
              Start with {first.title} <ArrowRight />
            </a>
          </Suspense>
        </div>
        <nav className="intro-lessons" aria-labelledby="intro-lessons">
          <h2 id="intro-lessons">
            <BookOpen /> In this discipline
          </h2>
          {entries.map((entry) => (
            <a key={entry.href} href={entry.href}>
              <span className="mono">{String(entry.number).padStart(2, '0')}</span>
              <span>
                <strong>{entry.title}</strong>
                {entry.question}
              </span>
              <ChevronRight />
            </a>
          ))}
        </nav>
      </div>
    </article>
  )
}
