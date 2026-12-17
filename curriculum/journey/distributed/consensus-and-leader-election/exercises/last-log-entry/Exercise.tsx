import { Button } from '#ui/Button'
import { useState } from 'react'
import './vote.css'

function Log({
  owner,
  term,
  index,
  compareIndex,
}: {
  owner: string
  term: number
  index: number
  compareIndex: boolean
}) {
  return (
    <div className="vote-log">
      <div>
        <strong>{owner}</strong>
        <span className={!compareIndex ? 'vote-field' : undefined}>Term {term}</span>
        <span className={compareIndex ? 'vote-field' : undefined}>Index {index}</span>
      </div>
      <div className="vote-tail" aria-hidden="true">
        <div style={{ width: `${((index - 36) / 14) * 100}%` }}>
          <span>{index}</span>
        </div>
      </div>
    </div>
  )
}

export default function Exercise() {
  const [term, setTerm] = useState(6)
  const [index, setIndex] = useState(50)
  const tied = term === 7
  const passes = tied ? index >= 41 : term > 7
  return (
    <>
      <div>
        Try logs from a different station. Each trial starts a fresh election in term 9. B hasn’t
        voted. Change the candidate’s last entry.
      </div>
      <div className="exercise-controls vote-term" role="group" aria-label="Candidate’s last term">
        <strong>Last term</strong>
        {[6, 7, 8].map((n) => (
          <Button variant="outline" key={n} aria-pressed={term === n} onClick={() => setTerm(n)}>
            {n}
          </Button>
        ))}
      </div>
      <label className="vote-length">
        <strong>Last index · {index}</strong>
        <input
          type="range"
          min="38"
          max="50"
          value={index}
          aria-label="Candidate’s last index"
          onChange={(event) => setIndex(event.target.valueAsNumber)}
        />
      </label>
      <div className="vote-paper">
        <Log owner="Candidate" term={term} index={index} compareIndex={tied} />
        <Log owner="Voter B" term={7} index={41} compareIndex={tied} />
        <div className="vote-key">Log ends · entries 37–50 shown</div>
      </div>
      <div className="exercise-result" role="status" aria-atomic="true">
        <strong>{passes ? 'B votes yes.' : 'B refuses.'}</strong>{' '}
        {tied
          ? `Both last terms are 7. Index ${index} ${index === 41 ? 'matches' : passes ? 'beats' : 'falls short of'} 41.`
          : `Last term ${term} ${passes ? 'beats' : 'loses to'} 7. B never needs to compare ${index} with 41.`}
      </div>
    </>
  )
}
