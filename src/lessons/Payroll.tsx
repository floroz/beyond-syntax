import { Button } from '#ui/Button'
import { PayrollScene } from './Scenes'
import { clock, defaults, payroll } from '../model'
import { Reset, Timeline, Transport, usePlayback, type LabProps } from './Playback'

const x = (t: number) => 45 + (t - 30) * 4.45

function PayrollChart({
  interval,
  approval,
  stage,
}: {
  interval: number
  approval: number
  stage: number
}) {
  const { rows } = payroll(interval, approval)
  return (
    <svg
      viewBox="0 0 540 264"
      role="img"
      aria-label={rows
        .map(
          (r, i) =>
            `Payment ${i ? 'B' : 'A'} approved ${clock(r.approved)}${stage >= 2 ? ', imported ' + clock(r.imported) : ''}${stage === 3 ? ', submitted ' + clock(r.submitted) + (r.onTime ? ' on time' : ' too late') : ''}`,
        )
        .join('. ')}
    >
      <rect x={x(60)} y="42" width={x(130) - x(60)} height="175" fill="#efe9e2" fillOpacity=".75" />
      <path d={`M${x(60)} 35V220`} stroke="#a95716" strokeWidth="1.7" strokeDasharray="5 4" />
      <text x={x(60)} y="26" textAnchor="middle" fill="#8b4600" fontSize="14" fontWeight="650">
        16:00 cutoff
      </text>
      {[30, 60, 90, 120].map((t) => (
        <text
          className="svg-mono"
          key={t}
          fill="#585a69"
          x={x(t)}
          y="244"
          textAnchor="middle"
          style={{ fontSize: 14 }}
        >
          {clock(t)}
        </text>
      ))}
      {rows.map((r, i) => {
        const y = i ? 173 : 88
        const color = r.onTime ? '#393edd' : '#9a4f07'
        const approved = x(r.approved)
        const imported = x(r.imported)
        const submitted = x(r.submitted)
        return (
          <g key={i}>
            <text x="17" y={y + 5} fontSize="15" fontWeight="700">
              {i ? 'B' : 'A'}
            </text>
            <path d={`M45 ${y}H490`} stroke="#c3c4d2" strokeWidth="2" />
            {Array.from({ length: Math.floor(130 / interval) }, (_, k) => (k + 1) * interval)
              .filter((t) => t >= 30)
              .map((t) => (
                <path
                  key={t}
                  d={`M${x(t)} ${y - 6}v12`}
                  stroke={stage ? '#85879b' : '#b9bace'}
                  strokeWidth="1.3"
                />
              ))}
            {stage >= 2 && (
              <>
                <path
                  d={`M${approved} ${y}H${imported}`}
                  className="route-trace"
                  pathLength="1"
                  stroke="#8286dd"
                  strokeWidth="5"
                />
                <rect x={imported - 5} y={y - 5} width="10" height="10" fill="#363dd6" />
              </>
            )}
            {stage === 3 && (
              <g className="arrival">
                <path d={`M${imported} ${y}H${submitted}`} stroke={color} strokeWidth="5" />
                <circle cx={submitted} cy={y} r="7" stroke="white" fill={color} strokeWidth="2" />
                <text
                  x={i ? Math.max(submitted, x(60) + 68) : submitted}
                  textAnchor={r.submitted > 110 ? 'end' : 'middle'}
                  y={y + 28}
                  fill={color}
                  fontSize="14.5"
                  fontWeight="650"
                >
                  {clock(r.submitted)} · {r.onTime ? 'On time' : 'Missed'}
                </text>
              </g>
            )}
            <circle cx={approved} cy={y} r="6" fill="#fffdf5" stroke="#202243" strokeWidth="2.5" />
            <text
              x={i ? approved + 8 : Math.min(approved - 4, x(60) - 119)}
              y={y - 17}
              fontSize="14"
              fontWeight="560"
            >
              {clock(r.approved)} approved
            </text>
          </g>
        )
      })}
    </svg>
  )
}
export function Payroll(props: LabProps) {
  const initial = defaults['01.01']
  const p = usePlayback(props, '01.01')
  const [interval, approval] = p.choice
  const {
    rows: [a, b],
    locked,
  } = payroll(interval, approval)
  return (
    <div className="lab">
      <div className="lab-head">
        <span className="eyebrow">
          <span className="live-dot" />
          Payroll run
        </span>
        <span className="lab-divider" />
        <span className="mono">2 adjustments</span>
        <Reset
          reset={() => p.select(initial)}
          disabled={!p.stage && interval === 5 && approval === 32}
        />
      </div>
      <div className="dotted">
        {!p.stage ? (
          <PayrollScene interval={interval} approval={approval} />
        ) : (
          <PayrollChart interval={interval} approval={approval} stage={p.stage} />
        )}
      </div>
      <div className="lab-pad">
        <div className="inline-control">
          <span>Import every</span>
          <div className="segmented">
            {[60, 15, 5].map((n) => (
              <Button key={n} aria-pressed={interval === n} onClick={() => p.select([n, approval])}>
                {n} min
              </Button>
            ))}
          </div>
        </div>
        <div className="inline-control">
          <span>A approved at</span>
          <div className="segmented">
            {[32, 48].map((n) => (
              <Button key={n} onClick={() => p.select([interval, n])} aria-pressed={approval === n}>
                {clock(n)}
              </Button>
            ))}
          </div>
        </div>
        <div className="lab-action">
          <span>
            Ledger locked <b>{locked}%</b> of the hour
          </span>
          <Transport player={p} label="Run payroll" />
        </div>
      </div>
      <Timeline
        player={p}
        frames={[
          'Pick a schedule. Each payment needs eight minutes from import to bank submission.',
          'Each tick marks an import. Only approved adjustments can join a run.',
          `A enters at ${clock(a.imported)}. B misses the cutoff before it even enters at ${clock(b.imported)}.`,
          a.onTime
            ? `A makes it with ${60 - a.submitted} minutes to spare. B is already late at approval.`
            : 'Both miss. A was ready, but the next import starts at the cutoff.',
        ]}
      />
    </div>
  )
}
