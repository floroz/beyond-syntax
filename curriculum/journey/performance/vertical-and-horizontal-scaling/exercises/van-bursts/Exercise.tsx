import { useMemo, useState } from 'react'
import { Van } from '../Van'
import { replay, milliseconds as ms } from './model'
import '../scaling.css'
import './timeline.css'

const position = (ticks: number) => ticks / 3 + '%'
type Reading = ReturnType<typeof replay>['readings'][number]
function Timeline({
  rows,
  selected,
  finished,
}: {
  rows: Reading[]
  selected: number
  finished: boolean
}) {
  const now = rows[selected]?.reply
  return (
    <div className="sl-chart" aria-hidden="true">
      <div className="sl-line sl-axis">
        <span>Trip</span>
        <div>
          <span>0</span>
          <span>100</span>
          <span>200</span>
          <span>250</span>
        </div>
        <span>Reply</span>
      </div>
      {rows.map((r, index) => {
        const visible = finished || index <= selected
        const elapsed = (now ?? r.sent) - r.sent
        const progress = visible ? r.reply - r.sent : Math.max(0, elapsed)
        return (
          <div className="sl-line" key={r.id} data-selected={selected === index}>
            <span>{r.id}</span>
            <div className="sl-lane">
              <i className="sl-elapsed" style={{ width: position(progress) }} />
              <i
                className="sl-check"
                data-forecast={!visible && elapsed < r.checked - r.sent}
                style={{ left: position(r.checked - r.sent) }}
              />
              <i
                className="sl-write"
                data-forecast={!visible && elapsed < r.write - r.sent}
                style={{
                  left: position(r.write - r.sent),
                  width: position(Math.max(0, progress - (r.write - r.sent))),
                }}
              />
              {visible && (
                <i
                  className="sl-reply sl-pop"
                  data-late={!r.timely}
                  style={{ left: position(r.reply - r.sent) }}
                />
              )}
            </div>
            <span className={visible && !r.timely ? 'sl-wait' : 'sl-good'}>
              {visible ? ms(r.reply - r.sent) : '—'}
            </span>
          </div>
        )
      })}
    </div>
  )
}
export default function Exercise({ onOutcome }: { onOutcome: () => void }) {
  const [batched, setBatched] = useState(true)
  const [selected, setSelected] = useState(-1)
  const [finished, setFinished] = useState(false)
  const [group, setGroup] = useState(0)
  const run = useMemo(() => replay(batched), [batched])
  const rows = run.readings.slice(group * 20, group * 20 + 20)
  const current = rows[selected]
  function reset(next: boolean) {
    setSelected(-1)
    setFinished(false)
    setGroup(0)
    setBatched(next)
  }
  function finish() {
    setFinished(true)
    if (selected === -1) setSelected(0)
    onOutcome()
  }
  return (
    <div className="scaling-lab">
      <div className="sl-tail">
        <strong>
          <Van /> Fleet A · Bigger writer
        </strong>
        <span className="sl-note">Two pools of 8 · 50 ms holds</span>
      </div>
      <div className="exercise-controls" role="group" aria-label="Send pattern">
        <button aria-pressed={batched} onClick={() => reset(true)}>
          20 every 200 ms
        </button>
        <button aria-pressed={!batched} onClick={() => reset(false)}>
          1 every 10 ms
        </button>
      </div>
      <div className="exercise-stage sl-group">
        <div className="sl-tail">
          <strong>Milliseconds from each send</strong>
          <span className="sl-note">100 ms deadline</span>
        </div>
        <div className="sl-legend">
          <span>
            <i className="sl-check" /> Checked
          </span>
          <span>
            <i className="sl-write" /> Write starts
          </span>
          <span>
            <i className="sl-reply" /> Timely
          </span>
          <span>
            <i className="sl-reply" data-late="true" /> Late
          </span>
        </div>
        <Timeline rows={rows} selected={selected} finished={finished} />
      </div>
      <div className="exercise-controls">
        <button disabled={selected <= 0} onClick={() => setSelected(selected - 1)}>
          Previous reply
        </button>
        <button
          className="button small"
          disabled={selected >= 19}
          onClick={() => setSelected(selected + 1)}
        >
          {selected < 0 ? 'First reply' : 'Next reply'}
        </button>
        <button disabled={finished} onClick={finish}>
          Run all 1,000
        </button>
        <button onClick={() => reset(batched)}>Reset</button>
      </div>
      <div className="exercise-result" role="status">
        {current ? (
          <>
            <strong>
              Trip {current.id} · {ms(current.reply - current.sent)} ms ·{' '}
              {current.timely ? 'On time' : 'Late'}
            </strong>
            <div>
              Sent at {ms(current.sent)} ms. Checked at {ms(current.checked)} ms. Write started at{' '}
              {ms(current.write)} ms. Reply at {ms(current.reply)} ms, due by {ms(current.deadline)}{' '}
              ms.
            </div>
            {current.reply === current.deadline
              ? 'Exactly on the deadline counts.'
              : current.write > current.checked
                ? 'The checked trip waited ' +
                  ms(current.write - current.checked) +
                  ' ms for its turn at the writer.'
                : 'The writer started as soon as the signature was ready.'}
          </>
        ) : (
          <>
            Faint marks show scheduled checks and write starts. Step through the replies to find the
            last one on time. Then run all 1,000 readings to see how many meet the target.
          </>
        )}
      </div>
      {finished && (
        <>
          <div className="sl-light sl-group" role="status">
            <strong>{run.timely.toLocaleString('en-US')} of 1,000 on time · target 990</strong>
            <span>
              At 10 seconds, {run.pending} replies are still pending. Counting through the final
              reply at {ms(run.last)} ms includes every trip.
            </span>
            <span>
              {batched
                ? 'Only five of each twenty meet the deadline. The writer staggers starts by 8⅓ ms.'
                : 'Spaced ten milliseconds apart, every trip gets a write as soon as its check finishes.'}
            </span>
          </div>
          <label className="sl-group">
            <span className="sl-tail">
              <strong>
                Inspect {batched ? 'batch' : 'group'} {group + 1} of 50
              </strong>
              <span>
                Trips {rows[0]!.id}–{rows.at(-1)!.id}
              </span>
            </span>
            <input
              type="range"
              min="1"
              max="50"
              value={group + 1}
              onChange={(event) => setGroup(Number(event.target.value) - 1)}
            />
          </label>
          <details>
            <summary>All times in this group</summary>
            <div
              className="sl-scroll"
              tabIndex={0}
              role="region"
              aria-label="Reading times in milliseconds"
            >
              <table className="sl-table">
                <caption>Milliseconds from start of run</caption>
                <thead>
                  <tr>
                    {['Trip', 'Send', 'Check', 'Write', 'Reply', 'Due'].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={r.id} aria-current={i === selected}>
                      <th scope="row">{r.id}</th>
                      {[r.sent, r.checked, r.write, r.reply, r.deadline].map((t, j) => (
                        <td key={j} className={j === 3 && !r.timely ? 'sl-wait' : ''}>
                          {ms(t)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </>
      )}
    </div>
  )
}
