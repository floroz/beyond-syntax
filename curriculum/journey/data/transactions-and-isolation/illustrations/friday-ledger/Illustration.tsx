import { Sequence } from '../../../../shared/Sequence'
import './friday.css'

const frames = [
  {
    label: 'Check',
    text: 'Both copies check the empty Friday before either writes. Each first query finds no runs.',
  },
  {
    label: 'Write',
    text: 'Each copy adds its run and approves its submission. Only the writer sees its own changes so far.',
  },
  {
    label: 'Commit 81',
    text: 'Door gets a green light for 14:00 to 15:00. The snapshot for 92 still excludes run 81.',
  },
  {
    label: 'Commit 92',
    text: 'Sink gets 14:30 to 15:30. The bench rule allows both runs. Two teams now need the only meter from 14:30 to 15:00.',
  },
]

function Meter() {
  return (
    <svg viewBox="0 0 106 86" stroke="#27294e" strokeWidth="2" fill="none" strokeLinejoin="round">
      <path d="M60 63v6c0 21 41 17 41-1 0-13-19-9-14-23s11-15 11-27" />
      <path d="M94 19h8v-9h-8z" fill="#ffca77" />
      <path d="M96 10V4m4 6V4" />
      <rect x="5" y="10" width="70" height="62" rx="8" fill="#d48636" />
      <rect x="5" y="5" width="70" height="62" rx="8" fill="#ffd484" />
      <rect x="12" y="13" width="56" height="32" rx="3" fill="#fffefa" />
      <path d="M18 29q22-23 44 0M22 25l3 4m15-10v5m15 5 3-4" strokeWidth="1.5" />
      <path d="M40 40 29 24" stroke="#ab4535" />
      <circle cx="40" cy="40" r="2" fill="#27294e" />
      <circle cx="18" cy="56" r="4" fill="#8387e8" />
      <circle cx="60" cy="56" r="4" fill="#27294e" />
      <path d="m35 52 3 8 2-6 2 6 3-8" />
    </svg>
  )
}

export default function Illustration() {
  return (
    <Sequence title="Two green lights for one meter" frames={frames}>
      {(step) => (
        <div className="friday-ledger" aria-hidden="true">
          <div className="friday-slips">
            {[81, 92].map((id, i) => (
              <div key={id}>
                <strong>Copy for {id}</strong>
                <span>First check</span>
                <b>No runs</b>
                <div data-saved={step >= 2 + i}>
                  {step === 0 ? 'No writes' : step >= 2 + i ? 'Committed' : 'Private writes'}
                  <span>{step ? 'Run + approval' : 'Pending'}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="friday-book">
            <strong>Friday · committed runs</strong>
            <div className="friday-grid">
              <div className="friday-hours">
                {['14:00', '14:30', '15:00', '15:30'].map((time) => (
                  <span key={time}>{time}</span>
                ))}
              </div>
              <div className="friday-lane">{step >= 2 && <b>81 · Door</b>}</div>
              <div className="friday-lane">{step >= 3 && <b>92 · Sink</b>}</div>
              {step === 3 && <i />}
            </div>
          </div>
          <div className="friday-demand">
            <Meter />
            <div>
              <strong>14:30 – 15:00</strong>
              <span key={step}>
                {step < 2 ? 'No promises yet' : step === 2 ? 'Door only' : 'Door and Sink'}
              </span>
            </div>
          </div>
        </div>
      )}
    </Sequence>
  )
}
