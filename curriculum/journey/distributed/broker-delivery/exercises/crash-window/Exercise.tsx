import { Alert } from '#ui/Alert'
import { Button } from '#ui/Button'
import { useState } from 'react'
import './crash.css'

const add = { label: 'Add $20', counts: true, advances: false }
const save = { label: 'Save 42', counts: false, advances: true }
const plans = {
  report: [add, save],
  offset: [save, add],
  unique: [{ ...add, label: 'Store L7' }, save],
  together: [{ label: 'Add $20 and save 42', counts: true, advances: true }],
}

type Plan = keyof typeof plans

function recover(plan: Plan, done: number) {
  const committed = plans[plan].slice(0, done)
  const counted = committed.some((write) => write.counts)
  const saved = committed.some((write) => write.advances)
  const before = counted ? 20 : 0
  const next = saved ? 42 : 41
  const repeat = plan === 'unique' && counted
  return { before, next, total: before + (next === 41 && !repeat ? 20 : 0) }
}

export default function Exercise() {
  const [plan, setPlan] = useState<Plan>('report')
  const [done, setDone] = useState(1)
  const writes = plans[plan]
  const combined = plan === 'together'
  const { before, next, total } = recover(plan, done)
  const cuts = combined
    ? ['Before commit', 'After commit']
    : ['Before both', 'Between', 'After both']
  return (
    <div className="crash-lab">
      <div className="exercise-controls" role="group" aria-label="Write plan">
        {(['report', 'offset', 'unique', 'together'] as const).map((id, i) => (
          <Button
            variant="outline"
            key={id}
            aria-pressed={plan === id}
            onClick={() => {
              if (plan === id) return
              setPlan(id)
              if (id === 'together' && done === 2) setDone(1)
            }}
          >
            {['Add first', 'Save 42 first', 'Store by ID', 'Commit both'][i]}
          </Button>
        ))}
      </div>
      <div className="crash-cut">
        <strong>Crash the worker</strong>
        <div className="exercise-controls" role="group" aria-label="Crash point">
          {cuts.map((label, index) => (
            <Button
              variant="outline"
              key={index}
              aria-pressed={done === index}
              onClick={() => setDone(index)}
            >
              {label}
            </Button>
          ))}
        </div>
        <div className="crash-tape" data-combined={combined}>
          {writes.map((write, index) => (
            <div key={write.label} data-kept={index < done}>
              {write.label}
              <span>{index < done ? 'Committed' : 'Never committed'}</span>
            </div>
          ))}
          <i
            aria-hidden="true"
            style={{ left: ((done + 0.5) / (writes.length + 1)) * 100 + '%' }}
          />
        </div>
      </div>
      <div className="crash-books">
        <div>
          <strong>On restart</strong>
          <div>${before}</div>
          <span>Next {next}</span>
        </div>
        <span aria-hidden="true">→</span>
        <div>
          <strong>Recovered</strong>
          <div key={total}>${total}</div>
          <span>Next 42</span>
        </div>
      </div>
      <Alert role="status">
        <strong>${total} for one lunch.</strong>{' '}
        {plan === 'unique' && next === 41 && before
          ? 'The replacement starts at 41. It finds L7 already counted and saves 42 without adding another row.'
          : next === 41
            ? `The replacement starts at 41 and adds $20 to $${before}.`
            : `The replacement starts at 42. It skips the lunch, leaving $${before}.`}{' '}
        {plan === 'unique'
          ? 'Each approval ID contributes one row to the sum.'
          : combined
            ? 'The report row owns both values. No crash can split them.'
            : total !== 20
              ? `The broker saved ${next} while the report kept $${before}. Try the same crash with the other write first.`
              : 'Here both records agree. Stop between writes to test the gap.'}
      </Alert>
    </div>
  )
}
