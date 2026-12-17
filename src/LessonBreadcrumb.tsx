import { ChevronRight, Map as MapIcon } from 'lucide-react'
import { lessonTitle, lessons, sections } from './catalog'
import type { Id } from './model'

export function LessonBreadcrumb({ id }: { id: Id }) {
  const section = lessons[id].section
  const parent = sections[section].title
  return (
    <nav className="lesson-breadcrumb" aria-label="Breadcrumb">
      <a
        href={'/curriculum#section-' + section}
        aria-label={parent + ' on the curriculum'}
        title={parent}
      >
        <span className="discipline-name">{parent}</span>
        <span className="short-name">{section === '05' ? 'Architecture' : parent}</span>
        <MapIcon aria-hidden="true" />
      </a>
      <ChevronRight aria-hidden="true" />
      <span aria-current="page">{lessonTitle(id)}</span>
    </nav>
  )
}
