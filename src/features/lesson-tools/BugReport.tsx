import { useState } from 'react'
import { Mail } from 'lucide-react'
import { Modal } from '#ui/Modal'
import { Textarea } from '#ui/TextField'
import { lessonTitle, lessons } from '../../catalog'
import type { Id } from '../../model'
import { CopyAction } from './CopyAction'

export function BugReport({ id, url, close }: { id: Id; url: string; close: () => void }) {
  const to = 'danieletortora.contact@gmail.com'
  const subject = `Beyond Syntax · ${id} ${lessons[id].title}`
  const [body, setBody] = useState(
    `${lessonTitle(id)}\n${url}\n\nSteps to reproduce\n1. \n\nExpected behavior\n\n\nActual behavior\n`,
  )
  return (
    <Modal title="Report a bug" close={close}>
      <div className="eyebrow">{lessonTitle(id)}</div>
      <h2>Report a bug</h2>
      <p>Review your draft before sending it to {to} in your email app.</p>
      <label htmlFor="draft">Message</label>
      <Textarea id="draft" rows={10} value={body} onValueChange={setBody} />
      <div className="actions">
        <a
          className="button small"
          href={`mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}
        >
          <Mail />
          Open email app
        </a>
        <CopyAction action="draft" text={`To: ${to}\nSubject: ${subject}\n\n${body}`} />
      </div>
    </Modal>
  )
}
