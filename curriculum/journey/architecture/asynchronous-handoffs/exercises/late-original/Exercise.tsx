import { Button } from '#ui/Button'
import { useState } from 'react'
import { expiresAt, forgetAt, receiveOriginal, retryAt } from './model'
import './original.css'

const position = (hour: number) => `${(100 * hour) / 36}%`

function Envelope({ confirmation }: { confirmation: string }) {
  return (
    <svg viewBox="0 0 84 60" aria-hidden="true">
      <path d="M5 10h68v44H5Z" fill="#ffdd83" />
      <path d="m6 53 33-27 33 27" fill="#ffe59e" />
      <path d="m5 10 34 27 34-27Z" fill="#fff1c1" />
      <g transform="rotate(-8,62,18)">
        <rect x="41" y="6" width="38" height="22" rx="3" fill="#fffefa" />
        <text x="60" y="22">
          {confirmation}
        </text>
      </g>
    </svg>
  )
}

function Arrival() {
  const [hour, setHour] = useState(31)
  const [expiry, setExpiry] = useState(false)
  const result = receiveOriginal(hour, expiry)
  return (
    <div className="lo-experiment">
      <div className="lo-controls">
        <label htmlFor="lo-hour">
          Original arrives at <strong>hour {hour}</strong>
        </label>
        <Button aria-pressed={expiry} onClick={() => setExpiry(!expiry)}>
          Enforce expiry at 24 h<span>{expiry ? 'On' : 'Off'}</span>
        </Button>
      </div>
      <div className="lo-clock">
        <div className="lo-axis">
          <input
            id="lo-hour"
            type="range"
            min={7}
            max={36}
            value={hour}
            aria-valuetext={`Hour ${hour} after the first attempt`}
            onChange={(event) => setHour(event.target.valueAsNumber)}
          />
          <div className="lo-ticks" aria-hidden="true">
            {[0, 6, 12, 18, 24, 30, 36].map((tick) => (
              <span key={tick} style={{ left: position(tick) }}>
                {tick}
              </span>
            ))}
          </div>
          <div
            className="lo-memory"
            style={{ left: position(retryAt), width: position(forgetAt - retryAt) }}
          >
            M7 in memory
          </div>
          <div
            className="lo-window"
            data-active={expiry}
            style={{ width: expiry ? position(expiresAt) : '100%' }}
          >
            {expiry ? 'Before expiry' : 'No expiry'}
          </div>
          <div className="lo-needle" aria-hidden="true" style={{ left: position(hour) }} />
        </div>
        <div className="lo-key">First attempt at 0 h · Retry accepted at 6 h</div>
      </div>
      <div className="lo-verdict" role="status" aria-atomic="true">
        <div className="lo-log">
          <div>
            <time>6 h</time> Retry <strong>Accepts #81</strong>
          </div>
          <div>
            <time>{hour} h</time> Original <strong key={result.decision}>{result.decision}</strong>
          </div>
        </div>
        <div className="lo-mail">
          <div>
            <Envelope confirmation="#81" />
            {result.copies === 2 && <Envelope confirmation="#82" />}
          </div>
          <strong>{result.copies === 2 ? '2 copies accepted' : '1 copy accepted'}</strong>
        </div>
        <div className="lo-why">{result.reason}</div>
      </div>
    </div>
  )
}

export default function Exercise() {
  const [open, setOpen] = useState(false)
  return (
    <div className="lo-detail">
      <Button
        variant="primary"
        aria-expanded={open}
        aria-controls="lo-example"
        onClick={() => setOpen(!open)}
      >
        {open ? 'Hide retry example' : 'Explore a 24-hour retry window'}
      </Button>
      <div id="lo-example" hidden={!open}>
        <p>
          Suppose the provider accepts a retry of mail M7 at hour 6, while the original is still on
          its way. It remembers that acceptance for 24 hours, until hour 30. During that time an
          identical request gets the same confirmation, #81. Overlapping requests have to wait for
          the first answer.
        </p>
        <p>
          The provider could accept the original again at hour 30. Give our fictional provider an
          extra rule. Every copy carries the same expiry, 24 hours after the saved first attempt at
          hour 0. The provider checks it at acceptance and rejects any copy at or past hour 24.
          Assume the clocks agree.
        </p>
        <p>Move the original’s arrival across hours 24 and 30, then switch on the expiry check.</p>
        <Arrival />
        <p>
          The shared deadline keeps every eligible copy inside the provider’s memory window once it
          accepts one. Never extend the deadline on a retry. If it passes without a confirmed
          answer, hand the case to someone who can check.
        </p>
      </div>
    </div>
  )
}
