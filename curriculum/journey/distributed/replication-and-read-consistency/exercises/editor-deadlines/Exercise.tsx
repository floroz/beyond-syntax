import { useState } from 'react'
import './routes.css'

type Route = 'primary' | 'now' | 'wait'
const choices = ['primary', 'now', 'wait'] as const
const deadlines = [60, 25] as const

function read(route: Route, budget: number, west: number | null) {
  const wait = route === 'primary' ? (west ?? 0) : route === 'wait' ? 35 : 0
  const finish = wait + 10
  const late = finish - budget
  const fresh = route !== 'now'
  const outcome = !fresh ? 'Leeds · 7' : late > 0 ? 'Unavailable' : 'York · 8'
  const reason = !fresh
    ? 'East starts before 820. The reply is too old to show.'
    : late > 0
      ? `York would arrive ${late} ms late. Report unavailable at ${budget} ms.`
      : late === 0
        ? 'York arrives exactly on time.'
        : `York arrives with ${-late} ms to spare.`
  return { wait, finish, outcome, reason, usable: fresh && late <= 0 }
}

export default function Exercise() {
  const [routes, setRoutes] = useState<Route[]>(['primary', 'primary'])
  const [full, setFull] = useState(false)
  const [west, setWest] = useState(16)
  const labels = {
    primary: full ? 'Wait for West' : 'Primary',
    now: 'East now',
    wait: 'Wait for East',
  }
  const reads = deadlines.map((budget, i) => read(routes[i]!, budget, full ? west : null))
  const valid = reads.filter((r) => r.usable).length
  const count = full ? 0 : routes.filter((route) => route === 'primary').length
  return (
    <div className="editor-lab">
      <div>Both requests arrive at 0 ms. Wait for 820 or start now. East applies 820 at 35 ms.</div>
      <label className="editor-swap">
        <input type="checkbox" checked={full} onChange={(e) => setFull(e.target.checked)} />
        Primary full · use West instead
      </label>
      {full && (
        <label className="editor-west">
          West applies 820 at <b>{west} ms</b>
          <input
            type="range"
            min={1}
            max={40}
            value={west}
            aria-label="West applies 820"
            aria-valuetext={west + ' ms'}
            onChange={(e) => setWest(e.currentTarget.valueAsNumber)}
          />
        </label>
      )}
      <div className="editor-key">
        <span>Wait</span>
        <span>Query · 10 ms</span>
        <span>Deadline</span>
      </div>
      {reads.map(({ wait, finish, outcome, reason, usable }, i) => {
        const deadline = deadlines[i]!
        return (
          <div
            className="editor-read"
            key={deadline}
            role="group"
            aria-label={deadline + ' ms request'}
          >
            <div className="editor-heading">
              <strong>{deadline} ms request</strong>
              <b data-usable={usable}>{outcome}</b>
            </div>
            <div className="exercise-controls">
              {choices.map((choice) => (
                <button
                  key={choice}
                  aria-pressed={choice === routes[i]}
                  onClick={() => setRoutes(routes.map((route, j) => (j === i ? choice : route)))}
                >
                  {labels[choice]}
                </button>
              ))}
            </div>
            <div className="editor-axis" aria-hidden="true">
              <div className="editor-delay" style={{ width: (wait / 60) * 100 + '%' }} />
              <div className="editor-fetch" style={{ left: (wait / 60) * 100 + '%' }} />
              <div className="editor-limit" style={{ left: (deadline / 60) * 100 + '%' }} />
              <span>0</span>
              <span>15</span>
              <span>30</span>
              <span>45</span>
              <span>60</span>
            </div>
            <div role="status">
              <b>
                {wait} + 10 = {finish} ms.
              </b>{' '}
              {reason}
            </div>
          </div>
        )
      })}
      <div className="exercise-result" role="status">
        <strong>
          {valid} of 2 fresh and on time · {count} primary {count === 1 ? 'read' : 'reads'}
        </strong>
        <div>
          {valid < 2
            ? full && west > 15
              ? 'Neither replica can start a fresh read by 15 ms. Move West’s replay to 15 ms.'
              : 'The 25 ms request needs 820 by 15 ms. The 60 ms request can wait until 50 ms.'
            : count === 2
              ? 'Both can start immediately. Which one could wait 35 ms for East?'
              : full
                ? 'West is ready by 15 ms. The shorter request no longer needs the primary.'
                : 'Only the shorter request needs the primary. East has time to replay 820 for the other.'}
        </div>
      </div>
    </div>
  )
}
