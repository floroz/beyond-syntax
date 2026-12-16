import { useLayoutEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, FlagTriangleRight, Pause, Play, RotateCcw } from 'lucide-react'
import { checkpoint, type Request, type Run } from './schedule'
import { usePlayback } from './playback'
import { Runner } from './Race'
import './live.css'

export { usePlayback }

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const blend = (from: number, to: number, progress: number) => from + (to - from) * clamp(progress)
const navy = '#222744'
const mint = '#85efca'
const teal = '#006c61'
const blue = '#393edd'
const rust = '#ad3e10'

function Source({ script, time }: { script: boolean; time: number }) {
  if (script)
    return (
      <g transform="translate(2 28)">
        <rect x="3" y="3" width="44" height="32" fill={navy} rx="5" />
        <rect width="44" height="32" fill="#e1e3ff" stroke={navy} strokeWidth="2" rx="5" />
        <rect x="4" y="4" width="36" height="24" fill={navy} rx="2" />
        <path d="M10 10l6 6-6 6m11 0h9" fill="none" stroke={mint} strokeWidth="3" />
        <path d="M15 35h15v3h6v3H9v-3h6z" fill={navy} />
      </g>
    )
  // One stride per independent arrival.
  const stride = Math.sin((time / 5) * 2 * Math.PI)
  return (
    <g transform={`translate(1 ${24 - Math.abs(stride) * 4})`}>
      <path d="M2 21h14M5 26h6M1 38h9" stroke="#969cf4" strokeWidth="2" />
      <g fill={blue}>
        <path d="M29 2h11v3h4v11h-4v3H29v-3h-4V5h4zM18 18h13v6h-3v7H16v-6h2z" />
        <path d="M35 8h5v4h-5z" fill="white" />
        <path d="M16 19H9v-5h10v3h5v4h-8z" fill="#cb4b19" />
        <path d="M17 29H23V39H17V42H8V37H17Z" transform={`rotate(${stride * 48} 20 29)`} />
        <path d="M23 27h6v10h6v6H24v-4h-1z" transform={`rotate(${-stride * 48} 25 29)`} />
        <path d="M25 21h8v4h6v-5h5v10H30v-4h-5z" transform={`rotate(${stride * 12} 25 21)`} />
      </g>
    </g>
  )
}

// The same screen is occupied by either the graphic or one rank. The ten
// rows accumulate over 80 ms of actual work, excluding the gap between passes.
function Processor({
  x,
  run,
  time,
  active,
}: {
  x: number
  run: Run
  time: number
  active?: Request
}) {
  const work = run.passes.reduce(
    (sum, [from, to]) => sum + Math.max(0, Math.min(time, to) - from),
    0,
  )
  const drawing = run.passes.some(([from, to]) => time >= from && time < to)
  const activity = drawing ? 'Graphic' : active ? 'Rank ' + active.id : 'Idle'
  const service = active ? (time - active.start) / (active.reply - active.start) : 0
  return (
    <g transform={`translate(${x} 12)`}>
      <rect x="3" y="4" width="86" height="64" fill={navy} rx="7" />
      <rect width="86" height="64" fill="#d2d6f7" stroke={navy} strokeWidth="2" rx="7" />
      <rect x="6" y="6" width="74" height="45" fill={navy} rx="3" />
      <circle cx="11" cy="57" r="2.8" fill={drawing ? blue : active ? teal : '#777d96'} />
      <path d="M61 57h14" stroke={navy} strokeDasharray="2 2" strokeWidth="4" />
      {drawing ? (
        <g transform="translate(13 10)">
          {Array.from({ length: 10 }, (_, i) => (
            <g key={i} transform={`translate(0 ${i * 3.8})`}>
              <rect width={60 - i * 3} height="2.3" fill="#414b75" />
              <rect width={(60 - i * 3) * clamp(work / 8 - i)} height="2.3" fill={mint} />
            </g>
          ))}
          <path d={`M-2 ${work * 0.475}h64`} stroke="white" strokeWidth="1.5" />
        </g>
      ) : (
        <>
          <path d="M12 28h62" stroke="#566088" strokeDasharray="4 3" strokeWidth="2" />
          <rect x="12" y="43" width={62 * service} height="3" fill={mint} />
        </>
      )}
      <text x="43" y="86" fill={navy}>
        {activity}
      </text>
    </g>
  )
}

