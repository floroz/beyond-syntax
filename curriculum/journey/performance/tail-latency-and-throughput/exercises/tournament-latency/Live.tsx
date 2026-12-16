import { useState, type CSSProperties } from 'react'
import { FlagTriangleRight, Server, Terminal } from 'lucide-react'
import { Machine, PlayerTrace, Transport, usePlayback } from '../LiveMachine'
import { Runner } from '../Race'
import { checkpoint, simulate, type Run } from '../schedule'
import './sorting.css'

const script = simulate('new', 'benchmark')
const tournament = simulate('new')
const old = simulate('old')
const third = tournament.requests[2]!
const deadline = third.ask + 50
const firstReply = script.requests[0]!.reply
const secondSend = script.requests[1]!.ask
const beforeReady = tournament.ready - 0.001
const events = [
  { time: 0, name: 'Start' },
  { time: deadline, name: 'Player 3’s deadline' },
  { time: beforeReady, name: 'Just before 80 ms' },
  { time: tournament.ready, name: 'Graphic ready' },
  { time: firstReply, name: 'First reply' },
  { time: secondSend, name: 'Next send' },
  { time: third.reply, name: 'Player 3’s reply' },
  { time: 1000, name: 'Sort both runs' },
] as const

function SortedRun({ run }: { run: Run }) {
  const count = run.requests.length
  const prefix = run.position - 1
  const upper = run.sorted[prefix - 1]!.latency
  const lower = run.sorted[0]!.latency
  return (
    <div>
      <div className="tl-label">
        <strong>
          {run === script ? <Terminal /> : <Runner />}
          {run === script ? 'Benchmark' : 'Tournament'}
        </strong>
        <span>{count} replies</span>
      </div>
      <div className="tl-sort" aria-hidden="true">
        <span>50 ms</span>
        {run.sorted.map((request, index) => (
          <i
            key={request.id}
            className={request.latency > 50 ? 'tl-late' : undefined}
            style={
              {
                width: 100 / count + '%',
                left: (index * 100) / count + '%',
                height: request.latency + '%',
                '--from': ((request.id - 1) * 100) / count + '%',
              } as CSSProperties
            }
          >
            {request === third && <b>P3</b>}
          </i>
        ))}
      </div>
      <div className="tl-ranks">
        <span>
          1–{prefix}
          <b>{lower === upper ? upper : `${lower}–${upper}`} ms</b>
        </span>
        {run.sorted.slice(prefix).map((request, index) => (
          <span key={request.id} className={index === 0 ? 'tl-p99' : undefined}>
            {run.position + index}
            <b>{request.latency} ms</b>
            {index === 0 && <small>p99{request === third && ' · P3'}</small>}
          </span>
        ))}
      </div>
    </div>
  )
}

function commentary(time: number) {
  if (time < deadline)
    return 'Both machines are building the graphic. The script waits for a reply. How many players will join the line before 80 ms?'
  if (time < beforeReady)
    return 'Player 3 asked at 10 ms. Their 50 ms ran out at 60 ms while the machine was still building the graphic.'
  if (time < tournament.ready)
    return `Just before 80 ms, the script has one request waiting. In the tournament, ${checkpoint(tournament, beforeReady).waiting.length} players are waiting. Nobody has a rank yet.`
  if (time < firstReply)
    return 'The graphic is ready. Both machines start the first rank as Player 17 joins the line.'
  if (time < secondSend)
    return 'Both first replies arrive at 82 ms. The script needs 3 ms to prepare its next request. The tournament machine goes straight to Player 2.'
  if (time < third.reply)
    return 'The script sends again at 85 ms. Player 3 is halfway through service, with 1 ms left.'
  return `Player 3 waited ${third.start - third.ask} ms and spent ${third.reply - third.start} ms in service. The reply at ${third.reply} ms came ${third.reply - deadline} ms late. Each player behind them gains 3 ms while the queue drains.`
}

export default function Live() {
  const [pick, choose] = useState<'Old' | 'New' | null>(null)
  const [marked, mark] = useState(false)
  const clock = usePlayback({ events, preview: 45 })
  const sorted = clock.time === 1000
  function reset() {
    choose(null)
    mark(false)
    clock.reset()
  }

  return (
    <div className="tl tl-live">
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
      <div className="exercise-stage tl-scene" ref={clock.scene}>
        {sorted ? (
          <>
            <div className="tl-label">
              <strong>New version · sort by latency</strong>
              <span>Reply order → shortest to longest</span>
            </div>
            <SortedRun run={script} />
            <SortedRun run={tournament} />
            <div className="tl-caption">
              The first position covering 99% sets p99. That’s {script.position} of{' '}
              {script.requests.length} for the script and {tournament.position} of{' '}
              {tournament.requests.length} for the players. Player 3 sets the tournament p99.
            </div>
          </>
        ) : (
          <>
            <Machine run={script} time={clock.time} benchmark />
            <Machine run={tournament} time={clock.time} player={third} />
            <PlayerTrace time={clock.time} player={third} deadline={marked || !clock.preview} />
          </>
        )}
      </div>
      {clock.preview && (
        <button className="tl-mark" aria-pressed={marked} onClick={() => mark(!marked)}>
          <FlagTriangleRight />
          {marked ? 'Hide deadline' : 'Mark player 3’s deadline'}
        </button>
      )}
      <Transport clock={clock} disabled={!pick} startLabel="Run both clocks" onReset={reset} />
      <div role="status">
        {!clock.preview && (
          <div className="exercise-result">
            {sorted ? (
              <>
                <strong>
                  {pick === 'Old'
                    ? 'The old version clears the 198-rank target.'
                    : 'The new version falls nine timely ranks short of 198.'}
                </strong>{' '}
                Both return 200 ranks in one second and finish the graphic at 80 ms. The script
                waits for its first reply, so it misses the queue that makes Player 3 wait.
              </>
            ) : (
              commentary(clock.time)
            )}
          </div>
        )}
      </div>
    </div>
  )
}
