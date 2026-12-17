import { useState } from 'react'
import { Alert } from '#ui/Alert'
import { Button } from '#ui/Button'
import '../../../release.css'
import './return.css'

const plans = ['Route back', 'Copy balance', 'Copy balance and receipt']

export default function Exercise() {
  const [plan, setPlan] = useState(0)
  return (
    <div className="rel-lab">
      <div>
        The new database has stopped after B3. Choose what to bring back before opening the old one.
      </div>
      <div className="exercise-controls" role="group" aria-label="Return plan">
        {plans.map((name, index) => (
          <Button
            key={name}
            variant="outline"
            aria-pressed={plan === index}
            onClick={() => setPlan(index)}
          >
            {name}
          </Button>
        ))}
      </div>
      <div className="return-ledger">
        <div>
          <b>New · stopped</b>
          <span>0 points</span>
          <span>B3 paid</span>
        </div>
        <div>
          <b>Old · reopened</b>
          <span>{plan ? 0 : 500} points</span>
          <span>{plan === 2 ? 'B3 paid' : 'No receipt'}</span>
        </div>
      </div>
      <div>Two independent requests against that same reopened state</div>
      <div className="return-ledger" key={plan}>
        <div>
          <b>Repeat B3</b>
          <span>{plan === 2 ? 'Return receipt' : plan === 1 ? 'Refuse' : 'Approve again'}</span>
        </div>
        <div>
          <b>Fresh B4</b>
          <span>{plan ? 'Refuse' : 'Approve'}</span>
        </div>
      </div>
      <Alert role="status">
        {plan === 0
          ? 'The old copy still has 500 points. Either request can spend them a second time.'
          : plan === 1
            ? 'A fresh purchase is blocked, but the missing receipt makes a successful purchase look refused.'
            : 'The old copy recognizes B3 and refuses a fresh purchase. This plan needs time to transfer and verify both records.'}
      </Alert>
    </div>
  )
}
