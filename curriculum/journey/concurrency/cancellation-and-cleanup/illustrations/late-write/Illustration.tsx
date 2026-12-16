import { Sequence } from '../../../../shared/Sequence'
import './write.css'

const frames = [
  {
    label: '0 ms',
    text: 'The piano driver can write into this rental until its read finishes. No audio has arrived.',
  },
  {
    label: '50 ms',
    text: 'The display shows “Waiting for audio”. The handler returns the array. The piano read is still pending.',
  },
  {
    label: '51 ms',
    text: 'The drums rent those same six bytes. Their driver writes both channels and finishes.',
  },
  {
    label: '54 ms',
    text: 'The piano driver writes three bytes and reports success. Only the left half of the drum frame changes.',
  },
  {
    label: '55 ms',
    text: 'The mixer copies the drums’ rental. The drum track now has piano on the left and drums on the right.',
  },
]

function Piano() {
  return (
    <svg viewBox="0 0 116 70" fill="none" stroke="#26264f" strokeWidth="1.7" strokeLinejoin="round">
      <rect x="4" y="12" width="108" height="51" rx="4" fill="#797fe7" />
      <rect x="4" y="7" width="108" height="51" rx="4" fill="#aaaeff" />
      <rect x="12" y="20" width="92" height="33" rx="1" fill="#fffefa" />
      {[25, 38, 51, 64, 77, 90].map((x) => (
        <path key={x} d={`M${x} 20v33`} strokeWidth="1.25" />
      ))}
      {[25, 38, 64, 77, 90].map((x) => (
        <rect key={x} x={x - 3.5} y="20" width="7" height="20" fill="#29294e" rx="1" />
      ))}
      <path d="M12 14h13m4 0h6M92 14h12" />
    </svg>
  )
}

function Drums() {
  return (
    <svg viewBox="0 0 116 70" fill="none" stroke="#34304d" strokeWidth="1.7" strokeLinejoin="round">
      <path d="M15 27v25a43 12 0 0 0 86 0V27" fill="#fdbe6d" />
      <path d="M15 45a43 12 0 0 0 86 0M15 31a43 12 0 0 0 86 0" />
      <ellipse cx="58" cy="27" rx="43" ry="12" fill="#ffe1a6" />
      <ellipse cx="58" cy="27" rx="38" ry="8" fill="#fffef6" strokeWidth="1.2" />
      <path d="m18 35 10 18 14-11 16 15 16-15 14 11 10-18" />
      <path d="m12 6 36 22M103 4 66 28" strokeWidth="5.6" strokeLinecap="round" />
      <path d="m12 6 36 22M103 4 66 28" stroke="#ffe3ad" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

export default function Illustration() {
  return (
    <Sequence title="Follow one rental into the drum track" frames={frames}>
      {(step) => (
        <div className="late-write" aria-hidden="true">
          <div className="late-source">
            <Piano />
            <strong>Piano</strong>
            <span>{step < 3 ? 'Read pending' : 'Read finished'}</span>
          </div>
          <div className="late-source">
            <Drums />
            <strong>Drums</strong>
            <span>{step < 2 ? 'No rental' : 'Read finished'}</span>
          </div>
          <div className="late-cables">
            {step < 4 && (
              <div data-from="piano" data-active={step === 3}>
                {step === 3 && <span>3 bytes</span>}
              </div>
            )}
            {step === 2 && (
              <div data-from="drums" data-active>
                <span>6 bytes</span>
              </div>
            )}
          </div>
          <div className="late-array">
            <strong>
              {step === 0 ? 'Piano rental' : step === 1 ? 'Back in the pool' : 'Drums’ rental'}
            </strong>
            <div className="late-bytes">
              {['Left', 'Right'].map((side, i) => {
                const source = step < 2 ? '' : step >= 3 && i === 0 ? 'Piano' : 'Drums'
                return (
                  <div key={side}>
                    {side}
                    <div key={source} data-source={source}>
                      {[0, 1, 2].map((n) => (
                        <span key={n}>{source.charAt(0) || '·'}</span>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
          <div className="late-track">
            <strong>Drum track at the mixer</strong>
            {step === 4 ? (
              <div>
                <span>Left · Piano</span>
                <span>Right · Drums</span>
              </div>
            ) : (
              <span>Waiting for the copy</span>
            )}
          </div>
        </div>
      )}
    </Sequence>
  )
}
