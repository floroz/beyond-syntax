import { Sequence } from '../../../../shared/Sequence'
import '../../../response.css'
import './checkout.css'

const frames = [
  {
    label: '0 ms',
    text: 'The first tap starts C17. The shopper still sees the original €50 total.',
  },
  {
    label: '80 ms',
    text: 'The server records its acknowledgement. The phone still says Checking…',
  },
  {
    label: '1,000 ms',
    text: 'The deadline passes with no decision. The shopper still can’t tell what to pay.',
  },
  {
    label: '3,000 ms',
    text: 'The screen changes to €40. The discount is correct, two seconds late.',
  },
]
function Price({ ready }: { ready: boolean }) {
  return (
    <g>
      <text x="60" y="106" style={{ fontSize: 24 }}>
        {ready ? '€40' : '€50'}
      </text>
      <rect x="14" y="115" width="92" height="27" rx="6" fill={ready ? '#beeedc' : '#e5e6ff'} />
      <text x="60" y="133">
        {ready ? 'Applied' : 'Checking…'}
      </text>
    </g>
  )
}
export default function Illustration() {
  return (
    <Sequence title="Two clocks for one discount" frames={frames}>
      {(step) => (
        <div className="rr-checkout" aria-hidden="true">
          <div className="rr-pair">
            <div>
              <svg className="rr-art" viewBox="0 0 120 164">
                <rect x="8" y="6" width="109" height="156" rx="16" fill="#9296eb" />
                <rect x="3" y="2" width="112" height="157" rx="16" />
                <path d="M47 11h25M49 151h21" strokeWidth="3" />
                <path d="m41 35-3 29h43l-4-29Z" fill="#ffda77" />
                <path d="M51 40v-8a8 8 0 0 1 16 0v8" fill="none" />
                <path d="m64 51 9-9 19 13-9 12-19-9Z" fill="#c7cbff" />
                <circle cx="70" cy="51" r="2" fill="#303352" />
                <text x="60" y="81">
                  SAVE10
                </text>
                {step === 3 && (
                  <g className="rr-before">
                    <Price ready={false} />
                  </g>
                )}
                <g key={String(step === 3)} className={step === 3 ? 'rr-arrival' : ''}>
                  <Price ready={step === 3} />
                </g>
              </svg>
              <strong>Shopper</strong>
            </div>
            <div className="rr-code-route" data-return={step === 3}>
              <span key={step} data-moving={step === 1 || step === 3}>
                {step === 3 ? '€40' : 'C17'}
              </span>
            </div>
            <div>
              <svg className="rr-art" viewBox="0 0 120 164">
                <path d="M4 35 18 14h83l15 21v42H4Z" fill="#bcbff8" />
                <rect x="4" y="35" width="112" height="45" rx="6" fill="#6469d8" />
                <circle cx="17" cy="47" r="4" fill="#ffda77" />
                <path d="M28 47h17m6 0h8M14 66h92" strokeWidth="4" />
                <path d="M18 66h84v80l-7-5-7 5-7-5-7 5-7-5-7 5-7-5-7 5-7-5-7 5-7-5-7 5Z" />
                <path d="M27 93h66" strokeDasharray="3 4" />
                <text x="60" y="86">
                  Receipt
                </text>
                {step > 0 && (
                  <g className="rr-arrival">
                    <text x="60" y="111">
                      C17
                    </text>
                    <text x="60" y="130">
                      80 ms
                    </text>
                  </g>
                )}
              </svg>
              <strong>Server</strong>
            </div>
          </div>
          <div className="rr-elapsed">
            <div
              className="rr-fill"
              key={step}
              style={{ width: [0, '2.667%', '33.333%', '100%'][step] }}
              data-step={step}
            />
            <i />
            <span>Tap</span>
            <strong>1 s limit</strong>
            <span>3 s</span>
          </div>
        </div>
      )}
    </Sequence>
  )
}
