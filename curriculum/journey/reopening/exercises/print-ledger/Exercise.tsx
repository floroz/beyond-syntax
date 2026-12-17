import { Button } from '#ui/Button'
import { SelectField } from '#ui/SelectField'
import { useState } from 'react'
import { ash, estimate, order, pine, type Evidence, type Proposal } from './ledger'
import './ledger.css'

const actions = [
  [0, 'Hold'],
  ['retry', 'Retry Ash · 70'],
  [70, 'New ID · 70'],
  [20, 'New ID · 20'],
  [90, 'New ID · 90'],
] as const

function History({
  firstRan,
  total,
  fresh,
}: {
  firstRan: boolean
  total: number | null
  fresh: number
}) {
  const difference = total === null ? 0 : total - order
  const includesAsh = total !== null && total === pine + ash + fresh
  return (
    <div className="pl-history" data-possible={total !== null}>
      <div>
        <span>{firstRan ? 'First attempt runs' : 'First attempt never runs'}</span>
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
          {includesAsh && <span className="pl-ash" />}
          <span className="pl-new" style={{ width: `${(fresh / 190) * 100}%` }} />
        </div>
      </div>
    </div>
  )
}

export default function Exercise() {
  const [proposal, setProposal] = useState<Proposal>(0)
  const [evidence, setEvidence] = useState<Evidence>('unresolved')
  const result = estimate(evidence, proposal)
  const retry = proposal === 'retry'
  const fresh = retry ? 0 : proposal
  const remaining = result.safe - fresh

  return (
    <div className="print-ledger">
      <div className="pl-inputs">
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
        <div role="group" aria-label="Next instruction">
          Next instruction
          <div className="exercise-controls">
            {actions.map(([action, label]) => (
              <Button
                variant="outline"
                key={action}
                aria-pressed={proposal === action}
                onClick={() => setProposal(action)}
              >
                {label}
              </Button>
            ))}
          </div>
        </div>
      </div>
      <div className="pl-paper" role="status" aria-atomic="true">
        <div className="pl-before">
          <strong>Before this choice · {result.safe} bundles free</strong>
          {result.confirmed} confirmed.{' '}
          {result.pending > 0
            ? 'Ash could still add 70.'
            : evidence === 'closed'
              ? 'Ash can never print.'
              : 'That includes Ash.'}
        </div>
        <div className="pl-heading">
          {retry
            ? 'If the printer receives the retry'
            : proposal
              ? 'If the new run succeeds'
              : 'Without a new run'}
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
            New {fresh}
          </span>
        </div>
        <History firstRan={false} fresh={fresh} total={result.withoutAsh} />
        <History firstRan={true} fresh={fresh} total={result.withAsh} />
        <div className="pl-ruler">
          <span>0</span>
          <b>{order} ordered</b>
          <span>190</span>
        </div>
        <div className="pl-balance">
          {retry
            ? evidence === 'closed'
              ? 'The printer refuses the closed ID. All 90 require new authorization.'
              : evidence === 'completed'
                ? 'The printer recognizes Ash and prints nothing more. There are still 20 to order.'
                : 'Both attempts carry the same ID. The printer runs Ash once, even if both arrive. There are still 20 to order.'
            : remaining < 0
              ? `Reject this proposal. It exceeds the safe limit by ${-remaining} bundles.`
              : proposal === 0
                ? `No new reservation. All ${remaining} remain free.`
                : `Reserving ${proposal} would leave ${remaining} free for another run.`}
        </div>
      </div>
    </div>
  )
}
