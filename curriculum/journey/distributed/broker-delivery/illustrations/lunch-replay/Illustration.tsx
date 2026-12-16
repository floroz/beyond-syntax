import { Sequence } from '../../../../shared/Sequence'
import './lunch.css'

const frames = [
  {
    label: 'Before reading',
    text: 'The broker has saved 41. The worker starts there. The report is empty.',
  },
  {
    label: 'Read 41',
    text: 'The worker has the lunch and expects 42 next. The saved position is still 41.',
  },
  {
    label: 'Add $20',
    text: 'The report now includes lunch. The worker hasn’t told the broker to save 42 yet.',
  },
  {
    label: 'Crash',
    text: 'The worker loses its place. The report keeps $20. The broker still says to start at 41.',
  },
  {
    label: 'Restart at 41',
    text: 'The new worker reads the same lunch. The earlier addition is still on the report.',
  },
  {
    label: 'Add $20 again',
    text: 'The report accepts another addition for entry 41. The report now shows $40 for one $20 lunch.',
  },
  {
    label: 'Save 42',
    text: 'The next worker can start at 42. The saved position hides the double count.',
  },
]

function Slip() {
  return (
    <div className="lunch-slip">
      <svg
        viewBox="0 0 64 43"
        fill="none"
        stroke="#382d36"
        strokeWidth="1.7"
        strokeLinejoin="round"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M4 20 34 8l26 11v9L27 40 4 29Z" fill="#df9950" />
        <path d="m3 22 7-5 41-4 9 10-10 5-11 1-8 7-12-5-8 1Z" fill="#76ae80" />
        <path d="m5 21 24-11 29 8-7 9-9-1-11 7-9-3-7 1-4-7Z" fill="#ffd04d" />
        <path d="M4 15 34 3l26 10v6L27 31 4 21Z" fill="#dd8d47" />
        <path d="M4 15 34 3l26 10-33 12Z" fill="#ffe1a3" />
        <path d="M27 25v6m-5-17 2-1m6 3 2-1m3-5 2 1m3 3 2-1" />
      </svg>
      <span>
        Lunch
        <br />
        <b>$20</b>
      </span>
    </div>
  )
}

export default function Illustration() {
  return (
    <Sequence title="One lunch, two additions" frames={frames}>
      {(step) => {
        const reading = step === 1 || step === 4
        const posting = step === 2 || step === 5
        const worker = step < 3 ? 'Worker 1' : step === 3 ? 'Crashed' : 'Worker 2'
        const total = step < 2 ? 0 : step < 5 ? 20 : 40
        return (
          <div className="lunch-ledger">
            <div className="lunch-broker">
              <strong>Broker</strong>
              <div
                className="lunch-bookmark"
                data-advanced={step === 6}
                key={step === 6 ? 'next' : 'now'}
              >
                {step === 6 && (
                  <span className="lunch-previous" aria-hidden="true">
                    Saved 41
                  </span>
                )}
                <span>Saved {step === 6 ? 42 : 41}</span>
              </div>
              <div className="lunch-track">
                <div>
                  <b>41</b>
                  <Slip />
                </div>
                <div>
                  <b>42</b>
                  <span>Next entry</span>
                </div>
              </div>
            </div>
            <div className="lunch-station" data-off={step === 3}>
              <strong>{worker}</strong>
              <div className="lunch-intake">
                {step === 0 ? (
                  'Ready'
                ) : step === 3 ? (
                  'Memory lost'
                ) : (
                  <div key={step} data-read={reading}>
                    <Slip />
                  </div>
                )}
              </div>
              <div className="lunch-value" key={step}>
                {reading && (
                  <span className="lunch-previous" aria-hidden="true">
                    Next 41
                  </span>
                )}
                <span>{step === 3 ? '—' : step === 0 ? 'Next 41' : 'Next 42'}</span>
              </div>
            </div>
            <div className="lunch-report">
              <strong>Report</strong>
              <div className="lunch-lines">
                {[20, 40].map((n) => (
                  <div key={n}>
                    {total >= n && (
                      <span data-post={posting && total === n}>
                        41 <b>+$20</b>
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <div className="lunch-value" key={step}>
                {posting && (
                  <span className="lunch-previous" aria-hidden="true">
                    ${total - 20}
                  </span>
                )}
                <span>${total}</span>
              </div>
            </div>
            {posting && (
              <div className="lunch-flying" aria-hidden="true">
                <Slip />
              </div>
            )}
          </div>
        )
      }}
    </Sequence>
  )
}
