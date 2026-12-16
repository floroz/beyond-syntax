import { Droplets, Sun, Thermometer } from 'lucide-react'
import { charts, deadline, snapshot, type Job, type Run, type Trace } from './greenhouse'
import './greenhouse.css'

const sensors = { T1: Thermometer, H1: Droplets, L1: Sun, T2: Thermometer }

export function Header({ now, title, detail }: { now: number; title: string; detail: string }) {
  return (
    <div className="gh-header">
      <svg
        viewBox="0 0 106 64"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <circle cx="80" cy="17" r="13" fill="#ffdd89" />
        <path d="M7 56V23L34 5H70L98 23V56Z" fill="#e1e6ff" stroke="#424687" />
        <path
          d="M7 23H98M34 5L61 23V56M24 23L45 5M42 23L58 5M75 23L53 5M84 23V56M23 23V56M42 23V56"
          stroke="#9096d8"
        />
        <path d="M34 5L61 23V56M7 23H98M3 57H102" stroke="#424687" />
        {[16, 35, 53, 71, 90].map((x, i) => (
          <g key={x} transform={`translate(${x} 55) scale(${i % 2 ? 1 : 0.76})`}>
            <path d="M0 0V-15" stroke="#166a59" />
            <path d="M0-6Q-10-6-10-16Q0-16 0-6M0-13Q0-24 9-24Q10-13 0-13" fill="#278570" />
          </g>
        ))}
        <path d="M34 13V25" stroke="#424687" />
        <rect x="29" y="23" width="10" height="9" rx="2" fill="white" stroke="#393edd" />
        <circle cx="34" cy="27.5" r="1.6" fill="#393edd" />
      </svg>
      <div>
        <strong>{title}</strong>
        <div>{detail}</div>
      </div>
      <b>{now} s</b>
    </div>
  )
}

export function Legend({ due = false }: { due?: boolean }) {
  return (
    <div className="gh-legend">
      <span>
        <i className="gh-worker" />
        Worker
      </span>
      <span>
        <i className="gh-connection" />
        Connection
      </span>
      <span>
        <i className="gh-wait" />
        Waiting
      </span>
      {due && <span className="gh-due">Due at {deadline} s</span>}
    </div>
  )
}

function Slots({ slots, type, focus }: { slots: string[]; type: 'W' | 'C'; focus: Job }) {
  return (
    <div className="gh-slots">
      <span>{type === 'W' ? 'Workers' : 'Connections'}</span>
      <div>
        {slots.map((id, i) => (
          <span key={i} data-free={id === 'Free'} data-focus={focus === id}>
            <small>
              {type}
              {i + 1}
            </small>{' '}
            {id}
          </span>
        ))}
      </div>
    </div>
  )
}

const position = (time: number) => time * 12.5 + '%'
const span = (start: number, end: number) => ({
  left: position(start),
  width: position(end - start),
})

function Lane({
  job,
  now,
  before,
  focus,
}: {
  job: Trace
  now: number
  before: boolean
  focus: Job
}) {
  const { id, arrival, worker, connection, pickup, start, save } = job
  const Sensor = sensors[id]
  const picked = !before && pickup <= now
  const running = picked && start <= now
  const saved = now >= save
  const note = saved
    ? 'Saved at ' + save + ' s'
    : running
      ? 'W' + worker + ' · C' + connection
      : picked
        ? 'W' + worker + ' · waits for C'
        : 'On list'
  return (
    <div className="gh-lane" data-focus={focus === id}>
      <div className="gh-label">
        <Sensor aria-hidden="true" />
        <div>
          <b>{id}</b> {charts[id] === 'Temperature' ? 'Temp.' : charts[id]}
          <div>{note}</div>
        </div>
      </div>
      <div className="gh-rail" aria-hidden="true">
        {arrival < pickup && <i className="gh-wait" style={span(arrival, Math.min(now, pickup))} />}
        {picked && <i className="gh-worker" style={span(pickup, Math.min(save, now))} />}
        {picked && start > pickup && (
          <i className="gh-wait gh-gap" style={span(pickup, Math.min(now, start))} />
        )}
        {running && <i className="gh-connection" style={span(start, Math.min(save, now))} />}
        {!picked && <i className="gh-dot" style={{ left: position(arrival) }} />}
        {saved && (
          <b className="gh-save" style={{ left: position(save) }}>
            ✓
          </b>
        )}
      </div>
    </div>
  )
}

type TrackProps = { run: Run; now: number; focus: Job; title?: string; before?: boolean }
export function Track({ run, now, focus, title, before = false }: TrackProps) {
  const state = snapshot(run, now, before)
  return (
    <div className="gh-track">
      {title && (
        <div className="gh-track-title">
          <strong>{title}</strong>
          <span>
            List ·{' '}
            {state.queue.length === 0
              ? 'empty'
              : state.queue.map((id, i) => (
                  <span key={id}>
                    {i > 0 && ' → '}
                    <span className={id === focus ? 'gh-selected' : ''}>{id}</span>
                  </span>
                ))}
          </span>
        </div>
      )}
      <div className="gh-plot">
        <div className="gh-axis" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((t) => (
            <span key={t} data-due={!!title && t === deadline} style={{ left: position(t) }}>
              {t}
            </span>
          ))}
          {title && <i className="gh-deadline" style={{ left: position(deadline) }} />}
          <i className="gh-now" style={{ left: position(now) }} />
        </div>
        {run.jobs.map((job) => (
          <Lane key={job.id} job={job} now={now} focus={focus} before={before} />
        ))}
      </div>
      <Slots type="W" slots={state.workers} focus={focus} />
      <Slots type="C" slots={state.connections} focus={focus} />
    </div>
  )
}
