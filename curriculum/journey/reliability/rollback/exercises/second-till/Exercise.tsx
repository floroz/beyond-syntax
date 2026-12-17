import { Alert } from '#ui/Alert'
import { Button } from '#ui/Button'
import { useState } from 'react'
import '../../../release.css'
import './till.css'

function Payout({ fresh, paid }: { fresh: number; paid: boolean }) {
  const paidOut = 30 + fresh + (paid ? 70 : 0)
  return (
    <div className="till-case">
      <div>
        <strong>{paid ? 'C9 succeeds' : 'C9 fails permanently'}</strong>
        <b>€{paidOut} paid</b>
      </div>
      <div className="till-rail" aria-hidden="true">
        <span>S8</span>
        {paid && <span className="till-original">C9</span>}
        {fresh > 0 && (
          <span className="till-fresh" style={{ width: fresh / 2 + '%' }}>
            New ID
          </span>
        )}
        <i />
      </div>
      <div>
        <span>
          €30{paid && ' + €70'}
          {fresh > 0 && ' + €' + fresh}
        </span>
        <strong data-over={paidOut > 100}>
          {paidOut === 100
            ? 'Settled'
            : paidOut > 100
              ? '€' + (paidOut - 100) + ' too much'
              : '€70 still due'}
        </strong>
      </div>
    </div>
  )
}

const builds = [
  {
    label: 'Original checkout',
    calculation: 'Not fully refunded',
    fresh: 100,
    explanation:
      'The old flag is false. Paying the full order again exceeds €100 even if C9 fails.',
  },
  {
    label: 'Count only paid refunds',
    calculation: '€100 − €30 = €70 free',
    fresh: 70,
    explanation:
      'This build sees the scarf receipt but ignores the pending coat refund. If C9 succeeds the shopper receives €170.',
  },
  {
    label: 'Reserve €70 for C9',
    calculation: '€100 − €30 − €70 = €0 free',
    fresh: 0,
    explanation:
      'This build sees both records. If C9 succeeds, €100 has been paid. If C9 permanently fails, release the reservation and pay the remaining €70 once.',
  },
]

export default function Exercise() {
  const [build, setBuild] = useState(builds[1]!)
  return (
    <div className="rel-lab">
      <div>
        S8 paid €30. C9 might still pay €70. Try each fallback on that same order. Assume the
        shopper accepts any new offer and the payment succeeds.
      </div>
      <div role="group" aria-label="Fallback build" className="exercise-controls">
        {builds.map((option) => (
          <Button
            key={option.label}
            variant="outline"
            aria-pressed={option === build}
            onClick={() => setBuild(option)}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <div className="till-register">
        <div className="till-display">
          <span>{build.calculation}</span>
          <strong>{build.fresh ? 'New ID pays €' + build.fresh : 'Fresh request held'}</strong>
        </div>
        <div className="till-account">
          <div className="till-limit">€100 order</div>
          <Payout fresh={build.fresh} paid />
          <Payout fresh={build.fresh} paid={false} />
        </div>
      </div>
      <Alert role="status">{build.explanation}</Alert>
    </div>
  )
}
