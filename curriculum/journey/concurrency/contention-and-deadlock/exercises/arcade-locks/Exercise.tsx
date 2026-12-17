import { Button } from '#ui/Button'
import { useState } from 'react'
import { LockKeyhole, LockKeyholeOpen } from 'lucide-react'
import { ArcadeCard } from '../../ArcadeCard'
import { rules, transfers, type Phase, type Rule } from './transfers'
import './kiosks.css'

function Holder({ name }: { name: string }) {
  return (
    <span className="arcade-owner" key={name}>
      {name === 'Free' ? (
        <LockKeyholeOpen aria-hidden="true" />
      ) : (
        <LockKeyhole aria-hidden="true" />
      )}
      {name}
    </span>
  )
}

function Instruction({
  from,
  to,
  result,
  kiosk,
}: {
  from: number
  to: number
  result: string
  kiosk: string
}) {
  return (
    <div className="arcade-instruction">
      <strong>{kiosk}</strong>
      <span>
        {from} → {to}
      </span>
      <b key={result}>{result}</b>
    </div>
  )
}

function feedback(rule: Rule, phase: Phase) {
  if (phase === 'done')
    return 'West debited 27 and credited 14. Both cards are back at ten, and all locks are free.'
  if (rule === 'Source first')
    return phase === 'paused'
      ? 'West holds 27 while it waits for 14. East hasn’t asked for 27 yet. The third kiosk has already moved its credit.'
      : 'Deadlock. East needs 27 from West, and West needs 14 from East. Neither transfer can move a credit or release its lock.'
  if (phase === 'resumed')
    return rule === 'Whole arcade'
      ? 'East finished. In this run the third kiosk got the arcade lock next and finished too. West can now debit 27.'
      : 'East took 27 and moved one credit. West then locked 14 before 27. West will still debit 27.'
  return rule === 'Whole arcade'
    ? 'East has the only lock. Even the kiosk using 42 and 63 has to wait for East to finish.'
    : 'West asks for 14 first, leaving 27 free for East. The third kiosk has its own pair and finishes during the pause.'
}

export default function Exercise() {
  const [rule, setRule] = useState<Rule>('Source first')
  const [phase, setPhase] = useState<Phase>('paused')
  const { east, west, third, owner14, owner27, balances, next } = transfers(rule, phase)
  const global = rule === 'Whole arcade'
  return (
    <>
      <div className="exercise-controls arcade-rules" role="group" aria-label="Lock rule">
        {rules.map((option) => (
          <Button
            variant="outline"
            key={option}
            aria-pressed={option === rule}
            onClick={() => {
              setRule(option)
              setPhase('paused')
            }}
          >
            {option}
          </Button>
        ))}
      </div>
      <div className="exercise-stage arcade-kiosks">
        {global && (
          <div className="arcade-global">
            Arcade lock <Holder name={owner14} />
          </div>
        )}
        <div className="arcade-table">
          <Instruction kiosk="East" from={14} to={27} result={east} />
          <Instruction kiosk="West" from={27} to={14} result={west} />
          <div className="arcade-pair">
            <div>
              <ArcadeCard number={14} credits={balances[0]} />
              {!global && <Holder name={owner14} />}
            </div>
            <div>
              <ArcadeCard number={27} credits={balances[1]} />
              {!global && <Holder name={owner27} />}
            </div>
          </div>
          <Instruction kiosk="Third" from={42} to={63} result={third} />
          <div className="arcade-pair">
            <ArcadeCard number={42} credits={balances[2]} />
            <ArcadeCard number={63} credits={balances[3]} />
          </div>
        </div>
      </div>
      <div className="exercise-controls">
        <Button variant="primary" onClick={() => setPhase(next)}>
          {next === 'resumed' ? 'Resume East' : next === 'done' ? 'Finish West' : 'Start over'}
        </Button>
      </div>
      <div className="exercise-result" role="status">
        {feedback(rule, phase)}
      </div>
    </>
  )
}
