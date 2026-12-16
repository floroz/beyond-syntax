import { useState } from 'react'
import { Check, Plus } from 'lucide-react'
import {
  arrival,
  board,
  deadline,
  dispatch,
  duration,
  initial,
  isPin,
  jobs,
  lastStart,
  name,
  type Job,
  type Run,
} from '../calendar.ts'
import { RouteMap } from '../RouteMap.tsx'
import '../planner.css'

function History({ runs, now }: { runs: Run[]; now: number }) {
  return (
    <div className="bp-timeline" role="group" aria-label="Dispatch history in seconds">
      <div className="bp-axis">
        {Array.from({ length: 11 }, (_, i) => (
          <span key={i} style={{ left: `${10 * i}%` }}>
            {i}
          </span>
        ))}
      </div>
      {[1, 2].map((n) => (
        <div key={n} className="bp-lane">
          <span>Place {n}</span>
          {runs
            .filter((r) => r.place === n)
            .map((r) => (
              <div
                key={r.id}
                role="img"
                className={isPin(r.id) ? 'bp-pin' : 'bp-shop'}
                style={{ left: `${10 * r.start}%`, width: `${10 * (r.end - r.start)}%` }}
                aria-label={`${name(r.id)}, ${r.start} to ${r.end} seconds`}
              >
                {r.id}
              </div>
            ))}
          <i style={{ left: `${10 * now}%` }} />
        </div>
      ))}
    </div>
  )
}

export default function JobAdmission({ onOutcome }: { onOutcome: () => void }) {
  const [runs, setRuns] = useState(initial)
  const [now, setNow] = useState(4)
  const [picked, setPicked] = useState<Job[]>([])
  const [marks, setMarks] = useState<Job[]>([])
  const [inspect, setInspect] = useState<Job>('4')
  const { active, waiting, expired, slots, next, finished } = board(runs, now)
  const inspected = runs.find((r) => r.id === inspect)
  const wait = (inspected?.start ?? now) - arrival(inspect)
  function toggle(list: Job[], id: Job) {
    return list.includes(id) ? list.filter((j) => j !== id) : [...list, id]
  }
  function advance() {
    if (slots) {
      setRuns(dispatch(runs, now, picked))
      setPicked([])
    } else {
      setNow(next)
      const state = board(runs, next)
      if (state.slots === state.waiting.length) setPicked(state.waiting)
      if (state.finished) onOutcome()
    }
  }
  return (
    <div className="bp-lab">
      <div className="bp-board exercise-stage">
        <div>
          <div className="bp-row">
            <strong>Planner</strong>
            <b>{now} s</b>
          </div>
          <div className="bp-note">
            {slots
              ? `Pick ${slots} to send. Time is paused.`
              : waiting.length
                ? 'Waiting for a free place.'
                : 'No jobs waiting.'}
          </div>
          <div className="bp-cards">
            {waiting.map((id) => (
              <div className="bp-card" key={id}>
                <button
                  aria-pressed={picked.includes(id)}
                  disabled={!picked.includes(id) && picked.length >= slots}
                  onClick={() => setPicked(toggle(picked, id))}
                >
                  <strong>
                    {name(id)}
                    {picked.includes(id) ? <Check /> : <Plus />}
                  </strong>
                  <span>
                    In at {arrival(id)} s · {duration(id)} s job
                  </span>
                  <span>Due at {deadline(id)} s</span>
                </button>
                <button
                  aria-pressed={marks.includes(id)}
                  aria-label={`Mark last start for ${name(id)}`}
                  onClick={() => setMarks(toggle(marks, id))}
                >
                  {marks.includes(id)
                    ? `${deadline(id)} − ${duration(id)} = ${lastStart(id)} s`
                    : 'Last start?'}
                </button>
              </div>
            ))}
          </div>
          {waiting.length === 0 && (
            <table className="bp-waits">
              <thead>
                <tr>
                  <th>Sent</th>
                  <th>Start</th>
                  <th>Planner wait</th>
                </tr>
              </thead>
              <tbody>
                {runs.map(({ id, start }) => (
                  <tr key={id} aria-current={id === inspect}>
                    <th scope="row">{name(id)}</th>
                    <td>{start} s</td>
                    <td>{start - arrival(id)} s</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {expired.length > 0 && (
            <div className="bp-missed">
              <strong>Follow-up</strong>
              {expired.map((id) => (
                <div key={id}>
                  {name(id)} · in at {arrival(id)} s · missed {lastStart(id)} s start
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="bp-service">
          <div className="bp-row">
            <strong>Address service</strong>
            <b>{now} s</b>
          </div>
          <div className="bp-note">Queue empty · {2 - active.length} of 2 places free</div>
          <div className="bp-places">
            {[1, 2].map((place) => {
              const run = active.find((r) => r.place === place)
              return (
                <div className={run ? (isPin(run.id) ? 'bp-pin' : 'bp-shop') : ''} key={place}>
                  {run ? `${name(run.id)} → ${run.end} s` : `Place ${place} free`}
                </div>
              )
            })}
          </div>
          <RouteMap runs={runs} now={now} />
        </div>
      </div>
      <div className="exercise-controls">
        <button
          className="button small"
          onClick={advance}
          disabled={finished || picked.length !== slots}
        >
          {finished
            ? 'Run complete'
            : slots
              ? `Send ${picked.length === slots ? picked.map(name).join(' + ') : slots === 1 ? '1 job' : '2 jobs'}`
              : `Finish at ${next} s`}
        </button>
        <button
          onClick={() => {
            setNow(4)
            setRuns(initial)
            setPicked([])
            setMarks([])
            setInspect('4')
          }}
        >
          Reset to 4 s
        </button>
      </div>
      <div role="status" className={finished ? 'exercise-result' : 'bp-note'}>
        {finished ? (
          <>
            {expired.length === 0
              ? 'Both pins returned at 5 s.'
              : expired.length === 1
                ? 'Only one pin returned. The other needed that same 4 s start.'
                : 'Both places stayed busy past the last start for either pin.'}{' '}
            All four batches finished at {now} s. The last batch waited {now - 4} s in the planner.
          </>
        ) : slots ? (
          now === 4 ? (
            'Work backwards from each deadline, then choose two cards.'
          ) : (
            'There’s still time for the remaining work. Send it to continue.'
          )
        ) : (
          `${active.map((r) => name(r.id)).join(' and ')} running. ${expired.length ? 'The next opening is too late for the missing pin' + (expired.length === 2 ? 's.' : '.') : 'Watch for the next opening.'}`
        )}
      </div>
      <History runs={runs} now={now} />
      <div className="bp-inspector">
        <label>
          Trace{' '}
          <select value={inspect} onChange={(e) => setInspect(e.target.value as Job)}>
            {jobs
              .filter((id) => !isPin(id))
              .map((id) => (
                <option key={id} value={id}>
                  {name(id)}
                </option>
              ))}
          </select>
        </label>
        <span>
          Planner{' '}
          <b>
            {wait} s{!inspected ? ' so far' : ''}
          </b>
        </span>
        <span>
          Service queue <b>{inspected ? '0 s' : '—'}</b>
        </span>
      </div>
    </div>
  )
}
