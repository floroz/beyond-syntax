import { Button } from '#ui/Button'
import { useEffect, useState, useRef, type ReactNode } from 'react'
import { Bug, Check, Copy, Link2, Mail } from 'lucide-react'
import { Modal } from './Modal'

export function CopyAction({ text, action }: { text: string; action: 'lesson' | 'draft' }) {
  const label = action === 'lesson' ? 'Copy lesson link' : 'Copy draft'
  const [state, setState] = useState<'ready' | 'copied' | 'manual'>('ready')
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (state === 'manual') ref.current?.select()
    if (state !== 'copied') return
    const timer = setTimeout(() => setState('ready'), 1800)
    return () => clearTimeout(timer)
  }, [state])
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setState('copied')
    } catch {
      setState('manual')
    }
  }
  if (state === 'manual')
    return action !== 'draft' ? (
      <input
        aria-label="Lesson link"
        readOnly
        value={text}
        ref={ref}
        onFocus={(e) => e.target.select()}
      />
    ) : (
      <span role="status">Select and copy the draft above.</span>
    )
  return (
    <Button onClick={copy} className="copy-action" type="button" aria-live="polite">
      {state === 'copied' ? (
        <>
          <Check /> Copied
        </>
      ) : (
        <>
          {action !== 'draft' ? <Link2 /> : <Copy />}
          {label}
        </>
      )}
    </Button>
  )
}

type ReportContext = { label: string; title: string; path: string }
export function EssayUtilities({ children, ...context }: ReportContext & { children: ReactNode }) {
  const [report, setReport] = useState(false)
  return (
    <>
      <div className="essay-utilities">
        {children}
        <div>
          <CopyAction action="lesson" text={location.origin + context.path} />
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
          <textarea
            id={'bug-' + i}
            rows={i === 0 ? 3 : 2}
            value={answers[i]}
            onChange={(event) =>
              setAnswers(answers.map((answer, n) => (n === i ? event.target.value : answer)))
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