export function Machine({
  run,
  time,
  player,
  benchmark = false,
}: {
  run: Run
  time: number
  player?: Request
  benchmark?: boolean
}) {
  const container = useRef<HTMLDivElement>(null)
  const [small, setSmall] = useState(false)
  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => setSmall(entry!.contentRect.width < 430))
    observer.observe(container.current!)
    return () => observer.disconnect()
  }, [])
  const { arrived, waiting, done } = checkpoint(run, time)
  const active = arrived.find((r) => time >= r.start && time < r.reply)
  const latest = done.at(-1)
  const prep =
    benchmark && latest && !active && arrived.length < run.requests.length
      ? (time - latest.reply) / 3
      : undefined
  const width = small ? 356 : 560
  const machine = width - (small ? 153 : 187)
  const goal = width - 26
  const front = machine - 16
  const slot = (front - 62) / 16
  const slide = active ? 1 - clamp((time - active.start) / 1.15) : 0
  const title = benchmark ? 'Benchmark' : 'Tournament'
  const job = active
    ? 'Serving request ' + active.id
    : run.passes.some(([from, to]) => from <= time && time < to)
      ? 'Building the graphic'
      : 'Machine idle'

  // A token's travel is part of the interval it describes. Replies reach the
  // finish exactly at reply, including arrivals that never had to queue.
  function packet(r: Request) {
    const pinned = player === r
    const inLine = r.start > time
    const service = (time - r.start) / (r.reply - r.start)
    const source = r.ask === r.start ? 58 : front
    const entry = inLine ? (time - r.ask) / Math.min(4, r.start - r.ask) : 1
    const slotIndex = r.id - (active?.id ?? done.length) - 1 + slide
    const x = inLine
      ? blend(58, front - slot * slotIndex, entry)
      : service < 0.52
        ? blend(source, machine + 43, service / 0.52)
        : blend(machine + 43, goal, (service - 0.52) / 0.48)
    const overdue = time > r.ask + 50
    const color = overdue ? rust : inLine ? blue : teal
    const radius = pinned ? (small ? 7 : 11) : small && inLine ? 3.7 : 7
    return (
      <g key={r.id} data-request={r.id} transform={`translate(${x} 41)`}>
        <circle r={radius} fill={color} stroke="white" strokeWidth={pinned ? 2 : 1} />
        {pinned && (
          <>
            <path d="M0 -9v-10" stroke={color} strokeWidth="2" />
            <rect x="-18" y="-35" width="36" height="18" rx="4" fill={color} />
            <text y="-22" fill="white">
              P{r.id}
            </text>
          </>
        )}
        {(!small || !inLine) && r.id < 100 && (
          <text y="3.5" fill="white" style={{ fontSize: pinned ? 12 : 9 }}>
            {r.id}
          </text>
        )}
      </g>
    )
  }

  return (
    <div className="tl-machine" ref={container}>
      <div className="tl-label">
        <strong>{title}</strong>
        <span>
          {arrived.length} sent · {waiting.length} waiting · {done.length} back
        </span>
      </div>
      <svg
        viewBox={`0 0 ${width} ${benchmark ? 127 : 105}`}
        role="img"
        aria-label={`${title}. ${job}.${prep !== undefined ? ' Preparing the next request.' : ''}`}
      >
        <path d={`M32 41H${goal}`} stroke="#dce0f2" strokeWidth="12" />
        <path d={`M32 41H${goal}`} stroke="#868bad" strokeWidth="1.5" strokeDasharray="4 4" />
        <path
          d={`M55 36l5 5-5 5M${machine + 97} 36l5 5-5 5`}
          fill="none"
          stroke="#62688b"
          strokeWidth="2"
        />
        <Source script={benchmark} time={time} />
        <text x="26" y="98" fill={navy}>
          {benchmark ? 'Script' : 'Players'}
        </text>
        <text x={(front + 58) / 2} y="74" fill="#454b75">
          {benchmark
            ? prep !== undefined
              ? '3 ms prep'
              : time >= 1000
                ? 'Done'
                : active
                  ? 'In service'
                  : 'Await reply'
            : 'Every 5 ms'}
        </text>
        <Processor x={machine} run={run} time={time} active={active} />
        <g transform={`translate(${goal} 41)`}>
          <path d="M-17 1V-27h30v17h-30M-21 1h8" stroke={navy} fill="white" strokeWidth="2" />
          <path d="M-16 -26h7v7h-7zm14 0h7v7h-7zm-7 7h7v8h-7zm14 0h7v8H5z" fill={navy} />
          {latest && (
            <g>
              <rect
                x="-19"
                y="10"
                width="38"
                height="22"
                rx="4"
                fill={latest.latency > 50 ? rust : teal}
              />
              <text y="25" fill="white">
                #{latest.id}
              </text>
            </g>
          )}
          <text y="57" fill={navy}>
            Replies
          </text>
        </g>
        {waiting.map(packet)}
        {active && packet(active)}
        {benchmark && (
          <>
            <path
              d={`M${goal} 104v4q0 8-8 8H34q-8 0-8-8v-4`}
              stroke={prep !== undefined ? teal : '#969aba'}
              fill="none"
              strokeWidth="1.5"
              strokeDasharray={prep === undefined ? '4 3' : undefined}
            />
            <path d="M21 109l5-6 5 6" fill="none" stroke={teal} strokeWidth="2" />
            {prep !== undefined && (
              <circle
                cx={blend(goal, 26, prep)}
                cy="116"
                r="6"
                fill={teal}
                stroke="white"
                strokeWidth="2"
              />
            )}
          </>
        )}
      </svg>
    </div>
  )
}

