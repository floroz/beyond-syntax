import { useId } from 'react'
import { isPin, type Job, type Run } from './calendar.ts'

const shops = [
  [32, 35],
  [143, 94],
  [234, 30],
  [350, 99],
] as const

export function RouteMap({ runs, now }: { runs: Run[]; now: number }) {
  const pattern = useId()
  const done = runs.filter((r) => r.end <= now).map((r) => r.id)
  const batches = done.filter((id) => !isPin(id)).length
  const pins = done.length - batches
  const route = pins === 2
  return (
    <div className="bp-map">
      <svg viewBox="0 0 380 126" aria-hidden="true">
        <defs>
          <pattern
            id={pattern}
            width="82"
            height="48"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-13)"
          >
            <rect width="82" height="48" fill="#fffdf8" />
            <path fill="#e0e0d9" d="M2 2H30V46H2ZM34 2H80V23H34ZM34 27H55V46H34ZM59 27H80V46H59Z" />
            <path fill="#cecfc9" d="M6 6H14V35H6ZM17 6H25V21H17ZM39 7H65V15H39ZM63 31H76V41H63Z" />
          </pattern>
        </defs>
        <rect width="380" height="126" fill={`url(#${pattern})`} />
        <path d="M-5 109L61 94L70 133H-5ZM247-2H327L334 26L258 43Z" fill="#c1dcc0" />
        <path d="M147-12C198 42 152 77 236 139" fill="none" stroke="#f8fbf8" strokeWidth="33" />
        <path d="M147-12C198 42 152 77 236 139" fill="none" stroke="#9bd1e7" strokeWidth="24" />
        <path
          d="M-10 91L107 64L114 79L234 51L239 68L390 33"
          stroke="#bbbdb6"
          strokeWidth="13"
          fill="none"
        />
        <path
          d="M-10 91L107 64L114 79L234 51L239 68L390 33"
          stroke="#fffef9"
          strokeWidth="10"
          fill="none"
        />
        {route && (
          <path
            className="bp-path"
            d="M64 74L107 64L114 79L234 51L239 68L309 52"
            stroke="var(--primary)"
            strokeWidth="5"
            fill="none"
            strokeLinejoin="round"
            strokeLinecap="round"
            pathLength="1"
          />
        )}
        {shops.map(([x, y], i) => {
          const id = String(i + 1) as Job
          const returned = done.includes(id)
          return (
            <g key={id} transform={`translate(${x} ${y})`}>
              {returned ? (
                <g className="bp-appear">
                  <rect
                    x="-13"
                    y="-9"
                    width="26"
                    height="20"
                    rx="2"
                    fill="#fff7df"
                    stroke="#613e26"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M-13-15H13L16-6Q12-2 8-6Q4-2 0-6Q-4-2-8-6Q-12-2-16-6Z"
                    fill="#bc571f"
                    stroke="#613e26"
                    strokeWidth="1.5"
                  />
                  <path d="M-10-14L-12-6H-8L-6-14ZM2-14L3-6H7L6-14Z" fill="#fff2cf" />
                  <text textAnchor="middle" y="8" fill="#613e26" fontSize="13" fontWeight="800">
                    {id}
                  </text>
                </g>
              ) : (
                <rect
                  x="-13"
                  y="-13"
                  width="26"
                  height="24"
                  rx="3"
                  stroke="#71685c"
                  strokeWidth="1.8"
                  strokeDasharray="4 3"
                  fill="#fffdf8"
                  fillOpacity=".75"
                />
              )}
            </g>
          )
        })}
        {(['A', 'B'] as const).map((id, i) => (
          <g key={id} transform={i ? 'translate(309 52)' : 'translate(64 74)'}>
            {done.includes(id) ? (
              <g className="bp-appear">
                <path
                  d="M0 0C-3-5-15-16-15-24A15 15 0 1 1 15-24C15-16 3-5 0 0Z"
                  fill="var(--primary)"
                  stroke="white"
                  strokeWidth="2"
                />
                <text y="-18" fontSize="16" fill="white" fontWeight="800" textAnchor="middle">
                  {id}
                </text>
              </g>
            ) : (
              <g>
                <circle
                  r="12"
                  stroke="#595a79"
                  strokeWidth="1.6"
                  strokeDasharray="3 2"
                  fill="#fffef9"
                />
                <text textAnchor="middle" y="5" fill="#454561" fontSize="15" fontWeight="700">
                  {id}
                </text>
              </g>
            )}
          </g>
        ))}
        <g
          transform={route ? 'translate(155 55)' : 'translate(38 89)'}
          stroke="#191a26"
          strokeWidth="2"
          strokeLinejoin="round"
          fill="none"
        >
          <circle cx="-9" cy="3" r="6" fill="#fffef9" />
          <circle cx="10" cy="3" r="6" fill="#fffef9" />
          <path d="M-9 3L-4-5H6L0 3H-9M0 3L-6-9M-10-9H-3M10 3L5-10H10" />
        </g>
      </svg>
      <div className="bp-row">
        <strong>
          {route ? 'Route ready' : `${pins}/2 pins`}
          {!route && pins === 1 && ` · ${done.includes('A') ? 'A' : 'B'} only`}
        </strong>
        <span>{batches}/4 shop batches</span>
      </div>
    </div>
  )
}
