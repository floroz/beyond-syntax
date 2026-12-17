import { Button } from '#ui/Button'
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
  chosen,
  jobs,
  selected,
  select,
}: {
  name: string
  chosen: boolean
  jobs: Picture[]
  selected: number
  select: (id: number) => void
}) {
  const order = saveOrder(jobs)
  const count = jobs.slice(1).filter((job) => job.display <= job.due).length
  const sheet = jobs[0]!
  return (
    <div className="save-strip" data-chosen={chosen} role="group" aria-label={name}>
      <div className="save-strip-summary">
        <strong>{name}</strong>
        <span>{count}/12 on time</span>
      </div>
      <div className="save-film">
        {order.map((job, index) => (
          <Button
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
          </Button>
        ))}
      </div>
      <div className="save-sheet">
        Sheet at {sheet.display} s · {sheet.display <= sheet.due ? 'on time' : 'late'}
      </div>
    </div>
  )
}

function PhotoTrace({
  round,
  fewest,
  selected,
}: {
  round: Picture[]
  fewest: Picture[]
  selected: number
}) {
  const policies = [round, fewest]
  const photos = policies.map((jobs) => jobs[selected]!)
  const due = photos[0]!.due
  return (
    <div role="status" aria-label="Selected picture" aria-atomic="true">
      <table className="save-trace">
        <caption>
          {selected ? `Preview ${selected}` : 'Sheet'} · due at {due} s
        </caption>
        <thead>
          <tr>
            <th scope="col">Stage</th>
            <th scope="col">Round robin</th>
            <th scope="col">Counting</th>
          </tr>
        </thead>
        <tbody>
          {selected > 0 && (
            <tr>
              <th scope="row">Owed at {selected} s</th>
              {policies.map((jobs, i) => (
                <td key={i}>
                  A {owed(jobs, 'A', selected).length}, B {owed(jobs, 'B', selected).length}
                </td>
              ))}
            </tr>
          )}
          <tr>
            <th scope="row">Resized</th>
            {photos.map((photo, i) => (
              <td key={i}>
                {photo.origin} at {photo.ready} s
              </td>
            ))}
          </tr>
          <tr>
            <th scope="row">Save</th>
            {photos.map((photo, i) => (
              <td key={i}>
                {photo.save}–{photo.display} s
              </td>
            ))}
          </tr>
          <tr>
            <th scope="row">Result</th>
            {photos.map((photo, i) => (
              <td key={i}>{photo.display <= due ? 'On time' : `${photo.display - due} s late`}</td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default function Exercise() {
  const [seconds, setSeconds] = useState<SaveTime>(1)
  const [selected, select] = useState(6)
  const [rule, setRule] = useState<'round' | 'fewest'>('fewest')
  const { round, fewest } = compare(seconds)
  const jobs = rule === 'round' ? round : fewest
  const job = jobs[selected]!
  const a = owed(jobs, 'A', selected).length
  const b = owed(jobs, 'B', selected).length
  return (
    <div className="save-order">
      <div>Read across, then down. Pick a photo or use ← and →. S is the sheet, due at 20 s.</div>
      <div className="exercise-controls save-routing" role="group" aria-label="Routing rule">
        <Button variant="outline" aria-pressed={rule === 'round'} onClick={() => setRule('round')}>
          Round robin
        </Button>
        <Button
          variant="outline"
          aria-pressed={rule === 'fewest'}
          onClick={() => setRule('fewest')}
        >
          Fewest outstanding
        </Button>
      </div>
      <div className="exercise-controls" role="group" aria-label="Time per save">
        <strong>Each save</strong>
        {([1, 3] as const).map((value) => (
          <Button
            variant="outline"
            key={value}
            aria-pressed={value === seconds}
            onClick={() => setSeconds(value)}
          >
            {value} {value === 1 ? 'second' : 'seconds'}
          </Button>
        ))}
      </div>
      <div className="save-verdict" role="status" aria-label="All pictures" aria-atomic="true">
        <div className="save-choice">
          {selected === 0 ? (
            'The sheet always starts on A.'
          ) : (
            <>
              Preview {selected} goes to {job.origin}.{' '}
              {rule === 'round'
                ? 'It’s ' + job.origin + '’s turn, regardless of the queue.'
                : a === b
                  ? 'Both owe ' +
                    a +
                    (a === 1 ? ' reply.' : ' replies.') +
                    ' The tie goes to ' +
                    job.origin +
                    '.'
                  : 'A owes ' + a + ', B owes ' + b + '. Choose the smaller count.'}
            </>
          )}{' '}
          Visible at {job.display} s, due at {job.due} s.
        </div>
        {seconds === 1
          ? 'Counting delivers 11 previews on time, up from 6. Both rules deliver the sheet at 13 s.'
          : 'Each rule delivers one preview on time. Counting moves preview 6 ahead of the sheet, delaying it from 20 to 23 s.'}
      </div>
      <Queue
        name="Round robin"
        chosen={rule === 'round'}
        jobs={round}
        selected={selected}
        select={select}
      />
      <Queue
        name="Fewest outstanding"
        chosen={rule === 'fewest'}
        jobs={fewest}
        selected={selected}
        select={select}
      />
      <PhotoTrace round={round} fewest={fewest} selected={selected} />
    </div>
  )
}
