import { Alert } from '#ui/Alert'
import { Button } from '#ui/Button'
import { useState } from 'react'
import { Worker, Work } from '../../Work'
import './permits.css'

const choices = [
  'Refuse before dispatch',
  'Wait inside a worker',
  'Refuse inside a worker',
] as const
export default function Exercise() {
  const [policy, setPolicy] = useState<(typeof choices)[number]>(choices[0])
  const [cap, setCap] = useState(2)
  const wait = policy === choices[1]
  const available = wait ? 0 : 4 - cap
  const lists = Math.min(available, 2)
  const refused = wait ? 0 : 4 - cap
  const waiting = wait ? 4 - cap : 0
  return (
    <div className="rr-lab">
      <div className="exercise-controls" role="group" aria-label="When a permit is unavailable">
        {choices.map((label) => (
          <Button
            variant="outline"
            key={label}
            aria-pressed={label === policy}
            onClick={() => setPolicy(label)}
          >
            {label}
          </Button>
        ))}
      </div>
      <label className="rr-permit-count">
        Payment permits · {cap}
        <input type="range" min="1" max="4" value={cap} onChange={(e) => setCap(+e.target.value)} />
      </label>
      <div className="rr-places-lab">
        <strong>Workers during minute 1</strong>
        <div
          className="rr-rack"
          role="img"
          aria-label={`${cap} calling, ${waiting} waiting for permits, ${lists} listing, ${available - lists} free`}
        >
          {[1, 2, 3, 4].map((id) => (
            <Worker
              key={id}
              id={id}
              waiting={wait && id > cap}
              job={id <= cap || wait ? 'P' + id : id <= cap + lists ? 'F' + (id - cap) : undefined}
            />
          ))}
        </div>
        <div className="rr-displaced">
          <div>
            <span>Refused</span>
            {refused === 0
              ? 'None'
              : Array.from({ length: refused }, (_, i) => (
                  <Work key={i} job={'P' + (cap + i + 1)} />
                ))}
          </div>
          <div>
            <span>Late lists</span>
            {lists === 2
              ? 'None'
              : Array.from({ length: 2 - lists }, (_, i) => (
                  <Work key={i} job={'F' + (lists + i + 1)} />
                ))}
          </div>
        </div>
      </div>
      <Alert className="rr-consequence" role="status">
        <strong>
          {cap} provider {cap === 1 ? 'call' : 'calls'} · {lists} of 2 lists on time
        </strong>
        {cap === 4 ? (
          'Every buyer gets a permit. All four workers stall, wherever you check.'
        ) : wait ? (
          `${waiting} ${waiting === 1 ? 'buyer holds a worker' : 'buyers hold workers'} waiting for permits. No purchases are refused. Neither list can start.`
        ) : (
          <>
            {refused} {refused === 1 ? 'purchase is' : 'purchases are'} refused{' '}
            {policy === choices[0] ? 'before taking a worker' : 'immediately inside a worker'}.{' '}
            {available} {available === 1 ? 'worker remains' : 'workers remain'} for files.
            {cap === 1 ? ' One stays idle.' : ''}
          </>
        )}
      </Alert>
    </div>
  )
}
