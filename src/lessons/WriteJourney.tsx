import { Button } from '#ui/Button'
import { useId, useState } from 'react'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { Database, Packet } from './Network'

const frames = [
  [
    'Committed',
    'The primary has saved v42. A new query on the replica still sees v41.',
    'Send the change',
  ],
  [
    'Received',
    'The change is in the replica’s log. Until the replica applies it, queries still see v41.',
    'Apply the change',
  ],
  [
    'Applied',
    'The replica has replayed the change. A new query can now see v42 on either machine.',
    'Start again',
  ],
] as const

export function WriteJourney() {
  const [step, setStep] = useState(0)
  const [label, caption, action] = frames[step]!
  const id = useId()
  const hatch = 'url(#' + id + ')'
  return (
    <figure className="write-journey">
      <div className="dotted">
        <svg
          viewBox="0 0 600 184"
          role="img"
          aria-label={
            'Primary at v42, replica at ' +
            (step === 2 ? 'v42' : 'v41') +
            '. Change ' +
            label.toLowerCase() +
            '.'
          }
        >
          <defs>
            <pattern
              id={id}
              width="4.3"
              height="4.3"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(32)"
            >
              <path d="M0 0V5" stroke="#1d2240" strokeWidth="1.35" />
            </pattern>
          </defs>
          <path
            d="M150 76H445m-9-6 10 6-10 6"
            fill="none"
            stroke="#767a9a"
            strokeWidth="1.8"
            strokeDasharray="5 5"
          />
          <Database x={100} y={71} primary hatch={hatch} />
          <Database x={500} y={71} primary={step === 2} hatch={hatch} />
          <g textAnchor="middle" fill="#222740" fontSize="17" fontWeight="600">
            <text x="100" y="156">
              Primary · v42
            </text>
            <text x="500" y="156">
              Replica · v{step === 2 ? 42 : 41}
            </text>
          </g>
          <text x="300" y="54" textAnchor="middle" fill="#545672" fontSize="16">
            {['Change log', 'In replica log', 'Replayed'][step]}
          </text>
          {step < 2 ? (
            <g className={step === 1 ? 'write-sent' : ''}>
              <Packet x={step === 1 ? 413 : 183} y={76} />
            </g>
          ) : (
            <g className="arrival">
              <circle cx="300" cy="76" r="13" fill="#393edd" />
              <path d="m294 76 4 4 8-9" fill="none" stroke="white" strokeWidth="2.5" />
            </g>
          )}
        </svg>
      </div>
      <figcaption>
        <div role="status" aria-atomic="true">
          <span className="mono">
            0{step + 1} / 03 · {label}
          </span>
          {caption}
        </div>
        <Button variant="primary" onClick={() => setStep((step + 1) % 3)}>
          {action}
          {step === 2 ? <RotateCcw /> : <ArrowRight />}
        </Button>
      </figcaption>
    </figure>
  )
}
