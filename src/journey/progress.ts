import type { LessonOutline } from './catalog'
import type { Profile } from '../model'

export type PreviewEntry = {
  anchor?: string
  end: boolean
  outcomes: string[]
  visited: number
}

type Step = { anchor: string } | { outcome: string } | { end: true }

export function visitPreview(profile: Profile, slug: string, step?: Step): Profile {
  const prior = profile.preview?.[slug]
  const entry: PreviewEntry = {
    ...prior,
    end: prior?.end ?? false,
    outcomes: prior?.outcomes ?? [],
    visited: Date.now(),
  }
  if (step && 'outcome' in step) {
    if (entry.outcomes.includes(step.outcome)) return profile
    entry.outcomes = [...entry.outcomes, step.outcome]
  } else Object.assign(entry, step)
  return { ...profile, preview: { ...profile.preview, [slug]: entry } }
}

export function readPreview(input: unknown) {
  if (!input || typeof input !== 'object') return
  const entries: Record<string, PreviewEntry> = {}
  for (const [slug, value] of Object.entries(input)) {
    if (!/^[a-z0-9-]+(?:\/[a-z0-9-]+)?$/.test(slug) || !value || !Array.isArray(value.outcomes))
      continue
    entries[slug] = {
      visited: Number.isFinite(value.visited) ? value.visited : 0,
      end: value.end === true,
      outcomes: value.outcomes.filter((id: unknown) => typeof id === 'string'),
      anchor: typeof value.anchor === 'string' ? value.anchor : undefined,
    }
  }
  return entries
}

export function remaining(lesson: LessonOutline, entry?: PreviewEntry) {
  return lesson.exercises.filter(({ id }) => !entry?.outcomes.includes(id))
}

export function finished(lesson: LessonOutline, entry?: PreviewEntry) {
  return Boolean(entry?.end && remaining(lesson, entry).length === 0)
}

export function previewLink(lesson: LessonOutline, entry?: PreviewEntry) {
  const url = '/preview/' + lesson.slug
  if (!entry || finished(lesson, entry)) return url
  const next = entry.end && remaining(lesson, entry)[0]
  if (next) return url + '#exercise-' + next.id
  const headings = lesson.chapters.flatMap((chapter) => [chapter, ...chapter.children])
  return headings.some(({ id }) => id === entry.anchor) ? url + '#' + entry.anchor : url
}
