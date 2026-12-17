import { Alert } from '#ui/Alert'
import { Button } from '#ui/Button'
import { useState } from 'react'
import { capacity, type Fleet, type Quote } from '../fleet'
import './backlogs.css'

const format = new Intl.NumberFormat('en-US')
const quotes = [
  { id: 'writer', name: 'Bigger writer' },
  { id: 'machines', name: 'Two more app servers' },
] as const
const backlog = (rate: number, elapsed: number) => 2400 + (100 - rate) * elapsed
const height = (trips: number) => `${(100 * trips) / 7200}%`

export default function Exercise() {
  const [fleet, setFleet] = useState<Fleet>('A')
  const [quote, setQuote] = useState<Quote>('writer')
  const [seconds, setSeconds] = useState(60)
  const rates = quotes.map(({ id }) => capacity(fleet, id).max)
  const { checks, writes, max } = capacity(fleet, quote)
  const [writer, apps] = rates.map((rate) => format.format(backlog(rate, seconds)))
  return (
    <div className="fleet-backlogs">
      <div>
        Start with 2,400 waiting trips. Keep sending 100 per second. Compare the same two quotes in
        each fleet.
      </div>
      <div className="exercise-controls" role="group" aria-label="Fleet to test">
        {(['A', 'B'] as const).map((name) => (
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
      <div className="exercise-controls" role="group" aria-label="Upgrade to test">
        {quotes.map(({ id, name }) => (
          <Button
            variant="outline"
            key={id}
            aria-pressed={quote === id}
            onClick={() => setQuote(id)}
          >
            {name}
          </Button>
        ))}
      </div>
      <div className="fleet-chart">
        <div className="fleet-chart-title">
          <strong>Trips waiting</strong>
          <span>After {seconds} s</span>
        </div>
        {rates.map((rate, index) => (
          <div
            className="fleet-quote"
            data-chosen={quotes[index]!.id === quote}
            key={index}
            data-apps={index === 1}
          >
            <span className="fleet-marker" />
            {quotes[index]!.name}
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
            <div
              className="fleet-series"
              data-chosen={quotes[index]!.id === quote}
              key={index}
              data-apps={index === 1}
            >
              <svg viewBox="0 0 120 7200" preserveAspectRatio="none">
                <line
                  style={{ transform: `scaleY(${(100 - rate) / 40})` }}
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
      <Alert role="status">
        <strong>
          Selected capacity · {checks} checks/s → {writes} saves/s
        </strong>
        <div>
          {max > 100
            ? 'Both stages can handle 120/s. After 100 new trips, 20 places per second remain for waiting trips.'
            : checks < writes
              ? 'The two app servers supply just 60/s. The writer has spare capacity while 40 more trips wait for checks each second.'
              : 'The writer saves just 60/s. Faster checks leave 40 more trips waiting for writes each second.'}
        </div>
        <strong>
          Fleet {fleet} at {seconds} s
        </strong>{' '}
        · {writer} waiting with the bigger writer, {apps} with extra app servers.{' '}
      </Alert>
    </div>
  )
}
