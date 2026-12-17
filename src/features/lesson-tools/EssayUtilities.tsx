import { useState, type ReactNode } from 'react'
import { Bug, Mail } from 'lucide-react'
import { Button } from '#ui/Button'
import { Modal } from '#ui/Modal'
import { Textarea } from '#ui/TextField'
import { CopyAction } from './CopyAction'

type ReportContext = { label: string; title: string; path: string }
export function EssayUtilities({ children, ...context }: ReportContext & { children: ReactNode }) {
  const [report, setReport] = useState(false)
  return (
    <>
      <div className="essay-utilities">
        {children}
        <div>
          <CopyAction action="lesson" text={(globalThis.location?.origin ?? '') + context.path} />
          <Button onClick={() => setReport(true)}>
            <Bug /> Report a bug
          </Button>
        </div>
      </div>
      {report && <Report {...context} close={() => setReport(false)} />}
    </>
  )
}

const fields = ['Steps to reproduce', 'Expected behavior', 'Actual behavior']
function Report({ close, label, title, path }: ReportContext & { close: () => void }) {
  const [answers, setAnswers] = useState(['', '', ''])
  const subject = 'Beyond Syntax · ' + title
  const body = [
    label,
    location.origin + path,
    ...fields.map((label, i) => '\n' + label + '\n' + answers[i]),
  ].join('\n')
  return (
    <Modal title="Report a bug" close={close}>
      <div className="mono">{label}</div>
      <h2>Report a bug</h2>
      <p>You can review the report in your email app before sending it.</p>
      {fields.map((label, i) => (
        <div key={label}>
          <label htmlFor={'bug-' + i}>{label}</label>
          <Textarea
            id={'bug-' + i}
            rows={i === 0 ? 3 : 2}
            value={answers[i]}
            onValueChange={(value) =>
              setAnswers(answers.map((answer, n) => (n === i ? value : answer)))
            }
          />
        </div>
      ))}
      <div className="actions">
        <a
          className="button small"
          href={
            'mailto:danieletortora.contact@gmail.com?subject=' +
            encodeURIComponent(subject) +
            '&body=' +
            encodeURIComponent(body)
          }
        >
          <Mail />
          Open email app
        </a>
      </div>
    </Modal>
  )
}
