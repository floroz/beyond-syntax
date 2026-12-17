import { Button } from '#ui/Button'
import { useState } from 'react'
import { Drawing } from '../../Drawing'
import './repair.css'

export default function Exercise() {
  const [laptop, setLaptop] = useState(true)
  const [guard, setGuard] = useState(true)
  const stopped = laptop && guard
  const revision = laptop ? 49 : 48
  const after = revision + (stopped ? 0 : 1)
  const before = laptop ? 'laptop' : 'missing'
  return (
    <>
      <p>
        You checked the empty record at revision 48. Try the import with and without a save between
        that check and the write.
      </p>
      <label className="studio-save">
        <input type="checkbox" checked={laptop} onChange={(e) => setLaptop(e.target.checked)} />
        Laptop saves first
      </label>
      <div className="exercise-controls" role="group" aria-label="Update condition">
        <Button variant="outline" aria-pressed={guard} onClick={() => setGuard(true)}>
          Check 48 + empty
        </Button>
        <Button variant="outline" aria-pressed={!guard} onClick={() => setGuard(false)}>
          ID only
        </Button>
      </div>
      <svg
        className="studio-write"
        viewBox="0 0 254 204"
        role="img"
        aria-label={`Live revision ${revision}, ${laptop ? 'laptop save' : 'empty'}. After import, revision ${after}, ${stopped ? 'laptop save' : 'recovered drawing'}.`}
      >
        <g transform="translate(8 5)">
          <Drawing design="original" />
          <text x="42" y="86">
            Recovered
          </text>
        </g>
        <g transform="translate(8 108)">
          <Drawing design={before} />
          <text x="42" y="86">
            {laptop ? 'Laptop' : 'Empty'} · {revision}
          </text>
        </g>
        <path d="M98 39h30v103h26m-6 -5 6 5-6 5M98 142h30" fill="none" strokeWidth="1.8" />
        <text x="202" y="39">
          Live after
        </text>
        <text x="202" y="58">
          commit
        </text>
        {stopped && <path d="m117 88 22 22m0 -22-22 22" stroke="#9e3e22" strokeWidth="4" />}
        <g key={`${laptop}${guard}`} transform="translate(160 108)">
          <g className={stopped ? '' : 'studio-import'}>
            <Drawing design={stopped ? 'laptop' : 'original'} />
          </g>
          <text x="42" y="86">
            {stopped ? 'Laptop' : 'Restored'} · {after}
          </text>
        </g>
      </svg>
      <div role="status" aria-atomic="true" className="exercise-result">
        <strong>{stopped ? 'No row returned.' : `Returned revision ${after}.`}</strong>{' '}
        {stopped
          ? 'Revision 49 already holds the laptop drawing. The check protects that save. Compare both copies with the architect.'
          : laptop
            ? 'The ID still matches. The recovered drawing overwrites the laptop save, even though revision 48 is gone.'
            : guard
              ? 'Design 71 is still empty at revision 48. The drawing, notes and model return together.'
              : 'The repair happens to work because nobody saved. An ID check alone would also replace a newer drawing.'}
      </div>
    </>
  )
}
