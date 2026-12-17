import { useId } from 'react'
import { readModel } from '../model'
import type { Choice } from '../model'

const ink = '#1d2240'
const blue = '#3c44e5'
const ivory = '#fffef6'

export function Computer({
  hatch,
  version,
  screen,
}: {
  hatch: string
  version?: number
  screen?: string
}) {
  return (
    <g
      transform="translate(24 47)"
      stroke={ink}
      strokeWidth="1.7"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d="M1 134 81 173 167 130 87 90Z" fill={hatch} stroke="none" />
      <path d="M18 106 88 140 132 118 62 84Z" fill={ivory} />
      <path d="M18 106v12l70 34v-12Z" fill="#efeee5" />
      <path d="M88 140v12l44-22v-12Z" fill="#c5c6e7" />
      <path d="M88 140v12l44-22v-12Z" fill={hatch} />
      <path d="M93 144l33-16m-77-2 17 8" fill="none" strokeWidth="1" />
      <path d="M34 99v9l49 24 31-15v-10" fill="#b9bbd4" />
      <path
        d="M24 28Q24 24 29 22L67 3Q72 1 77 4L134 32Q139 34 139 40V94Q139 100 134 102L95 122Z"
        fill={ivory}
      />
      <path d="M98 54 138 35Q140 38 139 44V95Q139 100 135 102L94 123Z" fill="#dadbf1" />
      <path d="M98 54 138 35Q140 38 139 44V95Q139 100 135 102L94 123Z" fill={hatch} />
      <g transform="matrix(1 .49 0 1 23 19)">
        <rect x="0" y="0" width="76" height="72" rx="8" fill={ivory} />
        <rect x="7" y="7" width="62" height="49" rx="6" fill="#bbbede" />
        <rect x="10" y="9" width="59" height="47" rx="6" fill={blue} />
        {version || screen ? (
          <text
            x="39"
            y="39"
            fill="white"
            fontSize={screen ? 17 : 21}
            fontWeight="600"
            stroke="none"
            textAnchor="middle"
          >
            {screen ?? `v${version}`}
          </text>
        ) : (
          <g fill="none" stroke="white" strokeWidth="3.1">
            <path d="m27 23 10 9-10 9m15 0h11" />
          </g>
        )}
        <path d="M49 63h13" fill="none" />
        <rect x="9" y="61" width="6" height="4" fill="#ffd34a" strokeWidth="1.2" />
      </g>
      <g strokeWidth="1.1">
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} d={`M${108 + i * 3.1} ${60 - i * 1.52}v16`} />
        ))}
      </g>
      <path d="M0 130 21 119 83 150 62 161Z" fill={ivory} />
      <path d="M0 130v5l62 31 21-11v-5l-21 11Z" fill="#cdcee3" />
      <path d="m62 161v5" fill="none" />
      <g transform="matrix(1 .5 -1 .5 21 122)" strokeWidth="0.9" fill="#c7c9ed">
        {[0, 5, 10].map((y, i) => (
          <g key={y}>
            {Array.from({ length: 10 }, (_, k) =>
              i === 2 && k > 1 && k < 7 ? null : (
                <rect
                  key={k}
                  x={k * 5.5}
                  y={y}
                  width={i === 2 && k === 1 ? 32 : 4}
                  height="3.1"
                  rx=".5"
                />
              ),
            )}
          </g>
        ))}
      </g>
      <path d="M133 120c35 6 22 17-2 20-16 2-17 4-17 10" fill="none" strokeWidth="1.4" />
      <path d="M102 154q8-11 17-5l6 4q4 5-6 10l-6 1-10-5q-3-1-1-5Z" fill={ivory} />
      <path d="m107 150 13 7m-6-4 5-3" strokeWidth="1" />
    </g>
  )
}

export function Database({
  x,
  y,
  primary,
  hatch,
}: {
  x: number
  y: number
  primary: boolean
  hatch: string
}) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={ink} strokeWidth="1.8" strokeLinejoin="round">
      <ellipse cx="9" cy="36" rx="57" ry="24" fill={hatch} stroke="none" />
      {[2, 1, 0].map((n) => (
        <g key={n} transform={`translate(0 ${n * 20 - 27})`}>
          <path d="M-45 0v17a45 18 0 0 0 90 0V0Z" fill={primary ? blue : '#eeedf9'} />
          <path
            d="M-45 0v17a45 18 0 0 0 36 17V0Z"
            fill={primary ? '#252db6' : '#bcbfee'}
            stroke="none"
          />
          <path d="M-45 0v17a45 18 0 0 0 38 17V0Z" fill={hatch} stroke="none" />
          <ellipse rx="45" ry="18" fill={primary ? '#767bff' : '#fffefa'} />
          <path d="M-45 0v17a45 18 0 0 0 90 0V0" fill="none" />
          <circle cx="23" cy="22" r="2.25" fill={primary ? '#fff9b5' : blue} strokeWidth=".8" />
          <circle cx="32" cy="19" r="2.25" fill={primary ? ivory : blue} strokeWidth=".8" />
        </g>
      ))}
      <ellipse
        cy="-27"
        rx="36"
        ry="12.8"
        fill="none"
        strokeWidth="1"
        stroke={primary ? '#dcdfff' : '#adaed0'}
      />
      <path d="m-13-27 13-6 13 6-13 6Z" fill={primary ? ivory : '#c6c8fe'} strokeWidth="1.2" />
    </g>
  )
}

