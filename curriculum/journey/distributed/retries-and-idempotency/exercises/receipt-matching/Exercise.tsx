import { Button } from '#ui/Button'
import { useState } from 'react'
import './matching.css'

const keys = ['A', 'B', 'C']
const labels = ['Shelter first', 'Shelter retry', 'Pantry']
const colors = ['#4645a6', '#146658', '#9c4920']

export default function Exercise() {
  const [retry, setRetry] = useState('A')
  const [pantry, setPantry] = useState('B')
  const requests = ['A', retry, pantry]
  const charges = [...new Set(requests)]
  const receipt = (key: string) => 'C' + (charges.indexOf(key) + 1)
  const shared = pantry === 'A' || pantry === retry
  const cause =
    retry === 'A'
      ? shared
        ? 'Both later calls get C1. The pantry has no charge of its own.'
        : 'The retry finds C1. The pantry starts its own £12 payment.'
      : shared
        ? 'Two different keys charge the shelter twice. The pantry gets a copy of a shelter receipt and has no separate charge.'
        : 'The pantry has its own charge. The shelter retry adds an extra £12 because it uses a fresh key.'
  return (
    <div className="gift-lab">
      <div className="gift-wiring">
        <strong>Request key</strong>
        <strong>Charges</strong>
        <div>
          {requests.map((key, i) => (
            <div
              className="gift-request"
              key={labels[i]}
              style={{ borderColor: colors[keys.indexOf(key)] }}
            >
              <b>{labels[i]}</b>
              {i === 0 ? (
                <span>A · reply lost</span>
              ) : (
                <div role="group" aria-label={labels[i]}>
                  {keys.map((choice) => (
                    <Button
                      key={choice}
                      aria-pressed={key === choice}
                      style={{ '--wire': colors[keys.indexOf(choice)] } as React.CSSProperties}
                      onClick={() => (i === 1 ? setRetry : setPantry)(choice)}
                    >
                      {choice}
                    </Button>
                  ))}
                </div>
              )}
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
