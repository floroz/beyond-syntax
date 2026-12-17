import { Alert } from '#ui/Alert'
import { Button } from '#ui/Button'
import { useState } from 'react'
import './shoot.css'

function time(minutes: number) {
  return `${16 + Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`
}
function pct(minutes: number) {
  return `${(minutes / 120) * 100}%`
}

export default function Exercise() {
  const [start, setStart] = useState(80)
  const [race, setRace] = useState(false)
  const end = start + 25
  const overlap = Math.max(0, Math.min(end, 90) - start)
  const booked = race || !overlap
  const range = `${time(start)}–${time(end)}`
  return (
    <div className="friday-shoot">
      <div>
        Keep Cedar at 16:00–17:30. Move Dock’s 25 minutes, then change when the crews check the
        diary.
      </div>
      <div className="exercise-controls friday-order" role="group" aria-label="Availability checks">
        <Button variant="outline" aria-pressed={!race} onClick={() => setRace(false)}>
          Cedar books first
        </Button>
        <Button variant="outline" aria-pressed={race} onClick={() => setRace(true)}>
          Both check first
        </Button>
      </div>
      <div className="friday-calendar">
        <strong>Actor 7’s diary · Cedar shard</strong>
        <div>Dock requests {range}</div>
        <div
          role="img"
          aria-label={`Actor 7. Cedar from 16:00 to 17:30. Dock requests ${range}. ${overlap ? `${overlap} minutes overlap.` : 'No overlap.'}`}
        >
          <div className="friday-ticks">
            <span>16:00</span>
            <span>17:00</span>
            <span>18:00</span>
          </div>
          <div className="friday-sheet">
            <div className="friday-cedar">Cedar</div>
            <div
              className="friday-dock"
              style={{ left: pct(start), width: pct(25) }}
              data-booked={booked}
            >
              <span>Dock</span>
            </div>
            <div className="friday-conflict" style={{ left: pct(start), width: pct(overlap) }} />
          </div>
        </div>
        <input
          type="range"
          min="0"
          max="95"
          step="5"
          value={start}
          aria-label="Dock start time"
          aria-valuetext={time(start)}
          onChange={(event) => setStart(event.target.valueAsNumber)}
        />
        <div className="friday-overlap">
          {overlap
            ? `${time(start)}–${time(Math.min(end, 90))} · ${overlap} min overlap`
            : start === 90
              ? 'Meet at 17:30 · no overlap'
              : '5 min gap · no overlap'}
        </div>
      </div>
      <div role="status" aria-atomic="true" className="friday-verdict">
        <div className="friday-ledger">
          <div>
            <strong>Dock stage</strong>
            <span>{booked ? 'Booked' : 'Free'}</span>
          </div>
          <div>
            <strong>Actor 7 for Dock</strong>
            <span>{booked ? 'Booked' : 'Declined'}</span>
          </div>
        </div>
        <Alert>
          {race
            ? overlap
              ? `Both crews saw an empty diary. Both pairs commit, so the actor owes both crews ${overlap} minutes at once.`
              : 'Both crews saw an empty diary. Both bookings fit this time. The checks still leave a gap before either crew writes.'
            : overlap
              ? `Dock finds Cedar’s row. The actor is busy for ${overlap} minutes of the request, so Dock saves neither claim.`
              : `Dock finds no rows. ${time(start)} ${start === 90 ? 'equals' : 'comes after'} Cedar’s end at 17:30. Dock saves both claims.`}
        </Alert>
      </div>
    </div>
  )
}
