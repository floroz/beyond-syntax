import { Alert } from '#ui/Alert'
import { Button } from '#ui/Button'
import { useState } from 'react'
import './vote.css'

const rules = {
  applied: 'Applied index',
  length: 'Log length',
  raft: 'Raft log order',
}
type Rule = keyof typeof rules

function Log({
  server,
  candidate,
  rule,
  index,
}: {
  server: 'B' | 'C'
  candidate: boolean
  rule: Rule
  index: number
}) {
  const hasConcert = server === 'B'
  return (
    <div className="vote-log">
      <strong>
        {server} · {candidate ? 'Candidate' : 'Voter'}
      </strong>
      <div>
        <span className={rule === 'applied' ? 'vote-field' : undefined}>Applied 40</span>
        <span className={rule === 'raft' ? 'vote-field' : undefined}>
          Term {hasConcert ? 7 : 6}
        </span>
        <span className={rule === 'length' ? 'vote-field' : undefined}>Index {index}</span>
      </div>
      <div className="vote-tail">
        <div style={{ width: `${((index - 39) / 4) * 100}%` }}>
          <span>{index}</span>
        </div>
      </div>
      <div className="vote-key">
        {hasConcert
          ? 'Concert saved at 41'
          : index === 40
            ? 'No concert'
            : 'Uncommitted entries 41–43 · no concert'}
      </div>
    </div>
  )
}

export default function Exercise() {
  const [rule, setRule] = useState<Rule>('applied')
  const [trial, setTrial] = useState(0)
  const cIndex = trial === 0 ? 40 : 43
  const bRuns = trial === 2
  const candidate = bRuns ? 'B' : 'C'
  const voter = bRuns ? 'C' : 'B'
  const passes = rule === 'applied' || (rule === 'length' ? trial === 1 : bRuns)
  const comparison =
    rule === 'applied'
      ? 'Both calendars stop at 40.'
      : rule === 'length'
        ? `Index ${bRuns ? 41 : cIndex} ${passes ? 'beats' : 'falls short of'} ${bRuns ? cIndex : 41}.`
        : bRuns
          ? 'Last term 7 beats 6.'
          : 'Last term 6 loses to 7.'
  return (
    <>
      <div>A is offline. The candidate votes for itself and needs the other vote to win.</div>
      <div className="exercise-controls" role="group" aria-label="Voting rule">
        {(Object.keys(rules) as Rule[]).map((id) => (
          <Button variant="outline" key={id} aria-pressed={rule === id} onClick={() => setRule(id)}>
            {rules[id]}
          </Button>
        ))}
      </div>
      <div className="exercise-controls" role="group" aria-label="Election">
        {['C runs', 'Longer C runs', 'B runs against longer C'].map((name, i) => (
          <Button
            variant="outline"
            key={name}
            aria-pressed={trial === i}
            onClick={() => setTrial(i)}
          >
            {name}
          </Button>
        ))}
      </div>
      <div className="vote-paper">
        <Log server="B" candidate={bRuns} rule={rule} index={41} />
        <Log server="C" candidate={!bRuns} rule={rule} index={cIndex} />
        <div className="vote-key">Saved log ends · positions 40–43</div>
      </div>
      <Alert role="status" aria-atomic="true">
        <strong>
          {voter} {passes ? 'votes yes.' : 'refuses.'}
        </strong>{' '}
        {comparison}{' '}
        {passes
          ? candidate === 'B'
            ? 'B wins with the concert in its log. It still has to establish what it can apply.'
            : 'C wins without the concert. It could replace the confirmed request on B.'
          : bRuns
            ? 'B has the concert but cannot win. Waiting for a longer log blocks this takeover.'
            : 'C cannot replace the concert. The station must wait for another election.'}
      </Alert>
    </>
  )
}
