import { useState } from 'react'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { compare, owed, saveOrder, type Machine, type Picture, type SaveTime } from '../gallery'
import { Photograph } from '../Photograph'

const runs = { 1: compare(1), 3: compare(3) }
const machines = ['A', 'B'] as const
const names = (jobs: Picture[]) => jobs.map((j) => j.click || 'Sheet').join(', ') || 'None'
const timely = (jobs: Picture[]) => jobs.filter((j) => j.click && j.display <= j.due)

function History({
  title,
  jobs,
  time,
  focus,
  revealed,
  end,
}: {
  title: string
  jobs: Picture[]
  time: number
  focus: number
  revealed: boolean
  end: number
}) {
  const x = (t: number) => (100 * t) / end + '%'
  const selected = jobs[focus]!
  const dispatch = jobs[time]
  const shown = jobs.filter((j) => j.display <= time)
  const resized = jobs.filter((j) => j.ready === time)
  const displayed = jobs.find((j) => j.display === time)
  const saving = jobs.find((j) => j.save <= time && j.display > time)
  const sheet = jobs[0]!
  const showDispatch = time !== 4 || revealed
  const label = focus ? `Preview ${focus}` : 'Sheet'
  return (
    <div className="lb-history" data-slow={sheet.display - sheet.save === 3}>
      <div className="lb-between">
        <strong>{title}</strong>
        <b>
          {dispatch && showDispatch
            ? `${time ? 'Click ' + time : 'Sheet'} → ${dispatch.origin}`
            : dispatch
              ? 'Click 4 → ?'
              : `${timely(shown).length}/12 on time`}
        </b>
      </div>
      <div className="lb-debts">
        {machines.map((machine) => {
          const pending =
            time === 0 && machine === sheet.origin ? [sheet] : owed(jobs, machine, time)
          return (
            <span key={machine}>
              <b>
                {machine} owes {pending.length}
              </b>{' '}
              {pending.length > 0 && '· ' + names(pending)}
            </span>
          )
        })}
      </div>
      <div className="lb-between lb-saving">
        <span>Resized now · {resized.length ? names(resized) : '—'}</span>
        <span>Saving · {saving ? saving.click || 'Sheet' : '—'}</span>
        <span>Shown now · {displayed ? displayed.click || 'Sheet' : '—'}</span>
      </div>
      <div className="lb-axis" aria-hidden="true">
        <span className="lb-used" style={{ width: x(time) }} />
        {saveOrder(jobs)
          .filter((j) => revealed || j.save <= time)
          .map((j) => (
            <span
              className="lb-block"
              key={j.click}
              style={{ left: x(j.save), width: x(j.display - j.save) }}
              data-sheet={!j.click}
              data-focus={j.click === focus}
              data-past={j.display <= time}
            >
              {j.click || 'S'}
            </span>
          ))}
        <i className="lb-limit" style={{ left: x(sheet.due) }} />
        <i className="lb-hand" style={{ left: x(time) }} />
        <span className="lb-tick">0 s</span>
        <span className="lb-tick" style={{ left: x(sheet.due) }}>
          20 s · due
        </span>
        <span className="lb-tick">{end} s</span>
      </div>
      {revealed && (
        <div className="lb-follow">
          <b>
            {label} → {selected.origin}
          </b>
          <span>
            Shown at {selected.display} s · due {selected.due} s
          </span>
          <b>
            {selected.display <= selected.due
              ? 'On time'
              : `${selected.display - selected.due} s late`}
          </b>
        </div>
      )}
    </div>
  )
}

function Log({ jobs, title }: { jobs: Picture[]; title: string }) {
  return (
    <div className="lb-log">
      <strong>{title}</strong>
      {machines.map((machine) => (
        <div key={machine}>
          Sent to {machine} · {names(jobs.filter((j) => j.origin === machine))}
        </div>
      ))}
      <div>Save order · {names(saveOrder(jobs))}</div>
      <div>Timely previews · {names(timely(jobs))}</div>
    </div>
  )
}

