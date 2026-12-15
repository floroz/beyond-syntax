import { useId, type ReactNode } from 'react'
import { clock, type Choice } from '../model'

const ink = '#1c2144'
const paper = '#fffef6'
const blue = '#4249e3'
const pale = '#d7d9ff'
const yellow = '#ffda65'

function Scene({
  label,
  height,
  children,
}: {
  label: string
  height: number
  children: ReactNode
}) {
  const id = useId()
  return (
    <svg
      viewBox={`0 0 540 ${height}`}
      role="img"
      aria-label={label}
      fill={ink}
      className="scene"
      style={{ '--shade': 'url(#' + id + ')' } as React.CSSProperties}
    >
      <defs>
        <pattern
          id={id}
          width="4"
          height="4"
          patternTransform="rotate(32)"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 0V4" stroke={ink} strokeWidth="1.25" />
        </pattern>
      </defs>
      {children}
    </svg>
  )
}

function Arrow({ x, y, width }: { x: number; y: number; width: number }) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      stroke={ink}
      strokeWidth="1.6"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={'M0 0h' + width} strokeDasharray="5 6" />
      <path d={`M${width - 7} -5l8 5-8 5`} />
    </g>
  )
}

function Sheet({
  x,
  y,
  angle = 0,
  checked = false,
}: {
  x: number
  y: number
  angle?: number
  checked?: boolean
}) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${angle})`}
      stroke={ink}
      strokeWidth="1.8"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path
        d="M-25-37h36l20 20v58h-56Z"
        stroke="none"
        fill="var(--shade)"
        transform="translate(5 4)"
      />
      <path d="M-26-37h36l19 19v58h-55Z" fill={paper} />
      <path d="M10-37v19h19" fill={pale} />
      <path d="M-16-22h13m-13 12h33M-16 0h33m-33 10h18" strokeWidth="1.6" />
      {checked ? (
        <>
          <circle cx="18" cy="24" r="15" fill={yellow} />
          <path d="m11 24 5 5 10-11" fill="none" strokeWidth="3" />
        </>
      ) : (
        <path d="M-16 22H9" stroke={blue} strokeWidth="4" />
      )}
    </g>
  )
}

function Stack({ cleanup }: { cleanup: boolean }) {
  return (
    <g transform="translate(268 129)" stroke={ink} strokeWidth="1.6" strokeLinejoin="round">
      <path d="m-73 26 90 44 73-36-90-45Z" fill="var(--shade)" stroke="none" />
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i} transform={`translate(${(i % 3) * 1.5} ${26 - i * 6.7})`}>
          <path d="m-72 0 65-32 78 39v6L6 45l-78-39Z" fill={paper} />
          <path d="M-72 0 6 39 71 7v6L6 45l-78-39Z" fill={i > 2 && cleanup ? '#a6abff' : pale} />
          <path d="m-72 0 78 39v6l-78-39Z" fill={i > 2 && cleanup ? blue : 'var(--shade)'} />
          {i === 9 && (
            <>
              <path d="m-47 1 36-18 17 9-36 18Z" fill={blue} />
              <path d="m-21 14 40-20m-30 25 40-20m-31 25L19 13" />
            </>
          )}
        </g>
      ))}
      {cleanup && (
        <g transform="translate(69 -24)">
          <path d="M-7 13h-14m14 0v41h-14" stroke={blue} fill="none" strokeWidth="2.5" />
          <rect x="-7" y="21" width="57" height="25" rx="6" fill={yellow} />
          <text x="21" y="39" textAnchor="middle" stroke="none" fontWeight="680" fontSize="16">
            −400
          </text>
        </g>
      )}
    </g>
  )
}
export function QueueScene({ avoided, clear }: { avoided: number; clear: number }) {
  return (
    <Scene
      height={280}
      label={`600 pending. ${120 - avoided} enter daily, 100 leave. ${clear ? 'Clear 400 before the first day.' : 'No cleanup.'}`}
    >
      <Arrow x={121} width={61} y={128} />
      <Arrow x={395} width={31} y={128} />
      <Sheet x={74} y={120} angle={-12} />
      <Stack cleanup={Boolean(clear)} />
      <Sheet x={465} y={120} angle={9} checked />
      <g fontSize="19" fontWeight="670" textAnchor="middle">
        <text x="75" y="221">
          {120 - avoided} in
        </text>
        <text x="270" y="221">
          600 pending
        </text>
        <text x="468" y="221">
          100 out
        </text>
        <g fontSize="15" fill="#52576f" fontWeight="480">
          <text x="75" y="244">
            per day
          </text>
          <text x="270" y="244">
            before cleanup
          </text>
          <text x="468" y="244">
            per day
          </text>
        </g>
      </g>
    </Scene>
  )
}

function Tower({ x, count, symbol }: { x: number; count: number; symbol: number }) {
  return (
    <g transform={`translate(${x} 131)`} stroke={ink} strokeLinejoin="round" strokeWidth="1.6">
      <path d="m-42 26 47 23 50-24L8 1Z" stroke="none" fill="var(--shade)" />
      {Array.from({ length: count }, (_, i) => (
        <g key={i} transform={`translate(0 ${15 - i * 18})`}>
          <path d="M-39 0 0-19 39 0v14L0 33l-39-19Z" fill={pale} />
          <path d="M0 19 39 0v14L0 33Z" fill={blue} />
          <path d="M-39 0 0 19v14l-39-19Z" fill="var(--shade)" />
          <path d="M-39 0 0-19 39 0 0 19Z" fill={paper} />
          <path d="M9 22l17-8" stroke="#fff" strokeWidth="1.4" />
          <circle cx="31" cy="11" r="2" fill={yellow} strokeWidth=".8" />
          {symbol === 0 ? (
            <path d="M-18 1 2-9m-4 18L18-1" stroke={blue} strokeWidth="4" />
          ) : symbol === 1 ? (
            <path d="M-14 0 0-7 14 0 0 7Z" fill={yellow} />
          ) : (
            <ellipse rx="12" ry="6" fill={blue} />
          )}
        </g>
      ))}
    </g>
  )
}

export function RetryScene({ limits }: { limits: Choice }) {
  return (
    <Scene
      height={300}
      label={`Gateway, service and worker have limits of ${limits.join(', ')} attempts per incoming call.`}
    >
      <text x="270" y="38" textAnchor="middle" fill="#515672" fontWeight="550" fontSize="16">
        One request · three retry policies
      </text>
      {limits.map((count, i) => (
        <g key={i}>
          <Tower x={65 + i * 135} count={count} symbol={i} />
          <Arrow x={112 + i * 135} y={137} width={38} />
        </g>
      ))}
      <g transform="translate(470 130)" stroke={ink} strokeLinejoin="round" strokeWidth="1.7">
        <ellipse cx="9" cy="38" rx="42" ry="16" stroke="none" fill="var(--shade)" />
        {[2, 1, 0].map((i) => (
          <g key={i} transform={`translate(0 ${i * 18 - 20})`}>
            <path d="M-36 0v17a36 14 0 0 0 72 0V0Z" fill={blue} />
            <ellipse rx="36" ry="14" fill="#8589fc" />
            <circle cx="20" cy="19" r="2" strokeWidth="1" fill={yellow} />
          </g>
        ))}
      </g>
      {['Gateway', 'Service', 'Worker', 'Database'].map((name, i) => (
        <g key={name} textAnchor="middle">
          <text x={65 + i * 135} y="222" fontSize="18" fontWeight="640">
            {name}
          </text>
          <text x={65 + i * 135} y="246" fontSize="16" fill="#4a5070">
            {i === 3 ? '? calls' : limits[i] + (limits[i] === 1 ? ' attempt' : ' attempts')}
          </text>
        </g>
      ))}
    </Scene>
  )
}

export function PayrollScene({ interval, approval }: { interval: number; approval: number }) {
  return (
    <Scene
      height={264}
      label={`A approved at ${clock(approval)}, B approved at 16:02. Imports every ${interval} minutes. Bank cutoff 16:00.`}
    >
      {[approval, 62].map((time, i) => (
        <g key={i} transform={`translate(29 ${46 + 94 * i})`} stroke={ink} strokeWidth="1.6">
          <rect x="5" y="5" width="167" height="72" rx="9" fill="var(--shade)" stroke="none" />
          <rect width="167" height="72" rx="9" fill={paper} />
          <rect x="13" y="16" width="39" height="39" rx="6" fill={i ? yellow : pale} />
          <g stroke="none">
            <text x="32" y="43" fontSize="21" fontWeight="690" textAnchor="middle">
              {i ? 'B' : 'A'}
            </text>
            <text x="68" y="29" fontSize="15">
              Approved
            </text>
            <text x="68" y="53" fontSize="20" fontWeight="700">
              {clock(time)}
            </text>
          </g>
        </g>
      ))}
      <path
        d="M209 82h31q12 0 12 12v72q0 10-12 10h-31"
        fill="none"
        stroke={ink}
        strokeWidth="1.8"
        strokeDasharray="5 5"
      />
      <Arrow x={252} y={129} width={76} />
      <g transform="translate(420 103)" stroke={ink} strokeWidth="2" strokeLinejoin="round">
        <circle cx="7" cy="5" r="61" fill="var(--shade)" stroke="none" />
        <circle r="61" fill={blue} />
        <circle r="52" fill={paper} />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M0-46v7" transform={`rotate(${i * 30})`} />
        ))}
        <path d="M0-36V0L24 14" strokeWidth="4" strokeLinecap="round" fill="none" />
        <circle r="5" fill={yellow} />
      </g>
      <text x="420" y="201" textAnchor="middle" fontSize="19" fontWeight="670">
        16:00 cutoff
      </text>
      <text x="268" y="238" textAnchor="middle" fontSize="16" fill="#505673">
        Import every {interval} min · allow 8 min for submission
      </text>
    </Scene>
  )
}
