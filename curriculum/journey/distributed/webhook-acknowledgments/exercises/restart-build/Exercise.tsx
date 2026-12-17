import { Button } from '#ui/Button'
import { useState } from 'react'
import { GitBranch, FileCode2 } from 'lucide-react'
import './restart.css'

const options = [
  {
    name: 'Memory only',
    saved: 'Nothing saved',
    reason:
      'The queue vanished in the crash. The host received 200, so there’s no new delivery to refill it.',
  },
  {
    name: 'Receipt only',
    saved: 'e51 seen',
    reason:
      'The receipt survived, but this host can’t retrieve a push by event ID. The worker has no job to run.',
  },
  { name: 'Job with branch', saved: 'e51 → 17 · p8 · release' },
  { name: 'Job with revision', saved: 'e51 → 17 · p8 · B' },
]

export default function Exercise() {
  const [record, setRecord] = useState(3)
  const [moved, setMoved] = useState(true)
  const branch = moved ? 'A' : 'B'
  const checkout = record < 2 ? null : record === 2 ? branch : 'B'
  const { saved, reason } = options[record]!
  return (
    <div className="rebuild">
      <strong>What’s in place when you send 200?</strong>
      <div className="exercise-controls" role="group" aria-label="State before 200">
        {options.map(({ name }, i) => (
          <Button
            variant="outline"
            key={name}
            onClick={() => setRecord(i)}
            aria-pressed={i === record}
          >
            {name}
          </Button>
        ))}
      </div>
      <div className="rebuild-failure">Host gets 200 · Server crashes</div>
      <div className="rebuild-recovery">
        <b>
          <GitBranch /> Release at restart
        </b>
        <div role="group" aria-label="Release at restart">
          {[true, false].map((value) => (
            <Button
              key={String(value)}
              aria-pressed={moved === value}
              onClick={() => setMoved(value)}
            >
              {value ? 'Back to A' : 'Still B'}
            </Button>
          ))}
        </div>
      </div>
      <div role="status" aria-atomic="true">
        <div className="rebuild-trace">
          <b>What survived</b>
          <div key={saved}>{saved}</div>
        </div>
        <div className="rebuild-diff" aria-hidden="true">
          <div>
            Push p8{' '}
            <b>
              <FileCode2 /> B
            </b>
          </div>
          <div>
            Checkout{' '}
            <b key={saved + checkout} data-outcome={checkout ?? 'empty'}>
              {checkout && <FileCode2 />}
              {checkout ?? 'None'}
            </b>
          </div>
        </div>
        <b>{checkout ? 'Worker builds ' + checkout : 'No build for p8'}</b>
        <div>
          {reason ??
            (record === 3
              ? 'Job 17 names B directly. The worker can fetch the exact code from p8 even if release moves.'
              : moved
                ? 'Job 17 names release. It now points to A, so the build misses the code from p8.'
                : 'The name release happens to resolve to B. Move it back to A and the same job will build different code.')}
        </div>
      </div>
    </div>
  )
}
