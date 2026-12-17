import { Button } from '#ui/Button'
import { useState } from 'react'
import { Dial } from '../../../release'
import './deadline.css'

// The three tracks start at 07:51:30 and end at 07:54:30.
const clock = (s: number) =>
  '07:' + (51 + Math.floor((30 + s) / 60)) + ':' + String((30 + s) % 60).padStart(2, '0')
const scale = (s: number) => (s / 180) * 100 + '%'

function Track({
  name,
  start,
  check,
  returning,
}: {
  name: string
  start: number
  check: number
  returning: boolean
}) {
  const opening = returning ? 70 : 15
  const finish = start + check + (returning ? 20 : 0) + opening
  const spare = 150 - finish
  return (
    <div className="breakfast-track">
      <div>
        <strong>{name}</strong>
        <span>
          {clock(finish)} ·{' '}
          <b data-late={spare < 0}>
            {spare === 0 ? 'on time' : spare > 0 ? spare + ' s spare' : -spare + ' s late'}
          </b>
        </span>
      </div>
      <div className="breakfast-line" aria-hidden="true">
        <span className="breakfast-wait" style={{ width: scale(start) }} />
        <span className="breakfast-check" style={{ width: scale(check) }} />
        {returning && <span className="breakfast-decision" style={{ width: scale(20) }} />}
        <span className="breakfast-open" style={{ width: scale(opening) }} />
        <i />
        <svg viewBox="0 0 42 36" className="rel-ink" style={{ left: scale(finish) }}>
          <path d="M28 11h6q10 2 4 11-2 3-10 2" strokeWidth="3" fill="none" />
          <path d="M4 10h27q0 20-13 20T4 10Z" fill="#fffefa" />
          <ellipse cx="17.5" cy="10" rx="13.5" ry="3.5" fill="#af6c3e" />
          <path d="M3 31h30l-5 3H8ZM13 5l1-3m6 3 2-3" fill="#a2a7f0" />
        </svg>
      </div>
      <div className="breakfast-math">
        {check > 0 && check + ' s test + '}
        {returning && '20 s decision + '}
        {opening} s open
      </div>
    </div>
  )
}

export default function Exercise() {
  const [start, setStart] = useState(20)
  const [check, setCheck] = useState(45)
  const margin = 150 - start - check - 90
  return (
    <div className="rel-lab">
      <div className="exercise-controls" role="group" aria-label="Private redemption test">
        {[45, 35].map((n) => (
          <Button variant="outline" key={n} aria-pressed={check === n} onClick={() => setCheck(n)}>
            {n}-second test
          </Button>
        ))}
      </div>
      <Dial label="Test or abandon at" value={start} max={45} format={clock} onChange={setStart} />
      <div className="breakfast-clock">
        <div className="breakfast-key">
          <span className="breakfast-check">Test</span>
          <span className="breakfast-decision">Decide to return</span>
          <span className="breakfast-open">Open</span>
        </div>
        <div className="breakfast-axis">
          07:51:30 <strong>07:54 due</strong>
        </div>
        <Track name="Pass · new" start={start} check={check} returning={false} />
        <Track name="Fail · old" start={start} check={check} returning />
        <Track name="Abandon · old" start={start} check={0} returning />
      </div>
      <div className="exercise-result" role="status" aria-atomic="true">
        <strong>Start by {clock(60 - check)} to cover a failure.</strong>{' '}
        {margin < 0
          ? 'Starting at ' +
            clock(start) +
            ' leaves customers waiting ' +
            -margin +
            (margin === -1 ? ' second' : ' seconds') +
            ' past the promise if the test fails. Abandoning now still fits.'
          : margin === 0
            ? 'A failure gets customers spending again exactly at 07:54. Any extra delay breaks the promise.'
            : 'Even on failure you have ' +
              margin +
              (margin === 1 ? ' second' : ' seconds') +
              ' left. Proceed only if that covers the uncertainty in reopening.'}
      </div>
    </div>
  )
}
