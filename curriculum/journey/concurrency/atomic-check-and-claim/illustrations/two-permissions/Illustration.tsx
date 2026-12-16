import { Sequence } from '../../../../shared/Sequence'
import './film.css'

const frames = [
  {
    label: 'First check',
    text: 'The list is empty. The first connection waits for its token check without reserving any bytes.',
  },
  {
    label: 'Second check',
    text: 'The second connection sees the same empty list. Its range also includes byte 750.',
  },
  {
    label: 'Reply to second',
    text: 'The second token passes first. The server records 500–1499 and gives that connection permission to write.',
  },
  {
    label: 'Reply to first',
    text: 'The server uses the first connection’s old check and adds 0–999. Both can now write bytes 500–999.',
  },
]

function Strip({ start, granted, active }: { start: number; granted: boolean; active: boolean }) {
  return (
    <div className="upload-track" aria-hidden="true">
      {active && (
        <div className="upload-film" data-granted={granted}>
          {[0, 1, 2, 3].map((frame) => (
            <svg key={frame} viewBox="0 0 56 34" preserveAspectRatio="xMidYMid slice">
              <rect width="56" height="34" fill="#eceefe" />
              <circle
                cx={12 + (frame + start) * 5}
                cy="11"
                r="6"
                fill={granted ? '#ffda73' : '#c5c7e1'}
              />
              <path
                d="M0 24 11 15 18 21 29 10 46 27 56 20V34H0Z"
                fill={granted ? '#a4a8f4' : '#c6c8df'}
              />
              <path
                d="M0 27 11 23 22 29 41 16 56 26V34H0Z"
                fill={granted ? '#6267d7' : '#9396ba'}
              />
            </svg>
          ))}
        </div>
      )}
    </div>
  )
}

function Request({ first, step }: { first?: boolean; step: number }) {
  const active = first || step >= 1
  const granted = step >= (first ? 3 : 2)
  return (
    <div className="upload-request">
      <div>
        <strong>{first ? 'First · 0–999' : 'Second · 500–1499'}</strong>
        <span data-granted={granted}>
          {granted ? 'Go ahead' : active ? 'Validating' : 'Not started'}
        </span>
      </div>
      <Strip start={first ? 0 : 2} granted={granted} active={active} />
    </div>
  )
}

export default function Illustration() {
  return (
    <Sequence title="Who can write byte 750?" frames={frames}>
      {(step) => (
        <div className="upload-race">
          <Request first step={step} />
          <div className="upload-pin">
            <strong>Byte 750</strong>
          </div>
          <Request step={step} />
          <div className="upload-list">
            <span>Claims on file</span>
            {step < 2 ? 'Empty' : <b>500–1499</b>}
            {step === 3 && <b>0–999</b>}
          </div>
        </div>
      )}
    </Sequence>
  )
}
