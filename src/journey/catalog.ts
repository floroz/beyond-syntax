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
}

export type JourneyLesson = LessonOutline & { Essay: ComponentType<MDXProps> }

const essays = import.meta.glob<MDXModule>('/curriculum/journey/**/lesson.mdx')

const introductions = import.meta.glob<MDXModule>('/curriculum/journey/*/introduction.mdx')

export const journeys = sequence.map((group) => {
  const load = introductions[`/curriculum/journey/${group.slug}/introduction.mdx`]
  if (group.summary && !load) throw new Error(`Missing introduction for ${group.slug}`)
  return {
    ...group,
    Introduction: load ? lazy(load) : undefined,
    lessons: group.lessons.map((lesson): JourneyLesson => {
      const load = essays[`/curriculum/journey/${lesson.slug}/lesson.mdx`]
      if (!load) throw new Error(`Missing journey lesson ${lesson.slug}`)
      return { ...lesson, Essay: lazy(load) }
    }),
  }
})
