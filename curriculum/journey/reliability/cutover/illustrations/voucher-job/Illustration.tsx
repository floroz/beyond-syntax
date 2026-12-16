import { Sequence } from '../../../../shared/Sequence'
import { Arrival } from '../../../release'
import './voucher.css'

const frames = [
  {
    label: 'After routing',
    text: 'The till uses the new balance of 500. The overnight job still remembers 500 points and has a connection to the old database.',
  },
  {
    label: 'First call',
    text: 'The job tries to set the old balance to zero. The old database refuses the write and still holds 500 points.',
  },
  {
    label: 'Second call',
    text: 'The job ignores the refusal and sends V8 to the issuer. A voucher goes out. The new database still lets the customer spend 500 points.',
  },
]

function Book({ old, step }: { old: boolean; step: number }) {
  return (
    <div className="voucher-book">
      <strong>{old ? 'Old database' : 'New database'}</strong>
      <svg className="rel-ink" viewBox="0 0 124 86">
        <path d="M17 9h94v70H17q-7 0-7-7V16q0-7 7-7Z" fill={old ? '#ffcd79' : '#8589e1'} />
        <path d="M17 4h90v69H17q-7 0-7 6V12q0-8 7-8Z" />
        <path d="M21 5v67M29 26h70M29 55h70" stroke="#babbd8" />
        {[16, 29, 42, 55, 68].map((y) => (
          <path key={y} d={'M6 ' + y + 'h10'} strokeWidth="3" />
        ))}
        <text x="64" y="21" style={{ fontSize: 13 }}>
          Acct 17
        </text>
        <text x="64" y="48" style={{ fontSize: 23 }}>
          500
        </text>
        <path d="M37 64h52" stroke={old ? '#cc7937' : '#4c50ad'} strokeWidth="3" />
      </svg>
      <span>
        {old ? (
          step === 1 ? (
            <Arrival before="Job connected">Write refused</Arrival>
          ) : step === 2 ? (
            'Write refused'
          ) : (
            'Job connected'
          )
        ) : (
          'Till connected'
        )}
      </span>
    </div>
  )
}

export default function Illustration() {
  return (
    <Sequence title="A refused write can still produce a voucher" frames={frames}>
      {(step) => (
        <div className="voucher-map" aria-hidden="true">
          <Book old step={step} />
          <Book old={false} step={step} />
          <div className="voucher-wire">
            {step === 1 && <span className="rel-flight">Set 0</span>}
          </div>
          <div className="voucher-till">
            Breakfast
            <br />
            <b>500 available</b>
          </div>
          <div className="voucher-job">
            <svg viewBox="0 0 74 66" className="rel-ink">
              <circle cx="34" cy="33" r="28" fill="#adb0ff" />
              <circle cx="34" cy="33" r="23" />
              <path d="M34 16v17l11 6" fill="none" strokeWidth="3" />
              <circle cx="34" cy="33" r="2" fill="#34346f" />
              <path d="M65 6q-14 3-10 15t16 5Q55 25 65 6Z" fill="#ffda71" />
            </svg>
            <div>
              <strong>Overnight job</strong>
              <br />
              Read 500
            </div>
          </div>
          <div className="voucher-send">{step === 2 && <span className="rel-flight">V8</span>}</div>
          <div className="voucher-issuer">
            <strong>Issuer</strong>
            {step === 2 ? (
              <Arrival before="No voucher">
                <b>V8 issued</b>
              </Arrival>
            ) : (
              'No voucher'
            )}
          </div>
        </div>
      )}
    </Sequence>
  )
}
