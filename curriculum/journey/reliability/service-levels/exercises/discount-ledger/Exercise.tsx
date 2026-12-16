import { useState } from 'react'
import { Check, Clock3, CircleHelp, Ban } from 'lucide-react'
import '../../../response.css'
import './ledger.css'

export default function Exercise() {
  const [optimistic, setOptimistic] = useState(false)
  const [accepted, setAccepted] = useState(false)
  const total = accepted ? 199 : 200
  const good = 196 + Number(optimistic)
  const target = Math.ceil((99 * total) / 100)
  const rate = Number(((100 * good) / total).toFixed(3))
  return (
    <div className="rr-lab">
      <div>
        <label className="rr-check">
          <input
            type="checkbox"
            checked={optimistic}
            onChange={(e) => setOptimistic(e.target.checked)}
          />
          Assume the missing result was a success
        </label>
        <label className="rr-check">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
          />
          Count only accepted requests
        </label>
      </div>
      <div className="rr-receipts">
        <div>
          <Check aria-hidden="true" />
          <strong>196 verified</strong> · 177 discounts + 19 explanations
        </div>
        <div className="rr-stubs">
          <span>
            <Clock3 aria-hidden="true" />
            Late
          </span>
          <span>
            <Clock3 aria-hidden="true" />
            Late
          </span>
          <span key={String(accepted)} className="rr-change" data-out={accepted}>
            <Ban aria-hidden="true" />
            {accepted ? 'Omitted' : 'Refused'}
          </span>
          <span key={'missing' + optimistic} className="rr-change" data-good={optimistic}>
            {optimistic ? <Check aria-hidden="true" /> : <CircleHelp aria-hidden="true" />}
            {optimistic ? 'Assumed' : 'Missing'}
          </span>
        </div>
      </div>
      <div className="exercise-result rr-consequence" role="status" aria-atomic="true">
        <strong>
          {optimistic ? 'Best case' : 'Verified'} · {good}/{total} ({rate}%)
        </strong>
        {target} successes needed for 99%.{' '}
        {accepted
          ? optimistic
            ? 'Rounding to 99% hides the shortfall. Removing one shopper still leaves two late answers, one too many out of 199.'
            : 'The full queue vanishes from this report. Even if the missing result was timely, you’d still be one short.'
          : optimistic
            ? 'Two late answers and a refusal cost three shoppers their decisions. Only two misses fit.'
            : 'One unknown can add at most one success. That leaves you short even in the best case.'}
      </div>
    </div>
  )
}
