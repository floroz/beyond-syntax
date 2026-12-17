import { Alert } from '#ui/Alert'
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

export default function Exercise() {
  const [work, setWork] = useState(80)
  const [worker, setWorker] = useState(false)
  const dispatch = worker && work > 0 ? 20 : 0
  const busyUntil = worker ? dispatch : work
  const start = Math.max(request, busyUntil)
  const finish = start + duration
  const difference = deadline - finish
  const saved = Math.max(request, work) - start
  return (
    <div className="loop-budget">
      <div className="exercise-controls" role="group" aria-label="Where to run the other job">
        <Button variant="outline" aria-pressed={!worker} onClick={() => setWorker(false)}>
          On the loop
        </Button>
        <Button variant="outline" aria-pressed={worker} onClick={() => setWorker(true)}>
          On a worker
        </Button>
      </div>
      <div>
        The browser asks at 12 ms. Sending a job to a ready worker costs 20 ms on the loop. The
        report gets the next turn, even if the font arrives at that instant.
      </div>
      <label className="loop-handle">
        <span>
          Other job duration <strong>{work} ms</strong>
        </span>
        <input
          type="range"
          min={0}
          max={deadline}
          value={work}
          onChange={(event) => setWork(event.currentTarget.valueAsNumber)}
          aria-label="Other job duration"
          aria-valuetext={`${work} milliseconds`}
        />
      </label>
      <div className="exercise-controls">
        {[12, 80, 90].map((t) => (
          <Button variant="outline" key={t} aria-pressed={t === work} onClick={() => setWork(t)}>
            {t} ms
          </Button>
        ))}
      </div>
      <div className="loop-plot" aria-hidden="true">
        <strong>Event loop</strong>
        <div className="loop-track">
          <div
            className={worker ? 'loop-dispatch' : 'loop-previous'}
            style={{ width: percent(busyUntil) }}
          />
          <div className="loop-report" style={{ left: percent(start) }} />
        </div>
        <strong>Worker</strong>
        <div className="loop-track">
          {worker && (
            <div
              className="loop-previous"
              style={{ left: percent(dispatch), width: percent(work) }}
            />
          )}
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
        {worker && <span>Send job</span>}
      </div>
      <Alert role="status">
        <strong>
          {difference > 0
            ? `${difference} ms to spare.`
            : difference === 0
              ? 'A tie misses the deadline.'
              : `${-difference} ms late.`}
        </strong>{' '}
        {work === 0
          ? 'There’s no job to send.'
          : worker
            ? `The loop sends the job from 0 to 20 ms. The worker finishes at ${dispatch + work} ms.`
            : `The job keeps the loop busy until ${work} ms.`}{' '}
        The browser waits {start - request} ms for a turn. The report runs from {start} to {finish}{' '}
        ms.{' '}
        {difference < 0 &&
          start < deadline &&
          'The font arrives during the report. The build has to wait.'}
        {difference === 0 && 'The supplier sends the font at that same instant.'}
        {start === deadline && 'The font is already here when the report starts.'}
        {worker &&
          work > 0 &&
          (saved === 0
            ? 'The report finishes at the same time either way.'
            : `That’s ${Math.abs(saved)} ms ${saved > 0 ? 'earlier' : 'later'} than keeping the job on the loop.`)}
      </Alert>
    </div>
  )
}
