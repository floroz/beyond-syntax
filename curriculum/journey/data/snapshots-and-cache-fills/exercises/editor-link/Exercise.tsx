import { Button } from '#ui/Button'
import { useState } from 'react'
import { ArrowDown, ArrowUp } from 'lucide-react'
import { Raincoat } from '../../Raincoat'
import './link.css'

export default function Exercise() {
  const [arrival, setArrival] = useState<'initial' | 'early' | 'late'>('initial')
  const early = arrival === 'early'
  const [guard, setGuard] = useState(false)
  const [check, setCheck] = useState(false)
  const staleHit = !early && !guard
  const stalePage = staleHit && !check
  const Move = early ? ArrowDown : ArrowUp
  const clear = (
    <div key="clear" className="editor-event">
      <span>09:02:00</span>
      <div>
        <strong>Clear for revision 42</strong>
        <div>
          {early ? 'Remove 41' : 'Already empty'}
          {guard && ' · Keep minimum 42'}
        </div>
      </div>
    </div>
  )
  const reply = (
    <div key="reply" className="editor-event" data-early={early}>
      <span>{early ? '09:01:59' : '09:02:01'}</span>
      <div>
        <strong>£80 reply arrives</strong>
        <div>{!early && guard ? 'Reject 41 below 42' : 'Store revision 41'}</div>
      </div>
    </div>
  )
  return (
    <>
      <div>
        Move the £80 reply across the clear. The editor opens the link at 09:02:02. If the link
        misses or rejects a price, it reads the main database afresh.
      </div>
      <div className="editor-order">
        <Button onClick={() => setArrival(early ? 'late' : 'early')}>
          <Move aria-hidden="true" />
          {early ? 'Move reply after clear' : 'Move reply before clear'}
        </Button>
        <div key={arrival} data-moved={arrival !== 'initial'}>
          {early ? [reply, clear] : [clear, reply]}
        </div>
      </div>
      <div className="editor-guards">
        <label>
          <input type="checkbox" checked={guard} onChange={() => setGuard(!guard)} />
          Keep a minimum in the cache
        </label>
        <label>
          <input type="checkbox" checked={check} onChange={() => setCheck(!check)} />
          Require 42 or later on the link
        </label>
      </div>
      <div className="editor-page">
        <div>
          Cache before the editor’s lookup <b>{staleHit ? '£80 · Rev 41' : 'Empty'}</b>
        </div>
        <div>
          <Raincoat />
          <div>
            <strong>Editor’s page</strong>
            <div key={String(stalePage)} className="editor-price">
              {stalePage ? '£80' : '£60'} <span>Rev {stalePage ? 41 : 42}</span>
            </div>
            <span>{!staleHit ? 'Miss → main' : check ? 'Old hit → main' : 'Cache hit'}</span>
          </div>
        </div>
      </div>
      <div role="status" className="exercise-result" aria-atomic="true">
        <strong>{stalePage ? '£80 from the cache.' : '£60 from the main database.'}</strong>{' '}
        {early
          ? 'The clear removes the old price before the editor arrives. A miss triggers a fresh read of 42.'
          : guard
            ? 'The cache remembers 42 and refuses 41. The editor gets a miss and reads 42. The first shopper can still receive £80.'
            : check
              ? 'The cache held 41, but the link requires at least 42. The service retries on the main database and gets 42.'
              : 'The late reply refilled the cache after the clear. The editor accepts 41 without checking the saved revision.'}
      </div>
    </>
  )
}
