import { Button } from '#ui/Button'
import { useState } from 'react'
import { Database, Sun, UserRound } from 'lucide-react'
import './light.css'

function Span({ start, end }: { start: number; end: number }) {
  return (
    <div className="gh-span">
      <div style={{ left: start * 12.5 + '%', width: (end - start) * 12.5 + '%' }} />
    </div>
  )
}

export default function Exercise() {
  const [worker, setWorker] = useState(false)
  const [connection, setConnection] = useState(false)
  const [release, setRelease] = useState(4)
  // Two other charts run from 0 to 4. Only the summary can release a place sooner.
  const pickup = worker ? 0 : 4
  const query = Math.max(pickup, connection ? 0 : release)
  const saved = query + 4
  const wait = query - pickup

  return (
    <div className="gh-lab">
      <div>
        Start with two chart workers and three connections. Try adding one of each, separately or
        together. Move the summary earlier only if the final sensor reading arrives sooner.
      </div>
      <div className="gh-choices">
        <Button aria-pressed={worker} onClick={() => setWorker(!worker)}>
          <UserRound /> +1 worker
        </Button>
        <Button aria-pressed={connection} onClick={() => setConnection(!connection)}>
          <Database /> +1 connection
        </Button>
      </div>
      <label className="gh-summary">
        <span>
          Summary releases its connection <strong>at {release} s</strong>
        </span>
        <input
          type="range"
          min="0"
          max="4"
          value={release}
          aria-label="Summary release"
          aria-valuetext={release + ' seconds'}
          onChange={(event) => setRelease(Number(event.target.value))}
        />
      </label>
      <div className="gh-trace" aria-hidden="true">
        <div className="gh-title">
          <Sun /> Light chart
        </div>
        <div className="gh-light-axis">
          <span>0 s</span>
          <strong>Due 5 s</strong>
          <span>8 s</span>
        </div>
        <div className="gh-ruler">
          <div className="gh-trace-row">On the list · {pickup} s</div>
          <Span start={0} end={pickup} />
          <div className="gh-trace-row">
            Holds worker · {pickup}–{saved} s
          </div>
          <Span start={pickup} end={saved} />
          <div className="gh-trace-row">
            Holds connection · {query}–{saved} s
          </div>
          <Span start={query} end={saved} />
        </div>
      </div>
      <div role="status" aria-atomic="true" className="gh-outcome">
        <strong>
          Light saves at {saved} s ·{' '}
          {saved > 5 ? saved - 5 + ' s late' : saved === 5 ? 'right on time' : '1 s early'}
        </strong>
        <div>
          {!worker ? (
            <>
              Light waits on the list for 4 s.{' '}
              {connection || release < 4
                ? 'Even with a free connection, both workers are busy until 4 s.'
                : 'At 4 s a worker and a connection become free together.'}
            </>
          ) : wait ? (
            <>
              The worker takes light at 0 s, then waits {wait} s for the summary’s connection.{' '}
              {wait === 4
                ? 'The wait moved off the list. The save time stayed the same.'
                : 'The query runs from ' + query + ' to ' + saved + ' s.'}
            </>
          ) : (
            <>
              The third worker starts the query at 0 s.{' '}
              {release === 0
                ? 'The summary has already finished, so three connections suffice.'
                : 'The fourth connection lets light run alongside both charts and the summary.'}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
