import { Button } from '#ui/Button'
import { Checkbox } from '#ui/Checkbox'
import { Alert } from '#ui/Alert'
import { useState } from 'react'
import { Check, Clock3, CircleHelp, Ban } from 'lucide-react'
import '../../../response.css'
import './ledger.css'

export default function Exercise() {
  const [ack, setAck] = useState(false)
  const [optimistic, setOptimistic] = useState(false)
  const [accepted, setAccepted] = useState(false)
  const total = accepted ? 199 : 200
  const good = ack ? 199 : 196 + Number(optimistic)
  const target = Math.ceil((99 * total) / 100)
  const rate = Number(((100 * good) / total).toFixed(3))
  return (
    <div className="rr-lab">
      <div className="exercise-controls" role="group" aria-label="What stops the clock?">
        <Button variant="outline" aria-pressed={!ack} onClick={() => setAck(false)}>
          Visible decision
        </Button>
        <Button variant="outline" aria-pressed={ack} onClick={() => setAck(true)}>
          Server acceptance
        </Button>
      </div>
      <div>
        {!ack && (
          <label className="rr-check">
            <Checkbox checked={optimistic} onCheckedChange={setOptimistic} />
            Assume the missing result was a success
          </label>
        )}
        <label className="rr-check">
          <Checkbox checked={accepted} onCheckedChange={setAccepted} />
          Count only accepted requests
        </label>
      </div>
      <div className="rr-receipts">
        <div>
          <Check aria-hidden="true" />
          <strong>{ack ? '199 acknowledged' : '196 on time'}</strong> ·{' '}
          {ack
            ? 'including both late displays and the missing result'
            : '177 discounts + 19 explanations'}
        </div>
        <div className="rr-stubs">
          {[1, 2].map((n) => (
            <span key={n} data-good={ack || undefined}>
              {ack ? <Check aria-hidden="true" /> : <Clock3 aria-hidden="true" />}
              {ack ? 'Accepted' : 'Late'}
            </span>
          ))}
          <span key={String(accepted)} className="rr-change" data-out={accepted}>
            <Ban aria-hidden="true" />
            {accepted ? 'Omitted' : 'Refused'}
          </span>
          <span key={'missing' + optimistic} className="rr-change" data-good={ack || optimistic}>
            {ack || optimistic ? <Check aria-hidden="true" /> : <CircleHelp aria-hidden="true" />}
            {ack ? 'Accepted' : optimistic ? 'Assumed' : 'Missing'}
          </span>
        </div>
      </div>
      <Alert className="rr-consequence" role="status">
        <strong>
          {ack ? 'Acknowledged' : optimistic ? 'Best case' : 'Verified'} · {good}/{total} ({rate}%)
        </strong>
        {target} successes needed for 99%.{' '}
        {ack
          ? 'This meets the target for server acceptance. Two shoppers still waited three seconds and one display is unverified.'
          : accepted
            ? optimistic
              ? 'Rounding to 99% hides the shortfall. Removing one shopper still leaves two late answers, one too many out of 199.'
              : 'The full queue vanishes from this report. Even if the missing result was timely, you’d still be one short.'
            : optimistic
              ? 'Two late answers and a refusal cost three shoppers their decisions. Only two misses fit.'
              : 'One unknown can add at most one success. That leaves you short even in the best case.'}
      </Alert>
    </div>
  )
}
