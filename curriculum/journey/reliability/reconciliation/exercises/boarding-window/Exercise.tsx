import { useState } from 'react'
import './boarding.css'

function clock(minutes: number) {
  return minutes < 10 ? `08:${50 + minutes}` : `09:${String(minutes - 10).padStart(2, '0')}`
}

export default function Exercise() {
  const [delay, setDelay] = useState(5)
  const urgent = 40
  const byNine = delay * 3 + (10 - delay) * 5
  const waiting = Math.max(0, urgent - byNine)
  const finished = delay + Math.ceil((90 - delay * 3) / 5)
  const urgentDone = delay + Math.ceil((urgent - delay * 3) / 5)
  return (
    <>
      <p>After six arrivals a minute, three places remain for older work. Help adds two.</p>
      <label className="boarding-delay">
        <strong>Help starts at {clock(delay)}</strong>
        <input
          type="range"
          min="0"
          max="10"
          value={delay}
          aria-valuetext={
            delay
              ? `${delay} ${delay === 1 ? 'minute' : 'minutes'}, starting at ${clock(delay)}`
              : 'Immediately at 08:50'
          }
          onChange={(e) => setDelay(e.target.valueAsNumber)}
        />
        <span aria-hidden="true">
          <span>08:50</span>
          <span>09:00</span>
        </span>
      </label>
      <div className="boarding-strip">
        <strong>{Math.min(urgent, byNine)} of 40 urgent corrections in by 09:00</strong>
        <div className="boarding-minutes">
          {Array.from({ length: 10 }, (_, i) => {
            const done = 3 * i + 2 * Math.max(0, i - delay)
            const places = i < delay ? 3 : 5
            const due = Math.min(places, Math.max(0, urgent - done))
            return (
              <div
                key={i}
                role="img"
                aria-label={`Minute ending ${clock(i + 1)}. ${due} urgent, ${places - due} later.`}
              >
                <b>{done + places}</b>
                {Array.from({ length: 5 }, (_, slot) => (
                  <span
                    key={slot}
                    data-seat={slot >= places ? 'closed' : slot < due ? 'urgent' : 'later'}
                    aria-hidden="true"
                  />
                ))}
              </div>
            )
          })}
        </div>
        <div className="boarding-key">
          <span>
            <i data-seat="urgent" />
            {Math.min(urgent, byNine)} urgent
          </span>
          <span>
            <i data-seat="later" />
            {Math.max(0, byNine - urgent)} later
          </span>
        </div>
        <div>
          One column per minute from 08:50. The totals count all older corrections finished so far.
          Dashed seats need help.
        </div>
      </div>
      <div className="exercise-result" role="status" aria-atomic="true">
        <strong>
          {waiting
            ? `${waiting} urgent passengers still waiting at 09:00.`
            : `All 40 urgent corrections in by ${clock(urgentDone)}.`}
        </strong>{' '}
        {delay === 0
          ? 'All ten minutes have five places.'
          : delay === 10
            ? 'Only three places a minute until the deadline.'
            : `${delay} × 3 + ${10 - delay} × 5 = ${byNine} places by 09:00.`}{' '}
        {waiting > 0 && 'Arrange another way to board for those passengers. '}On this schedule all
        90 finish at {clock(finished)}.
      </div>
    </>
  )
}
