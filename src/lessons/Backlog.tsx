import { Button } from '#ui/Button'
import { QueueScene } from './Scenes'
import { backlog, defaults } from '../model'
import { Reset, Timeline, Transport, usePlayback, type LabProps } from './Playback'
const x = (day: number) => 60 + day * 20.8
const y = (size: number) => 234 - size * 0.19

function QueueChart({ avoided, clear, day }: { avoided: number; clear: number; day: number }) {
  const start = backlog(avoided, clear, 0)
  const total = backlog(avoided, clear, day)
  const baseline = backlog(0, clear, day)
  return (
    <svg
      viewBox="0 0 540 280"
      role="img"
      aria-label={`Day ${day}. ${total} pending cases. At the old rate there would be ${baseline} after the same initial cleanup.`}
    >
      {[0, 200, 400, 600, 800, 1000].map((n) => (
        <g key={n}>
          <path
            d={`M60 ${y(n)}H476`}
            stroke={n === 600 ? '#9395a9' : '#d6d7e2'}
            strokeDasharray={n === 600 ? '4 4' : ''}
          />
          <text x="48" y={y(n) + 5} textAnchor="end" fill="#575969" fontSize="13">
            {n}
          </text>
        </g>
      ))}
      {[0, 5, 10, 15, 20].map((d) => (
        <text key={d} x={x(d)} y="260" textAnchor="middle" fill="#575969" fontSize="13">
          Day {d}
        </text>
      ))}
      {clear === 1 && (
        <path
          d={`M60 ${y(600)}V${y(start)}`}
          stroke="#b36b16"
          strokeWidth="4"
          strokeDasharray="4 3"
        />
      )}
      {avoided > 0 && day > 0 && (
        <path
          d={`M60 ${y(start)}L${x(day)} ${y(baseline)}`}
          fill="none"
          stroke="#797d9d"
          strokeDasharray="6 5"
          strokeWidth="2.5"
        />
      )}
      <path d={`M60 ${y(start)}L${x(day)} ${y(total)}V234H60Z`} fill="#454be825" />
      <path d={`M60 ${y(start)}L${x(day)} ${y(total)}`} stroke="#393edd" strokeWidth="4" />
      <circle cx="60" cy={y(600)} r="5" fill="#fffdf4" stroke="#272a4a" strokeWidth="2" />
      <g transform={`translate(${x(day)} ${y(total)})`}>
        <circle r="7" fill="#393edd" stroke="white" strokeWidth="2" />
        <rect x="-32" y="-38" width="64" height="26" rx="6" fill="#373cdc" />
        <text y="-19" textAnchor="middle" fill="white" fontSize="16" fontWeight="600">
          {total}
        </text>
      </g>
    </svg>
  )
}

export function Backlog(props: LabProps) {
  const initial = defaults['01.03']
  const p = usePlayback(props, '01.03')
  const [avoided, clear] = p.choice
  const day = Math.max(0, p.stage - 1) * 5
  const total = backlog(avoided, clear, day)
  const delta = 20 - avoided
  return (
    <div className="lab">
      <div className="lab-head">
        <span className="eyebrow">
          <span className="live-dot" />
          Pending cases
        </span>
        <span className="lab-divider" />
        <span className="mono">Day {day} / 20</span>
        <Reset reset={() => p.select(initial)} disabled={!p.stage && clear === 1 && !avoided} />
      </div>
      <div className="dotted">
        {!p.stage ? (
          <QueueScene avoided={avoided} clear={clear} />
        ) : (
          <QueueChart day={day} avoided={avoided} clear={clear} />
        )}
      </div>
      <div className="lab-pad">
        <div className="inline-control">
          <span>One-time cleanup</span>
          <div className="segmented">
            {[0, 1].map((n) => (
              <Button key={n} onClick={() => p.select([avoided, n])} aria-pressed={clear === n}>
                {n ? 'Clear 400' : 'None'}
              </Button>
            ))}
          </div>
        </div>
        <label className="inline-control" htmlFor="avoided">
          Returns prevented each day <output>{avoided}</output>
        </label>
        <input
          id="avoided"
          type="range"
          min="0"
          max="30"
          step="1"
          value={avoided}
          onChange={(e) => p.select([e.target.valueAsNumber, clear])}
        />
        <div className="lab-action">
          <span>
            {120 - avoided} in − 100 out ={' '}
            <b>
              {delta > 0 ? '+' : ''}
              {delta}/day
            </b>
          </span>
          <Transport player={p} label="Run 20 days" />
        </div>
      </div>
      <Timeline
        player={p}
        frames={[
          'Start with 600. Choose whether to clear cases now and how many returns to prevent.',
          clear
            ? 'The contractor clears 400 cases. That leaves 200 before the first workday.'
            : 'No cleanup. The team starts with all 600 cases.',
          ...[5, 10, 15].map(
            (d) =>
              `Day ${d} · ${total} pending. ${avoided ? 'The dashed line shows the old rate after the same start.' : 'Every workday adds another 20 cases.'}`,
          ),
          `Day 20 · ${total} pending. ${delta === 0 ? 'The queue holds steady.' : delta < 0 ? 'The team now clears more than it receives.' : clear && !avoided ? 'The whole backlog is back.' : `The queue is growing by ${delta} a day.`}`,
        ]}
      />
    </div>
  )
}
