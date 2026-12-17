import { Button } from '#ui/Button'
import { useState } from 'react'
import { record } from './model'
import './rental.css'

function Channels({ sources }: { sources: (string | null)[] }) {
  return (
    <div className="rental-channels">
      {sources.map((source, i) => (
        <span key={i} data-source={source}>
          {source ?? 'Unused'}
        </span>
      ))}
    </div>
  )
}

function Track({ source }: { source: string | null }) {
  const peaks =
    source === 'Piano'
      ? [4, 9, 13, 16, 16, 14, 10, 7, 5, 4, 8, 11, 12, 10, 6, 3, 4, 7, 8, 7, 6, 4, 3, 2]
      : [2, 3, 16, 9, 13, 4, 7, 2, 2, 1, 1, 1, 1, 2, 15, 8, 12, 6, 8, 3, 4, 2, 2, 1]
  return (
    <div data-source={source}>
      <svg viewBox="0 0 120 36" preserveAspectRatio="none">
        {peaks.map((height, i) => (
          <path key={i} d={`M${2.5 + i * 5} ${18 - height}v${2 * height}`} />
        ))}
      </svg>
      <b>{source}</b>
    </div>
  )
}

export default function Exercise() {
  const [hold, setHold] = useState(false)
  const [cancel, setCancel] = useState(false)
  const take = record(hold)
  return (
    <>
      <div role="group" aria-label="Piano rental" className="exercise-controls rental-policy">
        <Button variant="outline" aria-pressed={!hold} onClick={() => setHold(false)}>
          Return at 50 ms
        </Button>
        <Button variant="outline" aria-pressed={hold} onClick={() => setHold(true)}>
          Hold until the read finishes
        </Button>
        <label>
          <input
            type="checkbox"
            checked={cancel}
            onChange={(event) => setCancel(event.target.checked)}
          />{' '}
          Request cancellation at 50 ms
        </label>
      </div>
      <div className="exercise-stage rental-take" aria-hidden="true">
        <div className="rental-rule">
          <b>50 ms</b>
          <span>{hold ? 'Hold' : 'Return'} piano rental A</span>
        </div>
        <div className="rental-request" key={String(cancel)}>
          {cancel ? 'Cancel requested · read pending' : 'Read pending'}
        </div>
        <div className="rental-columns">
          <b>After write</b>
          <b>Left</b>
          <b>Right</b>
        </div>
        <div className="rental-line">
          <span>
            51 ms<b>Array {take.drumRental}</b>
          </span>
          <Channels sources={take.afterDrums} />
        </div>
        <div className="rental-line">
          <span>
            54 ms<b>Array A</b>
          </span>
          <Channels sources={take.piano} />
        </div>
        <div className="rental-rule">
          <b>55 ms</b>
          <span>Drum track from {take.drumRental}</span>
        </div>
        <div className="rental-track" key={take.drumRental}>
          {take.track.map((source, i) => (
            <div key={i}>
              {i === 0 ? 'Left' : 'Right'}
              <Track source={source} />
            </div>
          ))}
        </div>
      </div>
      <div role="status" aria-atomic="true" className="exercise-result">
        <strong>
          {hold ? 'Drums on both channels.' : 'Piano on the left. Drums on the right.'}
        </strong>{' '}
        {cancel
          ? 'The cancellation request loses the race. The piano read succeeds at 54 ms. '
          : 'The piano writes three bytes at 54 ms. '}
        {hold
          ? 'The drums have their own rental B. The piano reader can return A after saving its three bytes.'
          : 'Both writes land in A. The piano replaces the left channel before the mixer copies it.'}
      </div>
    </>
  )
}
