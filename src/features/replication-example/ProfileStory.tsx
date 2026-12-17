import { useId } from 'react'
import { Sequence } from '../../../curriculum/journey/shared/Sequence'
import { Computer, Database, Packet } from '../../lessons/Network'

const frames = [
  { label: 'Edit', text: 'You send York to the primary. Both databases still show Leeds.' },
  {
    label: 'Saved',
    text: 'The primary confirms York. The replica still answers queries with Leeds.',
  },
  {
    label: 'Refresh',
    text: 'The app reads from the nearby replica. Leeds is back on your screen.',
  },
  {
    label: 'Catch-up',
    text: 'The replica applies York. Your browser keeps the answer it already received.',
  },
] as const

export function Hatch({ id }: { id: string }) {
  return (
    <defs>
      <pattern
        id={id}
        width="4.3"
        height="4.3"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(32)"
      >
        <path d="M0 0V5" stroke="#1d2240" strokeWidth="1.35" />
      </pattern>
    </defs>
  )
}

const paths = ['M148 134L272 72', 'M155 146L255 196L340 155L402 186', 'M356 86L428 122']

function Scene({ step }: { step: number }) {
  const pattern = useId()
  const hatch = 'url(#' + pattern + ')'
  const primary = step > 0 ? 'York' : 'Leeds'
  const replica = step === 3 ? 'York' : 'Leeds'
  const screen = step === 0 ? 'York' : step === 1 ? 'Saved' : 'Leeds'
  const active = step < 2 ? 0 : step - 1
  return (
    <svg
      viewBox="0 0 536 278"
      role="img"
      aria-label={`Browser shows ${screen}. Primary shows ${primary}. Replica shows ${replica}.`}
    >
      <Hatch id={pattern} />
      {paths.map((path, i) => (
        <path
          key={path}
          d={path}
          fill="none"
          stroke={i === active ? '#393edd' : '#8486a7'}
          strokeWidth={i === active ? 3 : 1.8}
          strokeDasharray={i === active ? undefined : '5 5'}
        />
      ))}
      <Database hatch={hatch} primary={step > 0} x={306} y={65} />
      <g className="profile-label">
        <text x="100" y="239" textAnchor="middle">
          Your screen
        </text>
        <text x="377" y="45">
          Primary
        </text>
        <text x="377" y="72" className="profile-city">
          {primary}
        </text>
        <text x="443" y="247" textAnchor="middle">
          Replica
        </text>
      </g>
      <g key={'arrival-' + step} className="profile-label" data-arrival={step}>
        {(step === 1 || step === 2) && (
          <g className="profile-prior">
            <Computer hatch={hatch} screen={step === 1 ? 'York' : 'Saved'} />
            <text x="100" y="266" textAnchor="middle" className="profile-city">
              {step === 1 ? 'York' : 'Saved'}
            </text>
          </g>
        )}
        <g className={step === 1 || step === 2 ? 'profile-arrived' : undefined}>
          <Computer hatch={hatch} screen={screen} />
          <text x="100" y="266" textAnchor="middle" className="profile-city">
            {screen}
          </text>
        </g>
        {step === 3 && (
          <g className="profile-prior">
            <Database hatch={hatch} primary={false} x={443} y={171} />
            <text x="443" y="273" textAnchor="middle" className="profile-city">
              Leeds
            </text>
          </g>
        )}
        <g className={step === 3 ? 'profile-arrived' : undefined}>
          <Database hatch={hatch} primary={step === 3} x={443} y={171} />
          <text x="443" y="273" textAnchor="middle" className="profile-city">
            {replica}
          </text>
        </g>
      </g>
      <g key={step} className="profile-flight" data-step={step}>
        <Packet x={0} y={0} />
      </g>
    </svg>
  )
}

export function ProfileStory() {
  return (
    <Sequence title="One save, two copies" frames={frames}>
      {(step) => <Scene step={step} />}
    </Sequence>
  )
}