export default function Exercise() {
  const [seconds, setSeconds] = useState<SaveTime>(1)
  const [time, setTime] = useState(0)
  const [focus, follow] = useState(4)
  const [prediction, predict] = useState<Machine | null>(null)
  const [revealed, reveal] = useState(false)
  const { round, fewest, first, sheet, end, slots } = runs[seconds]
  const rerouted = fewest[first]!
  const paused = time === 4 && !revealed
  function reset(next: SaveTime) {
    setSeconds(next)
    setTime(0)
    follow(4)
    predict(null)
    reveal(false)
  }
  function seek(target: number) {
    setTime(revealed ? target : Math.min(target, 4))
  }
  const jumps = [
    { label: 'First different dispatch', at: first, id: first },
    { label: 'Sheet ready to save', at: sheet.ready, id: 0 },
    { label: 'Sheet due', at: sheet.due, id: 0 },
    { label: 'Last save', at: end, id: first },
  ]
  return (
    <div className="lb">
      <div className="exercise-controls">
        <strong>Time per save</strong>
        {([1, 3] as const).map((s) => (
          <button
            key={s}
            aria-pressed={seconds === s}
            onClick={() => {
              if (s !== seconds) reset(s)
            }}
          >
            {s} s
          </button>
        ))}
        <button onClick={() => reset(1)}>
          <RotateCcw /> Reset
        </button>
      </div>
      <div className="exercise-stage lb-replay">
        <div className="lb-between">
          <b className="lb-sheet">
            <Photograph id={time <= 12 ? time : focus} />
            {time === 0
              ? 'Start with the sheet on slow A'
              : time <= 12
                ? 'Replies owed before click ' + time
                : time === end
                  ? 'All images displayed'
                  : 'No more clicks'}
          </b>
          <strong className="lb-clock">{time} s</strong>
        </div>
        <input
          type="range"
          min={0}
          max={end}
          value={time}
          aria-label="Gallery clock in seconds"
          onChange={(event) => seek(Number(event.target.value))}
        />
        <History title="Round robin" jobs={round} {...{ time, focus, revealed, end }} />
        <History title="Fewest outstanding" jobs={fewest} {...{ time, focus, revealed, end }} />
        <div className="lb-legend">
          S = sheet · {revealed ? 'Pale blocks show future saves.' : 'Each block is one save.'}
        </div>
      </div>
      <div className="exercise-controls">
        {!paused && (
          <button
            className="button small"
            onClick={() => seek(revealed ? (time === end ? 0 : time + 1) : 4)}
          >
            {revealed ? (time === end ? 'Replay' : 'Step +1 s') : 'Go to click 4'}
            <ArrowRight />
          </button>
        )}
        {!paused && !revealed && <button onClick={() => seek(time + 1)}>Step +1 s</button>}
        {paused && (
          <>
            <strong>Where will the counting rule send click 4?</strong>
            {machines.map((machine) => (
              <button
                key={machine}
                aria-pressed={prediction === machine}
                onClick={() => predict(machine)}
              >
                {machine}
              </button>
            ))}
            <button className="button small" disabled={!prediction} onClick={() => reveal(true)}>
              Reveal dispatch
              <ArrowRight />
            </button>
          </>
        )}
        {revealed &&
          jumps.map((jump) => (
            <button
              key={jump.label}
              onClick={() => {
                seek(jump.at)
                follow(jump.id)
              }}
            >
              {jump.label}
            </button>
          ))}
      </div>
      <div role="status">
        {revealed ? (
          <div className="exercise-result">
            {time >= sheet.due ? (
              <>
                <strong>
                  Round robin delivers {timely(round).length} of 12 previews on time. Counting
                  delivers {timely(fewest).length} of 12.
                </strong>{' '}
                {seconds === 1
                  ? 'Both sheets appear at 13 s. B can keep up with every click from 3 onward.'
                  : 'Preview 6 takes a save ahead of the sheet. It still misses 10 s, and the sheet slips from 20 to 23 s.'}
              </>
            ) : time === sheet.ready ? (
              <>
                <strong>The sheet reaches storage.</strong>{' '}
                {seconds === 3
                  ? 'Five previews are ahead of it under round robin and six under counting.'
                  : 'The sheet wins the tie with preview 11 and starts saving immediately in both runs.'}
              </>
            ) : time === first ? (
              <>
                <strong>Preview {first} switches from A to B.</strong> B owes fewer replies. Its
                preview appears at {rerouted.display} s,{' '}
                {rerouted.display <= rerouted.due ? 'before' : 'after'} the {rerouted.due} s
                deadline.
              </>
            ) : time === 4 ? (
              <>
                <strong>Both send 4 to A.</strong> B still owes preview 1, so the counts tie. The
                alternating schedule breaks the tie.
              </>
            ) : time <= 12 ? (
              <>
                {time === 0
                  ? 'The sheet starts on A.'
                  : `Click ${time} goes to ${round[time]!.origin} under round robin and ${fewest[time]!.origin} under counting.`}
              </>
            ) : (
              <>The machines can start new work while storage saves one image at a time.</>
            )}
          </div>
        ) : (
          <span>
            {paused
              ? 'Count every image still being saved.'
              : 'The clock pauses before the fourth dispatch.'}
          </span>
        )}
      </div>
      {revealed && (
        <>
          <div className="lb-between">
            <strong>Follow {focus ? 'preview ' + focus : 'the sheet'}</strong>
            <b>Due at {round[focus]!.due} s</b>
          </div>
          <div className="lb-picker">
            {round.map((j) => (
              <button
                key={j.click}
                aria-label={j.click ? 'Follow preview ' + j.click : 'Follow the sheet'}
                aria-pressed={j.click === focus}
                onClick={() => follow(j.click)}
              >
                <Photograph id={j.click} />
                {j.click || 'S'}
              </button>
            ))}
          </div>
          <div className="lb-legend">
            From 2 to 20 s, storage has room for {slots + 1} saves. Reserve one for the sheet and at
            most {slots} can go first.
          </div>
          <details>
            <summary>Full dispatches, save order and timely previews</summary>
            <Log jobs={round} title="Round robin" />
            <Log jobs={fewest} title="Fewest outstanding" />
          </details>
        </>
      )}
    </div>
  )
}
