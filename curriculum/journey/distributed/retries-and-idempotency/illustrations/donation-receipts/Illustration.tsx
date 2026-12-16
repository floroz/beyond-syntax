import { Sequence } from '../../../../shared/Sequence'
import './receipts.css'

const frames = [
  {
    label: 'First send',
    text: 'The charity saves shelter-83 and asks for £12. The processor has no record of that key yet.',
  },
  {
    label: 'First charge',
    text: 'The processor charges £12 and saves C1 under shelter-83. The worker crashes before saving C1.',
  },
  {
    label: 'Two minutes later',
    text: 'The new worker sends the same saved request. The processor finds shelter-83 and leaves its single charge alone.',
  },
  {
    label: 'Same receipt',
    text: 'C1 reaches the worker this time. The shelter gift is accounted for. The donor has paid £12.',
  },
  {
    label: 'Second gift',
    text: 'The charity sends pantry-29 for another £12 on the same card. The new key starts a separate charge, C2.',
  },
  {
    label: 'Two receipts',
    text: 'The worker saves C2 for the pantry. Three calls produced two charges totalling £24.',
  },
]

const gifts = [
  { name: 'Shelter', key: 'shelter-83', receipt: 'C1' },
  { name: 'Pantry', key: 'pantry-29', receipt: 'C2' },
]

function Appeal({ pantry }: { pantry: boolean }) {
  return (
    <svg
      viewBox="0 0 52 46"
      fill="#fffdf4"
      stroke="#313354"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {pantry ? (
        <>
          <path d="M22 30 12 13C6 3 19-1 22 8L31 28" fill="#ffc870" />
          <path d="m13 14 5-4m-2 10 5-4" />
          <path d="M34 22Q29 10 39 5Q42 13 34 22Z" fill="#74b9a2" />
          <path d="M35 17C46 10 51 24 40 33H32C21 23 25 11 35 17Z" fill="#f3a185" />
          <path d="M5 24H47L42 42H10Z" fill="#ffeacb" />
          <path d="M8 30H44M9 36H42M17 25 19 41M26 25V41M35 25 33 41" />
        </>
      ) : (
        <>
          <path d="M8 23 26 6 44 23V42H8Z" />
          <path d="M3 22 26 2 49 22 45 26 26 10 7 26Z" fill="#8387de" />
          <path d="M20 42V27H32V42" fill="#ffd46c" />
          <path d="M25 35H24" />
        </>
      )}
    </svg>
  )
}

export default function Illustration() {
  return (
    <Sequence title="Which call creates a charge?" frames={frames}>
      {(step) => {
        const active = step >= 4 ? 1 : 0
        const current = gifts[active]!
        const paid = step === 0 ? 0 : step < 4 ? 1 : 2
        const incoming = step === 1 || step === 3 || step === 5
        return (
          <div className="gift-ledger" aria-hidden="true">
            <div className="gift-side">
              Charity{' '}
              <span>{step === 1 ? 'Worker crashed' : step < 1 ? 'Worker' : 'New worker'}</span>
            </div>
            <div className="gift-columns">
              {gifts.map((gift, i) => (
                <div className="gift-appeal" key={gift.key} data-active={active === i}>
                  <Appeal pantry={i === 1} />
                  <b>{gift.name} · £12</b>
                  <span>{gift.key}</span>
                  <div className="gift-pocket">
                    {step >= (i === 0 ? 3 : 5) ? <b>Receipt {gift.receipt}</b> : 'No receipt'}
                  </div>
                </div>
              ))}
            </div>
            <div className="gift-columns">
              {gifts.map((gift, i) => (
                <div className="gift-route" key={gift.key}>
                  {i === active && (
                    <span
                      key={step}
                      data-direction={step === 1 ? 'lost' : incoming ? 'up' : 'down'}
                    >
                      {incoming
                        ? step === 1
                          ? 'C1 ×'
                          : '↑ ' + current.receipt
                        : '↓ ' + current.key}
                    </span>
                  )}
                </div>
              ))}
            </div>
            <div className="gift-columns">
              {gifts.map((gift, i) => (
                <div className="gift-record" key={gift.key}>
                  {i < paid ? (
                    <div>
                      <span>{gift.key}</span>
                      <b>{gift.receipt} · £12</b>
                    </div>
                  ) : (
                    'No charge'
                  )}
                </div>
              ))}
            </div>
            <div className="gift-side">
              Processor <b key={paid}>Charged £{paid * 12}</b>
            </div>
          </div>
        )
      }}
    </Sequence>
  )
}
