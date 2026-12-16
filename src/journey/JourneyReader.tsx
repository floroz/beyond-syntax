import {
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  type ComponentProps,
} from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronRight, Map as MapIcon } from 'lucide-react'
import { EssayOutline } from '../EssayOutline'
import { EssayUtilities } from '../EssayUtilities'
import { changeProfile } from '../profile'
import type { JourneyLesson } from './catalog'
import { ExerciseHost, hasExercise } from './Exercise'
import { previewParent, type Discipline } from './Preview'
import { finished, previewLink, remaining, visitPreview, type PreviewEntry } from './progress'

type Props = {
  lesson: JourneyLesson
  group: Discipline
  entry?: PreviewEntry
  enabled: boolean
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
    const onOutcome = useCallback(
      () => changeProfile((profile) => visitPreview(profile, lesson.slug, { outcome: id })),
      [id],
    )
    return <ExerciseHost slug={lesson.slug} id={id} title={title} onOutcome={onOutcome} />
  }
  function Table(props: ComponentProps<'table'>) {
    return (
      <div className="mdx-table" role="region" aria-label="Scrollable table" tabIndex={0}>
        <table {...props} />
      </div>
    )
  }
  return { Exercise, h2: heading('h2'), h3: heading('h3'), table: Table }
}

function LoadedEssay({ lesson, group, entry, enabled }: Props) {
  const { Essay, chapters, slug } = lesson
  const index = group.lessons.indexOf(lesson)
  const before = group.lessons[index - 1],
    after = group.lessons[index + 1]
  const parent = previewParent(group)
  const end = useRef<HTMLElement>(null)
  const components = useMemo(() => readerComponents(lesson), [lesson])
  const record = useCallback(
    (step: { anchor: string } | { end: true }) =>
      changeProfile((profile) => visitPreview(profile, slug, step)),
    [slug],
  )
  const pending = remaining(lesson, entry)
  const next = pending.find(({ id }) => hasExercise(slug, id))
  const complete = finished(lesson, entry)
  useLayoutEffect(() => {
    if (!enabled) return
    changeProfile((profile) => visitPreview(profile, slug))
    // A direct link can arrive before Vite has loaded the essay chunk.
    const target = document.getElementById(location.hash.slice(1))
    target?.focus({ preventScroll: true })
    target?.scrollIntoView()
  }, [enabled, slug])
  useEffect(() => {
    if (!enabled || entry?.end) return
    const observer = new IntersectionObserver(
      ([event]) => {
        if (event && event.intersectionRatio >= 0.5) {
          observer.disconnect()
          record({ end: true })
        }
      },
      { threshold: 0.5 },
    )
    observer.observe(end.current!)
    return () => observer.disconnect()
  }, [enabled, entry?.end, record])
  return (
    <article className="replication-essay journey-reader">
      <EssayUtilities
        path={previewLink(lesson)}
        label={group.title + ' · ' + lesson.title}
        title={lesson.title}
      >
        <nav className="lesson-breadcrumb" aria-label="Breadcrumb">
          <a href={parent} aria-label={'Return to ' + group.title} title={group.title}>
            <span className="discipline-name">{group.title}</span>
            <span className="short-name">Preview</span>
            <MapIcon aria-hidden="true" />
          </a>
          <ChevronRight />
          <span aria-current="page">
            Lesson {index + 1} of {group.lessons.length} · {lesson.title}
          </span>
        </nav>
      </EssayUtilities>
      <div className="essay-layout">
        <EssayOutline
          chapters={chapters}
          enabled={enabled}
          record={record}
          outlineKey="beyond-syntax.prototype.preview.outlineCollapsed"
        />
        <div className="essay-column">
          <div className="mdx-body">
            <Essay components={components} />
          </div>
          <footer ref={end} className="preview-end">
            <div role="status">
              {complete ? (
                <span className="done">
                  <Check />
                  Lesson complete
                </span>
              ) : next ? (
                <a className="text-link" href={'#exercise-' + next.id}>
                  Return to “{next.title}” <ArrowRight />
                </a>
              ) : pending.length > 0 ? (
                'You’ve reached the end. You can finish this lesson when its exercises are available.'
              ) : (
                'All exercises complete'
              )}
            </div>
            <nav aria-label="Lesson navigation">
              {before && (
                <a rel="prev" className="text-link" href={previewLink(before)}>
                  <ArrowLeft />
                  {before.title}
                </a>
              )}
              {after && (
                <a rel="next" className="button small" href={previewLink(after)}>
                  {after.title}
                  <ArrowRight />
                </a>
              )}
            </nav>
            <a href={parent} className="text-link">
              <MapIcon />
              Return to {group.title}
            </a>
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
