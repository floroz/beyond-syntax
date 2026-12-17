import { SiteLink } from '#ui/SiteLink'
import { lazy, Suspense } from 'react'
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react'
import { lessonNumber, lessons, published } from './catalog'
import { EssayUtilities } from './features/lesson-tools/EssayUtilities'
import { Illustration } from './Illustrations'
import { journeys } from './journey/catalog'
import { curriculumLink, curriculumParent } from './journey/routes'
import './introduction.css'

const publishedIntros = {
  '01': lazy(() => import('./lessons/introductions/01.mdx')),
  '05': lazy(() => import('./lessons/introductions/05.mdx')),
}

const introductions = [
  ...published.map(({ id, title, lessons: entries }) => ({
    section: id,
    path: '/discipline/' + id,
    parent: '/curriculum#section-' + id,
    title,
    Body: publishedIntros[id],
    entries: entries.map((id) => ({
      href: '/lesson/' + id,
      number: lessonNumber(id),
      title: lessons[id].title,
      question: lessons[id].question,
    })),
  })),
  ...journeys.flatMap((group) =>
    group.Introduction
      ? [
          {
            section: group.slug,
            path: curriculumLink(group),
            parent: curriculumParent(group),
            title: group.title,
            Body: group.Introduction,
            entries: group.lessons.map((lesson, i) => ({
              href: curriculumLink(lesson),
              number: i + 1,
              title: lesson.title,
              question: lesson.question,
            })),
          },
        ]
      : [],
  ),
]

export function introductionRoute(path: string) {
  return introductions.find((item) => item.path === path)
}

export function Introduction({
  section,
  path,
  parent,
  title,
  Body,
  entries,
}: (typeof introductions)[number]) {
  const first = entries[0]!
  const label = 'Introduction to ' + title
  const lastWord = title.lastIndexOf(' ') + 1
  return (
    <article className="discipline-intro">
      <EssayUtilities path={path} title={label} label={label}>
        <SiteLink className="intro-parent" href={parent}>
          <ArrowLeft /> Curriculum
        </SiteLink>
      </EssayUtilities>
      <header className="intro-head">
        <div>
          <div className="eyebrow">
            <span className="slashes" />{' '}
            {path.startsWith('/discipline/') ? 'Practice introduction' : 'Discipline introduction'}
          </div>
          <h1>
            {title.slice(0, lastWord)}
            <span className="ink-mark">{title.slice(lastWord)}</span>
          </h1>
        </div>
        <Illustration section={section} />
      </header>
      <div className="intro-layout">
        <div>
          <Suspense fallback={<p role="status">Loading introduction…</p>}>
            <div className="intro-body prose">
              <Body />
            </div>
            <SiteLink className="button intro-next" rel="next" href={first.href}>
              Start with {first.title} <ArrowRight />
            </SiteLink>
          </Suspense>
        </div>
        <nav className="intro-lessons" aria-labelledby="intro-lessons">
          <h2 id="intro-lessons">
            <BookOpen />{' '}
            {path.startsWith('/discipline/') ? 'In this practice set' : 'In this discipline'}
          </h2>
          {entries.map((entry) => (
            <SiteLink key={entry.href} href={entry.href}>
              <span className="mono">{String(entry.number).padStart(2, '0')}</span>
              <span>
                <strong>{entry.title}</strong>
                {entry.question}
              </span>
              <ArrowRight />
            </SiteLink>
          ))}
        </nav>
      </div>
    </article>
  )
}
