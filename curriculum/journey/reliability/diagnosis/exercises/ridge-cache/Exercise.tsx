import { Alert } from '#ui/Alert'
import { Checkbox } from '#ui/Checkbox'
import { useState } from 'react'
import { FileText, Footprints, Inbox, Trash2 } from 'lucide-react'
import '../../../response.css'
import './ridge.css'

const events = {
  receive: { label: 'Removal arrives', Icon: Inbox },
  remove: { label: 'Remove below 67', Icon: Trash2 },
  write: { label: 'P3 stores 66', Icon: FileText },
  read: { label: 'Hiker gets 66', Icon: Footprints },
}

const histories = [
  ['receive', 'write', 'read', 'remove'],
  ['receive', 'remove', 'write', 'read'],
] as const

export default function Exercise() {
  const [sender, setSender] = useState(false)
  const [order, setOrder] = useState(false)
  const [arrival, setArrival] = useState(false)
  const choices = [
    { label: 'Sender’s log', checked: sender, change: setSender },
    { label: 'Cache operation order', checked: order, change: setOrder },
    { label: 'Arrival at cache', checked: arrival, change: setArrival },
  ]

  return (
    <div className="rr-lab">
      <div role="group" aria-label="Records to keep" className="rr-ridge-controls">
        {choices.map(({ label, checked, change }) => (
          <label key={label} className="rr-check">
            <Checkbox checked={checked} onCheckedChange={change} />
            {label}
          </label>
        ))}
      </div>
      {sender && (
        <div className="rr-ridge-sender rr-change">
          In both replays the app sent “Remove below 67” at closure.
        </div>
      )}
      <div className="rr-ridge-logs">
        {histories.map((history, i) => (
          <div className="rr-ridge-log" key={i}>
            <strong>Replay {i === 0 ? 'A' : 'B'}</strong>
            <ol>
              {history
                .filter((event) => (event === 'receive' ? arrival : event === 'read' || order))
                .map((event) => {
                  const { Icon, label } = events[event]
                  return (
                    <li key={event} className="rr-change" data-event={event}>
                      <Icon aria-hidden="true" />
                      {label}
                    </li>
                  )
                })}
            </ol>
          </div>
        ))}
      </div>
      <Alert className="rr-consequence" role="status">
        <strong>
          {order
            ? 'A removed too late. B stored an old result after removal.'
            : 'Both histories still fit.'}
        </strong>
        {order
          ? arrival
            ? 'A received the instruction before P3 wrote, but acted after the read. Investigate its queue. B needs to reject the stale write.'
            : 'A acted after the read. We still don’t know whether the instruction arrived late or waited inside the cache. B acted before P3 wrote.'
          : arrival
            ? 'Both caches received the instruction before the read. Receiving it doesn’t tell us when they acted on it.'
            : sender
              ? 'Sending the instruction tells us nothing about when each cache applied it.'
              : 'Each cache returned Open · 66. Which record would tell you what happened before the read?'}
      </Alert>
    </div>
  )
}
