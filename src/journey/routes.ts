import { journeys } from './catalog'

export type Discipline = (typeof journeys)[number]

export function curriculumLink({ slug }: { slug: string }) {
  return '/curriculum/' + slug
}

export function curriculumParent(group: Discipline) {
  return '/curriculum#' + group.slug
}

export function lessonRoute(path: string) {
  if (!path.startsWith('/curriculum/')) return
  const slug = path.slice('/curriculum/'.length)
  for (const group of journeys) {
    const lesson = group.lessons.find((item) => item.slug === slug)
    if (lesson) return { lesson, group }
  }
}

// Old bookmarks, shared links and stored lesson paths all use the same aliases.
export const aliases = new Map([
  ['/map', '/curriculum'],
  ['/preview', '/curriculum'],
])
for (const group of journeys) {
  if (group.Introduction) aliases.set('/preview/' + group.slug, curriculumLink(group))
  for (const lesson of group.lessons) aliases.set('/preview/' + lesson.slug, curriculumLink(lesson))
}
