import { useState } from 'react'
import './hours.css'

const requests = [
  { id: 25, screen: 'Bread', start: 45, duration: 30 },
  { id: 26, screen: 'Bread', start: 60, duration: 15 },
  { id: 27, screen: 'Window', start: 15, duration: 15 },
  { id: 28, screen: 'Bread', start: 15, duration: 15 },
] as const

// Minutes after 10:00. Even the longest trial plus reset ends by noon.
function time(minutes: number) {
  return `${10 + Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`
}

function span(start: number, duration: number) {
  return { left: `${(start / 120) * 100}%`, width: `${(duration / 120) * 100}%` }
}

export default function Exercise() {
  const [request, setRequest] = useState<(typeof requests)[number]>(requests[0])
  const [start, setStart] = useState<number>(request.start)
  const [reset, setReset] = useState(false)
  const { id, screen, duration } = request
  const bread = screen === 'Bread'
  const end = start + duration
  const extra = reset ? 15 : 0
  const free = bread ? 60 + extra : 0
  const overlap = Math.min(end + extra, free) - start
  const range = `${time(start)}–${time(end)}`

  return (
    <div className="screen-hours">
      <div className="exercise-controls" role="group" aria-label="Load original request">
        <strong>Request</strong>
        {requests.map((item) => (
          <button
            key={item.id}
            aria-pressed={id === item.id}
            onClick={() => {
              setRequest(item)
              setStart(item.start)
            }}
          >
            {item.id}
          </button>
        ))}
      </div>
      <label className="screen-reset">
        <input
          type="checkbox"
          checked={reset}
          onChange={(event) => setReset(event.target.checked)}
        />
        <span>Add 15 min to reset after each showing</span>
      </label>
      <div className="screen-grid">
        <strong>
          {screen} · {bread ? '17 plays 10:00–11:00' : 'Free all morning'}
        </strong>
        <div className="screen-axis" aria-hidden="true">
          <span>10:00</span>
          <span>11:00</span>
          <span>12:00</span>
        </div>
        <div className="screen-lanes" aria-hidden="true">
          {bread && (
            <div className="screen-approved" style={span(0, 60)}>
              <span>17</span>
            </div>
          )}
          {bread && reset && <div className="screen-tail" style={span(60, 15)} />}
          <div className="screen-proposal" style={span(start, duration)}>
            <span>{id}</span>
          </div>
          {reset && <div className="screen-tail screen-lower" style={span(end, 15)} />}
          {overlap > 0 && <div className="screen-overlap" style={span(start, overlap)} />}
        </div>
        <div className="screen-key">
          <span>
            Request {id} · {range}
          </span>
          {reset && <span>Reset</span>}
        </div>
      </div>
      <label className="screen-slider">
        <span>
          Move start <strong>{time(start)}</strong>
        </span>
        <input
          type="range"
          min={0}
          max={75}
          step={5}
          value={start}
          aria-label="Move start"
          aria-valuetext={range}
          onChange={(event) => setStart(event.target.valueAsNumber)}
        />
      </label>
      <div role="status" aria-atomic="true" className="exercise-result">
        {overlap > 0 ? (
          <>
            <strong>
              {overlap} min clash · {time(start)}–{time(start + overlap)}
            </strong>
            <div>
              {start >= 60
                ? 'Showing 17 has ended, but Bread is resetting.'
                : 'Showing 17 still has Bread when the request starts.'}{' '}
              Bread is free at {time(free)}.
            </div>
          </>
        ) : (
          <>
            <strong>Fits on {screen}.</strong>{' '}
            {bread ? `Showing 17 frees the screen at ${time(free)}.` : 'Showing 17 uses Bread.'}{' '}
            Request {id} leaves {screen} free at {time(end + extra)}
            {reset && ' after reset'}. {bread ? '18 starts at noon.' : '24 starts at 16:00.'}
          </>
        )}
      </div>
    </div>
  )
}
