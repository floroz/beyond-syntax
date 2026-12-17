import { Sequence } from '../../../../shared/Sequence'
import './split.css'

const frames = [
  {
    label: 'Request',
    text: 'Dock needs two reservations. Actor 7 on Cedar’s shard and the stage on Dock’s shard are both free.',
  },
  {
    label: 'First commit',
    text: 'Cedar saves the actor reservation for Dock. The stage is still free.',
  },
  {
    label: 'Link fails',
    text: 'Actor 7’s diary on Cedar’s shard is booked for Dock. The stage on Dock’s shard is still free because the second write failed.',
  },
]

function Calendar({ stage, booked }: { stage: boolean; booked: boolean }) {
  return (
    <g transform={`translate(${stage ? 169 : 9} 78)`}>
      <path d="M4 5h140v70H4Z" fill="#c6cae7" stroke="none" />
      <rect width="140" height="70" rx="4" fill="#fffdf8" />
      {stage ? (
        <>
          <path d="M0 0h140v12H0Z" fill="#33365c" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} d={`M${23 * i + 3} 11l10-10h9l-10 10Z`} fill="#fffdf8" stroke="none" />
          ))}
        </>
      ) : (
        <>
          <path d="M0 12h140" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <path key={i} d={`M${20 * i + 10} -4v11`} strokeWidth="2.7" />
          ))}
        </>
      )}
      <text x="70" y="34">
        {stage ? 'Dock stage' : 'Actor 7’s diary'}
      </text>
      <rect
        x="7"
        y="40"
        width="126"
        height="24"
        rx="3"
        stroke="none"
        fill={booked ? '#393d94' : '#e7e8f7'}
      />
      <text x="70" y="58" style={{ fill: booked ? '#fff' : '#31345e' }}>
        {booked ? 'Booked' : 'Free'}
      </text>
      <path d="M70 75v8" strokeWidth="2" />
      <rect y="83" width="140" height="35" rx="5" fill="#d7d9f9" />
      <circle cx="12" cy="100" r="4" fill="#ffce78" />
      <text x="77" y="106">
        {stage ? 'Dock shard' : 'Cedar shard'}
      </text>
    </g>
  )
}

export default function Illustration() {
  return (
    <Sequence title="One shoot needs two calendars" frames={frames}>
      {(step) => (
        <svg
          className="split-booking"
          viewBox="0 0 320 209"
          role="img"
          aria-label={frames[step]!.text}
        >
          <text x="160" y="19">
            Friday · 17:20–17:45
          </text>
          <path d="M160 25v10H79v15m81-15h79v15" fill="none" strokeDasharray="4 3" />
          {step > 0 && <path d="m73 44 6 6 6-6" fill="none" />}
          {step === 2 && <path d="M232 36l14 14m-14 0 14-14" stroke="#ab3c1b" strokeWidth="3" />}
          <text x="79" y="67">
            {step ? 'Write saved' : 'First write'}
          </text>
          <text x="239" y="67" style={{ fill: step === 2 ? '#95371c' : undefined }}>
            {step === 2 ? 'Write failed' : 'Second write'}
          </text>
          <Calendar stage={false} booked={step > 0} />
          <Calendar stage booked={false} />
        </svg>
      )}
    </Sequence>
  )
}
