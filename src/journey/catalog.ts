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

export type JourneyLesson = LessonOutline & { Essay: ComponentType<MDXProps> }

const manuscripts = import.meta.glob<MDXModule>([
  '/curriculum/journey/**/lesson.mdx',
  '/curriculum/journey/*/introduction.mdx',
])

export const journeys = sequence.map(({ slug, title, summary, lessons }) => {
  const load = summary && manuscripts[`/curriculum/journey/${slug}/introduction.mdx`]
  if (summary && !load) throw new Error(`Missing introduction for ${slug}`)
  return {
    slug,
    title,
    summary,
    Introduction: load ? lazy(load) : undefined,
    lessons: lessons.map((lesson): JourneyLesson => {
      const load = manuscripts[`/curriculum/journey/${lesson.slug}/lesson.mdx`]
      if (!load) throw new Error(`Missing journey lesson ${lesson.slug}/lesson.mdx`)
      return { ...lesson, Essay: lazy(load) }
    }),
  }
})
