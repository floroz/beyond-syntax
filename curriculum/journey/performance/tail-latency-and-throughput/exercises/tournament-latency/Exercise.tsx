import { useState } from 'react'
import { ArrowRight, FlagTriangleRight, RotateCcw, Server, Terminal } from 'lucide-react'
import { checkpoint, simulate, type Run } from '../schedule'
import { Axis, Runner, segment, Trace } from '../Race'
import { Comparison } from '../Comparison'
import Live from './Live'

const script = simulate('new', 'benchmark')
const tournament = simulate('new')
const old = simulate('old')
const third = tournament.requests[2]!
const events = [
  { time: 0, name: 'Start' },
  { time: 79.999, name: 'Just before 80 ms' },
  { time: script.requests[0]!.reply, name: 'First reply' },
  { time: script.requests[1]!.ask, name: 'Next send' },
  { time: third.reply, name: 'Player 3’s reply' },
  { time: 1000, name: 'Sort both runs' },
]

function Lane({ run, time }: { run: Run; time: number }) {
  const benchmark = run === script
  const { arrived, done } = checkpoint(run, time)
  const first = script.requests[0]!.reply
  const next = script.requests[1]!.ask
  return (
    <div>
      <div className="tl-label">
        <strong>
          {benchmark ? <Terminal /> : <Runner />}
          {benchmark ? 'Benchmark' : 'Tournament'}
        </strong>
        <span>
          {arrived.length} sent · {done.length} back
        </span>
      </div>
      <div className="tl-lane" aria-hidden="true">
        <i className="tl-elapsed" style={segment(0, time)} />
        {benchmark && time >= first && <i className="tl-prep" style={segment(first, next)} />}
        {run.requests
          .filter((r) => r.ask < 100 && (!benchmark || r.ask <= time))
          .map((r) => (
            <span
              key={r.id}
              className={`tl-ask ${r.ask <= time ? 'sent' : ''} ${!benchmark && r.id === 3 ? 'third' : ''}`}
              style={{ left: r.ask + '%' }}
            >
              {!benchmark && r.id === 3 && '3'}
            </span>
          ))}
        {done.map((r) => (
          <i key={r.id} className="tl-reply" style={{ left: r.reply + '%' }} />
        ))}
      </div>
    </div>
  )
}

function Tail({ run }: { run: Run }) {
  const prefix = run.position - 1
  return (
    <div className="tl-tail">
      <div className="tl-label">
        <strong>{run === script ? 'Benchmark' : 'Tournament'}</strong>
        <span>{run.requests.length} replies</span>
      </div>
      <div className="tl-ranks">
        <span>
          1–{prefix}
          <b>
            {run === tournament && '≤ '}
            {run.sorted[prefix - 1]!.latency} ms
          </b>
        </span>
        {run.sorted.slice(prefix).map((r, i) => (
          <span key={r.id} className={i === 0 ? 'tl-p99' : ''}>
            {run.position + i}
            <b>{r.latency} ms</b>
            {!i && <small>p99{run === tournament && ' · P3'}</small>}
          </span>
        ))}
      </div>
    </div>
  )
}

