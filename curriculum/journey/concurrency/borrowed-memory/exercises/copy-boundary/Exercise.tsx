import { Button } from '#ui/Button'
import { useState } from 'react'
import { ArrowRight, Copy } from 'lucide-react'
import './boundary.css'

export default function Exercise() {
  const [onEntry, setOnEntry] = useState(false)
  const scans = ['LIMA', 'OSLO']
  const scannerAfterJam = scans.at(-1)
  return (
    <>
      <div
        role="group"
        aria-label="When to copy the code"
        className="exercise-controls borrow-controls"
      >
        <Button variant="outline" aria-pressed={onEntry} onClick={() => setOnEntry(true)}>
          Copy on entry
        </Button>
        <Button variant="outline" aria-pressed={!onEntry} onClick={() => setOnEntry(false)}>
          Copy on exit
        </Button>
      </div>
      <div className="exercise-stage borrow-boundary" data-entry={onEntry} aria-hidden="true">
        <div className="borrow-stop">Both scans finish with the belt stopped</div>
        <div className="borrow-headers">
          <b>Label</b>
          <b>In queue</b>
          <b>Chute</b>
        </div>
        {scans.map((code, index) => (
          <div className="borrow-run" key={code}>
            <div className="borrow-tag">
              {381 + index}
              <b>{code}</b>
            </div>
            <span>{onEntry ? <Copy /> : <ArrowRight />}</span>
            <div className="borrow-hold">
              {onEntry ? 'Copy' : 'View'}
              <b>{onEntry ? code : 'Scanner'}</b>
            </div>
            <span>{onEntry ? <ArrowRight /> : <Copy />}</span>
            <div className="borrow-chute" data-wrong={!onEntry && index === 0}>
              <b key={String(onEntry)}>{onEntry ? code : scannerAfterJam}</b>
            </div>
          </div>
        ))}
        <div className="borrow-stop">
          <Copy /> Copy {onEntry ? 'at each scan' : 'after restart'} ·{' '}
          {onEntry ? '4 bytes per instruction' : 'scanner holds OSLO'}
        </div>
      </div>
      <div role="status" className="exercise-result" aria-atomic="true">
        {onEntry ? (
          <>
            <strong>381 goes to LIMA. 382 goes to OSLO.</strong> The first copy survives the second
            scan. The queue holds eight bytes of letters plus overhead.
          </>
        ) : (
          <>
            <strong>381 and 382 both go to OSLO.</strong> The queue holds two views of one scanner
            array. Each exit copy reads OSLO because the second scan has already erased LIMA.
          </>
        )}
      </div>
    </>
  )
}
