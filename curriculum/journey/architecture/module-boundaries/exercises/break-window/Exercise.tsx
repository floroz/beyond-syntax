import { Button } from '#ui/Button'
import { SelectField } from '#ui/SelectField'
import { FileCode2, PanelsTopLeft, Redo2, Sheet, Undo2 } from 'lucide-react'
import { useState } from 'react'
import { compare, type Design, type File, type Request } from './model'
import './window.css'

const designs = [
  { value: 'hours', label: 'Saved hours only' },
  { value: 'minimum', label: 'Hours and minimum' },
  { value: 'check', label: 'Shared check' },
] as const

const requests = [
  { value: 'raise', label: 'Raise 15 to 20 min' },
  { value: 'order', label: 'Check both orders' },
  { value: 'reason', label: 'Ask for a reason' },
] as const

function explain(design: Design, request: Request, omitted: readonly File[]) {
  if (request === 'reason') {
    return omitted.includes('form')
      ? 'The form still warns without asking why. The importer keeps reporting short breaks.'
      : 'Only the form needs a supervisor’s answer. The importer can still finish unattended.'
  }
  if (omitted.includes('timecard')) {
    return request === 'raise'
      ? 'Both callers still use the old 15-minute minimum. A 17-minute break passes in both.'
      : 'The shared check still skips earlier shifts. Both callers miss the short break.'
  }
  if (omitted.length === 2) {
    return request === 'raise'
      ? 'Both copies still use 15 minutes. Neither flags this break.'
      : 'Both copies still skip earlier shifts. Neither flags this break.'
  }
  if (omitted.length === 1) {
    const caller = omitted[0] === 'form' ? 'form' : 'importer'
    return request === 'raise'
      ? `The ${caller} still compares 17 with 15. Only the edited copy flags the break.`
      : `The ${caller} still skips earlier shifts. It never compares 10 with the minimum.`
  }
  if (design === 'check') return 'One edit in checkBreaks changes the finding both callers receive.'
  if (design === 'minimum' && request === 'raise')
    return 'The comparisons stay in place. Both read the new minimum from timecard.ts.'
  return request === 'raise'
    ? 'Each caller owns a copy of the minimum. Undo either edit to leave one copy at 15.'
    : 'Both callers need to drop the “after” condition. A shared number alone can’t do that.'
}

export default function Exercise() {
  const [design, setDesign] = useState<Design>('hours')
  const [request, setRequest] = useState<Request>('raise')
  const [omitted, setOmitted] = useState<File[]>([])
  const result = compare(design, request, omitted)

  return (
    <div className="bw-lab">
      <div className="bw-controls">
        <SelectField
          className="bw-select"
          label="What the callers share"
          options={designs}
          value={design}
          onValueChange={(next) => {
            setDesign(next)
            setOmitted([])
          }}
        />
        <SelectField
          className="bw-select"
          label="Change request"
          options={requests}
          value={request}
          onValueChange={(next) => {
            setRequest(next)
            setOmitted([])
          }}
        />
      </div>
      <div className="bw-files">
        {result.files.map(({ name, before, code, needsEdit, edited }) => (
          <div className="bw-file" key={name} data-edited={edited}>
            <div className="bw-name">
              <FileCode2 aria-hidden="true" />
              {name}.ts
            </div>
            <div className="bw-code" key={code}>
              {edited && (
                <s>
                  <span aria-hidden="true">−</span>
                  {before}
                </s>
              )}
              <code>
                <span aria-hidden="true">{edited ? '+' : ''}</span>
                {code}
              </code>
            </div>
            {needsEdit ? (
              <Button
                className="bw-toggle"
                aria-label={`${edited ? 'Undo' : 'Apply'} edit to ${name}.ts`}
                onClick={() =>
                  setOmitted(edited ? [...omitted, name] : omitted.filter((f) => f !== name))
                }
              >
                {edited ? <Undo2 aria-hidden="true" /> : <Redo2 aria-hidden="true" />}
                {edited ? 'Undo edit' : 'Apply edit'}
              </Button>
            ) : (
              <span className="bw-unchanged">No edit</span>
            )}
          </div>
        ))}
      </div>
      <div className="bw-run" role="status" aria-atomic="true">
        <div className="bw-input">
          <strong>{result.gap} min break</strong>
          <span>New shift comes {result.after ? 'later' : 'earlier'}</span>
        </div>
        <div className="bw-responses">
          <div>
            <span>
              <PanelsTopLeft aria-hidden="true" />
              Form
            </span>
            <strong key={result.form}>{result.form}</strong>
          </div>
          <div>
            <span>
              <Sheet aria-hidden="true" />
              Importer
            </span>
            <strong key={result.importer}>{result.importer}</strong>
          </div>
        </div>
        <div className="bw-explanation">{explain(design, request, omitted)}</div>
      </div>
    </div>
  )
}
