import { CalendarDays, Hammer, Hourglass, RotateCcw, Settings } from 'lucide-react'
import { Sequence } from '../../../../shared/Sequence'
import { format, peak } from '../../exercises/forecast'
import './calendar.css'

const frames = [
  {
    label: 'Start today, no retry',
    text: 'Build for two months, then set up the database and rehearse in month 3. That evening’s peak would be 8,062 operations per second.',
  },
  {
    label: 'Reserve a retry',
    text: 'Leave another month in case the rehearsal fails. The old database may still be serving 8,707 operations per second in month 4.',
  },
  {
    label: 'Wait one month',
    text: 'Shift all four months of work to the right. By the end of month 5, demand reaches 9,404. Only 196 operations per second remain below the maintenance limit.',
  },
]
export default function Illustration() {
  return (
    <Sequence title="How long must the old database last?" frames={frames}>
      {(step) => (
        <div className="retry-planner" aria-hidden="true">
          <div className="retry-sheet">
            <div className="retry-heading">
              <CalendarDays /> Month {step + 3} <span>Last evening</span>
            </div>
            <div className="retry-months">
              {[1, 2, 3, 4, 5].map((month) => (
                <div key={month} className="retry-month" data-last={month === step + 3}>
                  <span>{month}</span>
                  <b>{format(peak(8, month))}</b>
                </div>
              ))}
              {step === 2 && (
                <div className="retry-wait">
                  <Hourglass />
                  Wait
                </div>
              )}
              <div className="retry-work" data-shift={step === 2}>
                <span>
                  <Hammer />
                  Build
                </span>
                <span>
                  <Settings />
                  Setup
                </span>
                {step > 0 && (
                  <span>
                    <RotateCcw />
                    Retry
                  </span>
                )}
              </div>
            </div>
            <div className="retry-legend">Monthly peak · operations per second</div>
          </div>
          <div className="retry-summary">
            At 8% growth <b>{format(peak(8, step + 3))} of 9,600</b>
          </div>
        </div>
      )}
    </Sequence>
  )
}
