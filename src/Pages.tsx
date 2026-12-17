import { SiteLink } from '#ui/SiteLink'
import { useState } from 'react'
import { ArrowRight, ArrowUpRight, ChevronRight, Clock3 } from 'lucide-react'
import type { Id, Section } from './model'
import { sections, lessons, disciplineMinutes, lessonNumber } from './catalog'
import { Illustration } from './Illustrations'
import { essays } from './lessons/essays'

function RecapRow({ id }: { id: Id }) {
  const [expanded, setExpanded] = useState(false)
  const lesson = lessons[id]
  const detailsId = 'takeaway-' + id

  return (
    <tbody>
      <tr>
        <th scope="row">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={detailsId}
            onClick={() => setExpanded(!expanded)}
            title="Key takeaway"
          >
            <ChevronRight />
            <span className="lesson-index">Lesson {lessonNumber(id)}</span>
            <span>{lesson.title}</span>
          </button>
        </th>
        <td className="row-duration">
          <time dateTime={`PT${lesson.minutes}M`}>{lesson.minutes} min</time>
        </td>
        <td className="row-action">
          <SiteLink
            className="text-link"
            href={'/lesson/' + id}
            aria-label={'Open ' + lesson.title}
          >
            Open <ArrowRight />
          </SiteLink>
        </td>
      </tr>
      <tr id={detailsId} hidden={!expanded} className="row-details">
        <td colSpan={3}>
          <strong>Key takeaway</strong>
          <p>{essays[id].takeaway}</p>
        </td>
      </tr>
    </tbody>
  )
}

export function Recap({ section }: { section: Section }) {
  const s = sections[section]
  const minutes = disciplineMinutes(section)
  return (
    <div className="recap">
      <nav className="recap-path" aria-label="Breadcrumb">
        <SiteLink href={'/curriculum#section-' + section}>Curriculum</SiteLink>
        <ChevronRight />
        <span aria-current="page">Practice recap</span>
      </nav>
      <header className="recap-title">
        <div>
          <h1>{s.title}</h1>
          <p>{s.recap}</p>
        </div>
        <Illustration section={section} />
      </header>
      <section aria-labelledby="lessons-title">
        <div className="recap-overview">
          <h2 id="lessons-title">Lessons</h2>
          <span>
            <Clock3 /> <time dateTime={`PT${minutes}M`}>{minutes} min total</time>
          </span>
        </div>
        <table className="recap-lessons" aria-labelledby="lessons-title">
          <thead>
            <tr>
              <th scope="col">Lesson</th>
              <th scope="col">Duration</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          {s.lessons.map((id) => (
            <RecapRow key={id} id={id} />
          ))}
        </table>
      </section>
      <section className="credits">
        <h2>Sources and further reading</h2>
        <p>These sources inform the lessons. The scenarios and numbers are illustrative.</p>
        {s.credits.map(([author, title, locator, link]) => (
          <a target="_blank" rel="noreferrer" href={link} key={link}>
            <div>
              <b>{title}</b>
              <p>
                {author} · {locator}
              </p>
            </div>
            <ArrowUpRight />
          </a>
        ))}
      </section>
      <div className="actions">
        {section === '01' && (
          <SiteLink href="/discipline/05" className="button">
            Continue to {sections['05'].title} <ArrowRight />
          </SiteLink>
        )}
        <SiteLink className={section === '01' ? 'text-link' : 'button'} href="/curriculum">
          Return to curriculum <ArrowRight />
        </SiteLink>
      </div>
    </div>
  )
}
