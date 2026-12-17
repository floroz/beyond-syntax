import { Button } from '#ui/Button'
import { useState } from 'react'
import './loop-budget.css'

const request = 12
const duration = 40
const deadline = 120
const end = deadline + duration

function percent(time: number) {
  return `${(time / end) * 100}%`
}

function Constraint({ start, busyUntil }: { start: number; busyUntil: number }) {
  const finish = start + duration
  const difference = deadline - finish
  return (
    <div role="status" aria-atomic="true" className="exercise-result">
      <strong>
        {difference > 0
          ? `${difference} ms to spare.`
          : difference === 0
            ? 'A tie misses the deadline.'
            : `${-difference} ms late.`}
      </strong>{' '}
      {busyUntil < request
        ? 'The loop is free, but the browser only asks at 12 ms.'
        : busyUntil === request
          ? 'The loop becomes free just as the browser asks.'
          : `The browser asks at 12 ms and waits ${start - request} ms for a turn.`}{' '}
      The report runs from {start} to {finish} ms.{' '}
      {difference < 0 &&
        start < deadline &&
        'The font arrives during the report. The build has to wait.'}
      {difference === 0 && 'The supplier sends the font at that same instant.'}
      {start === deadline && 'The font is already here when the report starts.'}
    </div>
  )
}

export default function Exercise() {
  const [busyUntil, setBusyUntil] = useState(80)
  const start = Math.max(request, busyUntil)
  return (
    <div className="loop-budget">
      <div>
        The font arrives the instant it’s sent. The report gets the next turn even if the font
        arrives just as the loop frees up. Drag the handle to change when another job releases the
        thread.
      </div>
      <label className="loop-handle">
        <span>
          Other job ends <strong>{busyUntil} ms</strong>
        </span>
        <input
          type="range"
          min={0}
          max={deadline}
          value={busyUntil}
          onChange={(event) => setBusyUntil(event.currentTarget.valueAsNumber)}
          aria-label="Other job ends"
          aria-valuetext={`${busyUntil} milliseconds`}
        />
      </label>
      <div className="loop-plot" aria-hidden="true">
        <div className="loop-track">
          <div className="loop-previous" style={{ width: percent(busyUntil) }} />
          <div className="loop-report" style={{ left: percent(start) }} />
        </div>
        <div className="loop-ticks">
          {[0, 40, 80, 120, 160].map((tick) => (
            <span key={tick}>
              {tick}
              {tick === deadline ? ' ms' : ''}
            </span>
          ))}
        </div>
        <div className="loop-deadline">Font sent</div>
      </div>
      <div className="loop-key">
        <span>Other job</span>
        <span>Report · 40 ms</span>
      </div>
      <div className="exercise-controls">
        {[0, 80, 90].map((t) => (
          <Button
            variant="outline"
            key={t}
            aria-pressed={t === busyUntil}
            onClick={() => setBusyUntil(t)}
          >
            {t === 0 ? 'No other job' : `${t} ms`}
          </Button>
        ))}
      </div>
      <Constraint start={start} busyUntil={busyUntil} />
    </div>
  )
}
