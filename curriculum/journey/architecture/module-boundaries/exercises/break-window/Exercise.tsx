import { Button } from '#ui/Button'
import { useState } from 'react'
import { GripVertical, Minus, Plus } from 'lucide-react'
import { SelectField } from '#ui/SelectField'
import { checkedWindow, clock, compare, duration, from, until, saved, type Design } from './model'
import './window.css'

const designs = [
  { value: 'list', label: 'Saved hours only' },
  { value: 'number', label: 'Hours and the number 15' },
  { value: 'check', label: 'The checkBreaks result' },
] as const

function width(minutes: number) {
  return (minutes / (until - from)) * 100 + '%'
}

function position(time: number) {
  return width(time - from)
}

function Lane({
  name,
  design,
  finding,
  start,
}: {
  name: string
  design: Design
  finding: string
  start: number
}) {
  const window = checkedWindow(design)
  const hit = Math.max(start, window.start)
  const hitEnd = Math.min(start + duration, window.end)
  return (
    <div className="bw-lane">
      <div>
        {name}
        <strong data-warn={finding !== 'All clear'}>{finding}</strong>
      </div>
      <div className="bw-strip" aria-hidden="true">
        <span
          className="bw-rest"
          style={{
            left: position(window.start),
            width: width(window.end - window.start),
          }}
        />
        <span
          className="bw-saved"
          style={{ left: position(saved.start), width: width(saved.end - saved.start) }}
        />
        <span className="bw-shadow" style={{ left: position(start), width: width(duration) }} />
        {hitEnd > hit && (
          <span className="bw-hit" style={{ left: position(hit), width: width(hitEnd - hit) }} />
        )}
      </div>
    </div>
  )
}

export default function Exercise() {
  const [design, setDesign] = useState<Design>('number')
  const [start, setStart] = useState(from + 16)
  const result = compare(design, start)
  const proposal = clock(start) + '–' + clock(start + duration)

  return (
    <div className="bw-lab">
      <SelectField
        className="bw-policy"
        label="What the callers share"
        options={designs}
        value={design}
        onValueChange={setDesign}
      />
      <div className="bw-board">
        <div className="bw-entry">
          <Button
            aria-label="Move 1 min earlier"
            disabled={start === from}
            onClick={() => setStart(start - 1)}
          >
            <Minus />1 min
          </Button>
          <div>
            Proposed<strong>{proposal}</strong>
          </div>
          <Button
            aria-label="Move 1 min later"
            disabled={start === until - duration}
            onClick={() => setStart(start + 1)}
          >
            <Plus />1 min
          </Button>
        </div>
        <div className="bw-track">
          <div className="bw-scale" aria-hidden="true">
            {[13, 14, 15, 16].map((hour) => (
              <span key={hour}>{hour}:00</span>
            ))}
          </div>
          <div className="bw-slider">
            <span style={{ left: position(start), width: width(duration) }}>
              <GripVertical aria-hidden="true" />
            </span>
            <input
              type="range"
              min={from}
              max={until - duration}
              value={start}
              aria-label="Proposed half hour"
              aria-valuetext={proposal}
              onChange={(event) => setStart(event.currentTarget.valueAsNumber)}
            />
          </div>
          <div className="bw-key">
            <span>Saved hour</span>
            <span>Rest checked</span>
          </div>
          <div role="status" aria-atomic="true">
            <Lane name="Form" design="check" finding={result.form} start={start} />
            <Lane name="Importer" design={design} finding={result.importer} start={start} />
            <div className="bw-note">
              <strong>
                {result.spacing}
                {result.shortage > 0 && ` · ${result.shortage} min short`}
              </strong>{' '}
              {result.explanation}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
