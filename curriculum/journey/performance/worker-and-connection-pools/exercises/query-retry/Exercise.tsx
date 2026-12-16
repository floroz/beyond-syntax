import { useState } from 'react'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { Header, Legend, Track } from '../Traces'
import { panel, snapshot } from '../greenhouse'

const follow = panel(false)
const fresh = panel(true)

export default function Exercise() {
  const [retry, setRetry] = useState(false)
  const [step, setStep] = useState(0)
  const { job, run } = retry ? fresh : follow
  const result = step === 2
  const now = result ? job.save : step === 1 ? follow.job.save : 1
  const { queue } = snapshot(run, now)

  function advance() {
    setStep(result ? 0 : step + 1)
  }

  return (
    <div className="gh">
      <div>The panel timed out at 1 s. Which temperature job should it follow?</div>
      <div className="exercise-controls" role="group" aria-label="Temperature panel">
        {[false, true].map((freshJob) => (
          <button
            key={String(freshJob)}
            aria-pressed={retry === freshJob}
            onClick={() => {
              setRetry(freshJob)
              setStep(0)
            }}
          >
            {freshJob ? 'Queue a new T2' : 'Follow T1'}
          </button>
        ))}
      </div>
      <div className="exercise-stage gh-stage">
        <Header
          now={now}
          title={
            result
              ? job.id + ' · Chart displayed'
              : step === 0
                ? 'T1 · Panel timed out'
                : 'T1 · Original saved'
          }
          detail={'Panel follows ' + job.id + ' · List ' + (queue.join(' → ') || 'empty')}
        />
        <Legend />
        <Track run={run} now={now} focus={job.id} />
      </div>
      <div className="exercise-controls">
        <button className="button small" onClick={advance}>
          {result ? (
            <>
              <RotateCcw />
              Replay
            </>
          ) : (
            <>
              {step === 0 ? 'First releases' : 'Panel result'}
              <ArrowRight />
            </>
          )}
        </button>
        <button
          onClick={() => {
            setStep(0)
            setRetry(false)
          }}
        >
          Reset
        </button>
      </div>
      <div role="status">
        {step === 0 ? (
          <>
            T1 still holds W1 and C1 for three more seconds.{' '}
            {retry ? 'T2 joins behind light.' : 'Looking up T1 adds no work.'}
          </>
        ) : (
          <div className="exercise-result">
            {result ? (
              <>
                <strong>
                  {job.id} appears at {job.save} s.
                </strong>{' '}
                {retry
                  ? 'T1 was ready four seconds earlier. The extra query held C2 for another four seconds.'
                  : 'The panel waited three seconds from the timeout. No second query needed.'}
              </>
            ) : (
              <>
                <strong>4 s · W1 picks up light.</strong>{' '}
                {retry
                  ? 'W2 takes T2. The panel keeps waiting even though T1 is saved.'
                  : 'W2 is free. The panel can read T1 immediately.'}
              </>
            )}
          </div>
        )}
      </div>
      {result && (
        <table className="gh-table">
          <caption>Both paths from the 1 s timeout</caption>
          <thead>
            <tr>
              <th>Job</th>
              <th>Saved</th>
              <th>Panel wait</th>
              <th>Extra connection time</th>
            </tr>
          </thead>
          <tbody>
            {[follow, fresh].map((path) => (
              <tr key={path.job.id} data-focus={job.id === path.job.id}>
                <th scope="row">{path.job.id}</th>
                <td>{path.job.save} s</td>
                <td>{path.job.save - 1} s</td>
                <td>+{path.extra} s</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
