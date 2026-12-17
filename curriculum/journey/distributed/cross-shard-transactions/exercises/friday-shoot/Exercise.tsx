import { Alert } from '#ui/Alert'
import { Button } from '#ui/Button'
import { useState } from 'react'
import './shoot.css'

const plans = {
  split: 'Separate commits',
  outside: 'Check before transaction',
  inside: 'Check inside transaction',
}
type Plan = keyof typeof plans

export default function Exercise() {
  const [plan, setPlan] = useState<Plan>('outside')
  const [race, setRace] = useState(true)
  const stage = race && plan !== 'inside'
  const actor = race ? stage : plan === 'split'
  return (
    <div className="friday-shoot">
      <strong>How should Dock book?</strong>
      <div className="exercise-controls friday-order" role="group" aria-label="Booking design">
        {(Object.keys(plans) as Plan[]).map((id) => (
          <Button variant="outline" key={id} aria-pressed={plan === id} onClick={() => setPlan(id)}>
            {plans[id]}
          </Button>
        ))}
      </div>
      <div className="exercise-controls friday-order" role="group" aria-label="Failure to test">
        <Button variant="outline" aria-pressed={race} onClick={() => setRace(true)}>
          Crews race
        </Button>
        <Button variant="outline" aria-pressed={!race} onClick={() => setRace(false)}>
          Link fails
        </Button>
      </div>
      <div>
        {race
          ? 'Both see an empty diary. Cedar commits first. Dock tries to save its claims.'
          : 'Dock books alone. The link fails after the actor write. The stage write never runs.'}
      </div>
      <div className="friday-calendar">
        <strong>Actor 7’s diary · Cedar shard</strong>
        <div>Dock requests 17:20–17:45</div>
        <div aria-hidden="true">
          <div className="friday-ticks">
            <span>16:00</span>
            <span>17:00</span>
            <span>18:00</span>
          </div>
          <div className="friday-sheet">
            {race && <div className="friday-cedar">Cedar</div>}
            <div className="friday-dock" data-booked={actor}>
              <span>Dock</span>
            </div>
            {race && actor && <div className="friday-conflict" />}
          </div>
        </div>
        <div className="friday-overlap">
          {race ? 'Cedar booked 16:00–17:30' : 'No competing booking'}
        </div>
      </div>
      <div role="status" aria-atomic="true" className="friday-verdict">
        <div className="friday-ledger">
          <div>
            <strong>Actor 7 for Dock</strong>
            <span>{actor ? 'Booked' : 'No claim'}</span>
          </div>
          <div>
            <strong>Dock stage</strong>
            <span>{stage ? 'Booked' : 'Free'}</span>
          </div>
        </div>
        <Alert>
          {race
            ? plan === 'inside'
              ? 'Dock’s transaction aborts. On retry the check finds Cedar’s reservation, so Dock saves neither claim.'
              : (plan === 'outside'
                  ? 'The two writes commit together, but the earlier check sits outside that transaction.'
                  : 'Both writes succeed separately using the earlier check.') +
                ' Actor 7 is double booked from 17:20 to 17:30.'
            : plan === 'split'
              ? 'The actor write already committed. Dock has an actor without a stage.'
              : 'The actor write was still tentative. The transaction aborts and releases the actor. Dock can retry once the link recovers.'}
        </Alert>
      </div>
    </div>
  )
}
