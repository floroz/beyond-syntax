import { useState } from 'react'
import { Alert } from '#ui/Alert'
import { Button } from '#ui/Button'
import { Checkbox } from '#ui/Checkbox'
import '../../../release.css'
import './checks.css'

const rules = ['Vote alone', 'Block old writes', 'Block and catch up']

export default function Exercise() {
  const [rule, setRule] = useState(0)
  const [early, setEarly] = useState(true)
  const fenced = rule > 0
  const transferred = early || !fenced
  const caughtUp = rule === 2 && transferred
  return (
    <div className="rel-lab">
      <div role="group" className="exercise-controls" aria-label="Before opening North">
        {rules.map((name, index) => (
          <Button
            key={name}
            variant="outline"
            aria-pressed={index === rule}
            onClick={() => setRule(index)}
          >
            {name}
          </Button>
        ))}
      </div>
      <label className="reg-timing">
        <Checkbox checked={early} onCheckedChange={setEarly} />
        Transfer arrives before the vote
      </label>
      <ol className="reg-events">
        <li>
          <b>North</b>805 · Fern owns acorn
        </li>
        {early && (
          <li>
            <b>Old writer</b>806 · Oak gets the name
          </li>
        )}
        <li>
          <b>Vote for North</b>
          {fenced ? 'Old writes blocked immediately' : 'Old writer still active'}
        </li>
        {!early && (
          <li>
            <b>Old writer</b>
            {transferred ? '806 · Oak gets the name' : 'Transfer refused'}
          </li>
        )}
        {rule === 2 && (
          <li>
            <b>Check final history</b>
            {caughtUp ? 'Apply 806 · Oak' : 'Already complete at 805'}
          </li>
        )}
        <li key={String(caughtUp)}>
          <b>Fern tries to publish</b>
          {caughtUp ? 'North refuses · Oak owns acorn' : 'North accepts · sees Fern at 805'}
        </li>
      </ol>
      <Alert role="status">
        {caughtUp
          ? 'Oak owns the name. Waiting to apply 806 delays publication and keeps Fern’s code out.'
          : transferred
            ? fenced
              ? 'Fern publishes after losing ownership. Blocking future writes cannot recover an earlier transfer.'
              : 'Fern publishes after losing ownership. The vote neither stops the old writer nor copies its transfer.'
            : rule === 2
              ? 'Fern can publish. The old writer refused the transfer and you verified that 805 was final.'
              : 'Fern still owns the name in this run. Without the history check you can’t rule out an earlier transfer.'}
      </Alert>
    </div>
  )
}
