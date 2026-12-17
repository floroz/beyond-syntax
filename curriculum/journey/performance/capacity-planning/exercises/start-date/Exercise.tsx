import { Alert } from '#ui/Alert'
import { Button } from '#ui/Button'
import { useState } from 'react'
import {
  booking,
  daysPerMonth,
  format,
  maintenance,
  peak,
  projectMonths,
  rates,
  startingPeak,
} from '../forecast'
import './plan.css'

const horizon = 6
const x = (month: number) => (month / horizon) * 100
const y = (demand: number) => 100 - ((demand - 6000) / 7000) * 100
const months = Array.from({ length: horizon + 1 }, (_, i) => i)

function Forecast({ rate, start }: { rate: number; start: number }) {
  const { end, demand, crossing } = booking(rate, start)
  const points = Array.from(
    { length: horizon * 10 + 1 },
    (_, i) => x(i / 10) + ',' + y(peak(rate, i / 10)),
  ).join(' ')
  return (
    <div className="planning-paper" aria-hidden="true">
      <b>Evening peak · operations per second</b>
      <div className="planning-grid">
        <div className="planning-zone" style={{ height: y(maintenance) + '%' }}>
          Above test limit
        </div>
        {[13000, maintenance, startingPeak].map((value) => (
          <span key={value} className="planning-rate" style={{ top: y(value) + '%' }}>
            {format(value)}
          </span>
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <polyline
            points={points}
            fill="none"
            stroke="#4241a9"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span
          className="planning-crossing"
          style={{ left: x(crossing) + '%', top: y(maintenance) + '%' }}
        />
        <span
          className="planning-last"
          data-over={demand > maintenance}
          style={{ left: x(end) + '%', top: y(demand) + '%' }}
        />
        <div
          className="planning-project"
          style={{ left: x(start) + '%', width: x(projectMonths) + '%' }}
        >
          4 months of work
        </div>
        {months.map((month) => (
          <span key={month} className="planning-month" style={{ left: x(month) + '%' }}>
            {month}
          </span>
        ))}
      </div>
      <div className="planning-axis">Months from today</div>
    </div>
  )
}

export default function Exercise() {
  const [rate, setRate] = useState<number>(8)
  const [days, setDays] = useState(daysPerMonth)
  const start = days / daysPerMonth
  const { end, demand, crossing, latest, margin } = booking(rate, start)
  const over = demand > maintenance
  const lastDay = days + projectMonths * daysPerMonth
  const latestDay = Math.floor(latest * daysPerMonth)
  const lateBy = days - latestDay
  const date = days === 0 ? 'today' : 'in ' + days + (days === 1 ? ' day' : ' days')
  return (
    <>
      <div className="exercise-controls" role="group" aria-label="Monthly growth">
        Monthly growth
        {rates.map((value) => (
          <Button
            variant="outline"
            key={value}
            aria-pressed={rate === value}
            onClick={() => setRate(value)}
          >
            {value}%
          </Button>
        ))}
      </div>
      <label className="planning-start">
        <b>Start {date}</b>
        <input
          type="range"
          min={0}
          max={(horizon - projectMonths) * daysPerMonth}
          value={days}
          aria-label="Delay before starting"
          aria-valuetext={'Start ' + date}
          onChange={(event) => setDays(event.target.valueAsNumber)}
        />
        <span>Today</span>
        <span>In 60 days</span>
      </label>
      <div className="planning-reading" role="status" aria-atomic="true">
        <div>
          <b>Last evening · {Number.isInteger(end) ? `month ${end}` : `day ${lastDay}`}</b>
          <br />
          {format(demand)} operations per second, about {format(Math.abs(demand - maintenance))}{' '}
          {over ? 'above' : 'below'} the limit.
        </div>
        <Forecast rate={rate} start={start} />
        <Alert>
          The peak reaches 9,600 at month {format(crossing, 2)}.{' '}
          {latest < 0 ? (
            <>
              This plan needs about {format(-margin * daysPerMonth)} days of relief
              {days > 0
                ? ', or ' + format(-latest * daysPerMonth) + ' with an immediate start'
                : ' even with an immediate start'}
              .
            </>
          ) : (
            <>
              Start by day {latestDay}.{' '}
              {over
                ? `Move the start ${lateBy} ${lateBy === 1 ? 'day' : 'days'} earlier to stay within the test limit.`
                : lateBy === 0
                  ? 'One more day would take this plan over the limit.'
                  : `This plan leaves ${-lateBy} whole ${lateBy === -1 ? 'day' : 'days'} to spare.`}
            </>
          )}
        </Alert>
      </div>
    </>
  )
}
