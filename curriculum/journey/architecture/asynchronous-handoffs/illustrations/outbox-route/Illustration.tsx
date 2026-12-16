import { Sequence } from '../../../Sequence'
import './outbox.css'

const frames = [
  { label: '0 ms', text: 'The upload has arrived. A restart now would leave the database empty.' },
  {
    label: '10 ms',
    text: 'The portal saves the file and a pending receipt with mail ID M7 in one commit.',
  },
  {
    label: '10 ms',
    text: 'The browser gets Saved. The worker starts sending M7, and the user can leave.',
  },
  {
    label: '110 ms',
    text: 'The provider accepts M7 and issues confirmation #81. The portal still has a pending row.',
  },
  {
    label: '110 ms',
    text: 'The worker records #81. Now the portal knows the provider accepted M7.',
  },
]

function Cabinet({ committed, complete }: { committed: boolean; complete: boolean }) {
  return (
    <div className="ob-cabinet">
      <strong>Portal database</strong>
      <div className="ob-drawer">
        {committed && (
          <div className="ob-records">
            <div>
              <svg viewBox="0 0 52 48" aria-hidden="true">
                <path d="M5 8h29l8 9v28H5Z" fill="#b9bcf6" />
                <path d="M11 3h26l10 10v27H11Z" fill="#fffefa" />
                <path d="M37 3v10h10" fill="#c6c8fe" />
                <path d="M17 11h11m-11 7h22m-22 5h22m-22 5h16" stroke="#6467ac" />
                <path d="m31 35 4-4 3 3 3-2" />
              </svg>
              <span>
                Tax.pdf<strong>Saved</strong>
              </span>
            </div>
            <div>
              <svg viewBox="0 0 52 48" aria-hidden="true">
                <path
                  d="M4 13h44v30l-4-3-4 3-4-3-4 3-4-3-4 3-4-3-4 3-4-3-4 3-4-3Z"
                  fill="#ffdb75"
                />
                <path d="M4 13V9q0-5 5-5h34q5 0 5 5v4Z" fill="#fffefa" />
                <path d="M10 19h8v8h-8zM23 20h18m-18 6h12m-25 7h25" />
              </svg>
              <span>
                Mail M7
                <strong key={String(complete)} className={complete ? 'ob-proof' : ''}>
                  {complete ? 'Done · #81' : 'Pending'}
                </strong>
              </span>
            </div>
          </div>
        )}
        {!committed && <span>Neither record saved</span>}
      </div>
    </div>
  )
}

function Route({ direction, label }: { direction?: 'reply' | 'send' | 'return'; label: string }) {
  return (
    <div className="ob-route" data-direction={direction} aria-hidden="true">
      <span>{label}</span>
      {direction && (
        <svg key={direction} viewBox="0 0 32 24">
          <rect
            x="1"
            y="1"
            width="30"
            height="22"
            rx="3"
            fill={direction === 'send' ? '#ffdb75' : '#fffefa'}
          />
          {direction === 'send' ? (
            <path d="m2 3 14 11L30 3" />
          ) : (
            <path d="m10 12 4 4 8-9" stroke="#4248c5" strokeWidth="3" />
          )}
        </svg>
      )}
    </div>
  )
}

function Browser({ saved }: { saved: boolean }) {
  return (
    <div>
      <svg viewBox="0 0 142 96" aria-hidden="true">
        <rect x="12" y="10" width="124" height="81" rx="7" fill="#b5b8f6" />
        <rect x="7" y="5" width="124" height="81" rx="7" fill="#fffefa" />
        <path d="M7 23h124" />
        {[17, 24, 31].map((x) => (
          <circle key={x} cx={x} cy="14" r="1.6" fill="#555ac7" stroke="none" />
        ))}
        <path d="M44 14h76" stroke="#bfc2ed" strokeWidth="4" />
        <path d="M21 33h14l5 5v15H21Z" fill="#d2d4ff" />
        <path d="M35 33v5h5m-15 4h11m-11 5h8" strokeWidth="1.3" />
        <text x="77" y="48">
          Tax.pdf
        </text>
        <g key={String(saved)} className={saved ? 'ob-arrival' : ''}>
          <rect
            x="20"
            y="59"
            width="98"
            height="19"
            rx="4"
            fill={saved ? '#454acf' : '#e5e6f4'}
            stroke="none"
          />
          <text x="69" y="74" fill={saved ? 'white' : '#292b52'}>
            {saved ? 'Saved' : 'Waiting'}
          </text>
        </g>
      </svg>
      <strong>Browser</strong>
      <span className={saved ? 'ob-arrival' : undefined}>
        {saved ? 'Saved at 10 ms' : 'Awaiting reply'}
      </span>
    </div>
  )
}

function Mailbox({ accepted }: { accepted: boolean }) {
  return (
    <div>
      <svg viewBox="0 0 142 96" aria-hidden="true">
        <path d="M17 80h109l8 7H9Z" fill="#acaef7" />
        <path d="M16 81V34q0-22 22-22h66q23 0 23 22v47Z" fill="#8589f3" />
        <path d="M16 81V34q0-22 23-22t23 22v47Z" fill="#c9ccff" />
        <path d="M23 74V35q0-16 16-16t16 16v39Z" fill="#313466" />
        <path d="M76 52h37m-37 7h27" stroke="#595da9" />
        <path d="M103 35V5h20l-5 7 5 7h-20" fill="#ffdb75" />
        <circle cx="103" cy="35" r="4" fill="#fffefa" />
        {accepted && (
          <g className="ob-arrival">
            <path d="M8 41h43v30H8Z" fill="#ffdb75" />
            <path d="m9 69 21-16 20 16M8 41l22 17 21-17" fill="#ffe89e" />
            <rect x="71" y="45" width="47" height="25" rx="3" fill="#fffefa" />
            <text x="94" y="63">
              #81
            </text>
          </g>
        )}
      </svg>
      <strong>Mail provider</strong>
      <span className={accepted ? 'ob-arrival' : undefined}>
        {accepted ? 'Accepted at 110 ms' : 'No receipt yet'}
      </span>
    </div>
  )
}

export default function Illustration() {
  return (
    <Sequence title="Follow one upload through the outbox" frames={frames}>
      {(step) => (
        <div className="ob-scene">
          <Cabinet committed={step >= 1} complete={step === 4} />
          <Route direction={step === 2 ? 'reply' : undefined} label="Reply" />
          <Route
            direction={step === 3 ? 'send' : step === 4 ? 'return' : undefined}
            label={step === 4 ? 'Proof' : 'Worker'}
          />
          <Browser saved={step >= 2} />
          <Mailbox accepted={step >= 3} />
        </div>
      )}
    </Sequence>
  )
}
