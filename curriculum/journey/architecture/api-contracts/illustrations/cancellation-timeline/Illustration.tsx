import { Sequence } from '../../../Sequence'
import './timeline.css'

const frames = [
  {
    label: '11:59',
    text: 'You tap Cancel renewal in the web app. Billing still has July on its schedule.',
  },
  { label: '11:59', text: 'The app sends your request to support. Support saves it as case S-41.' },
  {
    label: '11:59',
    text: 'The reference travels back to the app. Only the support record has changed.',
  },
  {
    label: '12:00',
    text: 'Billing checks its own schedule. July is still due, so it records the charge.',
  },
  { label: '12:02', text: 'Support asks billing to stop July. The charge is already final.' },
]

function WebApp({ received }: { received: boolean }) {
  return (
    <svg viewBox="0 0 144 116" aria-hidden="true">
      <rect x="14" y="21" width="119" height="88" rx="8" fill="#b9bbff" />
      <rect x="9" y="16" width="119" height="88" rx="8" fill="#fffefa" />
      <path d="M9 34h119" />
      {[20, 28, 36].map((x) => (
        <circle key={x} cx={x} cy="25" r="1.8" fill="#676ce2" stroke="none" />
      ))}
      <path d="M52 25h65" stroke="#babde0" strokeWidth="4" />
      <path d="M23 47h14v14H23z" fill="#ffda71" />
      <path d="M46 49h57m-57 9h43" stroke="#65668a" strokeWidth="3" />
      <g className={received ? 'api-returned' : undefined}>
        <rect x="22" y="70" width="93" height="24" rx="5" fill={received ? '#e5e6ff' : '#4146d9'} />
        <text x="68" y="87" fill={received ? '#262957' : 'white'}>
          {received ? 'S-41' : 'Cancel'}
        </text>
      </g>
      {!received && <path d="m97 83 21 9-9 3 6 10-6 3-5-11-6 7Z" fill="#ffda71" />}
    </svg>
  )
}

function Support({ saved }: { saved: boolean }) {
  return (
    <svg viewBox="0 0 144 116" aria-hidden="true">
      <path d="M9 95V37q0-5 5-5h32l10 9h66q6 0 6 6v54H15Z" fill="#7e83ee" />
      <path d="M18 45h101v52H18z" fill="#c6caff" />
      {saved && (
        <g className="api-ticket">
          <path d="M29 12h72l12 12v68H29Z" fill="#fffefa" />
          <path d="M101 12v12h12" fill="#d4d7ff" />
          <text x="71" y="37">
            S-41
          </text>
          <path d="M42 46h57m-57 9h43" stroke="#7779a7" strokeWidth="3" />
        </g>
      )}
      <path d="M8 100 19 64q1-4 5-4h104q7 0 5 6l-9 34q-1 5-6 5H13q-6 0-5-5Z" fill="#ffdb75" />
      <path d="M51 74h42l-3 15H48Z" fill="#fff8d8" />
      <path d="M58 81h25" />
    </svg>
  )
}

function Billing({ charged }: { charged: boolean }) {
  return (
    <svg viewBox="0 0 144 116" aria-hidden="true">
      <path d="m38 23 72 2 24 76H54Z" fill="#a9adfc" />
      <path d="M12 101h122l-9 7H17Z" fill="#676ce2" />
      <rect x="12" y="21" width="103" height="80" rx="5" fill="#fffefa" />
      <path d="M12 44V26q0-5 5-5h93q5 0 5 5v18Z" fill="#555ce4" />
      {[28, 47, 66, 85, 104].map((x) => (
        <rect key={x} x={x - 3} y="14" width="6" height="15" rx="3" fill="#fffefa" />
      ))}
      <text x="63" y="62">
        July
      </text>
      <text x="63" y="84">
        12:00
      </text>
      {charged && (
        <g transform="rotate(-8 70 80)">
          <g className="api-stamp">
            <rect
              x="24"
              y="67"
              width="104"
              height="29"
              rx="4"
              fill="#ffe2c9"
              stroke="#993b16"
              strokeWidth="2.5"
            />
            <text x="76" y="87" fill="#80310e">
              Charged
            </text>
          </g>
        </g>
      )}
    </svg>
  )
}

function Handoff({ direction }: { direction?: 'send' | 'reply' }) {
  return (
    <div className="api-handoff" aria-hidden="true" data-direction={direction}>
      {direction && (
        <svg key={direction} viewBox="0 0 32 24">
          <rect
            x="1"
            y="1"
            width="30"
            height="22"
            rx="3"
            fill={direction === 'send' ? '#fffefa' : '#ffdb75'}
          />
          <path d="m2 3 14 11L30 3" fill="none" />
        </svg>
      )}
    </div>
  )
}

export default function Illustration() {
  return (
    <Sequence title="Follow the cancellation request" frames={frames}>
      {(step) => (
        <div className="api-route">
          <div>
            <WebApp received={step >= 2} />
            <div>
              <strong>Web app</strong>
              <span className={step === 2 ? 'api-returned' : undefined}>
                {step < 2 ? 'Cancel July' : 'Request received'}
              </span>
            </div>
          </div>
          <Handoff direction={step === 1 ? 'send' : step === 2 ? 'reply' : undefined} />
          <div>
            <Support saved={step >= 1} />
            <div>
              <strong>Support</strong>
              <span className={step === 1 ? 'api-returned' : undefined}>
                {step === 0 ? 'No case yet' : step === 4 ? 'Asks billing' : 'Case S-41 saved'}
              </span>
            </div>
          </div>
          <Handoff direction={step === 4 ? 'send' : undefined} />
          <div>
            <Billing charged={step >= 3} />
            <div>
              <strong>Billing</strong>
              {step < 3 ? 'July scheduled' : 'July charged'}
            </div>
          </div>
        </div>
      )}
    </Sequence>
  )
}
