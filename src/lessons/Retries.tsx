import { Button } from '#ui/Button'
import { RetryScene } from './Scenes'
import { defaults, retries } from '../model'
import { Reset, Timeline, Transport, usePlayback, type LabProps } from './Playback'

const labels = ['Gateway', 'Service', 'Worker']
function Tree({ counts, stage }: { counts: ReturnType<typeof retries>; stage: number }) {
  const depth = stage
  const x = (row: number) => 58 + 138 * row
  const y = (i: number, count: number) => 154 + (i - (count - 1) / 2) * Math.min(210 / count, 62)
  const rows = [1, ...counts]
  function branch(column: number, index: number, count: number) {
    const parents = rows[column - 1] ?? 1
    const parentIndex = Math.floor((index * parents) / count)
    const from = x(column - 1),
      to = x(column)
    const start = y(parentIndex, parents),
      end = y(index, count)
    return `M${from} ${start} C${from + 62} ${start} ${to - 62} ${end} ${to} ${end}`
  }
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
                d={branch(d, i, count)}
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
          <text x={x(d)} y="284" textAnchor="middle" fontSize="16" fontWeight="600">
            {[...labels, 'Database'][d]}
          </text>
          <g transform={`translate(${x(d)} 25)`}>
            <rect
              x="-29"
              y="-16"
              width="58"
              height="32"
              rx="9"
              fill={depth < d ? '#e4e6f4' : d === 3 ? '#ffda65' : '#3e46d9'}
            />
            <text
              textAnchor="middle"
              y={6}
              fontSize="18"
              fontWeight="700"
              fill={depth < d || d === 3 ? '#232568' : 'white'}
            >
              {depth < d ? '…' : '×' + count}
            </text>
          </g>
        </g>
      ))}
    </svg>
  )
}
export function Retries(props: LabProps) {
  const initial = defaults['05.11']
  const p = usePlayback(props, '05.11')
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
        {!p.stage ? <RetryScene limits={p.choice} /> : <Tree counts={counts} stage={p.stage} />}
      </div>
      <div className="lab-pad">
        <div className="control-label">Attempts per call, including the first</div>
        <div className="attempts">
          {labels.map((label, i) => (
            <div key={label}>
              <span>{label}</span>
              <div className="segmented" role="group" aria-label={label}>
                {[1, 2, 3].map((n) => (
                  <Button
                    key={n}
                    aria-pressed={p.choice[i] === n}
                    onClick={() => {
                      const limits: typeof p.choice = [...p.choice]
                      limits[i] = n
                      p.select(limits)
                    }}
                  >
                    {n}
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="lab-action">
          <Button variant="text" onClick={() => p.select([3, 1, 1])}>
            Retry only at gateway
          </Button>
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
