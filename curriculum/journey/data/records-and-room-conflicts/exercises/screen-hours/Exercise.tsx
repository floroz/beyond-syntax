import { Checkbox } from '#ui/Checkbox'
import { Alert } from '#ui/Alert'
import { Button } from '#ui/Button'
import { useState } from 'react'
import './hours.css'

const requests = [
  { id: 25, screen: 'Bread', start: 45, duration: 30 },
  { id: 26, screen: 'Bread', start: 60, duration: 15 },
  { id: 27, screen: 'Window', start: 15, duration: 15 },
  { id: 28, screen: 'Bread', start: 15, duration: 15 },
] as const

// Minutes after 10:00. The strip ends halfway through showing 18, at 12:30.
function time(minutes: number) {
  return `${10 + Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`
}

function span(start: number, duration: number) {
  return { left: `${(start / 150) * 100}%`, width: `${(duration / 150) * 100}%` }
}

export default function Exercise() {
  const [request, setRequest] = useState<(typeof requests)[number]>(requests[0])
  const [start, setStart] = useState<number>(request.start)
  const [uniqueStart, setUniqueStart] = useState(false)
  const [reset, setReset] = useState(false)
  const { id, screen, duration } = request
  const bread = screen === 'Bread'
  const end = start + duration
  const extra = reset ? 15 : 0
  const free = 60 + extra
  const until = end + extra
  const noonClash = bread && until > 120
  const conflictStart = noonClash ? 120 : start
  const conflictEnd = noonClash ? until : Math.min(until, free)
  const overlap = bread ? Math.max(0, conflictEnd - conflictStart) : 0
  // The slider admits starts from 10:00 through 11:45. Only 17 can have the same start.
  const rejected = uniqueStart ? bread && start === 0 : overlap > 0
  const range = `${time(start)}–${time(end)}`

  return (
    <div className="screen-hours">
      <div
        className="exercise-controls screen-rules"
        role="group"
        aria-label="Constraint per screen"
      >
        <Button variant="outline" aria-pressed={uniqueStart} onClick={() => setUniqueStart(true)}>
          Unique start
        </Button>
        <Button variant="outline" aria-pressed={!uniqueStart} onClick={() => setUniqueStart(false)}>
          No overlap
        </Button>
      </div>
      <div className="exercise-controls" role="group" aria-label="Load original request">
        <strong>Request</strong>
        {requests.map((item) => (
          <Button
            variant="outline"
            key={item.id}
            aria-pressed={id === item.id}
            onClick={() => {
              setRequest(item)
              setStart(item.start)
            }}
          >
            {item.id}
          </Button>
        ))}
      </div>
      <label className="screen-reset">
        <Checkbox checked={reset} onCheckedChange={setReset} />
        <span>Add 15 min to reset after each showing</span>
      </label>
      <div className="screen-grid">
        <strong>
          {screen} · {bread ? '17 ends at 11:00 · 18 starts at noon' : 'Free until 16:00'}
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
          {bread && (
            <div className="screen-approved" style={span(120, 30)}>
              <span>18 →</span>
            </div>
          )}
          <div className="screen-proposal" style={span(start, duration)}>
            <span>{id}</span>
          </div>
          {reset && <div className="screen-tail screen-lower" style={span(end, 15)} />}
          {overlap > 0 && <div className="screen-overlap" style={span(conflictStart, overlap)} />}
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
          max={105}
          step={5}
          value={start}
          aria-label="Move start"
          aria-valuetext={range}
          onChange={(event) => setStart(event.target.valueAsNumber)}
        />
      </label>
      <Alert role="status">
        <strong className="screen-verdict">
          {rejected ? 'Database rejects' : 'Database accepts'} request {id}.
        </strong>
        {uniqueStart
          ? rejected
            ? 'The start matches 17 on Bread. '
            : 'No showing on this screen starts at that time. '
          : 'The rule compares occupied spans on this screen. '}
        {overlap > 0 && !rejected && 'The schedule would double-book the screen. '}

        {overlap > 0 ? (
          <>
            <strong>
              {overlap} min clash · {time(conflictStart)}–{time(conflictEnd)}
            </strong>
            <div>
              {noonClash
                ? end <= 120
                  ? `The reset lasts until ${time(until)}. Showing 18 needs Bread at noon.`
                  : `Request ${id} is still playing when 18 starts at noon. It needs Bread until ${time(until)}${reset ? ' including reset' : ''}.`
                : start >= 60
                  ? `Showing 17 has ended, but Bread is resetting until ${time(free)}.`
                  : `Showing 17 still has Bread when the request starts. Bread is free at ${time(free)}.`}
            </div>
          </>
        ) : (
          <>
            <strong>Fits on {screen}.</strong>{' '}
            {bread ? `Showing 17 frees the screen at ${time(free)}.` : 'Showing 17 uses Bread.'}{' '}
            Request {id} leaves {screen} free at {time(until)}
            {reset && ' after reset'}. {bread ? '18 starts at noon.' : '24 starts at 16:00.'}
          </>
        )}
      </Alert>
    </div>
  )
}
