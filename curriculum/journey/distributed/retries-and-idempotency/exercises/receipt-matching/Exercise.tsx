import { Button } from '#ui/Button'
import { useState } from 'react'
import './matching.css'

const keys = ['A', 'B', 'C']
const labels = ['Shelter first', 'Shelter retry', 'Pantry']
const colors = ['#4645a6', '#146658', '#9c4920']

const policies = [
  { label: 'Per gift', retry: 'A', pantry: 'B' },
  { label: 'Per attempt', retry: 'B', pantry: 'C' },
  { label: 'Card + amount', retry: 'A', pantry: 'A' },
  { label: 'Card + amount, fresh on retry', retry: 'B', pantry: 'A' },
]

export default function Exercise() {
  const [policy, setPolicy] = useState(0)
  const { retry, pantry } = policies[policy]!
  const requests = ['A', retry, pantry]
  const charges = [...new Set(requests)]
  const receipt = (key: string) => 'C' + (charges.indexOf(key) + 1)
  const shared = pantry === 'A' || pantry === retry
  const cause =
    retry === 'A'
      ? shared
        ? 'Both later calls get C1. The shelter request created it. The shared key alone can’t identify a gift.'
        : 'The retry finds C1. The pantry starts its own £12 payment.'
      : shared
        ? 'Both charges came from shelter requests. The pantry call starts no separate charge. Its receipt alone can’t tell you who created C1.'
        : 'The pantry has its own charge. The shelter retry adds an extra £12 because it uses a fresh key.'
  return (
    <div className="gift-lab">
      <div className="exercise-controls" role="group" aria-label="Payment key rule">
        {policies.map(({ label }, i) => (
          <Button
            key={label}
            variant="outline"
            aria-pressed={i === policy}
            onClick={() => setPolicy(i)}
          >
            {label}
          </Button>
        ))}
      </div>
      <div className="gift-wiring">
        <strong>Request key</strong>
        <strong>Started by</strong>
        <div>
          {requests.map((key, i) => (
            <div
              className="gift-request"
              key={labels[i]}
              style={{ borderColor: colors[keys.indexOf(key)] }}
            >
              <b>{labels[i]}</b>
              <span>
                {key}
                {i === 0 && ' · reply lost'}
              </span>
            </div>
          ))}
        </div>
        <svg aria-hidden="true" viewBox="0 0 100 300" preserveAspectRatio="none">
          {requests.map((key, i) => {
            const y = 50 + 100 * i
            const target = 50 + 100 * keys.indexOf(key)
            return (
              <path
                key={i + key}
                d={`M0 ${y} C55 ${y} 45 ${target} 100 ${target}`}
                fill="none"
                stroke={colors[keys.indexOf(key)]}
                strokeWidth="2.5"
                vectorEffect="non-scaling-stroke"
              />
            )
          })}
        </svg>
        <div aria-hidden="true">
          {keys.map((key, i) => {
            const first = requests.indexOf(key)
            return (
              <div key={key} className="gift-bill">
                {first >= 0 ? (
                  <div key={receipt(key) + first} style={{ borderColor: colors[i] }}>
                    <b>
                      {key} · {receipt(key)}
                    </b>
                    {first === 2 ? 'Pantry' : 'Shelter'}
                    <b>£12</b>
                  </div>
                ) : (
                  <span>{key} unused</span>
                )}
              </div>
            )
          })}
        </div>
      </div>
      <div className="gift-tally" role="status" aria-atomic="true">
        <b>Donor pays £{charges.length * 12}</b>
        <div>
          Retry gets {receipt(retry)} · Pantry gets {receipt(pantry)}
        </div>
        {cause}
      </div>
    </div>
  )
}
