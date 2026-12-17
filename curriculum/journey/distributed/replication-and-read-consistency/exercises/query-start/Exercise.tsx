import { Button } from '#ui/Button'
import { useState } from 'react'
import './query.css'

export default function Exercise() {
  const [start, setStart] = useState(818)
  const fresh = start === 820
  return (
    <div className="query-slice">
      <div>Start the query when East has applied through…</div>
      <div className="exercise-controls" role="group" aria-label="Replay position at query start">
        {[818, 819, 820].map((entry) => (
          <Button
            variant="outline"
            key={entry}
            onClick={() => setStart(entry)}
            aria-pressed={entry === start}
          >
            {entry}
          </Button>
        ))}
      </div>
      <div className="query-history" aria-hidden="true">
        <div className="query-progress" style={{ width: ((start - 818) / 2) * 100 + '%' }} />
        {[819, 820].map((entry) => (
          <div className="query-change" key={entry} data-applied={entry <= start}>
            <strong>{entry}</strong>
            <span>{entry === 819 ? 'Other profile' : 'Your edit'}</span>
            <b>{entry <= start ? 'In snapshot' : 'On disk only'}</b>
          </div>
        ))}
      </div>
      <div role="status" aria-atomic="true">
        <strong>Refresh shows {fresh ? 'York, 8' : 'Leeds, 7'}.</strong>{' '}
        {fresh
          ? 'Both edits are in the snapshot. Entry 820 changed your city.'
          : start === 819
            ? '819 changed another profile. The query keeps Leeds even if East applies 820 before it finishes.'
            : 'Both edits are on disk. Neither is in this snapshot yet.'}
      </div>
    </div>
  )
}
