import { useState } from 'react'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { Header, Legend, Track } from '../Traces'
import { charts, originals, refresh, snapshot, type Purchase } from '../greenhouse'

const steps = ['Refresh', 'Pickup', 'First releases', 'Last save'] as const
const purchases = {
  Neither: 'Neither',
  Worker: 'Extra worker',
  Connection: 'Extra connection',
} as const

function explain(purchase: Purchase, early: boolean, step: number) {
  if (step === 0) return 'Watch the list at pickup. Can light claim both a worker and a connection?'
  if (step === 2) {
    if (purchase === 'Worker')
      return early
        ? 'Light is already saved with W3. In the original run W1 only just picked it up.'
        : 'W3 finally gets C1. In the original run W1 picks up light and gets C1 at the same instant.'
    return 'W1 picks up light and gets C1 immediately. The first four seconds went into waiting for a worker.'
  }
  if (purchase === 'Worker') {
    if (early)
      return step === 1
        ? 'W3 takes light. The summary has already freed C3, so the query starts now.'
        : 'All three charts save at 4 s. The extra worker can use C3 from the start, beating the deadline.'
    return step === 1
      ? 'The list is empty. W3 holds light, but the summary has C3. Light is waiting for a connection.'
      : 'W3 spent four seconds waiting for a connection. Light still starts its query at 4 s and saves at 8 s, three seconds late.'
  }
  const cause =
    purchase === 'Connection' ? 'C4 sits free. Both workers are busy.' : 'Both workers are busy.'
  return step === 1
    ? cause + ' Light stays on the list.'
    : 'Light waits four seconds for a worker and then gets a connection immediately. It saves at 8 s, three seconds late.'
}

export default function Exercise() {
  const [purchase, setPurchase] = useState<Purchase>('Worker')
  const [early, setEarly] = useState(false)
  const [focus, setFocus] = useState<(typeof originals)[number]>('L1')
  const [step, setStep] = useState(0)
  const now = [0, 0, 4, 8][step]!
  const runs = [
    { title: 'Original', run: refresh('Neither', early) },
    { title: purchases[purchase], run: refresh(purchase, early) },
  ]
  function advance() {
    setStep(step === 3 ? 0 : step + 1)
  }
  return (
    <div className="gh">
      <div>What would you buy? Follow a chart in both runs.</div>
      <div className="exercise-controls" role="group" aria-label="Purchase">
        {(['Worker', 'Connection', 'Neither'] as const).map((choice) => (
          <button
            key={choice}
            aria-pressed={purchase === choice}
            onClick={() => {
              setPurchase(choice)
              setStep(0)
            }}
          >
            {purchases[choice]}
          </button>
        ))}
      </div>
      <label className="gh-early">
        <input
          type="checkbox"
          checked={early}
          onChange={() => {
            setEarly(!early)
            setStep(0)
          }}
        />{' '}
        Finish the summary before refresh
      </label>
      <div className="exercise-stage gh-stage">
        <Header
          now={now}
          title={steps[step]!}
          detail={early ? 'Summary already saved' : 'Summary holds C3 until 4 s'}
        />
        <div className="gh-jobs" role="group" aria-label="Trace a chart by job ID">
          {originals.map((id) => (
            <button key={id} aria-pressed={focus === id} onClick={() => setFocus(id)}>
              {id} · {charts[id]}
            </button>
          ))}
        </div>
        <Legend due />
        {runs.map(({ title, run }) => (
          <Track key={title} run={run} now={now} title={title} focus={focus} before={step === 0} />
        ))}
      </div>
      <div className="exercise-controls">
        <button className="button small" onClick={advance}>
          {step === 3 ? (
            <>
              <RotateCcw />
              Replay
            </>
          ) : (
            <>
              {steps[step + 1]}
              <ArrowRight />
            </>
          )}
        </button>
        <button disabled={step === 0} onClick={() => setStep(step - 1)}>
          Back
        </button>
        <button
          onClick={() => {
            setStep(0)
            setPurchase('Worker')
            setEarly(false)
            setFocus('L1')
          }}
        >
          Reset
        </button>
      </div>
      <div role="status" className={step > 0 ? 'exercise-result' : ''}>
        {explain(purchase, early, step)}
      </div>
      <table className="gh-table">
        <caption>
          {charts[focus]} · {focus} at {now} s
        </caption>
        <thead>
          <tr>
            <th>Run</th>
            <th>Pickup</th>
            <th>Query</th>
            <th>Save</th>
            <th>
              Worker‑s
              <br />
              0–4 s
            </th>
          </tr>
        </thead>
        <tbody>
          {runs.map(({ title, run }) => {
            const job = run.jobs.find((j) => j.id === focus)!
            return (
              <tr key={title}>
                <th scope="row">{title === 'Original' ? title : purchase}</th>
                {[job.pickup, job.start, job.save].map((time, i) => (
                  <td key={i}>{step > 0 && time <= now ? time + ' s' : '—'}</td>
                ))}
                <td>{snapshot(run, now).occupied}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <small>
        Worker-seconds count all chart workers held so far within 0–4 s, including connection waits.
        A dash means the event hasn’t happened yet.
      </small>
    </div>
  )
}
