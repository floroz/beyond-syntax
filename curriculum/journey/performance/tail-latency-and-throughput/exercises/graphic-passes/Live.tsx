import { useState } from 'react'
import { Machine, PlayerTrace, Transport, usePlayback } from '../LiveMachine'
import { Axis, segment } from '../Race'
import { checkpoint, simulate, type Run } from '../schedule'
import './passes.css'

const plans = ['new', 50, 500] as const
type Choice = (typeof plans)[number]
const label = (plan: Choice) => (plan === 'new' ? 'One block' : plan + ' ms')

function experiment(plan: Choice) {
  const run = simulate(plan)
  const { waiting, done } = checkpoint(run, plan === 'new' ? 0 : plan)
  const oldest = waiting[0]!
  const events = [
    { time: 0, name: 'Start' },
    { time: 25, name: plan === 50 ? 'Player 6 asks' : 'The line grows' },
  ]
  if (plan !== 'new') {
    events.push({ time: 40, name: 'Graphic pauses' }, { time: 42, name: 'First reply' })
    if (plan === 500) {
      const idle = run.requests.find((r, i) => r.reply < (run.requests[i + 1]?.ask ?? 1000))!
      events.push(
        { time: idle.reply, name: 'First idle moment' },
        { time: done.at(-1)!.reply, name: done.length + ' replies' },
      )
    }
    events.push({ time: plan, name: 'Second pass starts' })
  }
  events.push(
    { time: oldest.ask + 50, name: 'Player ' + oldest.id + '’s deadline' },
    { time: run.ready, name: 'Graphic ready' },
    { time: oldest.reply, name: 'Player ' + oldest.id + '’s reply' },
    { time: 1000, name: 'One second' },
  )
  events.sort((a, b) => a.time - b.time)
  return { run, oldest, waiting, done, events }
}

const experiments = { new: experiment('new'), 50: experiment(50), 500: experiment(500) }

function explanation(plan: Choice, time: number) {
  const { run, oldest, done, waiting } = experiments[plan]
  if (time >= oldest.reply) {
    return (
      <>
        <strong>
          Player {oldest.id} gets a reply at {oldest.reply} ms, after {oldest.latency} ms.
        </strong>{' '}
        {time < 1000
          ? `That’s ${oldest.start - oldest.ask} ms in line and 2 ms getting a rank.`
          : plan === 500
            ? 'The first queue cleared before the second pass. All 200 make their deadlines, but the broadcast team waits until 540 ms.'
            : plan === 50
              ? 'Only five ranks fit between passes. Players 6 through 11 miss their deadlines.'
              : 'The first player waits for all 80 ms of graphic work. Eleven players miss their deadlines.'}
      </>
    )
  }
  if (time >= run.ready)
    return `The graphic is ready. Player ${oldest.id} gets the machine for the next 2 ms.`
  if (time >= oldest.ask + 50)
    return `Player ${oldest.id}’s deadline is ${oldest.ask + 50} ms. The machine is still drawing the graphic.`
  if (plan === 'new')
    return 'The first player is waiting. Can the machine finish the graphic in time?'
  if (time >= plan)
    return (
      <>
        <strong>
          At {plan} ms, {done.length} ranks returned, {waiting.length} waiting.
        </strong>{' '}
        {plan === 50
          ? 'Player 5 just got a reply and player 11 just arrived. Player 6 asked at 25 ms and has already waited 25 ms.'
          : 'The first queue cleared. Player 101 arrived at 500 ms, just as the graphic took over.'}
      </>
    )
  if (time >= 68)
    return 'The queue cleared at 68 ms. Each new rank takes 2 ms, leaving 3 ms idle before the next player asks.'
  if (time >= 40)
    return `The graphic is half drawn. How many ranks can the machine return before ${plan} ms?`
  return 'The machine will pause the graphic at 40 ms. Players keep joining the line every 5 ms.'
}

function MachineTime({ run, time }: { run: Run; time: number }) {
  const end = run.ready > 100 ? 600 : 100
  const elapsed = Math.min(end, time)
  return (
    <div className="tl-shifts">
      <div className="tl-caption">
        <span>Graphic {run.passes.map(([from, to]) => from + '–' + to).join(' and ')} ms</span>
        <span>Ranks</span>
        <span>Idle</span>
      </div>
      <div className="tl-shift-track" aria-hidden="true">
        <i className="tl-idle" style={segment(0, elapsed, end)} />
        {run.passes.map(([from, to]) => (
          <i className="tl-pass" key={from} style={segment(from, to, end)}>
            <i style={segment(0, Math.max(0, Math.min(to, elapsed) - from), to - from)} />
          </i>
        ))}
        {run.requests
          .filter((r) => r.start < elapsed)
          .map((r) => (
            <i
              className={end === 100 ? 'tl-rank-slot tl-divided' : 'tl-rank-slot'}
              key={r.id}
              style={segment(r.start, Math.min(elapsed, r.reply), end)}
            />
          ))}
        {time <= end && <i className="tl-shift-now" style={{ left: (time / end) * 100 + '%' }} />}
      </div>
      <Axis max={end} />
    </div>
  )
}

export default function Live() {
  const [plan, setPlan] = useState<Choice>('new')
  const [seen, setSeen] = useState<Choice[]>([])
  const { run, events, oldest } = experiments[plan]
  const clock = usePlayback({ events, preview: 38, pauseAt: plan === 'new' ? undefined : plan })
  const finished = clock.time === 1000
  if (finished && !seen.includes(plan)) setSeen([...seen, plan])

  function select(choice: Choice) {
    setPlan(choice)
    clock.reset()
  }

  function reset() {
    select('new')
    setSeen([])
  }

  return (
    <div className="tl tl-live">
      <strong>Draw for 80 ms straight, or pause at 40 ms and choose when to resume.</strong>
      <div className="exercise-controls tl-plans" role="group" aria-label="Resume graphic">
        {plans.map((choice) => (
          <button key={choice} aria-pressed={choice === plan} onClick={() => select(choice)}>
            {label(choice)}
          </button>
        ))}
      </div>
      <div className="exercise-stage tl-scene" ref={clock.scene}>
        <Machine run={run} time={clock.time} player={oldest} />
        <MachineTime run={run} time={clock.time} />
        <PlayerTrace time={clock.time} player={oldest} deadline />
      </div>
      <Transport
        clock={clock}
        startLabel={plan === 'new' ? 'Run one block' : 'Run to second pass'}
        resumeLabel={clock.time === plan ? 'Follow player ' + oldest.id : undefined}
        onReset={reset}
      />
      <div role="status">
        {!clock.preview && <div className="exercise-result">{explanation(plan, clock.time)}</div>}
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
              .map((choice) => {
                const { run: result } = experiments[choice]
                return (
                  <tr key={choice} className={plan === choice ? 'tl-active' : ''}>
                    <th scope="row">{label(choice)}</th>
                    <td>{result.timely}</td>
                    <td>{result.longest} ms</td>
                    <td>{result.ready} ms</td>
                  </tr>
                )
              })}
          </tbody>
        </table>
      )}
    </div>
  )
}
