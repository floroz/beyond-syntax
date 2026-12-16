import { Sequence } from '../../../../shared/Sequence'
import './bath.css'

const frames = [
  {
    label: 'Handover announced',
    text: 'Grant 18 wins. In each run the board has only seen updates through 15. Both passengers wait.',
  },
  {
    label: 'First delivery',
    text: '16 posts platform 2 in the first run. In the other, 18 posts platform 4. Each passenger follows the first number they see.',
  },
  {
    label: 'Second delivery',
    text: '18 replaces 2 with 4 on the left. On the right, 16 loses to 18. Both boards now say 4, but one passenger went the wrong way.',
  },
]

function Flap({ platform }: { platform: number }) {
  return (
    <g>
      <rect x="101" y="46" width="31" height="34" rx="3" fill="#14182c" stroke="#82859c" />
      <text x="116.5" y="73" className="bath-platform">
        {platform || '–'}
      </text>
      <path d="M101 63h31" stroke="#31354a" />
    </g>
  )
}

function Run({ oldFirst, step }: { oldFirst: boolean; step: number }) {
  const grant = oldFirst ? 16 : 18
  const side = oldFirst ? -1 : 1
  const highest = step === 0 ? 15 : step === 1 ? grant : 18
  return (
    <g transform={`translate(${oldFirst ? 6 : 164},0)`}>
      <text x="72" y="21">
        {grant} first
      </text>
      <path d="M26 30v10m92-10v10" strokeWidth="3" />
      <rect x="3" y="39" width="138" height="49" rx="5" fill="#303348" />
      <text x="51" y="58" className="bath-service">
        17:26
      </text>
      <text x="51" y="78" className="bath-dest">
        Bath
      </text>
      <Flap platform={0} />
      {step >= 1 && (
        <g className="bath-accepted">
          <Flap platform={oldFirst ? 2 : 4} />
        </g>
      )}
      {step === 2 && oldFirst && (
        <g className="bath-accepted">
          <Flap platform={4} />
        </g>
      )}
      <text x="72" y="107" key={highest} className={highest === 15 ? '' : 'bath-record'}>
        Highest {highest}
      </text>
      {step > 0 && (
        <g key={`delivery-${step}`} className="bath-delivery">
          <path d="M51 111h42v24H51Z" fill="#fffdf8" />
          <path d="M51 111l21 13 21-13" fill="none" />
          <rect x="59" y="113" width="26" height="20" rx="3" fill="#ffdb8d" />
          <text x="72" y="128">
            {step === 1 ? grant : oldFirst ? 18 : 16}
          </text>
        </g>
      )}
      <text x="72" y="131" key={step} className={step ? 'bath-record' : ''}>
        {step === 0
          ? 'Blank'
          : step === 1
            ? `${grant} accepted`
            : oldFirst
              ? '18 accepted'
              : '16 rejected'}
      </text>
      <g transform="translate(0 153)">
        {[-1, 1].map((dir) => (
          <g key={dir} transform={`translate(${72 + dir * 49},0)`}>
            <path d="M-21 25h42l4 55h-50Z" fill="#d9dcf5" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path
                key={i}
                d={`M${-21 - i * 0.6} ${31 + i * 8}h${42 + i * 1.2}`}
                stroke="#737999"
              />
            ))}
            <rect x="-15" y="-8" width="30" height="29" rx="3" fill="#373a93" />
            <text x="0" y="13" className="bath-stair">
              {dir === -1 ? 2 : 4}
            </text>
          </g>
        ))}
        {step >= 1 && (
          <path
            d={`M72 96Q${72 + side * 49} 96 ${72 + side * 49} 72`}
            stroke="#3b3fa0"
            strokeWidth="2.5"
            strokeDasharray="4 4"
            fill="none"
            className="bath-trail"
          />
        )}
        <g transform={`translate(${step ? 72 + side * 49 : 72} ${step ? 56 : 95})`}>
          <g className={step ? (oldFirst ? 'bath-left' : 'bath-right') : ''}>
            <ellipse cy="15" rx="13" ry="3" fill="#adb2dc" stroke="none" />
            <path d="M-4 0l-3 14m11-14 3 14" strokeWidth="4" fill="none" />
            <path d="M-7 1l2-14h10l2 14Z" fill="#ffbd5b" />
            <path d="M-6-10l-6 10m18-10 5 10" strokeWidth="3" />
            <circle cy="-18" r="6" fill="#efbaa1" />
            <path d="M-6-18a6 6 0 0 1 12 0l-3-3-4 3Z" fill="#282d49" />
            <rect x="-6" y="-10" width="12" height="11" rx="3" fill="#716cee" />
          </g>
        </g>
      </g>
      <text x="72" y="288" className={step ? 'bath-route' : ''}>
        {step ? (oldFirst ? 'Took stairs 2' : 'Took stairs 4') : 'Waiting'}
      </text>
    </g>
  )
}

export default function Illustration() {
  return (
    <Sequence title="Two arrivals at the departure board" frames={frames}>
      {(step) => (
        <svg
          className="bath-station"
          viewBox="0 0 314 298"
          role="img"
          aria-label={`Two delivery orders for the 17:26 to Bath. ${frames[step]!.text}`}
        >
          <path d="M157 7v284" stroke="#afb1cd" strokeDasharray="3 5" />
          <Run oldFirst step={step} />
          <Run oldFirst={false} step={step} />
        </svg>
      )}
    </Sequence>
  )
}
