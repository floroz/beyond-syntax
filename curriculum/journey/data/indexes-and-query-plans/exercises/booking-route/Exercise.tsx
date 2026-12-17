import { Button } from '#ui/Button'
import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import './route.css'

const reports = {
  Finance: { count: 90000, total: '9,270,001', index: '19.455', scan: '5.431' },
  Desk: { count: 10, total: '1,028', index: '0.0175', scan: '1.866' },
}
type Report = keyof typeof reports
type Plan = 'index' | 'scan'
const format = (n: number) => n.toLocaleString('en-US')

function visitAt(report: Report, plan: Plan, visit: number) {
  const offset = visit - 1
  const id =
    plan === 'scan'
      ? visit
      : report === 'Desk'
        ? 50007 + offset * 100
        : (offset % 1000) * 100 + Math.floor(offset / 1000) + 1
  const room = 1 + ((id - 1) % 100)
  const hour = Math.floor((id - 1) / 100)
  const included = report === 'Desk' ? room === 7 && hour >= 500 && hour < 510 : room <= 90
  return { id, room, fee: 100 + ((id - 1) % 7), included }
}

function landmark(report: Report, plan: Plan) {
  if (report === 'Desk') return plan === 'scan' ? 50007 : 1
  return plan === 'scan' ? 90 : 1000
}

export default function Exercise() {
  const [report, setReport] = useState<Report>('Finance')
  const [plan, setPlan] = useState<Plan>('index')
  const [visit, setVisit] = useState(1000)
  const index = plan === 'index'
  const finance = report === 'Finance'
  const { count, total, scan, index: search } = reports[report]
  const length = index ? count : 100000
  const current = visitAt(report, plan, visit)
  const anchor = landmark(report, plan)
  const atAnchor = visit === anchor
  function change(nextReport: Report, nextPlan: Plan) {
    setReport(nextReport)
    setPlan(nextPlan)
    setVisit(landmark(nextReport, nextPlan))
  }

  return (
    <div className="booking-route">
      <div className="exercise-controls" role="group" aria-label="Report">
        {(['Finance', 'Desk'] as const).map((name) => (
          <Button
            variant="outline"
            key={name}
            aria-pressed={name === report}
            onClick={() => change(name, plan)}
          >
            {name}
          </Button>
        ))}
      </div>
      <div className="exercise-controls" role="group" aria-label="Plan">
        <Button variant="outline" aria-pressed={index} onClick={() => change(report, 'index')}>
          Index search
        </Button>
        <Button variant="outline" aria-pressed={!index} onClick={() => change(report, 'scan')}>
          Table scan
        </Button>
      </div>
      <div className="booking-tape">
        <strong>
          {index ? 'Index order · by room, then start' : 'Table order · by booking ID'}
        </strong>
        <div className="booking-line booking-columns">
          <span>Visit</span>
          <span>Room</span>
          <span>ID</span>
          <span>Table fee</span>
        </div>
        <div key={report + plan + visit} className="booking-paper">
          {[visit - 1, visit, visit + 1].map((n) => {
            if (n < 1 || n > length)
              return (
                <div key={n} className="booking-edge">
                  {n < 1 ? 'First visit below' : 'End of report'}
                </div>
              )
            const row = visitAt(report, plan, n)
            return (
              <div key={n} className="booking-line" data-selected={n === visit}>
                <span>{format(n)}</span>
                <span>{row.room}</span>
                <span>{row.id}</span>
                <span>{row.included ? row.fee : 'Skip'}</span>
              </div>
            )
          })}
        </div>
        <div className="booking-scrub">
          <Button
            aria-label="Previous visit"
            disabled={visit === 1}
            onClick={() => setVisit(visit - 1)}
          >
            <ChevronLeft />
          </Button>
          <input
            type="range"
            min={1}
            max={length}
            value={visit}
            aria-label="Visit number"
            aria-valuetext={`${format(visit)} of ${format(length)}, room ${current.room}, booking ${current.id}, ${current.included ? 'fee ' + current.fee : 'skipped'}`}
            onChange={(event) => setVisit(event.currentTarget.valueAsNumber)}
          />
          <Button
            aria-label="Next visit"
            disabled={visit === length}
            onClick={() => setVisit(visit + 1)}
          >
            <ChevronRight />
          </Button>
        </div>
        <Button className="booking-jump" onClick={() => setVisit(atAnchor ? length : anchor)}>
          {atAnchor
            ? 'Jump to the last visit'
            : finance
              ? index
                ? 'Jump to the last entry for room 1'
                : 'Jump to the first room 90 row'
              : 'Jump to the first match'}
        </Button>
      </div>
      <div role="status" aria-atomic="true">
        <strong>
          Visit {format(visit)} of {format(length)}.
        </strong>{' '}
        {index
          ? `Fetch fee ${current.fee} from table row ${current.id}.`
          : current.included
            ? `Add ${current.fee} directly from row ${current.id}.`
            : `Row ${current.id} falls outside the filter. Skip its fee.`}{' '}
        {index &&
          finance &&
          visit % 1000 === 0 &&
          visit < length &&
          `Next comes room ${current.room + 1}, back at minute zero.`}
      </div>
      <div className="exercise-result" aria-live="polite" aria-atomic="true">
        <strong>
          Full report · {format(count)} bookings · {total} in fees
        </strong>
        <div className="booking-times">
          <span>Measured median · warm runs</span>
          <span data-chosen={index}>Index {search} ms</span>
          <span data-chosen={!index}>Scan {scan} ms</span>
        </div>
        {index
          ? `The index visits ${format(count)} entries and sends SQLite to the table ${format(count)} times for fees.`
          : 'The scan examines all 100,000 rows. Each row already holds its fee.'}{' '}
        {finance
          ? 'Here the scan beats 90,000 separate lookups.'
          : 'Here ten lookups beat scanning the entire building.'}
      </div>
    </div>
  )
}
