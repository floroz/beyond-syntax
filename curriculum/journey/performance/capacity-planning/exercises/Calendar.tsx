import {
  booking,
  format,
  maintenance,
  ordinary,
  peak,
  projectMonths,
  rates,
  restoreMonth,
  startingPeak,
} from './forecast.ts'

const y = (value: number) => 100 * (1 - (value - 5600) / 7600)
const curve = (rate: number) =>
  Array.from(
    { length: 61 },
    (_, i) => `${i === 0 ? 'M' : 'L'} ${i / 10} ${y(peak(rate, i / 10))}`,
  ).join(' ')

type CalendarProps = {
  start?: number | null
  view: 'plan' | 'end' | 'limit' | 'latest'
}

export function Calendar({ start, view }: CalendarProps) {
  const thresholds = [
    [ordinary, 'ordinary'],
    [maintenance, 'maintenance'],
    [startingPeak, ''],
  ] as const
  const prior = view === 'latest' ? 1 : 0
  const span = restoreMonth + prior
  const x = (month: number) => `${((month + prior) / span) * 100}%`
  const width = `${(100 * projectMonths) / span}%`
  const showEnd = start != null && view === 'end'
  const showLimit = view === 'limit' || view === 'latest'
  return (
    <div className="cp-calendar">
      <div className="cp-row">
        <strong>Peak · ops/s</strong>
        <span>Restore limit ↓ M6</span>
      </div>
      <div className="cp-grid" aria-hidden="true">
        <div className="cp-plot">
          {start != null && <div className="cp-block" style={{ left: x(start), width }} />}
          {Array.from({ length: span + 1 }, (_, i) => i - prior).map((month) => (
            <div
              className="cp-tick"
              data-restore={month === restoreMonth}
              key={month}
              style={{ left: x(month) }}
            >
              <span>{month}</span>
            </div>
          ))}
          {thresholds.map(([value, label]) => (
            <div key={value} className="cp-threshold" style={{ top: `${y(value)}%` }}>
              <span>{format(value)}</span>
              {label && <b>{label}</b>}
            </div>
          ))}
          <svg viewBox={`${-prior} 0 ${span} 100`} preserveAspectRatio="none">
            {rates.map((rate) => (
              <path
                key={rate}
                d={curve(rate)}
                className={`cp-rate-${rate}`}
                fill="none"
                stroke="currentColor"
                strokeDasharray={rate === 8 ? '6 4' : undefined}
                strokeWidth="2.5"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          <div className="cp-pin" style={{ left: x(0), top: `${y(startingPeak)}%` }} />
          {(showEnd || showLimit) &&
            rates.map((rate) => {
              const plan = booking(rate, start ?? 0)
              return (
                <div
                  key={rate}
                  className={`cp-guide cp-rate-${rate}`}
                  style={{
                    left: x(showEnd ? plan.end : plan.first),
                    top: `${y(showEnd ? plan.demand : maintenance)}%`,
                  }}
                >
                  <span className="cp-pin" />
                </div>
              )
            })}
        </div>
        <span className="cp-axis">Month</span>
        {start !== undefined && (
          <div className="cp-booking">
            <span className="cp-side">Work</span>
            {start === null ? (
              <span className="cp-empty">Choose a start date</span>
            ) : (
              <div className="cp-project" style={{ left: x(start), width }}>
                <span>Build</span>
                <span>Prep</span>
                <span>Retry</span>
              </div>
            )}
          </div>
        )}
        {view === 'latest' &&
          rates.map((rate) => (
            <div key={rate} className={`cp-trace cp-rate-${rate}`}>
              <b className="cp-side">{rate}%</b>
              <div style={{ left: x(booking(rate, 0).latest), width }}>
                <span>4 mo</span>
              </div>
            </div>
          ))}
      </div>
      <div className="cp-key">
        {rates.map((rate) => (
          <strong key={rate} className={`cp-rate-${rate}`}>
            {rate}% growth
          </strong>
        ))}
      </div>
    </div>
  )
}
