import type { MDXModule, MDXProps } from 'mdx/types'
import { lazy, type ComponentType } from 'react'
import sequence from '../../curriculum/journey/README.md?journey'

type Section = { id: string; title: string; number: string }
export type LessonOutline = {
  slug: string
  title: string
  question?: string
  chapters: (Section & { children: Section[] })[]
  exercises: { id: string; title: string }[]
  illustrations: string[]
}

export type Version = 'original' | 'revised'
export type JourneyLesson = LessonOutline & { Essay: ComponentType<MDXProps>; version?: Version }

const manuscripts = import.meta.glob<MDXModule>([
  '/curriculum/journey/**/lesson.mdx',
  '/curriculum/journey/*/introduction.mdx',
  '/curriculum/journey/**/original.mdx',
])

function discipline(
  { slug, title, summary, lessons }: (typeof sequence)[number],
  version?: Version,
) {
  const archived = version === 'original'
  const introduction = archived ? 'original.mdx' : 'introduction.mdx'
  // A standalone essay shares its slug and archive with the group.
  const load = summary && manuscripts[`/curriculum/journey/${slug}/${introduction}`]
  if (summary && !load) throw new Error(`Missing introduction for ${slug}`)
  const filename = archived ? 'original.mdx' : 'lesson.mdx'
  return {
    slug,
    title,
    summary,
    version,
    Introduction: load ? lazy(load) : undefined,
    lessons: lessons.map((lesson): JourneyLesson => {
      const load = manuscripts[`/curriculum/journey/${lesson.slug}/${filename}`]
      if (!load) throw new Error(`Missing journey lesson ${lesson.slug}/${filename}`)
      return { ...lesson, version, Essay: lazy(load) }
    }),
  }
}

export const journeys = sequence.map((group) =>
  discipline(group, group.original ? 'revised' : undefined),
)
export const originals = sequence.flatMap((group) =>
  group.original ? [discipline({ ...group, lessons: group.original }, 'original')] : [],
)
