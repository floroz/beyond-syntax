import { useState } from 'react'
import { ArrowRight, Radio, RotateCcw } from 'lucide-react'
import { Axis, segment, Trace } from '../Race'
import { checkpoint, simulate } from '../schedule'
import { Comparison } from '../Comparison'
import Live from './Live'

const plans = ['new', 50, 500] as const
type Choice = (typeof plans)[number]
const runs = { new: simulate('new'), 50: simulate(50), 500: simulate(500) }
const label = (plan: Choice) => (plan === 'new' ? 'One block' : plan + ' ms')

function Broadcast({ progress }: { progress: number }) {
  return (
    <div className="tl-screen" aria-hidden="true">
      <strong>
        <Radio /> TOP 10
      </strong>
      <div>
        {Array.from({ length: 10 }, (_, index) => (
          <i
            key={index}
            style={{ opacity: index < progress * 10 ? 1 : 0.18, width: 100 - index * 6 + '%' }}
          />
        ))}
      </div>
    </div>
  )
}

function Original() {
  const [plan, setPlan] = useState<Choice>('new')
  const [phase, setPhase] = useState<'ready' | 'paused' | 'done'>('ready')
  const [seen, setSeen] = useState<Choice[]>([])
  const run = runs[plan]
  const cut = plan === 'new' ? 0 : plan
  const { waiting, done } = checkpoint(run, cut)
  const oldest = waiting[0]!
  const finished = phase === 'done'
  const max = plan === 500 ? 600 : 120
  const time = finished ? 1000 : phase === 'paused' ? cut : 0
  function select(choice: Choice) {
    setPlan(choice)
    setPhase('ready')
  }
  function advance() {
    if (finished) select(plan)
    else if (phase === 'ready' && plan !== 'new') setPhase('paused')
    else {
      setPhase('done')
      if (!seen.includes(plan)) setSeen([...seen, plan])
    }
  }

  return (
    <div className="tl">
      <strong>Keep all 80 ms together or choose when to resume.</strong>
      <div className="exercise-controls tl-plans">
        {plans.map((choice) => (
          <button key={choice} aria-pressed={choice === plan} onClick={() => select(choice)}>
            {label(choice)}
          </button>
        ))}
      </div>
      <div className="exercise-stage tl-stage">
        <div className="tl-broadcast">
          <Broadcast progress={finished ? 1 : phase === 'paused' ? 0.5 : 0} />
          <div>
            <strong>
              {finished
                ? 'Ready to air'
                : phase === 'paused'
                  ? 'Second pass starts'
                  : 'Broadcast graphic'}
            </strong>
            <div>
              {finished
                ? run.ready + ' ms'
                : phase === 'paused'
                  ? cut + ' ms'
                  : plan === 'new'
                    ? 'One 80 ms pass'
                    : 'Two 40 ms passes'}
            </div>
          </div>
        </div>
        <Axis max={max} />
        <div className="tl-track">
          {run.passes.map(([from, to], index) => (
            <i
              className={`tl-pass ${time >= to ? 'complete' : ''}`}
              key={from}
              style={segment(from, to, max)}
            >
              {plan === 'new' ? '80 ms' : index + 1}
            </i>
          ))}
        </div>
        <div className="tl-output" aria-hidden="true">
          {run.requests
            .filter((r) => r.reply <= Math.min(time, max))
            .map((r) => (
              <i key={r.id} style={{ left: (r.reply / max) * 100 + '%' }} />
            ))}
        </div>
        <div className="tl-caption">
          {plan === 'new'
            ? 'Graphic from 0 to 80 ms'
            : `Graphic from 0 to 40 ms and ${plan} to ${run.ready} ms`}
          {time > 0 && ' · Each tick is a reply.'}
        </div>
        {phase !== 'ready' && (
          <>
            <Trace player={oldest} origin={oldest.ask} time={time} deadline />
            <div className="tl-caption">Close-up of the first 100 ms after this player asks.</div>
          </>
        )}
      </div>
      <div className="exercise-controls">
        <button className="button small" onClick={advance}>
          {finished ? (
            <>
              <RotateCcw />
              Replay
            </>
          ) : (
            <>
              {phase === 'paused'
                ? 'Follow player ' + oldest.id
                : plan === 'new'
                  ? 'Run one block'
                  : 'Run to second pass'}
              <ArrowRight />
            </>
          )}
        </button>
        <button
          onClick={() => {
            select('new')
            setSeen([])
          }}
        >
          Reset
        </button>
      </div>
      <div role="status">
        {phase !== 'ready' && (
          <div className="exercise-result">
            {finished ? (
              <>
                <strong>
                  Player {oldest.id} gets a reply at {oldest.reply} ms.
                </strong>{' '}
                That took {oldest.latency} ms.{' '}
                {plan === 500
                  ? 'The first queue cleared before the second pass. All 200 make their deadlines.'
                  : plan === 50
                    ? 'Player 6 had already waited 25 ms when the second pass began. Six players miss their deadlines.'
                    : 'The first player waits for all 80 ms of graphic work. Eleven players miss their deadlines.'}
              </>
            ) : (
              <>
                <strong>
                  {done.length} ranks returned, {waiting.length} waiting.
                </strong>{' '}
                {plan === 50
                  ? 'Player 5 just got a reply and player 11 just arrived.'
                  : 'The queue had cleared. Player 101 just arrived.'}{' '}
                The oldest request came in at {oldest.ask} ms.
              </>
            )}
          </div>
        )}
      </div>
      {seen.length > 0 && (
        <table className="tl-table">
          <caption>After one second · target 198 on time</caption>
          <thead>
            <tr>
              <th>Resume</th>
              <th>On time</th>
              <th>Longest</th>
              <th>Graphic</th>
            </tr>
          </thead>
          <tbody>
            {plans
              .filter((choice) => seen.includes(choice))
              .map((choice) => (
                <tr key={choice} className={plan === choice ? 'tl-active' : ''}>
                  <th scope="row">{label(choice)}</th>
                  <td>{runs[choice].timely}</td>
                  <td>{runs[choice].longest} ms</td>
                  <td>{runs[choice].ready} ms</td>
                </tr>
              ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default function Exercise() {
  return <Comparison Original={Original} Live={Live} />
}
