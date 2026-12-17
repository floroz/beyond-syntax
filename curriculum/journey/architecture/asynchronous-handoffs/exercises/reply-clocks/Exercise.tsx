import { Button } from '#ui/Button'
import { useState } from 'react'
import { Mail, PanelsTopLeft } from 'lucide-react'
import './clocks.css'

const commit = 10
const send = 100
const direct = commit + send
const delays = [0, 400, null] as const
const horizon = direct + 400

function Clock({ browser, time }: { browser?: boolean; time: number | null }) {
  const Icon = browser ? PanelsTopLeft : Mail
  return (
    <div className="reply-clock">
      <div>
        <span>{browser ? 'Browser sees Saved' : 'Provider accepts'}</span>
        <strong>{time === null ? 'Pending' : time + ' ms'}</strong>
      </div>
      <div className="reply-track" aria-hidden="true">
        {time !== null && (
          <span data-browser={!!browser} style={{ width: (100 * time) / horizon + '%' }}>
            <Icon />
          </span>
        )}
      </div>
    </div>
  )
}

export default function Exercise() {
  const [waitForProvider, setWaitForProvider] = useState(false)
  const [delay, setDelay] = useState<number | null>(0)
  return (
    <div className="reply-clocks">
      <div className="reply-label">Reply to the browser</div>
      <div
        className="exercise-controls reply-choice"
        role="group"
        aria-label="Reply to the browser"
      >
        <Button
          variant="outline"
          aria-pressed={waitForProvider}
          onClick={() => setWaitForProvider(true)}
        >
          After acceptance
        </Button>
        <Button
          variant="outline"
          aria-pressed={!waitForProvider}
          onClick={() => setWaitForProvider(false)}
        >
          On commit
        </Button>
      </div>
      <div className="reply-label">Worker pickup for the handoff</div>
      <div className="exercise-controls" role="group" aria-label="Worker pickup after commit">
        {delays.map((wait) => (
          <Button
            variant="outline"
            key={String(wait)}
            aria-pressed={delay === wait}
            onClick={() => setDelay(wait)}
          >
            {wait === null ? 'Stopped' : wait === 0 ? 'Immediate' : '400 ms later'}
          </Button>
        ))}
      </div>
      <div className="reply-comparison" role="status" aria-atomic="true">
        <div className="reply-ruler">
          <span>50 ms browser target</span>
          <span>{horizon} ms</span>
        </div>
        <strong>Wait for the provider{waitForProvider && ' · selected'}</strong>
        <Clock browser time={direct} />
        <Clock time={direct} />
        <strong>Reply on commit{!waitForProvider && ' · selected'}</strong>
        <Clock browser time={commit} />
        <Clock time={delay === null ? null : direct + delay} />
        <div className="reply-why">
          <strong>
            {waitForProvider ? 'Saved · Receipt accepted #81' : 'Saved · Receipt pending'}
          </strong>{' '}
          {waitForProvider
            ? 'The handler sends M7 itself. Even with the worker stopped, the browser gets proof of acceptance at 110 ms, missing the target by 60 ms.'
            : delay === null
              ? 'The browser still meets the target. M7 stays pending in the database. A replacement worker can find it and send it for the first time.'
              : delay === 0
                ? 'The handoff saves the user 100 ms. The provider accepts M7 at the same time either way.'
                : 'The 400 ms delay affects only the receipt. The worker starts at 410 ms and the provider accepts 100 ms later. The user could leave at 10 ms.'}
        </div>
      </div>
    </div>
  )
}
