import { Button } from '#ui/Button'
import { useState } from 'react'
import '../../../release.css'
import './till.css'

function Payout({ reserved, paid }: { reserved: boolean; paid: boolean }) {
  const paidOut = 30 + (reserved ? 0 : 70) + (paid ? 70 : 0)
  return (
    <div className="till-case">
      <div>
        <strong>{paid ? 'C9 succeeds' : 'C9 fails permanently'}</strong>
        <b>€{paidOut} paid</b>
      </div>
      <div className="till-rail" aria-hidden="true">
        <span>S8</span>
        {paid && <span className="till-original">C9</span>}
        {!reserved && <span className="till-fresh">New ID</span>}
        <i />
      </div>
      <div>
        <span>
          €30{paid && ' + €70'}
          {!reserved && ' + €70'}
        </span>
        <strong data-over={paidOut > 100}>
          {paidOut === 100 ? 'Settled' : paidOut > 100 ? '€70 too much' : '€70 still due'}
        </strong>
      </div>
    </div>
  )
}

export default function Exercise() {
  const [reserved, setReserved] = useState(false)
  return (
    <div className="rel-lab">
      <div>
        While C9 is unresolved, a second till tries to send €70 under a fresh ID. Assume any new
        payment succeeds.
      </div>
      <div role="group" aria-label="Second till’s rule" className="exercise-controls">
        <Button variant="outline" aria-pressed={!reserved} onClick={() => setReserved(false)}>
          Count only paid refunds
        </Button>
        <Button variant="outline" aria-pressed={reserved} onClick={() => setReserved(true)}>
          Reserve €70 for C9
        </Button>
      </div>
      <div className="till-register">
        <div className="till-display">
          <span>
            €100 − €30{reserved && ' − €70'} = €{reserved ? 0 : 70} free
          </span>
          <strong>{reserved ? 'Fresh request held' : 'New ID pays €70'}</strong>
        </div>
        <div className="till-account">
          <div className="till-limit">€100 order</div>
          <Payout reserved={reserved} paid />
          <Payout reserved={reserved} paid={false} />
        </div>
      </div>
      <div role="status" aria-atomic="true" className="exercise-result">
        {reserved
          ? 'The second till holds the refund. If C9 succeeds, €100 has been paid. If C9 permanently fails, release the reservation and pay the remaining €70 once.'
          : 'The fresh ID pays €70. If C9 also succeeds, the shopper receives €170. Only a definite failure of C9 makes that fresh payment safe.'}
      </div>
    </div>
  )
}
