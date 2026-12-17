import { Button } from '#ui/Button'
import { useState } from 'react'
import { arrivals, backlog, freeze, peak, type Release } from './model'
import './backlog.css'

const horizon = 48

function trace(release: Release, capacity: number) {
  return Array.from({ length: horizon + 1 }, (_, hour) => {
    const { pending } = backlog(release, capacity, hour)
    return `${hour},${peak - pending}`
  }).join(' ')
}

export default function Exercise() {
  const [release, setRelease] = useState<Release>('joint')
  const [capacity, setCapacity] = useState(30)
  const [hour, setHour] = useState(freeze)
  const joint = release === 'joint'
  const { pending, spare, clearsAt } = backlog(release, capacity, hour)
  const jointLine = trace('joint', capacity)
  const rendererLine = trace('renderer', capacity)

  return (
    <div className="pdf-study">
      <div role="group" aria-label="What ships together?" className="exercise-controls">
        <Button variant="outline" aria-pressed={joint} onClick={() => setRelease('joint')}>
          Release both
        </Button>
        <Button variant="outline" aria-pressed={!joint} onClick={() => setRelease('renderer')}>
          Renderer only
        </Button>
      </div>
      <label className="pdf-rate">
        <span>
          Repaired renderer <strong>{capacity} PDFs/hour</strong>
        </span>
        <input
          type="range"
          min="10"
          max="40"
          step="10"
          value={capacity}
          aria-label="Repaired renderer capacity"
          aria-valuetext={`${capacity} PDFs per hour`}
          onChange={(event) => setCapacity(event.target.valueAsNumber)}
        />
      </label>
      <div className="pdf-chart">
        <div className="pdf-reading" role="status" aria-atomic="true">
          Hour {hour} <strong>{pending} PDFs waiting</strong>
        </div>
        <div className="pdf-key" aria-hidden="true">
          <span data-selected={joint}>Joint release</span>
          <span data-selected={!joint}>Renderer only</span>
        </div>
        <div className="pdf-plot">
          <div className="pdf-periods" aria-hidden="true">
            <span>Web freeze</span>
            <span>After freeze</span>
          </div>
          <div className="pdf-grid" aria-hidden="true">
            {[peak, peak / 2, 0].map((n) => (
              <span key={n}>{n}</span>
            ))}
            <svg viewBox={`0 0 ${horizon} ${peak}`} preserveAspectRatio="none">
              {joint && (
                <polygon points={`0,${peak} ${jointLine} ${horizon},${peak}`} fill="#8689f749" />
              )}
              <polyline key={jointLine} points={jointLine} stroke="#393edd" data-selected={joint} />
              <polyline
                points={rendererLine}
                stroke="#845427"
                strokeDasharray="5 5"
                data-selected={!joint}
              />
            </svg>
            <div className="pdf-cursor" style={{ left: `${(hour / horizon) * 100}%` }}>
              <span style={{ bottom: `${(pending / peak) * 100}%` }} />
            </div>
          </div>
          <input
            type="range"
            min="0"
            max={horizon}
            value={hour}
            aria-label="Hours since the repair was ready"
            aria-valuetext={`Hour ${hour}, ${pending} PDFs waiting`}
            onChange={(event) => setHour(event.target.valueAsNumber)}
          />
          <div className="pdf-hours" aria-hidden="true">
            {[0, 12, 24, 36, 48].map((h) => (
              <span key={h}>{h}h</span>
            ))}
          </div>
        </div>
      </div>
      <div className="pdf-explanation" role="status" aria-atomic="true">
        {joint ? (
          <>
            <strong>The web freeze holds the fix until hour 24.</strong>{' '}
            {spare === 0
              ? 'Ten PDFs arrive and ten finish each hour after that. The list stays at 240 indefinitely.'
              : `With ${arrivals} new invoices each hour, the renderer can clear ${spare} waiting PDFs per hour. It catches up at hour ${clearsAt}.`}
          </>
        ) : (
          <>
            <strong>The renderer ships at hour 0.</strong> It keeps up with all ten new invoices
            each hour.{' '}
            {spare === 0
              ? 'With a joint release, the queue would stay at 240 after the freeze. Ten PDFs finish each hour and ten take their place.'
              : `With a joint release, 240 PDFs would be waiting at hour 24. The queue would empty at hour ${backlog('joint', capacity, hour).clearsAt}.`}
          </>
        )}
      </div>
    </div>
  )
}
