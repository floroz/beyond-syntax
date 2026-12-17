import { useId } from 'react'
import { Database, Packet } from './lessons/Network'

function ConcurrentTasks({ shade }: { shade: string }) {
  return (
    <g>
      <path d="m11 88 62 32 84-43-63-31Z" fill={shade} stroke="none" transform="translate(2 10)" />
      <path d="m9 78 63 32 84-43v10l-84 43-63-32Z" fill="#c6c8fe" />
      <path d="m72 110 84-43v10l-84 43Z" fill={shade} />
      <path d="m9 78 84-43 63 32-84 43Z" fill="#fffdf2" />
      {[0, 1].map((lane) => (
        <g key={lane} transform={`translate(${lane * 28} ${lane * 14})`}>
          <path d="m23 74 53-27-6-3 24-2-4 12-6-3-53 27Z" fill="#555bea" />
          <path d="m23 74 8 4 53-27v5L31 83l-8-4Z" fill="#b9bbff" />
          <g transform={lane ? 'translate(31 43)' : 'translate(66 25)'}>
            <path d="M-13 25 0 32l14-7-13-7Z" fill={shade} stroke="none" />
            <g transform="scale(1.45)">
              <Packet x={0} y={5} />
            </g>
          </g>
        </g>
      ))}
      <path d="M18 45h16m-8-8v16m93-27h14m-7-7v14m-7 80h14m-7-7v14" />
    </g>
  )
}

function Stopwatch({ shade }: { shade: string }) {
  return (
    <g transform="rotate(18 85 76)">
      <ellipse
        cx="104"
        cy="117"
        rx="53"
        ry="12"
        fill={shade}
        stroke="none"
        transform="rotate(-18 104 117)"
      />
      <path d="M76 30V13h13v17m24 7 9-12 8 7-10 12" fill="#b8bcff" />
      <rect x="69" y="7" width="27" height="11" rx="3" fill="#ffda59" />
      <circle cx="89" cy="76" r="51" fill="#3439b5" />
      <circle cx="89" cy="76" r="51" fill={shade} />
      <circle cx="81" cy="76" r="51" fill="#6168fa" />
      <circle cx="81" cy="76" r="42" fill="#fffdf2" />
      <path d="M81 76V39a37 37 0 0 1 36 45Z" fill="#ffda59" stroke="none" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M81 38v5" transform={`rotate(${i * 30} 81 76)`} />
      ))}
      <path d="m75 83 11-2 17-28Z" fill="#4047de" />
      <circle cx="81" cy="76" r="5" fill="#fffdf2" />
      <path d="M5 74h16M8 84h17M16 94h11m110-43h15m-7-8v16" strokeLinecap="round" />
    </g>
  )
}

function Replicas({ shade }: { shade: string }) {
  return (
    <g>
      <path d="M43 69v24l43 22 42-22V56M42 43l42-22 44 22" strokeDasharray="5 4" strokeWidth="2" />
      <g transform="translate(42 59) scale(.67)">
        <Database x={0} y={0} primary hatch={shade} />
      </g>
      <g transform="translate(126 59) scale(.67)">
        <Database x={0} y={0} primary={false} hatch={shade} />
      </g>
      <Packet x={84} y={21} />
      <Packet x={86} y={114} />
      <path d="M8 111h16m-8-8v16m116-14h14m-7-7v14" />
    </g>
  )
}

export function Illustration({ section }: { section: string }) {
  const id = useId()
  const shade = 'url(#' + id + ')'
  return (
    <svg
      viewBox="0 0 170 142"
      aria-hidden="true"
      className="illustration"
      stroke="#1b2147"
      strokeWidth="1.5"
      strokeLinejoin="round"
      fill="none"
    >
      <defs>
        <pattern
          id={id}
          width="3.3"
          height="3.3"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(32)"
        >
          <path d="M0 0V4" strokeWidth="1.25" stroke="#1b2147" />
        </pattern>
      </defs>
      {section === 'concurrency' ? (
        <ConcurrentTasks shade={shade} />
      ) : section === 'performance' ? (
        <Stopwatch shade={shade} />
      ) : section === 'data' ? (
        <g>
          <Database x={82} y={69} primary hatch={shade} />
          <Packet x={130} y={105} />
          <path d="M9 49h17m-8-9v18m102-31h18m-9-9v18M31 108h14m-7-7v14" />
        </g>
      ) : section === 'distributed' ? (
        <Replicas shade={shade} />
      ) : section === '01' || section === 'reliability' ? (
        <g>
          <path d="M10 108 90 137 161 107 82 78Z" fill={shade} stroke="none" />
          <path d="m9 96 53-32 31 11 31-19 33 12-2 37-64 26Z" fill="#d2d3ff" />
          <path d="m9 91 47-31 34 8 34-18 33 12-2 36-64 27Z" fill="#fffdf2" />
          <path d="m9 91 43-25 34 9 2 49Zm79-16 40-20-4 55" strokeDasharray="3 3" />
          <g transform="translate(71 53) rotate(34)">
            <path d="M-7 32v45c0 12 16 12 16 0V32" fill="#414ae3" />
            <path d="M-7 41H9v8H-7Z" fill="#ffda59" />
            <path d="M-4 54v22" stroke="white" />
            <circle r="39" cx="4" cy="-1" fill="#3439b5" />
            <circle r="39" fill="#626bf5" />
            <circle r="31" fill="#f3f5ff" />
            <path d="m-20 1 11-11 13 3 12-12M-18 12l11 9 13-9 13 3" strokeDasharray="2 3" />
            <circle r="12" fill="#ffda59" />
            <path d="M-6 0H6m-6-6V6M-27 4Q-28-19-7-25" strokeLinecap="round" />
          </g>
          <path d="M25 25 14 19m19-3L26 4m93 22 17-11m-14 19 14-2" />
        </g>
      ) : (
        <g>
          <path d="m18 107 61 30 80-39-62-30Z" fill={shade} stroke="none" />
          {[0, 1, 2].map((n) => (
            <g key={n} transform={`translate(84 ${91 - n * 28})`}>
              <path d="m-65 0 65-32 65 32v11L0 43l-65-32Z" fill={n === 1 ? '#2933c2' : '#c3c6ff'} />
              <path d="m-65 0 65 32v11l-65-32Z" fill={shade} />
              <path d="m-65 0 65-32 65 32L0 32Z" fill={n === 1 ? '#4c55e8' : '#f9f8ff'} />
              {n === 2 && (
                <>
                  <path d="m-40 1 20-10 20 10 20-10 20 10-20 10-20-10-20 10Z" fill="#434cea" />
                  <path d="m-19-10 19-9 19 9-19 10Z" fill="#ffd65d" />
                </>
              )}
              {[0, 1, 2].map((i) => (
                <circle
                  key={i}
                  cx={40 + i * 6}
                  cy={18 - i * 3}
                  r="1.8"
                  fill="#ffda59"
                  strokeWidth=".8"
                />
              ))}
            </g>
          ))}
          <path d="M10 23h18M19 14v18m126 82h15m-7-8v16M123 12h11m-5-6v12" />
        </g>
      )}
    </svg>
  )
}
