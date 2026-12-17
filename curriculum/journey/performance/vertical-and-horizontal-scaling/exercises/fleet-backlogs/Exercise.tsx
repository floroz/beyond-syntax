import { Button } from '#ui/Button'
import { useState } from 'react'
import './backlogs.css'

const format = new Intl.NumberFormat('en-US')
const quotes = ['Bigger writer', 'Two more app servers'] as const
const backlog = (rate: number, elapsed: number) => 2400 + (100 - rate) * elapsed
const height = (trips: number) => `${(100 * trips) / 7200}%`

export default function Exercise() {
  const [fleet, setFleet] = useState('A')
  const [seconds, setSeconds] = useState(60)
  const writerLimited = fleet === 'A'
  const rates = writerLimited ? [120, 60] : [60, 120]
  const [writer, apps] = rates.map((rate) => format.format(backlog(rate, seconds)))
  return (
    <div className="fleet-backlogs">
      <div>
        Start with 2,400 waiting trips. Keep sending 100 per second. Compare the same two quotes in
        each fleet.
      </div>
      <div className="exercise-controls" role="group" aria-label="Fleet to test">
        {['A', 'B'].map((name) => (
          <Button
            variant="outline"
            key={name}
            aria-pressed={fleet === name}
            onClick={() => setFleet(name)}
          >
            Fleet {name}
          </Button>
        ))}
      </div>
      <div className="fleet-chart">
        <div className="fleet-chart-title">
          <strong>Trips waiting</strong>
          <span>After {seconds} s</span>
        </div>
        {rates.map((rate, index) => (
          <div className="fleet-quote" key={index} data-apps={index === 1}>
            <span className="fleet-marker" />
            {quotes[index]}
            <strong>{format.format(backlog(rate, seconds))}</strong>
          </div>
        ))}
        <div className="fleet-plot" aria-hidden="true">
          {[0, 2400, 4800, 7200].map((n) => (
            <div key={n} className="fleet-rule" style={{ bottom: height(n) }}>
              <span>{format.format(n)}</span>
            </div>
          ))}
          <div className="fleet-cursor" style={{ left: `${seconds / 1.2}%` }} />
          {rates.map((rate, index) => (
            <div className="fleet-series" key={index} data-apps={index === 1}>
              <svg viewBox="0 0 120 7200" preserveAspectRatio="none">
                <line
                  style={{ transform: `scaleY(${rate === 60 ? 1 : -0.5})` }}
                  x1="0"
                  x2="120"
                  y1="4800"
                  y2="0"
                  stroke="currentColor"
                  strokeWidth="3"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <span
                className="fleet-marker"
                style={{ bottom: height(backlog(rate, seconds)), left: `${seconds / 1.2}%` }}
              />
            </div>
          ))}
        </div>
        <input
          aria-label="Time after upgrade"
          aria-valuetext={`${seconds} seconds`}
          type="range"
          min="0"
          max="120"
          value={seconds}
          onChange={(event) => setSeconds(event.currentTarget.valueAsNumber)}
        />
        <div className="fleet-ticks" aria-hidden="true">
          <span>0 s</span>
          <span>60 s</span>
          <span>120 s</span>
        </div>
      </div>
      <div className="exercise-result" role="status" aria-atomic="true">
        <strong>
          Fleet {fleet} at {seconds} s
        </strong>{' '}
        · {writer} waiting with the bigger writer, {apps} with extra app servers.{' '}
        {writerLimited
          ? 'Extra servers still feed a writer that saves only 60/s. The bigger writer can save 120/s, draining 20 trips each second.'
          : 'A bigger writer still gets only 60/s from the two servers. Four can check 120/s, so 20 waiting trips clear each second.'}
      </div>
    </div>
  )
}
