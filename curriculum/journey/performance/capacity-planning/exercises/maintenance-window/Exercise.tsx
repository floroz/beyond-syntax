import { useState } from 'react'
import { Calendar } from '../Calendar.tsx'
import { booking, evening, format, maintenance, ordinary, rates } from '../forecast.ts'
import '../capacity.css'

function Night({
  event,
  moved,
  checked,
  wide,
}: {
  event: boolean
  moved: boolean
  checked: boolean
  wide: boolean
}) {
  const { limit } = evening(8, event, moved)
  return (
    <div className="cp-night">
      <strong>{event ? 'Live Q&A' : 'Next evening'}</strong>
      <div>{event ? 'Day 90 · +20%' : 'Day 91 · usual mix'}</div>
      {!wide && (
        <div className="cp-columns" aria-hidden="true">
          {rates.map((rate) => (
            <div
              key={rate}
              className={`cp-rate-${rate}`}
              style={{ height: `${(100 * evening(rate, event, moved).demand) / ordinary}%` }}
            >
              <span>{rate}%</span>
            </div>
          ))}
          <div className="cp-ceiling" style={{ bottom: `${(100 * limit) / ordinary}%` }} />
        </div>
      )}
      <div className="cp-test">
        {limit === maintenance ? 'Maintenance' : 'Ordinary'}
        <br />
        <strong>{format(limit)} limit</strong>
      </div>
      {rates.map((rate) => {
        const { demand, margin } = evening(rate, event, moved)
        return (
          <div key={rate} className="cp-night-peak">
            <div className="cp-row">
              <b className={`cp-rate-${rate}`}>{rate}%</b>
              <span>{format(demand)}</span>
            </div>
            {checked && (
              <span className={margin < 0 ? 'cp-over' : 'cp-under'}>
                {format(Math.abs(margin))} {margin < 0 ? 'over' : 'spare'}
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default function MaintenanceWindow({ onOutcome }: { onOutcome: () => void }) {
  const [move, setMove] = useState(false)
  const [checked, setChecked] = useState<boolean | null>(null)
  const [wide, setWide] = useState(false)
  return (
    <div className="cp-lab">
      <div>
        Month three · Can the Q&A go ahead? The maintenance team hasn’t confirmed its completion
        deadline.
      </div>
      <div className="exercise-stage">
        {wide && <Calendar view="limit" />}
        <div className="cp-row">
          <strong>{wide ? 'Two evenings' : 'Peak · ops/s'}</strong>
          <span>{wide ? 'ops/s' : '0 – 12,000'}</span>
        </div>
        <div className="cp-nights">
          {[true, false].map((event) => (
            <Night
              key={String(event)}
              event={event}
              moved={checked ?? false}
              checked={checked !== null}
              wide={wide}
            />
          ))}
        </div>
        {!wide && (
          <div className="cp-note">
            The dashed line marks each evening’s tested limit. The bars show 8% and 12% monthly
            growth.
          </div>
        )}
      </div>
      <div className="exercise-controls" role="group" aria-label="Schedule maintenance">
        {['Keep overlap', 'Move one night'].map((label, i) => (
          <button
            key={label}
            aria-pressed={move === Boolean(i)}
            onClick={() => {
              setMove(Boolean(i))
              setWide(false)
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="exercise-controls">
        {checked !== move ? (
          <button
            className="button small"
            onClick={() => {
              setChecked(move)
              onOutcome()
            }}
          >
            Check both evenings
          </button>
        ) : (
          <button className="button small" onClick={() => setWide(!wide)}>
            {wide ? 'Zoom in to the event' : 'Zoom out to six months'}
          </button>
        )}
        <button
          onClick={() => {
            setChecked(null)
            setWide(false)
            setMove(false)
          }}
        >
          Reset
        </button>
      </div>
      <div role="status">
        {checked !== move && (
          <div className="cp-note">Check both evenings to apply the schedule.</div>
        )}
        {checked === move && (
          <div className="exercise-result cp-summary">
            <div>
              {checked
                ? 'The event fits the 12,000 test and both next-day peaks fit 9,600. Confirm the maintenance deadline before promising the date.'
                : 'Both event peaks exceed 9,600. A four-month expansion can’t be ready by month three. If maintenance must stay, stagger invitations.'}
            </div>
            {wide && (
              <div>
                Future maintenance can still overlap the rush. Demand reaches 9,600 in month{' '}
                {format(booking(8, 0).first, 2)} at 8% and month {format(booking(12, 0).first, 2)}{' '}
                at 12%. The expansion dates stay put.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
