import { defaults, retries } from '../model'
import { Reset, Timeline, Transport, usePlayback, type LabProps } from './Playback'

const labels = ['Gateway', 'Service', 'Worker']
function Tree({ counts, stage }: { counts: number[]; stage: number }) {
  const depth = stage
  const x = (row: number) => [40, 153, 286, 428][row]
  const y = (i: number, count: number) => 143 + (i - (count - 1) / 2) * Math.min(234 / count, 62)
  const rows = [1, ...counts]
  return (
    <svg
      viewBox="0 0 540 300"
      role="img"
      aria-label={
        'One incoming request. ' +
        counts
          .slice(0, stage)
          .map((count, i) => labels[i] + ' makes ' + count + ' attempts.')
          .join(' ')
      }
    >
      {rows.map((count, d) => (
        <g key={d}>
          {d > 0 &&
            depth >= d &&
            Array.from({ length: count }, (_, i) => (
              <path
                key={i}
                pathLength="1"
                className="route-trace"
                d={`M${x(d - 1)} ${y(Math.floor((i * rows[d - 1]) / count), rows[d - 1])}C${x(d - 1) + 62} ${y(Math.floor((i * rows[d - 1]) / count), rows[d - 1])} ${x(d) - 62} ${y(i, count)} ${x(d)} ${y(i, count)}`}
                stroke={d === 3 ? '#ae680f' : '#565de9'}
                strokeWidth={d === 3 ? 1.4 : 2.1}
                fill="none"
              />
            ))}
          {depth >= d &&
            Array.from({ length: count }, (_, i) => (
              <circle
                className="arrival"
                key={i}
                cx={x(d)}
                cy={y(i, count)}
                r={d === 3 ? 3.5 : 6.5}
                fill={d === 3 ? '#ffcd59' : d === 0 ? '#fff' : '#4b50ec'}
                stroke="#252957"
                strokeWidth="1.3"
              />
            ))}
          <text x={x(d)} y="284" textAnchor="middle" fontSize="14" fontWeight="600">
            {[...labels, 'Database'][d]}
          </text>
          {depth >= d && (
            <g className="arrival">
              <text x={x(d) + 16} y={y(0, count) + 5} fontSize="17" fontWeight="720" fill="#232568">
                ×{count}
              </text>
            </g>
          )}
        </g>
      ))}
    </svg>
  )
}
export function Retries(props: LabProps) {
  const initial = defaults['05.11']
  const p = usePlayback(props, initial)
  const counts = retries(p.choice)
  const [gateway, service, total] = counts
  return (
    <div className="lab">
      <div className="lab-head">
        <span className="eyebrow">
          <span className="live-dot" />
          Call tree
        </span>
        <span className="lab-divider" />
        <span className="mono">1 request</span>
        <Reset
          reset={() => p.select(initial)}
          disabled={!p.stage && p.choice.every((n) => n === 3)}
        />
      </div>
      <div className="dotted">
        <Tree counts={counts} stage={p.stage} />
      </div>
      <div className="lab-pad">
        <div className="control-label">Attempts per call, including the first</div>
        <div className="attempts">
          {labels.map((label, i) => (
            <div key={label}>
              <span>{label}</span>
              <div className="segmented" role="group" aria-label={label}>
                {[1, 2, 3].map((n) => (
                  <button
                    key={n}
                    aria-pressed={p.choice[i] === n}
                    onClick={() => p.select(p.choice.map((v, j) => (j === i ? n : v)))}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="lab-action">
          <button className="text-link" onClick={() => p.select([3, 1, 1])}>
            Retry only at gateway
          </button>
          <Transport player={p} label="Trace calls" />
        </div>
      </div>
      <Timeline
        player={p}
        frames={[
          'Assume every attempt times out. How many calls reach the database?',
          `The gateway calls the service ${gateway} ${gateway === 1 ? 'time' : 'times'} for one request.`,
          `${gateway} × ${p.choice[1]} = ${service} calls to the worker. Each incoming call gets its own limit.`,
          `${p.choice.join(' × ')} = ${total} database ${total === 1 ? 'call' : 'calls'} at most. ${total === 1 ? 'The first failure goes straight back.' : `At 100 requests per second, that could mean ${(total * 100).toLocaleString('en-US')} calls per second at steady state.`}`,
        ]}
      />
    </div>
  )
}
