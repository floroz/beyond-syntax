import { Sequence } from '../../../Sequence'
import { GiftCard } from '../../GiftCard'
import { checkout, type Version } from '../../checkout'
import './trace.css'

const frames = [
  {
    label: 'One click',
    text: 'In each run the supplier has already issued A41. The reply says “oops” where checkout needs a code.',
  },
  {
    label: 'One exception',
    text: 'Both errors match JSONDecodeError. Only the one in 2.27.0 also matches RequestException.',
  },
  {
    label: 'First check',
    text: 'The Requests handler misses in 2.26.0. In 2.27.0 it catches the exception, so Python skips the JSON handler.',
  },
  {
    label: 'Recovery',
    text: 'The JSON handler saves the reply in 2.26.0. In 2.27.0 the shop’s Requests handler sends another purchase.',
  },
  {
    label: 'Supplier’s bill',
    text: 'The older checkout holds one £25 sale for review. The newer one shows B72, but the shop pays £50 for A41 and B72.',
  },
]

function Reply() {
  return (
    <svg viewBox="0 0 112 72" aria-label="Reply body oops" role="img" className="lc-reply">
      <g stroke="#272953" strokeWidth="1.8" strokeLinejoin="round">
        <path d="M12 32 56 4l44 28v36H12Z" fill="#969bf4" />
        <path d="M22 51V5h68v46" fill="#fffefa" />
        <path d="M12 32 56 53l44-21v36H12Z" fill="#c6caff" />
        <path d="m12 68 44-21 44 21Z" fill="#e1e3ff" />
      </g>
      <text x="56" y="30" textAnchor="middle" fill="#80310e" fontFamily="var(--mono)" fontSize="19">
        oops
      </text>
    </svg>
  )
}

function Run({ version, step }: { version: Version; step: number }) {
  const result = checkout({
    version,
    failure: 'oops',
    first: 'Requests',
    recovery: 'saved',
    guaranteed: false,
  })
  const retry = Boolean(result.repeat)
  const settled = step === 4
  const checking = step >= 2
  const second = !retry && step >= 3

  return (
    <div className="lc-run">
      <strong>Requests {version}</strong>
      <div className="lc-packet">
        {step === 0 ? (
          <Reply />
        ) : (
          <div className="lc-error">
            <span>One exception</span>
            <span>JSONDecodeError</span>
            {result.matches.Requests && <span>RequestException</span>}
          </div>
        )}
      </div>
      <div className="lc-checks">
        {checking && (
          <span
            key={second ? 2 : 1}
            aria-hidden="true"
            className="lc-cursor"
            data-second={second}
          />
        )}
        {result.handlers.map((name, i) => {
          const checked = i === 0 ? checking : second
          const caught = checked && name === result.caught
          const verdict = checked
            ? caught
              ? 'Caught'
              : 'No match'
            : checking && retry
              ? 'Skipped'
              : 'Waiting'
          return (
            <div key={name} data-caught={caught}>
              <span>
                {i + 1} · {name}
              </span>
              <span>{verdict}</span>
            </div>
          )
        })}
      </div>
      <div className="lc-action">
        {step === 0
          ? 'Decoding reply'
          : step < 3
            ? 'Checking handlers'
            : retry
              ? 'Retry purchase'
              : 'Save reply'}
      </div>
      <div className="lc-bill">
        <div className="lc-gifts">
          {result.issued.slice(0, settled ? 2 : 1).map(({ code }) => (
            <GiftCard key={code} code={code} />
          ))}
        </div>
        Supplier bill <strong>£{settled ? result.total : 25}</strong>
      </div>
      <div className="lc-display">
        Checkout <strong>{settled && result.shown ? result.shown : 'No code'}</strong>
      </div>
    </div>
  )
}

export default function Illustration() {
  return (
    <Sequence title="One click in each version" frames={frames}>
      {(step) => (
        <div className="lc-compare">
          <Run version="2.26.0" step={step} />
          <Run version="2.27.0" step={step} />
        </div>
      )}
    </Sequence>
  )
}
