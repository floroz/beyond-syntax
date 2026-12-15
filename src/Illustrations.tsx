import { useId } from 'react'
import type { Section } from './model'

export function Illustration({ section }: { section: Section }) {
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
      {section === '01' ? (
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
