import { Sequence } from '../../../../shared/Sequence'
import { Arrival } from '../../../release'
import './receipts.css'

const frames = [
  {
    label: 'Two returns',
    text: 'Both orders cost €100. Only the scarf has been refunded. The shop still owes €100 for the boots and €70 for the coat.',
  },
  {
    label: 'Old checkout',
    text: 'Each fresh request gives the rule the same inputs. Both totals are €100 and neither order is fully refunded.',
  },
  {
    label: 'Offers',
    text: 'The till offers €100 twice, once on each order. The rule has no input for the €30 scarf receipt.',
  },
  {
    label: 'If paid',
    text: 'The boots customer receives €100 in all. The other customer keeps the €30 already paid and gets another €100.',
  },
]

function Merchandise({ boots }: { boots: boolean }) {
  return (
    <svg className="rel-ink" viewBox="0 0 124 78">
      {boots ? (
        [0, 1].map((i) => (
          <g key={i} transform={i ? 'translate(32 11)' : 'translate(0 1)'}>
            <path d="M12 5h32v24l23 10q8 4 5 15H11V39l4-11Z" fill={i ? '#9298ec' : '#6569ce'} />
            <path d="M10 50h64v8H39l-11-3v4H10Z" fill="#343464" />
            <path d="M14 13h29m-6 7h8m-8 6h8m-5 5h8m-2 5h8" strokeWidth="2.4" fill="none" />
            <path d="M58 36q-9 5-6 13" fill="none" />
          </g>
        ))
      ) : (
        <>
          <path d="m43 9-17 8-16 32 12 6 9-15-5 31h58l-5-31 9 15 11-6-15-32-17-8Z" fill="#a5aaff" />
          <path d="M43 9 55 31 68 9 63 5H48Z" />
          <path
            d="m43 9-5 12 7 1-3 5 13 10V31m12-22 5 12-7 1 3 5-13 10v34M34 47l10-4m22 0 10 4"
            fill="none"
          />
          {[42, 50, 58].map((y) => (
            <circle key={y} cx="60" cy={y} r="1.5" fill="#313260" />
          ))}
          <path d="M83 11h29v45h-12V23h-5v42H83Z" fill="#ffcf73" />
          <path d="M84 55h10m7-8h10M85 65v5m4-5v5m4-5v5m9-14v5m4-5v5m4-5v5" fill="none" />
        </>
      )}
    </svg>
  )
}

function Order({ boots, step }: { boots: boolean; step: number }) {
  const prior = boots ? 0 : 30
  const initial = boots ? 'Prior €0' : 'S8 paid €30'
  return (
    <div className="refund-slip">
      <strong>{boots ? 'Boots' : 'Scarf + coat'}</strong>
      <Merchandise boots={boots} />
      <div>{initial}</div>
      <span>Owed €{100 - prior}</span>
      <div className="refund-rule">
        {step === 1 && <span className="rel-flight">€100</span>}
        {step === 1 ? (
          <Arrival before="Old rule">€100, false</Arrival>
        ) : step === 0 ? (
          'Old rule'
        ) : (
          '€100, false'
        )}
      </div>
      <div className="refund-offer">
        {step === 2 ? (
          <Arrival before="Offer —">Offer €100</Arrival>
        ) : step > 2 ? (
          'Offer €100'
        ) : (
          'Offer —'
        )}
      </div>
      <div className="refund-total" data-excess={!boots && step === 3}>
        {step === 3 ? (
          <>
            <span className="rel-flight">€100</span>
            <Arrival before={'Paid €' + prior}>Paid €{100 + prior}</Arrival>
          </>
        ) : (
          'Paid €' + prior
        )}
      </div>
    </div>
  )
}

export default function Illustration() {
  return (
    <Sequence title="What can yesterday’s rule see?" frames={frames}>
      {(step) => (
        <div className="refund-counter" aria-hidden="true">
          <Order boots step={step} />
          <Order boots={false} step={step} />
        </div>
      )}
    </Sequence>
  )
}
