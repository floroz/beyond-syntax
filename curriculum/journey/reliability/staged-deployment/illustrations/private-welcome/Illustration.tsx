import { Sequence } from '../../../../shared/Sequence'
import { Arrival } from '../../../release'
import './welcome.css'

const frames = [
  {
    label: 'Live signups',
    text: 'All three messages from the new sender went to English readers. The old sender handled the only Welsh request.',
  },
  {
    label: 'Private signup',
    text: 'Send a Welsh request straight to the new sender. Keep the 30 live deliveries separate.',
  },
  {
    label: 'Test inbox',
    text: 'The new sender gets Canton right but writes the welcome in English. A successful delivery can still be wrong.',
  },
]

function Letter({ welsh = false }: { welsh?: boolean }) {
  return (
    <svg viewBox="0 0 34 26" className="rel-ink">
      <rect x="1" y="1" width="32" height="24" rx="3" fill={welsh ? '#ffda73' : '#fffefa'} />
      <path d="M2 23l12-10m6 0 12 10M2 3l13 11q2 2 4 0L32 3" fill="none" />
    </svg>
  )
}

export default function Illustration() {
  return (
    <Sequence title="One Welsh request reaches the new sender" frames={frames}>
      {(step) => (
        <div className="welcome" aria-hidden="true">
          <div className="welcome-post">
            <div>
              <strong>Old sender</strong>
              <span>26 English · 1 Welsh</span>
            </div>
            <div className="welcome-batch">
              {Array.from({ length: 27 }, (_, i) => (
                <Letter key={i} welsh={i === 17} />
              ))}
            </div>
          </div>
          <div className="welcome-post welcome-new">
            <div>
              <strong>New sender</strong>
              <span>3 live · all English</span>
            </div>
            <div className="welcome-batch">
              <Letter />
              <Letter />
              <Letter />
              {step > 0 &&
                (step === 1 ? (
                  <Arrival>
                    <Letter welsh />
                  </Arrival>
                ) : (
                  <Letter welsh />
                ))}
            </div>
          </div>
          <div className="welcome-lane" data-reply={step === 2}>
            <span>Private test · Welsh</span>
            {step > 0 && (
              <span key={step} className="rel-flight">
                <Letter welsh={step === 1} />
              </span>
            )}
          </div>
          <div className="welcome-inbox">
            <svg className="rel-ink" viewBox="0 0 84 70">
              <path d="M6 48 17 20h50l11 28v15H6Z" fill="#9296ef" />
              <path d="M15 47 21 25h42l6 22" fill="#474cbb" />
              {step === 2 && (
                <g className="welcome-delivery">
                  <path d="M18 5h48v48H18Z" />
                  <path d="M27 27h31m-31 6h20m-20 6h29" stroke="#8e90b1" strokeWidth="3" />
                  <path d="M48 10h12v10H48z" fill="#ffda73" />
                </g>
              )}
              <path d="M6 44h22l5 8h18l5-8h22v18q0 3-3 3H9q-3 0-3-3Z" fill="#bcbfff" />
            </svg>
            <div>
              <strong>Test inbox</strong>
              {step === 2 ? (
                <Arrival before="Waiting for delivery">
                  <b>“Welcome to Canton”</b>
                </Arrival>
              ) : step === 1 ? (
                'Waiting for delivery'
              ) : (
                'No test yet'
              )}
            </div>
          </div>
        </div>
      )}
    </Sequence>
  )
}
