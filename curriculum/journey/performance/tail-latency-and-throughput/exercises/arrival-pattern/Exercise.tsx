import { Alert } from '#ui/Alert'
import { Button } from '#ui/Button'
import { useState } from 'react'
import { checkpoint, simulate } from '../schedule'
import './arrivals.css'

const workloads = {
  tournament: { title: 'Players every 5 ms', old: simulate('old'), new: simulate('new') },
  benchmark: {
    title: 'Script waits for reply + 3 ms',
    old: simulate('old', 'benchmark'),
    new: simulate('new', 'benchmark'),
  },
}
const firstBatch = checkpoint(workloads.tournament.new, 79).waiting.length

export default function Exercise() {
  const [workload, setWorkload] = useState<keyof typeof workloads>('tournament')
  const [selected, select] = useState(3)
  const [version, setVersion] = useState<'old' | 'new'>('new')
  const run = workloads[workload][version]
  const { ask, start, reply, latency } = run.requests[selected - 1]!
  const { waiting } = checkpoint(run, 79)
  const returned = checkpoint(run, 1000).done.length
  return (
    <>
      <div
        className="exercise-controls arrival-choice"
        role="group"
        aria-label="Where to draw the graphic"
      >
        <Button
          variant="outline"
          aria-pressed={version === 'old'}
          onClick={() => setVersion('old')}
        >
          Old · Separate machine
        </Button>
        <Button
          variant="outline"
          aria-pressed={version === 'new'}
          onClick={() => setVersion('new')}
        >
          New · Shared machine
        </Button>
      </div>
      <div
        className="exercise-controls arrival-choice"
        role="group"
        aria-label="What triggers the next request?"
      >
        {(['tournament', 'benchmark'] as const).map((key) => (
          <Button
            variant="outline"
            key={key}
            aria-pressed={key === workload}
            onClick={() => setWorkload(key)}
          >
            {workloads[key].title}
          </Button>
        ))}
      </div>
      <div className="arrival-plot">
        <b>Latency in ms · requests 1–{firstBatch}</b>
        <div>Tap a bar or slide to inspect a request.</div>
        <div
          className="arrival-bars"
          aria-hidden="true"
          onClick={(event) => {
            const { left, width } = event.currentTarget.getBoundingClientRect()
            select(
              Math.max(
                1,
                Math.min(firstBatch, Math.floor(((event.clientX - left) / width) * firstBatch) + 1),
              ),
            )
          }}
        >
          <span className="arrival-limit">50</span>
          {run.requests.slice(0, firstBatch).map((r) => (
            <span key={r.id} className="arrival-slot" data-current={r.id === selected}>
              <i style={{ height: r.latency + '%' }} data-missed={r.latency > 50} />
              <span>{r.id}</span>
            </span>
          ))}
        </div>
        <input
          type="range"
          min={1}
          max={firstBatch}
          value={selected}
          aria-label="Inspect request"
          aria-valuetext={'Request ' + selected + ' of ' + firstBatch}
          onChange={(event) => select(event.target.valueAsNumber)}
        />
      </div>
      <div className="arrival-outcome" role="status" aria-atomic="true">
        <div>
          <b>
            Request {selected} · {latency} ms
          </b>{' '}
          {latency > 50 ? '(' + (latency - 50) + ' ms late)' : '(on time)'}
          <br />
          Asked at {ask} ms, answered at {reply} ms.
          <br />
          {start - ask} ms waiting + {reply - start} ms lookup.
        </div>
        <Alert>
          <div>First second · {returned} ranks/s</div>
          <b>
            {run.timely} of {run.requests.length} on time · p99 {run.percentile.latency} ms
          </b>
          <br />
          {version === 'old' ? (
            <>
              Drawing elsewhere leaves the machine free. Each lookup takes 4 ms with no queue.{' '}
              {workload === 'benchmark'
                ? 'The script waits 3 more ms before asking again.'
                : 'The next player arrives 1 ms after the reply.'}
            </>
          ) : workload === 'tournament' ? (
            <>At 79 ms, {waiting.length} players are waiting. The first 11 miss the deadline.</>
          ) : (
            <>At 79 ms, only the first request is waiting. The script sends the second at 85 ms.</>
          )}
        </Alert>
      </div>
    </>
  )
}
