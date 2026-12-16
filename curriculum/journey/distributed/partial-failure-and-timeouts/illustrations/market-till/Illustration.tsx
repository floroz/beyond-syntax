import { Sequence } from '../../../../shared/Sequence'
import './till.css'

const frames = [
  {
    label: '11:44:58',
    text: 'Sale 27 costs €18. The till sends attempt 91 and starts a two-second timer.',
  },
  {
    label: '11:44:59',
    text: 'The payment company starts work on 91. Its list of completed charges is still empty.',
  },
  {
    label: '11:45:00',
    text: 'The till times out. The seller checks and sees €0 completed. Attempt 91 keeps running.',
  },
  {
    label: '11:45:00',
    text: 'The buyer taps again. The till sends a separate €18 request, attempt 92.',
  },
  {
    label: '11:45:01',
    text: 'The company adds 91 to its completed charges. It also has another €18 payment in progress.',
  },
  {
    label: 'Later',
    text: 'Attempt 92 completes too. The buyer has paid €36 for one cake. The €0 check was accurate when the seller made it.',
  },
]

function Cake() {
  return (
    <svg viewBox="0 0 74 52" stroke="#483428" strokeWidth="2" strokeLinejoin="round" fill="none">
      <ellipse cx="37" cy="42" rx="35" ry="8" fill="#faf7ea" />
      <path d="M8 18 42 13 65 21V40L35 45 8 38Z" fill="#e4953f" />
      <path d="M8 28 35 35 65 30V35L35 40 8 33Z" fill="#ffef9d" />
      <path d="M8 18Q12 10 29 9L65 21V27L35 32Q31 38 27 30L8 25Z" fill="#fff6d8" />
      <path d="m8 18 27 8 30-5M35 26v18" />
      <path d="M23 17C15 9 23 0 30 3Q44 5 41 16Z" fill="#ffdc4c" />
      <path d="M31 16 25 8M31 16 32 6M31 16 38 10" stroke="#fff9cd" />
    </svg>
  )
}

export default function Illustration() {
  return (
    <Sequence title="One cake, two payment requests" frames={frames}>
      {(step) => (
        <div className="market" aria-hidden="true">
          <div className="market-clock">
            <Cake /> Sale 27 · €18 <b>{frames[step]!.label}</b>
          </div>
          <div className="market-track">
            <div className="market-till">
              <strong>Till</strong>
              <div>
                <span>Attempt 91</span>
                <b>{step === 0 ? '2 s left' : step === 1 ? '1 s left' : 'Timed out'}</b>
                <i style={{ scale: (2 - Math.min(step, 2)) / 2 + ' 1' }} />
              </div>
              <span>{step < 2 ? 'Waiting' : '11:45 check'}</span>
              <b>{step < 2 ? '…' : '€0'}</b>
              <div className="market-keypad" />
            </div>
            <div className="market-spool">
              <strong>Company</strong>
              <div className="market-inbox" key={step === 0 ? 'idle' : 'arrived'}>
                {step === 0 || step === 5 ? 'Idle' : 'Processing'}
              </div>
              <div className="market-paper">
                <strong>Completed</strong>
                {[91, 92].map((id, i) => (
                  <div key={id}>{step >= 4 + i ? <span>{id} · €18</span> : '—'}</div>
                ))}
                <b key={Math.max(step, 3)}>€{Math.max(step - 3, 0) * 18}</b>
              </div>
            </div>
            {[91, 92].map((id, i) => {
              const sent = i === 0 ? 0 : 3
              if (step < sent || step >= 4 + i) return null
              return (
                <span className="market-charge" data-sent={step === sent} key={id}>
                  {id}
                </span>
              )
            })}
          </div>
        </div>
      )}
    </Sequence>
  )
}
