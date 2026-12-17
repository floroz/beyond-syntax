import { Button } from '#ui/Button'
import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Choice, Id } from '../../model'
import { inspections } from './inspect'

export function RunExplorer({ id, runs }: { id: Id; runs: Choice[] }) {
  const { axis, stops, initial, label, describe, snapshot } = inspections[id]
  const [index, setIndex] = useState(stops.indexOf(initial))
  const selected = stops[index]!
  return (
    <div className="explorer">
      <div className="axis">
        <label htmlFor="position">{axis}</label>
        <output htmlFor="position">{label(selected)}</output>
      </div>
      <div className="scrubber">
        <Button
          variant="icon"
          aria-label="Previous point"
          disabled={index === 0}
          onClick={() => setIndex(index - 1)}
        >
          <ChevronLeft />
        </Button>
        <input
          id="position"
          type="range"
          min={0}
          max={stops.length - 1}
          value={index}
          aria-valuetext={label(selected)}
          onChange={(event) => setIndex(event.target.valueAsNumber)}
        />
        <Button
          variant="icon"
          aria-label="Next point"
          disabled={index === stops.length - 1}
          onClick={() => setIndex(index + 1)}
        >
          <ChevronRight />
        </Button>
      </div>
      <ul aria-live="polite" aria-atomic="true">
        {runs.map((run) => {
          const { setup, state, fraction, reference } = snapshot(run, selected)
          return (
            <li key={run.join()}>
              <div>
                <span>{setup}</span>
                <b>{state}</b>
              </div>
              <div className="run-bar" aria-hidden="true">
                <span style={{ width: 100 * fraction + '%' }} />
                {reference !== undefined && <i style={{ left: 100 * reference + '%' }} />}
              </div>
            </li>
          )
        })}
      </ul>
      <p>{describe}</p>
    </div>
  )
}
