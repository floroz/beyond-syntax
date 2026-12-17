import { SiteLink } from '#ui/SiteLink'
import { useHydrated } from '#ui/useHydrated'
import { useRememberLesson } from '../lastLesson'
import { Suspense, useLayoutEffect, useMemo, type ComponentProps, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, ChevronRight, Map as MapIcon } from 'lucide-react'
import { IntroductionLink } from '../IntroductionLink'
import { EssayOutline } from '../EssayOutline'
import { EssayUtilities } from '../features/lesson-tools/EssayUtilities'
import type { JourneyLesson } from './catalog'
import { ExerciseHost, IllustrationHost } from './Exercise'
import { curriculumLink, curriculumParent, type Discipline } from './routes'

type Props = {
  lesson: JourneyLesson
  group: Discipline
  children?: ReactNode
}

function readerComponents(lesson: JourneyLesson) {
  const topics = lesson.chapters.flatMap((chapter) => [chapter, ...chapter.children])
  function heading(Tag: 'h2' | 'h3') {
    return function Heading({ children, ...props }: ComponentProps<'h2'>) {
      const topic = topics.find((topic) => topic.id === props.id)
      return (
        <Tag {...props}>
          {topic && <span className="heading-number">{topic.number} </span>}
          {children}
        </Tag>
      )
    }
  }
  function Exercise({ id, title }: { id: string; title: string }) {
    return <ExerciseHost slug={lesson.slug} id={id} title={title} />
  }
  function Illustration({ id }: { id: string }) {
    return <IllustrationHost slug={lesson.slug} id={id} />
  }
  function Table(props: ComponentProps<'table'>) {
    return (
      <div className="mdx-table" role="region" aria-label="Scrollable table" tabIndex={0}>
        <table {...props} />
      </div>
    )
  }
  return { Exercise, Illustration, h2: heading('h2'), h3: heading('h3'), table: Table }
}

function LoadedEssay({ lesson, group, children }: Props) {
  useRememberLesson(curriculumLink(lesson))
  const { Essay, chapters } = lesson
  const index = group.lessons.indexOf(lesson)
  const before = group.lessons[index - 1],
    after = group.lessons[index + 1]
  const parent = curriculumParent(group)
  const components = useMemo(() => readerComponents(lesson), [lesson])
  useLayoutEffect(() => {
    // A direct link can arrive before Vite has loaded the essay chunk.
    const target = document.getElementById(location.hash.slice(1))
    target?.focus({ preventScroll: true })
    target?.scrollIntoView()
  }, [lesson])
  return (
    <article
      className="replication-essay journey-reader"
      data-pending-controls={useHydrated() ? undefined : true}
    >
      <EssayUtilities
        path={curriculumLink(lesson)}
        label={group.title + ' · ' + lesson.title}
        title={lesson.title}
      >
        <nav className="lesson-breadcrumb" aria-label="Breadcrumb">
          <SiteLink href={parent} aria-label={'Return to ' + group.title} title={group.title}>
            <span className="discipline-name">{group.title}</span>
            <span className="short-name">Curriculum</span>
            <MapIcon aria-hidden="true" />
          </SiteLink>
          <ChevronRight />
          <span aria-current="page">
            Lesson {index + 1} of {group.lessons.length} · {lesson.title}
          </span>
        </nav>
      </EssayUtilities>
      <div className="essay-layout">
        <EssayOutline chapters={chapters} />
        <div className="essay-column">
          {group.Introduction && (
            <IntroductionLink title={group.title} href={curriculumLink(group)} />
          )}
          {children}
          <div className="mdx-body">
            <Essay components={components} />
          </div>
          <footer className="curriculum-end">
            <nav aria-label="Lesson navigation">
              {before && (
                <SiteLink rel="prev" className="text-link" href={curriculumLink(before)}>
                  <ArrowLeft />
                  {before.title}
                </SiteLink>
              )}
              {after && (
                <SiteLink rel="next" className="button small" href={curriculumLink(after)}>
                  {after.title}
                  <ArrowRight />
                </SiteLink>
              )}
            </nav>
            <SiteLink href={parent} className="text-link">
              <MapIcon />
              Return to {group.title}
            </SiteLink>
          </footer>
        </div>
      </div>
    </article>
  )
}

export function JourneyReader(props: Props) {
  return (
    <Suspense fallback={<p role="status">Loading lesson…</p>}>
      <LoadedEssay {...props} />
    </Suspense>
  )
}
