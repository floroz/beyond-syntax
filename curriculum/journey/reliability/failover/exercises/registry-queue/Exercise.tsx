import { Button } from '#ui/Button'
import { useState } from 'react'
import './queue.css'

function run(capacity: number, retriesFirst: boolean) {
  let retries = 55
  let arrivals = 0
  return Array.from({ length: 5 }, () => {
    arrivals += 24
    const servedRetries = Math.min(
      retries,
      retriesFirst ? capacity : Math.max(0, capacity - arrivals),
    )
    const servedNew = Math.min(arrivals, capacity - servedRetries)
    arrivals -= servedNew
    retries -= servedRetries
    return { retries, arrivals }
  })
}

export default function Exercise() {
  const [retriesFirst, setRetriesFirst] = useState(false)
  const [minute, setMinute] = useState(2)
  const north = run(18, retriesFirst)[minute - 1]!
  const south = run(35, retriesFirst)[minute - 1]!
  return (
    <>
      <p>
        Compare two plans with 55 retries and 24 arrivals a minute. In each, one spare leads and
        waits for the other to save each change.
      </p>
      <div className="exercise-controls" role="group" aria-label="Queue order">
        <Button
          variant="outline"
          aria-pressed={!retriesFirst}
          onClick={() => setRetriesFirst(false)}
        >
          New first
        </Button>
        <Button variant="outline" aria-pressed={retriesFirst} onClick={() => setRetriesFirst(true)}>
          Retries first
        </Button>
      </div>
      <label className="reg-scrub">
        Waiting after minute {minute} of 5
        <input
          type="range"
          min="1"
          max="5"
          value={minute}
          onChange={(e) => setMinute(e.target.valueAsNumber)}
        />
      </label>
      <div className="reg-queues">
        {(
          [
            ['North', 18, north],
            ['South', 35, south],
          ] as const
        ).map(([name, capacity, { retries, arrivals }]) => (
          <div className="reg-counter" key={name}>
            <div>
              <strong>
                {name} · {capacity}/min
              </strong>
              <strong>{retries + arrivals} waiting</strong>
            </div>
            <div className="reg-line" aria-hidden="true">
              {Array.from({ length: 85 }, (_, i) => {
                const remaining = i < retries + arrivals
                const retry = retriesFirst ? i < retries : i >= arrivals
                return <span data-kind={remaining ? (retry ? 'retry' : 'new') : 'empty'} key={i} />
              })}
            </div>
            <div>
              <span>
                {retries} {retries === 1 ? 'retry' : 'retries'}
              </span>
              <span>{arrivals} new</span>
            </div>
          </div>
        ))}
      </div>
      <div className="exercise-result" role="status" aria-atomic="true">
        {retriesFirst
          ? `South has ${south.retries} retries and ${south.arrivals} new requests left. ${minute === 1 ? 'It spends all 35 places on retries.' : 'It finishes the retries in minute two, then has room to catch up with arrivals.'}`
          : `South handles every arrival and clears 11 retries per minute. ${south.retries ? `${south.retries} retries remain.` : 'All 55 are done.'}`}{' '}
        North falls six further behind each minute, leaving {north.retries + north.arrivals}{' '}
        waiting.
      </div>
    </>
  )
}
