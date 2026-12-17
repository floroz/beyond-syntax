import { Button } from '#ui/Button'
import { SelectField } from '#ui/SelectField'
import { useState } from 'react'
import { ArrowDownUp, CornerDownRight } from 'lucide-react'
import { checkout, type Failure, type Handler, type Recovery } from '../../checkout'
import { GiftCard } from '../../GiftCard'
import './order.css'

type Result = ReturnType<typeof checkout>

function explain(result: Result, failure: Failure) {
  const { caught, firstCode, repeat, saved, shown } = result
  if (caught === 'JSON')
    return 'JSON caught the unreadable reply first. Checkout saved it for review. The supplier still has a sale to trace.'
  const why =
    failure === 'oops'
      ? 'Both handlers match. Requests runs first.'
      : 'No reply reached the decoder. Only Requests matches.'
  if (!repeat)
    return (
      why +
      (firstCode
        ? ' Holding avoids a second sale, but someone must recover the first code.'
        : ' Holding leaves the customer waiting. Only the supplier can confirm that no sale went through.')
    )
  if (!firstCode) return why + ' The first request never arrived. The retry buys the only card.'
  if (shown === firstCode)
    return why + ' The supplier recognizes R1 and returns A41 without a second sale.'
  return (
    why +
    (repeat === saved
      ? ' Recording R1 helps trace both sales, but each request still buys a card.'
      : ' R2 describes a new purchase. Even a limit of one card per reference would allow both sales.')
  )
}

function Ledger({ result, failure }: { result: Result; failure: Failure }) {
  const { firstCode, repeat, saved, shown, total } = result
  return (
    <div role="status" aria-atomic="true">
      <table className="lc-ledger" aria-label="Purchases and replies for this order">
        <thead>
          <tr>
            <th scope="col">Request</th>
            <th scope="col">Supplier</th>
            <th scope="col">Checkout</th>
          </tr>
        </thead>
        <tbody>
          <tr key={failure}>
            <td>1 · {saved}</td>
            <td>{firstCode ? <GiftCard code={firstCode} /> : 'Never arrived'}</td>
            <td>{failure === 'oops' ? '“oops”' : 'No reply'}</td>
          </tr>
          {repeat && shown && (
            <tr key={repeat + shown + failure}>
              <td>2 · {repeat}</td>
              <td>
                {shown === firstCode ? (
                  <span className="lc-reused">
                    <CornerDownRight aria-hidden="true" /> Reuse {shown}
                  </span>
                ) : (
                  <GiftCard code={shown} />
                )}
              </td>
              <td>Code {shown}</td>
            </tr>
          )}
        </tbody>
        <tfoot>
          <tr>
            <td>{repeat ? '2 requests' : '1 request'}</td>
            <td>£{total}</td>
            <td>{shown ? 'Code shown' : 'In review'}</td>
          </tr>
        </tfoot>
      </table>
      <div>{explain(result, failure)}</div>
    </div>
  )
}

export default function Exercise() {
  const [failure, setFailure] = useState<Failure>('oops')
  const [first, setFirst] = useState<Handler>('Requests')
  const [recovery, setRecovery] = useState<Recovery>('saved')
  const [guaranteed, setGuaranteed] = useState(false)
  const result = checkout({ version: '2.27.0', failure, first, recovery, guaranteed })
  return (
    <div className="lc-lab">
      <SelectField
        className="lc-failure"
        label="First failure"
        value={failure}
        onValueChange={setFailure}
        options={[
          { value: 'oops', label: 'Unreadable reply · oops' },
          { value: 'lost-reply', label: 'Reply lost after sale' },
          { value: 'lost-request', label: 'Request lost before sale' },
        ]}
      />
      <div className="lc-edit">
        <strong>Requests 2.27.0</strong>
        <Button onClick={() => setFirst(first === 'Requests' ? 'JSON' : 'Requests')}>
          <ArrowDownUp aria-hidden="true" /> Swap handlers
        </Button>
      </div>
      <div className="lc-handlers">
        {result.handlers.map((name, i) => (
          <div key={name} data-ran={name === result.caught}>
            <span>
              {i + 1} · {name}
            </span>
            <span>{name === result.caught ? 'Caught' : i === 0 ? 'No match' : 'Skipped'}</span>
            {name === 'JSON' ? (
              <span>Hold for review</span>
            ) : (
              <SelectField
                aria-label="Requests recovery"
                value={recovery}
                onValueChange={setRecovery}
                options={[
                  { value: 'saved', label: 'Retry with saved R1' },
                  { value: 'fresh', label: 'Retry with new R2' },
                  { value: 'hold', label: 'Hold for review' },
                ]}
              />
            )}
          </div>
        ))}
      </div>
      <label className="lc-promise">
        <input
          type="checkbox"
          checked={guaranteed}
          onChange={(e) => setGuaranteed(e.target.checked)}
        />
        Supplier guarantees one card per reference
      </label>
      <Ledger result={result} failure={failure} />
    </div>
  )
}
