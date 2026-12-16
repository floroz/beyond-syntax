import { useState } from 'react'
import { format, maintenance, projectMonths, savings, type Proposal } from '../forecast.ts'
import '../capacity.css'

const proposals = ['lookup', 'scan'] as const
const titles = { lookup: 'Remove lookup', scan: 'Trim scan' }
const scale = (value: number) => `${(100 * (value - 6000)) / 5000}%`

export default function GrowthSavings({ onOutcome }: { onOutcome: () => void }) {
  const [proposal, setProposal] = useState<Proposal | null>(null)
  const [month, setMonth] = useState(0)
  const finished = month === projectMonths
  return (
    <div className="cp-lab">
      <div>
        Expansion starts today. Growth holds at 12% a month, with no event. Which saving would you
        count on during the retry?
      </div>
      <div className="exercise-controls" role="group" aria-label="Which change should we follow?">
        {proposals.map((id) => (
          <button
            key={id}
            aria-pressed={proposal === id}
            onClick={() => {
              setProposal(id)
              setMonth(0)
            }}
          >
            {titles[id]}
          </button>
        ))}
      </div>
      <div className="exercise-stage">
        <div className="cp-months" aria-hidden="true">
          {['Today', 'Build', 'Build', 'Rehearse', 'Retry'].map((name, i) => (
            <div key={i} data-current={i === month}>
              <b>{i}</b>
              {name}
            </div>
          ))}
        </div>
        <div className="cp-row">
          <strong>Month {month} · ops/s</strong>
          <span>Original {format(savings(month, 'scan').original, 2)}</span>
        </div>
        <div className="cp-ruler" aria-hidden="true">
          <span>6,000</span>
          <span style={{ left: scale(maintenance) }}>9,600</span>
          <span>11,000</span>
        </div>
        {proposals.map((id) => {
          const { removed, revised, original, margin } = savings(month, id)
          return (
            <div key={id} className="cp-saving" data-follow={proposal === id}>
              <div className="cp-bar" aria-hidden="true">
                <div style={{ width: scale(revised) }} />
                <div style={{ width: `${(100 * (original - revised)) / 5000}%` }} />
                <span style={{ left: scale(maintenance) }} />
              </div>
              <div className="cp-row">
                <strong>
                  {id === 'lookup' ? 'Lookup' : 'Scan'} · {format(revised, 2)}
                </strong>
                <span>{format(removed, 2)} saved</span>
              </div>
              {finished && (
                <strong className={margin < 0 ? 'cp-over' : 'cp-under'}>
                  {format(Math.abs(margin), 2)} ops/s {margin < 0 ? 'over' : 'below'} 9,600
                </strong>
              )}
            </div>
          )
        })}
        <div className="cp-note">
          Stripes show the work removed. The vertical line marks the maintenance limit.
        </div>
      </div>
      <div className="exercise-controls">
        <button
          className="button small"
          disabled={!proposal || finished}
          onClick={() => {
            setMonth(month + 1)
            if (month + 1 === projectMonths) onOutcome()
          }}
        >
          Next month →
        </button>
        <button onClick={() => setMonth(0)} disabled={month === 0}>
          Back to today
        </button>
      </div>
      <div role="status">
        {proposal && month > 0 && (
          <div className="exercise-result cp-summary">
            <div>
              Month {month} ·{' '}
              {proposal === 'lookup'
                ? 'Each extra page view avoids another lookup. Grow the smaller starting peak.'
                : 'The scan saves the same work every evening. Grow the original peak first.'}
            </div>
            <strong>
              {proposal === 'lookup' ? '(6,400 − 300)' : '6,400'} × 1.12<sup>{month}</sup>
              {proposal === 'scan' ? ' − 300' : ''} ≈ {format(savings(month, proposal).revised, 2)}{' '}
              ops/s
            </strong>
            {finished && (
              <div>
                Only the lookup fits, with less than two operations per second to spare. Which test
                would you repeat before relying on that margin?
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
