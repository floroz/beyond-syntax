import { useState } from 'react'
import { FileText, Footprints, Trash2 } from 'lucide-react'
import '../../../response.css'
import './ridge.css'

const times = ['Before P3 writes', 'Between write and read', 'After the hiker reads']
const events = {
  remove: { label: 'Remove below 67', Icon: Trash2 },
  write: { label: 'P3 writes 66', Icon: FileText },
  read: { label: 'Hiker reads', Icon: Footprints },
}

function history(position: number, guard: boolean) {
  const order: (keyof typeof events)[] = ['write', 'read']
  order.splice(position, 0, 'remove')
  let minimum = 66
  let stored = false
  return order.map((action) => {
    const blocked = action === 'write' && minimum > 66
    if (action === 'remove') {
      stored = false
      if (guard) minimum = 67
    } else if (action === 'write' && !blocked) stored = true
    const result =
      action === 'read'
        ? stored
          ? 'Gets 66'
          : 'Miss'
        : action === 'write'
          ? blocked
            ? 'Rejected'
            : 'Stored'
          : guard
            ? 'Min. 67'
            : 'Cleared'
    return { action, stored, result, minimum }
  })
}
export default function Exercise() {
  const [position, setPosition] = useState(0)
  const [guard, setGuard] = useState(true)
  const records = history(position, guard)
  const stale = records.some((r) => r.action === 'read' && r.stored)
  return (
    <div className="rr-lab">
      <div>
        <label className="rr-ridge-timing">
          When the cache processes the closure
          <select value={position} onChange={(e) => setPosition(+e.target.value)}>
            {times.map((label, i) => (
              <option key={label} value={i}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="rr-check">
          <input type="checkbox" checked={guard} onChange={(e) => setGuard(e.target.checked)} />
          Remember the minimum revision
        </label>
      </div>
      <div className="rr-ridge-log">
        <div>
          <span>Cache order</span>
          <span>Entry after</span>
        </div>
        {records.map(({ action, stored, minimum, result }, i) => {
          const { Icon, label } = events[action]
          return (
            <div key={action} data-read={action === 'read'}>
              <div className="rr-ridge-event">
                <Icon aria-hidden="true" />
                <div>
                  <strong>
                    {i + 1}. {label}
                  </strong>
                  <br />
                  {result}
                </div>
              </div>
              <div key={String(stored) + minimum + guard} className="rr-change">
                <span data-stored={stored}>{stored ? 'Open · 66' : 'Empty'}</span>
                {guard && <small>Min. {minimum}</small>}
              </div>
            </div>
          )
        })}
      </div>
      <div className="exercise-result rr-consequence" role="status" aria-atomic="true">
        <strong>{stale ? 'Hiker gets Open · 66' : 'Cache miss · fresh lookup needed'}</strong>
        {position === 2
          ? 'The hiker already has the old page when removal takes effect. Even a remembered minimum comes too late.'
          : position === 1
            ? 'Removal catches P3’s write before the read. The empty cache forces a lookup even without the minimum.'
            : guard
              ? 'Removal leaves a minimum of 67. P3’s attempt to restore 66 fails, even though the cache is empty.'
              : 'P3 puts 66 back after removal. The cache forgot which versions it had just ruled out.'}
      </div>
    </div>
  )
}
