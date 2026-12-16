import { useState } from 'react'
import { Calendar } from '../Calendar.tsx'
import { booking, daysPerMonth, format, maintenance, ordinary, rates } from '../forecast.ts'
import '../capacity.css'

const steps = ['plan', 'end', 'limit', 'latest'] as const
const labels = ['Book the work', 'Last evening', 'First limit', 'Latest start']

export default function ExpansionStart({ onOutcome }: { onOutcome: () => void }) {
  const [start, setStart] = useState<number | null>(null)
  const [limit, setLimit] = useState<number | null>(null)
  const [step, setStep] = useState(0)
  const view = steps[step] ?? 'plan'
  return (
    <div className="cp-lab">
      <div className="exercise-controls" role="group" aria-label="Book four months">
        <strong>Start work</strong>
        {['Today', 'Next month'].map((name, i) => (
          <button
            key={name}
            aria-pressed={start === i}
            onClick={() => {
              setStart(i)
              setStep(0)
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="exercise-stage">
        <Calendar start={start} view={view} />
        <div className="cp-note">
          Today · 6,400 ops/s. Allow two months to build, one to rehearse and one to retry.
        </div>
      </div>
      <div>
        Maintenance can overlap the rush. Which tested rate should the old system stay under?
      </div>
      <div
        className="exercise-controls"
        role="group"
        aria-label="Tested rate in operations per second"
      >
        {[maintenance, ordinary].map((value) => (
          <button
            key={value}
            aria-pressed={value === limit}
            onClick={() => {
              setLimit(value)
              setStep(0)
            }}
          >
            {format(value)} ops/s
          </button>
        ))}
      </div>
      <div className="exercise-controls">
        {step < 3 && (
          <button
            className="button small"
            disabled={start === null || limit === null}
            onClick={() => {
              setStep(step + 1)
              if (step === 0) onOutcome()
            }}
          >
            {labels[step + 1]} →
          </button>
        )}
        {step > 0 && <button onClick={() => setStep(step - 1)}>Back</button>}
        <button
          onClick={() => {
            setStart(null)
            setLimit(null)
            setStep(0)
          }}
        >
          Reset
        </button>
      </div>
      <div role="status">
        {start !== null && step > 0 && (
          <div className="exercise-result cp-summary">
            <strong>
              {labels[step]}
              {view === 'end' && ` on the old system · month ${start + 4}`}
            </strong>
            {view === 'end' && (
              <div>
                {limit === ordinary ? 'The 12,000 test leaves out maintenance. ' : ''}With
                maintenance during the rush, the last passing test is 9,600 ops/s.
              </div>
            )}
            {rates.map((rate) => {
              const { demand, first, latest, margin } = booking(rate, start)
              return (
                <div key={rate} className="cp-reading">
                  <strong className={`cp-rate-${rate}`}>{rate}%</strong>
                  <span>
                    {format(demand)} ops/s at handover · {format(Math.abs(demand - maintenance))}{' '}
                    {demand <= maintenance ? 'under' : 'over'} the limit.
                    {view !== 'end' && <> Demand reaches 9,600 in month {format(first, 2)}.</>}
                    {view === 'latest' && (
                      <>
                        {' '}
                        <b>
                          {latest < 0
                            ? `The latest start was about ${Math.round(-latest * daysPerMonth)} days ago`
                            : `Start by month ${format(latest, 2)}`}
                          .
                        </b>{' '}
                        This booking leaves {format(Math.abs(margin), 2)} months (about{' '}
                        {Math.round(Math.abs(margin) * daysPerMonth)} days){' '}
                        {margin < 0 ? 'beyond the tested rate' : 'to spare'}.
                      </>
                    )}
                  </span>
                </div>
              )
            })}
            {view === 'limit' && (
              <div>
                Both peaks reach the maintenance limit before the restore deadline in month six.
                Count four months back from each crossing.
              </div>
            )}
            {view === 'latest' && (
              <div>
                If 12% growth is plausible, start now and arrange temporary relief before month
                3.58. The tests can’t tell you the exact evening replies will start to slip.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
