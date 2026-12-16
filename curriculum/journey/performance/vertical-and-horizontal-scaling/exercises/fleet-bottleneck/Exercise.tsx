import { useState } from 'react'
import { Database, DatabaseBackup, Server } from 'lucide-react'
import { capacity, second, purchase, type Fleet, type Quote } from './model'
import { Van } from '../Van'
import '../scaling.css'

const fleets = ['A', 'B'] as const
const steps = [
  'Send 100 per fleet',
  'Check signatures',
  'Save on writer',
  'Copy to standby',
  'Reply to vans',
]
const descriptions = [
  'Mark a queue in each fleet to follow one second of traffic.',
  'Vans send trips 1–100. Every van keeps its reading until it gets a reply.',
  'A checks all 100. In B, trips 61–100 still need a signature check.',
  'Both writers save trips 1–60. A has another 40 checked trips waiting for the writer. No van can erase a reading yet.',
  'Trips 1–60 are now safe on both copies. Only these trips can be acknowledged.',
  'Both fleets send 60 replies. The vans erase trips 1–60. The 40 remaining on the vans and the 40 waiting in each service are the same trips.',
]
const number = (n: number) => n.toLocaleString('en-US')
function Report({
  fleet,
  step,
  guess,
  mark,
}: {
  fleet: Fleet
  step: number
  guess?: Quote
  mark: (guess: Quote) => void
}) {
  const row = second({ applications: 0, writer: 0 }, capacity(fleet))
  const stations = [
    { label: 'Vans', icon: <Van />, count: step === 5 ? 40 : 100, report: 100 },
    { label: 'Checked', icon: <Server />, count: row.checked, report: row.checked },
    { label: 'Writer', icon: <Database />, count: row.replies, report: null },
    { label: 'Standby', icon: <DatabaseBackup />, count: row.replies, report: null },
  ]
  return (
    <div className="sl-group sl-light">
      <div className="sl-tail">
        <strong>Fleet {fleet}</strong>
        <span className="sl-caption">
          {step === 0 ? '60 replies/s' : step === 5 ? '60 replies' : '0 replies'}
        </span>
      </div>
      <div className="sl-flow">
        {stations.map(({ label, icon, count, report }, i) => {
          const lit = step > i
          const shown = step === 0 ? report : lit ? count : null
          return (
            <div className="sl-station" key={label} data-lit={lit}>
              <span aria-hidden="true">{icon}</span>
              <span>
                {i === 0 ? (step ? 'Retained' : 'Sent/s') : !step && i === 1 ? 'Checks/s' : label}
              </span>
              <b>{shown === null ? '—' : shown}</b>
              {step > 0 && (
                <div className="sl-tags" aria-hidden="true">
                  {Array.from({ length: (shown ?? 0) / 20 }, (_, i) => i).map((index) => (
                    <i key={index} data-wait={i === 0 && step === 5} />
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
      {!step ? (
        <div
          className="exercise-controls sl-mark"
          role="group"
          aria-label={'Predicted queue in fleet ' + fleet}
        >
          <button aria-pressed={guess === 'machines'} onClick={() => mark('machines')}>
            Before checks
          </button>
          <button aria-pressed={guess === 'writer'} onClick={() => mark('writer')}>
            Before writer
          </button>
        </div>
      ) : (
        <div className="sl-record">
          <span>Marked before {guess === 'writer' ? 'writer' : 'checks'}</span>
          <strong className="sl-wait">
            {step === 1
              ? '1–100 at checks'
              : fleet === 'B'
                ? '61–100 before checks'
                : step === 2
                  ? '1–100 at writer'
                  : '61–100 before writer'}
          </strong>
          <span>On vans · {step === 5 ? '61–100' : '1–100'}</span>
        </div>
      )}
    </div>
  )
}

function Comparison({ fleet, backlog }: { fleet: Fleet; backlog: boolean }) {
  const [quote, setQuote] = useState<Quote>()
  const limits = capacity(fleet)
  const run = quote && purchase(fleet, quote, backlog)
  return (
    <div className="sl-group sl-post">
      <div>
        <strong>Fleet {fleet}</strong> · Two machines at {limits.checks / 2}/s each · Writer at{' '}
        {limits.writes}/s
      </div>
      <div className="exercise-controls" role="group" aria-label={'Quote for fleet ' + fleet}>
        <button aria-pressed={quote === 'writer'} onClick={() => setQuote('writer')}>
          Bigger writer
        </button>
        <button aria-pressed={quote === 'machines'} onClick={() => setQuote('machines')}>
          Four machines
        </button>
      </div>
      {run && (
        <div className="sl-group" role="status">
          <div>
            Checks {run.limits.checks}/s · Writes {run.limits.writes}/s ·{' '}
            <strong>Maximum {run.limits.max}/s</strong>
          </div>
          <div className="sl-caption">Waiting before {fleet === 'A' ? 'writer' : 'checks'}</div>
          {[run.start, ...run.minutes].map((row, i) => {
            const waiting = row.applications + row.writer
            return (
              <div className="sl-queue" key={i}>
                <span>{['Start', '1 min', '2 min'][i]}</span>
                <span className="sl-track">
                  <i style={{ width: waiting / 72 + '%' }} />
                </span>
                <b>{number(waiting)}</b>
              </div>
            )
          })}
          <div className="exercise-result">
            Actual replies · <strong>{run.minutes[0]!.replies / 60}/s</strong> in each minute.{' '}
            {run.limits.max === 60
              ? 'The ' +
                (fleet === 'A' ? 'writer' : 'checking stage') +
                ' still limits the fleet. Another 40 trips join the queue every second.'
              : backlog
                ? 'After handling 100 new trips each second, 20 spare slots clear the old queue in two minutes.'
                : 'Only 100 trips arrive each second. The other 20 slots go unused.'}
          </div>
          <details>
            <summary>Minute totals and both queues</summary>
            <table className="sl-table">
              <thead>
                <tr>
                  <th>Fleet {fleet}</th>
                  <th>Minute 1</th>
                  <th>Minute 2</th>
                </tr>
              </thead>
              <tbody>
                {(
                  [
                    ['Received', 'arrivals'],
                    ['Checked', 'checked'],
                    ['Replied', 'replies'],
                    ['Left before checks', 'applications'],
                    ['Left before writer', 'writer'],
                  ] as const
                ).map(([label, key]) => (
                  <tr key={key}>
                    <th scope="row">{label}</th>
                    {run.minutes.map((row) => (
                      <td key={row.minute}>{number(row[key])}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </div>
      )}
    </div>
  )
}
export default function Exercise({ onOutcome }: { onOutcome: () => void }) {
  const [guesses, setGuesses] = useState<Partial<Record<Fleet, Quote>>>({})
  const [step, setStep] = useState(0)
  const [backlog, setBacklog] = useState(false)
  return (
    <div className="scaling-lab">
      <div className="sl-tail">
        <strong>{step ? 'One second of traffic' : 'Where will 40 trips wait?'}</strong>
        <span className="sl-note">{step ? 'One block = 20 trips' : 'Capacities hidden'}</span>
      </div>
      <div className="exercise-stage sl-pair">
        {fleets.map((fleet) => (
          <Report
            key={fleet}
            fleet={fleet}
            step={step}
            guess={guesses[fleet]}
            mark={(guess) => setGuesses({ ...guesses, [fleet]: guess })}
          />
        ))}
      </div>
      <div className="exercise-result" role="status">
        {descriptions[step]}
      </div>
      <div className="exercise-controls">
        {step < 5 && (
          <button
            className="button small"
            disabled={!guesses.A || !guesses.B}
            onClick={() => {
              setStep(step + 1)
              if (step === 4) onOutcome()
            }}
          >
            {steps[step]}
          </button>
        )}
        {step > 0 && <button onClick={() => setStep(step - 1)}>Back one step</button>}
        <button
          onClick={() => {
            setStep(0)
            setGuesses({})
            setBacklog(false)
          }}
        >
          Reset
        </button>
      </div>
      {step === 5 && (
        <>
          <strong>Choose a quote for each fleet</strong>
          <span>
            Separate tests reveal the limits below. A fresh run starts from the same queues every
            time you switch quotes.
          </span>
          <div className="exercise-controls" aria-label="Starting queues" role="group">
            <button aria-pressed={!backlog} onClick={() => setBacklog(false)}>
              Start empty
            </button>
            <button aria-pressed={backlog} onClick={() => setBacklog(true)}>
              Run old fleet for 1 min
            </button>
          </div>
          {fleets.map((fleet) => (
            <Comparison key={fleet} fleet={fleet} backlog={backlog} />
          ))}
        </>
      )}
    </div>
  )
}
