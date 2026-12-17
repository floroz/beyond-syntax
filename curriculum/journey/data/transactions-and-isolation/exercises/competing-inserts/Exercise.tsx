import { Button } from '#ui/Button'
import { useState } from 'react'
import { Hourglass, Check, X, PencilLine } from 'lucide-react'
import './tickets.css'

type Decision = 'open' | 'commit' | 'rollback'
type TicketState = 'Private' | 'Waiting' | 'Failed' | 'Removed' | 'Committed'

function Ticket({ id, state }: { id: 81 | 92; state: TicketState }) {
  const done = state === 'Committed'
  const Icon = done ? Check : state === 'Waiting' ? Hourglass : state === 'Private' ? PencilLine : X
  return (
    <div className="lab-ticket" data-state={state}>
      <strong>
        {id} · {id === 81 ? 'Door' : 'Sink'}
      </strong>
      <span>{id === 81 ? '14:00–15:00' : '14:30–15:30'}</span>
      <b key={state}>
        <Icon aria-hidden="true" />
        {state}
      </b>
      <span>
        {done
          ? 'Run booked'
          : state === 'Private'
            ? 'Run drafted'
            : state === 'Waiting'
              ? 'Insert waits'
              : 'No run'}
      </span>
      <span>{done ? 'Approved' : state === 'Private' ? 'Approval drafted' : 'Pending'}</span>
    </div>
  )
}

export default function Exercise() {
  const [meter, setMeter] = useState(true)
  const [decision, setDecision] = useState<Decision>('open')
  const [finished, setFinished] = useState(false)
  const waiting = meter && decision === 'open'
  const failed = meter && decision === 'commit'
  const first =
    decision === 'commit' ? 'Committed' : decision === 'rollback' ? 'Removed' : 'Private'
  const second = waiting ? 'Waiting' : failed ? 'Failed' : finished ? 'Committed' : 'Private'
  function reset() {
    setDecision('open')
    setFinished(false)
  }
  return (
    <>
      <div>
        Both checks found no runs. The scheduler for 81 writes first. With only the bench rule,
        either scheduler can finish first.
      </div>
      <div className="exercise-controls lab-protection" role="group" aria-label="Database rule">
        {['Bench only', 'Bench + meter'].map((rule, i) => (
          <Button
            variant="outline"
            key={rule}
            aria-pressed={meter === !!i}
            onClick={() => {
              setMeter(!!i)
              reset()
            }}
          >
            {rule}
          </Button>
        ))}
      </div>
      <div className="lab-docket">
        <Ticket id={81} state={first} />
        <Ticket id={92} state={second} />
        <div className="lab-lights">
          Green lights
          {[first, second].map((state, index) => (
            <b key={index} data-lit={state === 'Committed'}>
              {index === 0 ? 81 : 92} · {state === 'Committed' ? 'On' : 'Off'}
            </b>
          ))}
        </div>
      </div>
      <div className="exercise-controls lab-decision">
        <Button
          variant="outline"
          disabled={decision !== 'open'}
          onClick={() => setDecision('commit')}
        >
          Commit 81
        </Button>
        <Button
          variant="outline"
          disabled={decision !== 'open'}
          onClick={() => setDecision('rollback')}
        >
          Roll back 81
        </Button>
        <Button
          variant="outline"
          disabled={waiting || failed || finished}
          onClick={() => setFinished(true)}
        >
          Commit 92
        </Button>
        <Button variant="outline" onClick={reset}>
          Start over
        </Button>
      </div>
      <div className="exercise-result" role="status" aria-atomic="true">
        {waiting
          ? '92 waits. The meter rule finds the unfinished claim from 81 even though the earlier query saw no runs.'
          : failed
            ? 'Only 81 gets a green light. The meter rule now rejects the insert for 92. Its scheduler rolls back, leaving 92 pending.'
            : finished
              ? decision === 'commit'
                ? 'Both get green lights. The different benches pass the only check on competing inserts. The meter is double-booked for 30 minutes.'
                : decision === 'open'
                  ? '92 gets a green light first. The bench rule lets it commit while the writes for 81 are still private.'
                  : 'Only 92 gets a green light. Rolling back 81 removed both its run and its approval.'
              : decision === 'open'
                ? 'Both inserts succeed on different benches. Neither approval is final. Try committing either run first.'
                : decision === 'rollback'
                  ? meter
                    ? '81 gives up its claim. The waiting insert for 92 succeeds and its scheduler drafts the approval. Commit 92 to make both writes final.'
                    : '81 gives up its claim. The writes for 92 are still private. Commit 92 to make them final.'
                  : '81 gets a green light. With only the bench rule, the private writes for 92 can still commit.'}
      </div>
    </>
  )
}
