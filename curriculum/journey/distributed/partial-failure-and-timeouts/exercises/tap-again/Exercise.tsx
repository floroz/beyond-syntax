import { Button } from '#ui/Button'
import { useState } from 'react'
import './tap.css'

export default function Exercise() {
  const [late, setLate] = useState(true)
  const [retry, setRetry] = useState(true)
  const total = (Number(late) + Number(retry)) * 18
  return (
    <div className="tap-again">
      <strong>What happened to attempt 91?</strong>
      <div className="exercise-controls" role="group" aria-label="What happened to attempt 91?">
        {[true, false].map((value) => (
          <Button
            variant="outline"
            key={String(value)}
            aria-pressed={late === value}
            onClick={() => setLate(value)}
          >
            {value ? 'Finishes late' : 'Never arrives'}
          </Button>
        ))}
      </div>
      <div className="tap-screen">
        <b>Till · 11:45:00</b>
        <span>Timed out · €0 completed</span>
        <div role="group" aria-label="Till action">
          {[false, true].map((value) => (
            <Button
              key={String(value)}
              aria-pressed={retry === value}
              onClick={() => setRetry(value)}
            >
              {value ? 'Try again' : 'Check this attempt'}
            </Button>
          ))}
        </div>
      </div>
      <div role="status" aria-atomic="true">
        <div className="tap-statement">
          <strong>Buyer’s final statement</strong>
          <div key={String(late)}>
            91 · {late ? 'Finished late' : 'Never arrived'} <b>{late ? '€18' : '€0'}</b>
          </div>
          <div key={retry ? 'sent' : 'held'}>
            92 · {retry ? 'Second tap' : 'No second tap'} <b>{retry ? '€18' : '€0'}</b>
          </div>
          <div>
            Total paid <b key={total}>€{total}</b>
          </div>
        </div>
        {late
          ? retry
            ? 'Both requests finish. A check alone would leave the buyer paying €18 once.'
            : 'The check adds no charge. The first tap pays for the cake after the timeout.'
          : retry
            ? 'Only the new tap pays for the cake. Nothing on the till told the seller the first tap was lost.'
            : 'A check sends no payment. The seller still needs €18 before handing over the cake.'}
      </div>
    </div>
  )
}
