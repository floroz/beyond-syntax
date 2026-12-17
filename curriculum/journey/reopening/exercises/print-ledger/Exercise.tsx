import { Button } from '#ui/Button'
import { SelectField } from '#ui/SelectField'
import { useState } from 'react'
import { ash, estimate, order, pine, proposals, type Evidence, type Proposal } from './ledger'
import './ledger.css'

function History({ printed, total }: { printed: boolean; total: number | null }) {
  const difference = total === null ? 0 : total - order
  const proposed = total === null ? 0 : total - pine - (printed ? ash : 0)
  return (
    <div className="pl-history" data-possible={total !== null}>
      <div>
        <span>{printed ? 'Ash prints' : 'Ash never prints'}</span>
        {total === null ? (
          <span>Ruled out</span>
        ) : (
          <strong data-over={difference > 0}>
            {total} ·{' '}
            {difference === 0
              ? 'exact'
              : difference > 0
                ? `${difference} over`
                : `${-difference} short`}
          </strong>
        )}
      </div>
      <div className="pl-track" aria-hidden="true">
        <div className="pl-ink">
          <span className="pl-pine" />
          {printed && <span className="pl-ash" />}
          <span className="pl-new" style={{ width: `${(proposed / 190) * 100}%` }} />
        </div>
      </div>
    </div>
  )
}

export default function Exercise() {
  const [proposal, setProposal] = useState<Proposal>(0)
  const [evidence, setEvidence] = useState<Evidence>('unresolved')
  const result = estimate(evidence, proposal)
  const remaining = result.safe - proposal

  return (
    <div className="print-ledger">
      <div className="pl-inputs">
        <div role="group" aria-label="Bundles under a new ID">
          Bundles under a new ID
          <div className="exercise-controls">
            {proposals.map((quantity) => (
              <Button
                variant="outline"
                key={quantity}
                aria-pressed={proposal === quantity}
                onClick={() => setProposal(quantity)}
              >
                {quantity}
              </Button>
            ))}
          </div>
        </div>
        <SelectField
          label="Evidence about Ash"
          value={evidence}
          onValueChange={setEvidence}
          options={[
            { value: 'unresolved', label: 'Empty search' },
            { value: 'completed', label: 'Completion confirmed' },
            { value: 'closed', label: 'Never printed, ID closed' },
          ]}
        />
      </div>
      <div className="pl-paper" role="status" aria-atomic="true">
        <div className="pl-before">
          <strong>Before a new run · {result.safe} bundles free</strong>
          {result.confirmed} confirmed.{' '}
          {result.pending > 0
            ? 'Ash could still add 70.'
            : evidence === 'closed'
              ? 'Ash can never print.'
              : 'That includes Ash.'}
        </div>
        <div className="pl-heading">
          {proposal ? 'If the new run succeeds' : 'Without a new run'}
        </div>
        <div className="pl-key">
          <span>
            <i className="pl-pine" />
            Pine {pine}
          </span>
          <span>
            <i className="pl-ash" />
            Ash {ash}
          </span>
          <span>
            <i className="pl-new" />
            New {proposal}
          </span>
        </div>
        <History printed={false} total={result.withoutAsh} />
        <History printed={true} total={result.withAsh} />
        <div className="pl-ruler">
          <span>0</span>
          <b>{order} ordered</b>
          <span>190</span>
        </div>
        <div className="pl-balance">
          {remaining < 0
            ? `Reject this proposal. It exceeds the safe limit by ${-remaining} bundles.`
            : proposal === 0
              ? `No new reservation. All ${remaining} remain free.`
              : `Reserving ${proposal} would leave ${remaining} free for another run.`}
        </div>
      </div>
    </div>
  )
}
