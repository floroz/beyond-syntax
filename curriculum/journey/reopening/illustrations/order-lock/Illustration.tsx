import { Sequence } from '../../../shared/Sequence'
import './order-lock.css'

const frames = [
  {
    label: 'Two requests',
    text: 'Each desk wants 20. Pine printed 30 and Ash could still print 70. Both transactions start with just 20 free on the order.',
  },
  {
    label: 'A holds the lock',
    text: 'Desk A checks the order and sees 20 free. B waits for the same lock. Neither desk has reserved anything yet.',
  },
  {
    label: 'A commits',
    text: 'A saves 20 under a new ID, Elm. The lock passes to B. A copy of the order from before the wait would still show 20 free.',
  },
  {
    label: 'B reads again',
    text: 'The current order includes Elm. B sees zero free and refuses the second request. No print instruction has left the rehearsal.',
  },
]

function Key() {
  return (
    <svg viewBox="-3 0 70 32" width="56" height="28">
      <g stroke="#46365b" strokeWidth="1.8" strokeLinejoin="round">
        <path d="M25 12h38v13h-6v-6h-5v4h-6v-4H25a13 13 0 1 1 0-7Z" fill="#f3bf52" />
        <path d="M27 15h33" stroke="#fff1ba" />
        <circle cx="13" cy="15.5" r="5.5" fill="#fffdf4" />
      </g>
    </svg>
  )
}

export default function Illustration() {
  return (
    <Sequence title="Who gets the last 20 bundles?" frames={frames}>
      {(step) => (
        <div className="closing-lock" data-phase={step} aria-hidden="true">
          <div className="closing-desks">
            <div>
              <strong>Desk A</strong>
              {step === 0 ? 'Requests 20' : step === 1 ? 'Reads 20 free' : 'Saved Elm'}
            </div>
            <div>
              <strong>Desk B</strong>
              {step === 0 ? (
                'Requests 20'
              ) : step === 1 ? (
                'Waiting'
              ) : step === 2 ? (
                <span className="closing-acquire">
                  <span>Waiting</span>
                  <span>Has the lock</span>
                </span>
              ) : (
                <span>
                  <s>20 free</s> 0 free
                </span>
              )}
            </div>
          </div>
          <div className="closing-key">
            <Key />
          </div>
          <div className="closing-book">
            <div className="closing-register">
              <strong>Order of 120</strong>
              <b>{step >= 2 ? '0' : '20'} free</b>
            </div>
            <div>
              <b>Pine</b> Printed <span>30</span>
            </div>
            <div>
              <b>Ash</b> Uncertain <span>70</span>
            </div>
            {step >= 2 ? (
              <div className="closing-elm">
                <b>Elm</b> Reserved <span>20</span>
              </div>
            ) : (
              <div>
                <b>—</b> <span /> <span>—</span>
              </div>
            )}
          </div>
        </div>
      )}
    </Sequence>
  )
}
