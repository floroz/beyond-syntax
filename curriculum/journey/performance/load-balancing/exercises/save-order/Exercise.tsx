import { useState, type CSSProperties, type KeyboardEvent } from 'react'
import { Photograph } from '../Photograph'
import { compare, owed, saveOrder, type Picture, type SaveTime } from '../gallery'
import './queue.css'

function inspect(
  event: KeyboardEvent<HTMLButtonElement>,
  order: Picture[],
  index: number,
  select: (id: number) => void,
) {
  const keys: Record<string, number> = {
    ArrowLeft: index - 1,
    ArrowRight: index + 1,
    Home: 0,
    End: order.length - 1,
  }
  const next = keys[event.key]
  if (next === undefined) return
  event.preventDefault()
  const photo = order[next]
  if (!photo) return
  select(photo.click)
  event.currentTarget.parentElement?.querySelectorAll('button')[next]?.focus()
}

function Queue({
  name,
  jobs,
  selected,
  select,
}: {
  name: string
  jobs: Picture[]
  selected: number
  select: (id: number) => void
}) {
  const order = saveOrder(jobs)
  const count = jobs.slice(1).filter((job) => job.display <= job.due).length
  const sheet = jobs[0]!
  const current = jobs[selected]!
  return (
    <div className="save-strip" role="group" aria-label={name}>
      <div className="save-strip-summary">
        <strong>{name}</strong>
        <span>{count} of 12 previews on time</span>
      </div>
      <div className="save-film">
        {order.map((job, index) => (
          <button
            key={job.click}
            aria-label={`${job.click ? 'Preview ' + job.click : 'Sheet'}, saved at ${job.display} s`}
            aria-pressed={selected === job.click}
            tabIndex={selected === job.click ? 0 : -1}
            style={
              {
                '--place': index,
                '--column': index % 7,
                '--row': Math.floor(index / 7),
              } as CSSProperties
            }
            onClick={() => select(job.click)}
            onKeyDown={(event) => inspect(event, order, index, select)}
          >
            <Photograph id={job.click} />
            <span>{job.click || 'S'}</span>
          </button>
        ))}
      </div>
      <div className="save-sheet">
        Sheet at {sheet.display} s · {sheet.display <= sheet.due ? 'on time' : 'late'}
      </div>
      <div className="save-replay">
        {selected > 0 && (
          <span>
            Owed at click {selected} · A {owed(jobs, 'A', selected).length}, B{' '}
            {owed(jobs, 'B', selected).length}
          </span>
        )}
        <span>
          {selected ? `Preview ${selected}` : 'Sheet'} on {current.origin} · resized at{' '}
          {current.ready} s
        </span>
        <strong>
          Save {current.save}–{current.display} s ·{' '}
          {current.display <= current.due ? 'on time' : `${current.display - current.due} s late`}
        </strong>
      </div>
    </div>
  )
}

export default function Exercise() {
  const [seconds, setSeconds] = useState<SaveTime>(1)
  const [selected, select] = useState(6)
  const { round, fewest } = compare(seconds)
  const a = round[selected]!
  const b = fewest[selected]!
  return (
    <div className="save-order">
      <div>
        Each strip shows the database’s save order. Pick a photo in either strip or use the left and
        right arrows. S is the sheet, due at 20 s.
      </div>
      <div className="exercise-controls" role="group" aria-label="Time per save">
        <strong>Each save</strong>
        {([1, 3] as const).map((value) => (
          <button key={value} aria-pressed={value === seconds} onClick={() => setSeconds(value)}>
            {value} {value === 1 ? 'second' : 'seconds'}
          </button>
        ))}
      </div>
      <Queue name="Round robin" jobs={round} selected={selected} select={select} />
      <Queue name="Fewest outstanding" jobs={fewest} selected={selected} select={select} />
      <div className="exercise-result" role="status" aria-atomic="true">
        <strong>
          {selected ? `Preview ${selected}` : 'Sheet'} · due at {a.due} s
        </strong>
        <div>
          Round robin displays it at {a.display} s. Counting{' '}
          {a.display === b.display ? 'gives the same time.' : `displays it at ${b.display} s.`}
        </div>
        {seconds === 1
          ? 'Counting keeps B busy and rescues five previews. Both rules get the sheet in on time.'
          : 'Counting moves 6 ahead of the sheet. Both rules miss 6’s deadline, and the extra save pushes the sheet to 23 s.'}
      </div>
    </div>
  )
}