export function Packet({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={ink} strokeWidth="1.35" strokeLinejoin="round">
      <path d="m-10-5 10-5 10 5v10L0 10l-10-5Z" fill="#ffd353" />
      <path d="m0 0 10-5V5L0 10Z" fill="#ffa72e" />
      <path d="m-10-5 10 5 10-5-10-5Z" fill="#fff0a5" />
    </g>
  )
}

function Tag({ x, y, title, version }: { x: number; y: number; title: string; version: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <text fontSize="16" fontWeight="650" fill={ink}>
        {title}
      </text>
      <rect
        x="66"
        y="-16"
        width="40"
        height="22"
        rx="6"
        fill={version === 42 ? '#e4e6ff' : '#f7efcf'}
        stroke={version === 42 ? '#c2c6fc' : '#e4d7a6'}
      />
      <text
        x="86"
        y="0"
        textAnchor="middle"
        className="svg-mono"
        fontSize="13"
        fill={version === 42 ? '#3135b7' : '#6d4a0d'}
      >
        v{version}
      </text>
    </g>
  )
}

export function Network({ choice, stage }: { choice: Choice; stage: number }) {
  const pattern = useId()
  const hatch = 'url(#' + pattern + ')'
  const [route, slow] = choice
  const { version, time, replay, dispatch } = readModel(route, slow)
  const done = stage === 3
  const elapsed = done ? time : stage === 2 ? dispatch : 0
  const applied = elapsed >= replay
  const sleeping = route === 3 && stage === 1
  const badge = sleeping
    ? '100 ms pause'
    : stage === 1 && route === 2
      ? 'Need v42'
      : elapsed + ' ms'
  const primary = route === 1
  const toPrimary = 'M148 134 273 71'
  const toReplica = 'M155 146 248 192Q255 196 265 192L331 159Q339 155 347 159L400 185'
  const active = stage > 0
  return (
    <svg
      viewBox="0 0 560 262"
      className="network"
      role="img"
      aria-label={`${active ? badge + '. ' : ''}Your browser, primary at version 42, nearby replica at version ${applied ? 42 : 41}.${done ? ' Returned version ' + version + '.' : ''}`}
    >
      <defs>
        <pattern
          id={pattern}
          width="4.3"
          height="4.3"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(32)"
        >
          <path d="M0 0V5" stroke={ink} strokeWidth="1.35" />
        </pattern>
      </defs>
      <g fill="none" stroke="#656988" strokeWidth="1.7" strokeDasharray="5 5">
        <path d={toPrimary} />
        <path d={toReplica} />
        <path d="M347 83 443 131" />
      </g>
      {active && !sleeping && (
        <path
          d={primary ? toPrimary : toReplica}
          stroke={blue}
          strokeWidth="3"
          fill="none"
          className={done ? '' : 'route-trace'}
          pathLength="1"
        />
      )}
      <Computer hatch={hatch} version={done ? version : undefined} />
      <Database x={306} y={66} primary hatch={hatch} />
      <Database x={443} y={165} primary={applied} hatch={hatch} />
      <Tag x={369} y={42} title="Primary" version={42} />
      <Tag x={390} y={243} title="Replica" version={applied ? 42 : 41} />
      <text x="107" y="245" textAnchor="middle" fontSize="16" fontWeight="650" fill={ink}>
        Your browser
      </text>
      {!applied && (
        <g className="packet">
          <Packet x={388} y={103} />
        </g>
      )}
      {active && (
        <g transform="translate(255 132)" key={badge}>
          <rect
            x="-63"
            y="-17"
            width="126"
            height="34"
            rx="17"
            stroke={sleeping ? '#d2ad46' : '#c6c8ef'}
            fill={sleeping ? '#fff5cd' : '#edeeff'}
          />
          <text
            y="6"
            textAnchor="middle"
            fill={sleeping ? '#724402' : '#262a9b'}
            className="svg-mono"
            style={{ fontSize: 15 }}
          >
            {badge}
          </text>
        </g>
      )}
      {active && !done && !sleeping && (
        <g
          className={primary ? 'go-primary' : 'go-replica'}
          key={stage}
          transform={
            stage === 2
              ? 'translate(155 146)'
              : primary
                ? 'translate(262 77)'
                : 'translate(400 185)'
          }
          style={{ animationDirection: stage === 2 ? 'reverse' : 'normal' }}
        >
          <Packet x={0} y={0} />
        </g>
      )}
      <g stroke={ink} strokeWidth="1.4" fill="none" strokeLinecap="round">
        <path d="m365 86 8 10m-15-5 7 8M35 64l-7-10m16 6-3-11m-13 23-10-5" />
      </g>
    </svg>
  )
}
