import { Button } from '#ui/Button'
import { Checkbox } from '#ui/Checkbox'
import { useState } from 'react'
import { isPin, replay, type Policy } from '../calendar'
import './sending.css'

export default function Exercise() {
  const [policy, setPolicy] = useState<Policy>('Notices')
  const [late, setLate] = useState(false)
  const [check, setCheck] = useState(false)
  const notices = policy === 'Notices'
  const ticks = replay(policy, late ? 1 : 0, check ? 4 : null)
  const { runs, refusals, checks } = ticks.at(-1)!
  const route = runs.filter(({ id }) => isPin(id)).length === 2
  const map = Math.max(...runs.map(({ end }) => end))
  const released = ticks[4]!
  return (
    <div className="bp-send">
      <div className="exercise-controls" role="group" aria-label="When to send">
        <Button variant="outline" aria-pressed={notices} onClick={() => setPolicy('Notices')}>
          Wait for notices
        </Button>
        <Button variant="outline" aria-pressed={!notices} onClick={() => setPolicy('Periodic')}>
          Try every second
        </Button>
      </div>
      {notices ? (
        <>
          <label>
            <Checkbox checked={late} onCheckedChange={setLate} />
            Notices arrive 1 s late
          </label>
          <label>
            <Checkbox checked={check} onCheckedChange={setCheck} />
            Check for free places at 4 s
          </label>
        </>
      ) : (
        <div>Periodic attempts ignore notices and need no extra check.</div>
      )}
      <div className="bp-events" aria-hidden="true">
        <strong>Submissions each second</strong>
        <div className="bp-ticks">
          {ticks.slice(0, 7).map(({ time, starts, refused }) => (
            <div key={time} data-release={time === 4}>
              <div className="bp-stack">
                {starts.map((id) => (
                  <span key={id}>{id}</span>
                ))}
                {refused.map((id) => (
                  <span key={id} className="bp-refused">
                    {id}
                  </span>
                ))}
              </div>
              <b>{time} s</b>
            </div>
          ))}
        </div>
        <div className="bp-key">
          <span>Started</span>
          <span className="bp-refused">Refused</span> A, B are addresses
        </div>
      </div>
      <div role="status" aria-atomic="true">
        <strong>
          {runs.length + refusals} submissions · {refusals} refused
          {checks ? ' · 1 extra check' : ''}
        </strong>
        <div>
          {route ? 'Route at 5 s' : 'Route missed'} · Map ready at {map} s
        </div>
        <p>
          At 4 s both places are free.{' '}
          {!notices
            ? 'The planner tries all four jobs. The service starts both addresses and refuses both batches. Repeated attempts cost calls even when notices would arrive on time.'
            : released.checking
              ? late
                ? 'The check finds both places before the notices arrive. Both addresses start. The planner ignores the two stale notices at 5 s and waits until 6 s for the next pair.'
                : 'The notices have already arrived. The check confirms the same two places and buys no time.'
              : released.available === 0
                ? 'The planner still sees zero free places. At 5 s the notices arrive too late for either address, so it sends the batches.'
                : 'The planner gets both notices immediately. It sends the addresses now and both remaining batches at 5 s.'}
        </p>
      </div>
    </div>
  )
}