export function PlayerTrace({
  player,
  time,
  deadline,
}: {
  player: Request
  time: number
  deadline: boolean
}) {
  const { id, ask, start, reply } = player
  const wait = Math.max(0, Math.min(time, start) - ask)
  const work = Math.max(0, Math.min(time, reply) - start)
  const due = ask + 50
  const late = Math.min(time, reply) > due
  const state =
    time < ask ? 'Not sent' : time < start ? 'Waiting' : time < reply ? 'In service' : 'Replied'
  return (
    <div className="tl-personal">
      <div className="tl-label">
        <strong>
          Player {id} · {state}
        </strong>
        <span>
          {time < ask ? 'Asks' : 'Asked'} at {ask} ms{deadline && ' · Due ' + due + ' ms'}
        </span>
      </div>
      <div className="tl-ribbon">
        <i style={{ width: wait + '%' }} />
        <i style={{ width: work + '%' }} />
        {deadline && (
          <b>
            <FlagTriangleRight />
          </b>
        )}
        <span style={{ left: wait + work + '%' }}>
          <Runner />
        </span>
      </div>
      <div className="tl-label">
        <span>
          {Math.floor(wait)} ms waiting · {Math.floor(work)} ms service
        </span>
        {deadline && (
          <strong style={{ color: late ? rust : teal }}>
            {late
              ? Math.floor(Math.min(time, reply) - due) < 1
                ? 'Just late'
                : Math.floor(Math.min(time, reply) - due) + ' ms late'
              : time >= reply
                ? 'On time'
                : time < ask
                  ? 'Not yet waiting'
                  : Math.ceil(due - time) + ' ms left'}
          </strong>
        )}
      </div>
    </div>
  )
}

export function Transport({
  clock,
  disabled = false,
  startLabel,
  resumeLabel,
  onReset,
}: {
  clock: ReturnType<typeof usePlayback>
  disabled?: boolean
  startLabel: string
  resumeLabel?: string
  onReset: () => void
}) {
  const { events, time, preview, playing, reduced, seek, setPlaying } = clock
  const end = time === 1000
  const back = [...events].reverse().find((event) => event.time < time)
  const next = events.find((event) => event.time > time)
  const label = preview
    ? startLabel
    : end
      ? 'Replay'
      : playing
        ? 'Pause'
        : (resumeLabel ?? (reduced ? 'Next event' : 'Resume'))
  function play() {
    if (preview || end) seek(0, !reduced)
    else if (reduced && next) seek(next.time)
    else setPlaying(!playing)
  }
  return (
    <div className="tl-transport">
      <div className="tl-time">
        <span>
          {preview ? 'Preview' : 'Elapsed'} · {time === 79.999 ? '79.999' : Math.floor(time)} ms
        </span>
        {preview && !reduced && (
          <button onClick={() => setPlaying(!playing)}>
            {playing ? <Pause /> : <Play />}
            {playing ? 'Pause preview' : 'Play preview'}
          </button>
        )}
        {!preview && (
          <input
            aria-label="Elapsed milliseconds"
            type="range"
            min="0"
            max="1000"
            step="1"
            value={Math.floor(time)}
            onChange={(e) => seek(e.target.valueAsNumber)}
          />
        )}
      </div>
      <div className={preview ? 'exercise-controls' : 'exercise-controls tl-inspect'}>
        <button className="button small" onClick={play} disabled={disabled}>
          {end ? <RotateCcw /> : !preview && playing ? <Pause /> : <Play />}
          {label}
        </button>
        {!preview && (
          <>
            <button
              aria-label="Previous event"
              disabled={!back}
              onClick={() => back && seek(back.time)}
            >
              <ChevronLeft />
            </button>
            <select
              aria-label="Inspect event"
              value={events.some((e) => e.time === time) ? time : ''}
              onChange={(e) => seek(Number(e.target.value))}
            >
              <option disabled value="">
                Inspect event
              </option>
              {events.map((event) => (
                <option key={event.time} value={event.time}>
                  {event.name}
                </option>
              ))}
            </select>
            <button
              aria-label="Skip to next event"
              disabled={!next}
              onClick={() => next && seek(next.time)}
            >
              <ChevronRight />
            </button>
          </>
        )}
        <button onClick={onReset}>Reset</button>
      </div>
    </div>
  )
}
