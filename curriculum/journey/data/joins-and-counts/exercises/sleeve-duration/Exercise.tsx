import { Button } from '#ui/Button'
import { useState } from 'react'
import './sleeve.css'

const methods = ['Left join', 'Inner join', 'Group first + left join'] as const
const tracks = [31, 32] as const
type Track = (typeof tracks)[number]
type Row = { id: Track; writer?: string; credits: number | null }

function Clip({ id, label }: { id: Track; label?: string }) {
  const levels =
    id === 31
      ? [5, 8, 15, 23, 11, 7, 9, 16, 5, 12, 8, 4, 10, 5]
      : [8, 6, 3, 7, 4, 9, 14, 18, 8, 14, 24, 17, 8, 5]
  return (
    <div className="ink-clip" data-track={id}>
      <strong>{id}</strong>
      <svg viewBox="0 0 56 26" preserveAspectRatio="none" aria-hidden="true">
        {levels.map((h, i) => (
          <rect key={i} x={i * 4 + 1} y={13 - h / 2} width="2.5" height={h} fill="currentColor" />
        ))}
      </svg>
      {label && <span>{label}</span>}
    </div>
  )
}

export default function Exercise() {
  const [method, setMethod] = useState<(typeof methods)[number]>('Left join')
  const [third, setThird] = useState(false)
  const grouped = method === 'Group first + left join'
  const inner = method === 'Inner join'
  const writers = third ? ['Lei', 'Kit', 'Sol'] : ['Lei', 'Kit']
  const rows = tracks.flatMap<Row>((id) => {
    const matches = id === 31 ? writers : []
    if (grouped) return [{ id, credits: matches.length || null }]
    if (matches.length) return matches.map((writer) => ({ id, writer, credits: 1 }))
    return inner ? [] : [{ id, writer: 'NULL', credits: 0 }]
  })
  const seconds = rows.length * 180
  const credits = rows.reduce((sum, row) => sum + (row.credits ?? 0), 0)
  return (
    <div className="ink-sleeve">
      <div className="exercise-controls" role="group" aria-label="How to join credits">
        {methods.map((option) => (
          <Button
            variant="outline"
            key={option}
            aria-pressed={option === method}
            onClick={() => setMethod(option)}
          >
            {option}
          </Button>
        ))}
      </div>
      <label>
        <input
          type="checkbox"
          checked={third}
          onChange={(event) => setThird(event.target.checked)}
        />
        Add Sol as a third writer on Blue Room
      </label>
      <div className="ink-strips">
        <div>Each block adds 180 seconds.</div>
        <div className="ink-length">
          <strong>Playback</strong> 360 s
        </div>
        <div className="ink-reel">
          {tracks.map((id) => (
            <Clip key={id} id={id} />
          ))}
        </div>
        <div className="ink-length">
          <strong>Query · {credits} credits</strong> {seconds} s
        </div>
        <div className="ink-reel">
          {rows.map(({ id, writer, credits }) => (
            <Clip
              key={writer ?? id}
              id={id}
              label={writer ?? (credits === null ? 'NULL' : `${credits} cr.`)}
            />
          ))}
        </div>
        <div>{grouped ? 'Credits per track' : 'Writer per row'}</div>
      </div>
      <div className="exercise-result" role="status" aria-atomic="true">
        <strong>
          {seconds} seconds · {credits} credits.
        </strong>{' '}
        {grouped ? (
          'Each track contributes once. All of Blue Room’s credits share one row for 31. Sketch contributes 180 seconds and no credits.'
        ) : (
          <>
            The query adds track 31 {third ? 'three times' : 'twice'}.{' '}
            {inner
              ? `Track 32 has no writer, so it drops out. ${third ? 'The sleeve overstates the length by three minutes.' : 'The extra 31 exactly replaces the missing 32.'}`
              : 'Track 32 still contributes once because the left join keeps it.'}
          </>
        )}
      </div>
    </div>
  )
}
