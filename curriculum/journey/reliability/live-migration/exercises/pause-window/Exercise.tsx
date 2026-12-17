import { Alert } from '#ui/Alert'
import { Button } from '#ui/Button'
import { useState } from 'react'
import { Dial } from '../../../release'
import './budget.css'

const clock = (seconds: number) =>
  seconds === 60 ? '08:05:00' : '08:04:' + String(seconds).padStart(2, '0')

function Pause({ waiting, earlier }: { waiting: number; earlier: boolean }) {
  const copy = waiting / 30
  const total = copy + 5
  return (
    <div className="pause-plan">
      <div>
        <strong>{earlier ? '07:59:40' : '08:00:00'} snapshot finish</strong>
        <span>{waiting} waiting</span>
      </div>
      <div className="pause-strip" aria-hidden="true">
        <span style={{ width: (copy / 30) * 100 + '%' }} />
        <span />
        <i />
      </div>
      <div>
        <span>
          {copy} s + 5 s = <b>{total} s</b>
        </span>
        <strong data-late={total > 15}>
          {total === 15
            ? 'At limit'
            : total > 15
              ? total - 15 + ' s over'
              : 15 - total + ' s spare'}
        </strong>
      </div>
    </div>
  )
}

export default function Exercise() {
  const [seconds, setSeconds] = useState(0)
  const [limit, setLimit] = useState(false)
  const waiting = 360 + seconds * (limit ? -6 : 6)
  const early = Math.max(0, waiting - 120)
  return (
    <div className="rel-lab">
      <div role="group" aria-label="Rush policy" className="exercise-controls">
        <Button variant="outline" aria-pressed={!limit} onClick={() => setLimit(false)}>
          Accept all 36/s
        </Button>
        <Button variant="outline" aria-pressed={limit} onClick={() => setLimit(true)}>
          Cap edits at 24/s
        </Button>
      </div>
      <Dial
        label="Pause edits at"
        value={seconds}
        max={60}
        step={5}
        format={clock}
        onChange={setSeconds}
      />
      <div className="exercise-controls">
        <Button variant="outline" onClick={() => setSeconds(10)}>
          {limit ? 'Find when both plans fit' : 'Find the last pause that fits'}
        </Button>
      </div>
      <div className="pause-chart">
        <div className="pause-key">
          <span>Apply and check</span>
          <span>Other work</span>
        </div>
        <div className="pause-axis">
          <span>0 s</span>
          <strong>15 s limit</strong>
          <span>30 s</span>
        </div>
        <Pause waiting={waiting} earlier={false} />
        <Pause waiting={early} earlier />
      </div>
      <Alert role="status">
        <strong>
          {waiting / 30 + 5} seconds with the original start, {early / 30 + 5} with the earlier one.
        </strong>
        <div>
          {limit ? (
            <>
              Refused {seconds * 12} edits. The copier can gain six changes a second until it
              catches up.{' '}
              {waiting > 300
                ? 'Only the earlier plan fits.'
                : waiting === 300
                  ? 'The original plan just fits, with no safety margin.'
                  : 'Both plans fit. Leave room for a slow check.'}
            </>
          ) : (
            <>
              {seconds === 0
                ? 'The extra 20 quiet seconds clear 120 changes before the rush.'
                : 'Waiting ' +
                  seconds +
                  ' seconds into the rush adds ' +
                  seconds * 6 +
                  ' changes to both queues. Every second brings 36 edits and clears 30.'}{' '}
              {early > 300
                ? 'Both queues now exceed the 300 changes that fit.'
                : early === 300
                  ? 'The earlier plan uses all 15 seconds. There’s no room for a slow check.'
                  : 'Only the earlier plan fits. Check that the spare time covers reopening if a check fails.'}
            </>
          )}
        </div>
      </Alert>
    </div>
  )
}
