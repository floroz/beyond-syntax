import { useState } from 'react'
import { ArrowRight, Database, RotateCcw } from 'lucide-react'
import { gallery, type Machine, type Picture } from '../gallery'
import { Photograph } from '../Photograph'

const routes = { A: gallery('A'), B: gallery('B') }
const machines = ['A', 'B'] as const
const stages = ['Dispatched', 'Resize starts', 'Save starts', 'Displayed']

function phase(job: Picture, time: number) {
  if (job.display <= time) return `Shown at ${job.display} s`
  if (job.save <= time) return 'Saving'
  if (job.ready <= time) return 'At storage'
  if (job.start <= time) return 'Resizing'
  return 'Waiting'
}

function Ticket({ job }: { job: Picture }) {
  return (
    <span className="lb-ticket" data-picked={job.click === 4}>
      <Photograph id={job.click} />
      <span>
        <b>
          {job.click || 'Sheet'} · {job.origin}
        </b>
        <small>Due {job.due} s</small>
      </span>
    </span>
  )
}

function Comparison({ chosen }: { chosen: Machine }) {
  const end = routes.A[4]!.display
  const width = (duration: number) => (100 * duration) / (end - 4) + '%'
  const x = (time: number) => width(time - 4)
  const due = routes.A[4]!.due
  return (
    <div className="exercise-result lb-compare">
      <strong>Preview 4 · due at {due} s</strong>
      {machines.map((machine) => {
        const job = routes[machine][4]!
        return (
          <div key={machine}>
            <div className="lb-between">
              <b>
                {machine}
                {chosen === machine && ' · your route'}
              </b>
              <span>
                {job.display} s · {Math.abs(job.display - due)} s{' '}
                {job.display <= due ? 'early' : 'late'}
              </span>
            </div>
            <div className="lb-path" aria-hidden="true">
              <span style={{ width: x(job.start) }} />
              <span style={{ left: x(job.start), width: width(job.save - job.start) }} />
              <span style={{ left: x(job.save), width: width(job.display - job.save) }} />
              <i style={{ left: x(due) }} />
            </div>
          </div>
        )
      })}
      <div className="lb-key">
        <span>Waiting</span>
        <span>Resizing</span>
        <span>Saving</span>
      </div>
      <span>
        B starts immediately. A needs {routes.A[4]!.start - 4} more seconds to finish the sheet and
        preview 2 before it can even start.
      </span>
    </div>
  )
}

export default function Exercise() {
  const [route, choose] = useState<Machine | null>(null)
  const [step, setStep] = useState(0)
  const jobs = routes[route ?? 'A']
  const fourth = jobs[4]!
  const times = [4, fourth.start, fourth.save, fourth.display]
  const time = times[step]!
  const inFlight = jobs.filter((job) => (route || job.click < 4) && job.display > time)
  const saving = inFlight.find((job) => job.save <= time)
  const done = step === 3

  return (
    <div className="lb">
      <div className="exercise-stage lb-route">
        <div className="lb-between">
          <div className="lb-sheet">
            <Photograph id={0} />
            <span>
              <b>Sheet · A · due 20 s</b>
              <br />
              {phase(jobs[0]!, time)}
            </span>
          </div>
          <strong className="lb-clock">{time} s</strong>
        </div>
        <div className="lb-photos">
          {jobs.slice(1).map((job) => {
            const pending = job.click === 4 && !route
            return (
              <div key={job.click} data-picked={job.click === 4} data-visible={time >= job.display}>
                <Photograph id={job.click} />
                <b>{job.click}</b>
                <strong>
                  {pending ? '?' : job.origin} · due {job.due} s
                </strong>
                <span>{pending ? 'New click' : phase(job, time)}</span>
              </div>
            )
          })}
        </div>
        <div className="lb-machines">
          {machines.map((machine) => {
            const local = inFlight.filter((job) => job.origin === machine && job.ready > time)
            const active = local.find((job) => job.start <= time)
            const waiting = local.filter((job) => job.start > time)
            return (
              <div key={machine} data-chosen={route === machine}>
                <strong>
                  {machine} · {machine === 'A' ? 3 : 1} s per preview
                </strong>
                <div className="lb-row">
                  <span>Resizing</span>
                  {active ? <Ticket job={active} /> : <b>Idle</b>}
                </div>
                <div className="lb-row">
                  <span>Waiting</span>
                  {waiting.length
                    ? waiting.map((job) => <Ticket key={job.click} job={job} />)
                    : '—'}
                </div>
              </div>
            )
          })}
        </div>
        <svg
          viewBox="0 0 400 22"
          preserveAspectRatio="none"
          className="lb-merge"
          aria-hidden="true"
        >
          <path
            d="M98 0v5q0 6 6 6h192q6 0 6-6V0M200 11v10m-5-5 5 5 5-5"
            fill="none"
            stroke="#7378a0"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="lb-store">
          <b>
            <Database /> Shared save · 1 s
          </b>
          {saving ? <Ticket job={saving} /> : 'Idle'}
        </div>
      </div>
      {!route ? (
        <>
          <strong>Who gets preview 4? No more clicks will arrive.</strong>
          <div className="exercise-controls">
            {machines.map((machine) => (
              <button key={machine} className="button small" onClick={() => choose(machine)}>
                Send to {machine}
                <ArrowRight />
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="lb-trace" role="status">
            <Photograph id={4} />
            <div>
              <strong>
                Preview 4 → {route} · due at {fourth.due} s
              </strong>
              <div>
                {stages.slice(1).map((label, i) => (
                  <span key={label} data-current={step === i + 1}>
                    {label} <b>{step > i ? times[i + 1] + ' s' : '—'}</b>
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="exercise-controls">
            {!done && (
              <button
                className="button small"
                onClick={() => {
                  setStep(step + 1)
                }}
              >
                {stages[step + 1]}
                <ArrowRight />
              </button>
            )}
            <button
              onClick={() => {
                choose(null)
                setStep(0)
              }}
            >
              <RotateCcw /> Back to click 4
            </button>
          </div>
          {done && (
            <div role="status">
              <Comparison chosen={route} />
            </div>
          )}
        </>
      )}
    </div>
  )
}
