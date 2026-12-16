import { Sequence } from '../../../../shared/Sequence'
import './font-request.css'

const frames = [
  {
    label: '0 ms',
    text: 'Both servers start build 37. Only the suspending call gives the loop its thread back.',
  },
  {
    label: '12 ms',
    text: 'Both browsers ask for progress. One request waits at the server. The free thread starts its 40 ms report.',
  },
  {
    label: '52 ms',
    text: 'The suspending server replies with the build number. The supplier still has the font.',
  },
  {
    label: '120 ms',
    text: 'The font arrives. The blocked thread can finally start the report. The other server can resume its build.',
  },
  {
    label: '160 ms',
    text: 'The blocking server finishes the same 40 ms of work. Its browser waited 108 ms longer for the same answer.',
  },
]

function FontFile({ sent }: { sent: boolean }) {
  return (
    <svg viewBox="0 0 74 68" aria-hidden="true">
      <g transform="rotate(-8 33 33)" stroke="#24264f" strokeWidth="1.7" strokeLinejoin="round">
        <path d="M12 8h39l12 12v44H12z" fill="#9ea5fa" />
        <path d="M8 4h39l12 12v44H8z" fill="#fffdf5" />
        <path d="M47 4v12h12" fill="#c6cafe" />
        <path d="M14 44h39M14 24h39" stroke="#cacce4" strokeWidth="1" />
        <text x="14" y="44" fontFamily="Georgia, serif" fontSize="30" fill="#252954" stroke="none">
          Aa
        </text>
      </g>
      {sent && (
        <g className="font-sent" stroke="#24264f" strokeWidth="2">
          <circle cx="57" cy="50" r="13" fill="#ffda71" />
          <path d="m51 50 4 4 8-9" fill="none" />
        </g>
      )}
    </svg>
  )
}

function Download({ step, blocking }: { step: number; blocking: boolean }) {
  const starts = blocking ? 3 : 1
  const working = step === starts
  const replied = step > starts
  const pending = step > 0 && !replied
  const blocked = blocking && step < starts
  const action = working
    ? 'Preparing report'
    : blocked
      ? 'In download'
      : step < 3
        ? 'Free'
        : 'Can run build'
  return (
    <div className="font-run">
      <strong>{blocking ? 'Blocking' : 'Suspending'} call</strong>
      <div className="font-browser">
        <div>Browser</div>
        <span>{replied ? 'Build 37 started' : pending ? 'Waiting…' : 'No request'}</span>
        {step === starts + 1 && (
          <span aria-hidden="true" className="font-before">
            Waiting…
          </span>
        )}
      </div>
      <div className="font-wire" aria-hidden="true">
        {(step === 1 || step === starts + 1) && (
          <svg key={step} viewBox="0 0 26 20" className={replied ? 'font-reply' : 'font-ask'}>
            <rect
              x="1"
              y="1"
              width="24"
              height="18"
              rx="3"
              fill={replied ? '#ffda71' : '#fffdf5'}
            />
            <path d="m2 3 11 8 11-8" fill="none" />
          </svg>
        )}
      </div>
      <div className="font-thread" data-busy={working} data-blocked={blocked}>
        <div>Server thread</div>
        <span>{action}</span>
        {step === 1 && !blocking && (
          <span aria-hidden="true" className="font-before">
            Free
          </span>
        )}
      </div>
    </div>
  )
}

export default function Illustration() {
  return (
    <Sequence title="Two ways to wait for a font" frames={frames}>
      {(step) => (
        <div className="font-trial">
          <div className="font-supplier">
            <FontFile sent={step >= 3} />
            <div>
              <strong>Font supplier</strong>
              <br />
              {step < 3 ? 'Sends at 120 ms' : 'Sent at 120 ms'}
            </div>
            <b>{frames[step]!.label}</b>
          </div>
          <Download step={step} blocking />
          <Download step={step} blocking={false} />
        </div>
      )}
    </Sequence>
  )
}
