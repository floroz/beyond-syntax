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
          <button key={entry} onClick={() => setStart(entry)} aria-pressed={entry === start}>
            {entry}
          </button>
        ))}
      </div>
      <div className="query-history" aria-hidden="true">
        <span>Leeds · 7</span>
        <span>Leeds · 7</span>
        <span>York · 8</span>
        <i style={{ left: ((start - 818 + 0.5) / 3) * 100 + '%' }} />
      </div>
      <div role="status">
        <strong>Refresh shows {fresh ? 'York, 8' : 'Leeds, 7'}.</strong>{' '}
        {fresh
          ? 'The snapshot includes the edit at 820.'
          : start === 819
            ? '819 changed another profile. The query keeps Leeds even if East applies 820 before it finishes.'
            : 'Both edits are on disk. Neither is in this snapshot yet.'}
      </div>
    </div>
  )
}