function Original() {
  const [pick, choose] = useState<'Old' | 'New' | null>(null)
  const [step, setStep] = useState(0)
  const [furthest, setFurthest] = useState(0)
  const [marked, mark] = useState(false)
  const { time, name } = events[step]!
  const sorted = step === events.length - 1
  function advance() {
    setStep(step + 1)
    setFurthest(Math.max(step + 1, furthest))
  }
  function reset() {
    choose(null)
    setStep(0)
    setFurthest(0)
    mark(false)
  }

  return (
    <div className="tl">
      <strong>
        {sorted
          ? 'Which version would you ship now?'
          : 'Pick a release, then test the new version on both clocks.'}
      </strong>
      <div className="exercise-controls tl-choice">
        {(['Old', 'New'] as const).map((version) => (
          <button key={version} aria-pressed={pick === version} onClick={() => choose(version)}>
            <span>
              <Server />
              {version} · {version === 'Old' ? 4 : 2} ms per rank
            </span>
            {version === 'Old' ? 'Separate graphic machine' : 'Share one machine'}
            {sorted && (
              <strong>{version === 'Old' ? old.timely : tournament.timely}/200 on time</strong>
            )}
          </button>
        ))}
      </div>
      <div className="exercise-stage tl-stage">
        {sorted ? (
          <>
            <div className="tl-header">
              <strong>Shortest to longest</strong>
              <span>1 second</span>
            </div>
            <Tail run={script} />
            <Tail run={tournament} />
            <div className="tl-caption">
              The first position covering 99% is highlighted. Player 3 is third slowest in the
              tournament.
            </div>
          </>
        ) : (
          <>
            <div className="tl-header">
              <strong>New version</strong>
              <span>{step === 1 ? 'Just before 80' : time} ms</span>
            </div>
            <Axis />
            <div className="tl-track">
              <i className="tl-pass" style={segment(0, tournament.ready)}>
                Graphic · 80 ms
              </i>
            </div>
            <Lane run={script} time={time} />
            <Lane run={tournament} time={time} />
            <Trace player={third} time={Math.round(time)} deadline={marked || step > 0} />
            <div className="tl-key">
              <span>● Sent</span>
              <span>○ Scheduled</span>
              <span>◆ Reply</span>
            </div>
          </>
        )}
      </div>
      {step === 0 && (
        <button className="tl-mark" aria-pressed={marked} onClick={() => mark(!marked)}>
          <FlagTriangleRight />
          {marked ? 'Hide deadline' : 'Mark player 3’s deadline'}
        </button>
      )}
      <div className="exercise-controls">
        {sorted ? (
          <button className="button small" onClick={() => setStep(0)}>
            <RotateCcw />
            Replay clocks
          </button>
        ) : (
          <button className="button small" disabled={!pick} onClick={advance}>
            {step === 0 ? 'Run both clocks' : events[step + 1]!.name}
            <ArrowRight />
          </button>
        )}
        {furthest > 0 && (
          <select
            aria-label="Revisit event"
            value={step}
            onChange={(event) => setStep(Number(event.target.value))}
          >
            {events.slice(0, furthest + 1).map((entry, index) => (
              <option key={entry.name} value={index}>
                {entry.name}
              </option>
            ))}
          </select>
        )}
        {pick && <button onClick={reset}>Reset</button>}
      </div>
      <div role="status">
        {step > 0 && (
          <div className="exercise-result">
            {!sorted && <strong>{name}. </strong>}
            {step === 1 && (
              <>
                The script has one request waiting. Players ask every 5 ms, so{' '}
                {checkpoint(tournament, time).waiting.length} are waiting. Player 3’s deadline has
                already passed.
              </>
            )}
            {step === 2 && (
              <>
                Both clocks get a reply at 82 ms. The script spends the next 3 ms preparing its
                second request. The tournament already has 17 requests.
              </>
            )}
            {step === 3 && (
              <>
                The script sends again at 85 ms. Player 3 started service at 84 ms and still needs 1
                ms.
              </>
            )}
            {step === 4 && (
              <>
                Player 3 gets a rank at {third.reply} ms, {third.latency - 50} ms late. Run both
                clocks to one second and sort each set of replies.
              </>
            )}
            {sorted && (
              <>
                <strong>
                  {pick === 'Old'
                    ? 'The old version clears the 198-rank target.'
                    : 'The new version falls nine timely ranks short of 198.'}
                </strong>{' '}
                Both return 200 ranks in one second. Both graphics are ready at 80 ms, well within
                the one-second deadline. The script waits for replies, so it misses the queue behind
                the first request.
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default function Exercise() {
  return <Comparison Original={Original} Live={Live} />
}
