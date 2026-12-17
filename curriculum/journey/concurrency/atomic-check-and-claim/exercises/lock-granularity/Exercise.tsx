import { Button } from '#ui/Button'
import { useState } from 'react'
import { LockKeyhole } from 'lucide-react'
import { claims, scopes, type Scope } from './claims'
import './ranges.css'

export default function Exercise() {
  const [scope, setScope] = useState<Scope>('Per file')
  const [start, setStart] = useState(500)
  const { held, videoWaits, photoWaits, overlap, refused } = claims(scope, start)

  const count = overlap === 0 ? 'No overlap' : `${overlap} shared byte${overlap === 1 ? '' : 's'}`

  return (
    <>
      <div className="exercise-controls upload-choices" role="group" aria-label="Lock scope">
        {scopes.map((option) => (
          <Button
            variant="outline"
            key={option}
            aria-pressed={scope === option}
            onClick={() => setScope(option)}
          >
            {option}
          </Button>
        ))}
      </div>
      <div className="exercise-stage upload-test">
        <div className="upload-window">
          <div>
            Video request 1 <b>0–999</b>
          </div>
          <div className="upload-bars" aria-hidden="true">
            <div />
            <div style={{ left: `${start / 20}%` }} />
            {overlap > 0 && <i style={{ width: `${overlap / 20}%` }} />}
          </div>
          <label>
            Video request 2
            <strong>
              {start}–{start + 999}
            </strong>
            <input
              type="range"
              min="0"
              max="1000"
              value={start}
              aria-label="Start of video request 2"
              aria-valuetext={`Byte ${start}, range ${start}–${start + 999}`}
              onChange={(event) => setStart(event.currentTarget.valueAsNumber)}
            />
            <span className="upload-count">{count}</span>
          </label>
        </div>
        <div className="exercise-controls upload-presets">
          Start at
          {[500, 999, 1000].map((offset) => (
            <Button
              variant="outline"
              key={offset}
              aria-label={`Start at ${offset}`}
              onClick={() => setStart(offset)}
            >
              {offset}
            </Button>
          ))}
        </div>
        <div className="upload-held">
          <LockKeyhole aria-hidden="true" />
          <span>
            During validation the first request locks <b>{held}</b>.
          </span>
        </div>
        <div className="upload-replies">
          <span /> <strong>During</strong> <strong>Final reply</strong>
          <span>Request 2</span>
          <span key={String(videoWaits)}>{videoWaits ? 'Waits' : 'Granted'}</span>
          <b>{refused ? 'Refused' : 'Go ahead'}</b>
          <span>Photo</span>
          <span key={`photo-${photoWaits}`}>{photoWaits ? 'Waits' : 'Granted'}</span>
          <b>Go ahead</b>
        </div>
      </div>
      <div className="exercise-result" role="status" aria-atomic="true">
        <strong>{count}.</strong>{' '}
        {refused
          ? 'The second request checks after the first records its claim. Only the first gets permission on those bytes.'
          : overlap > 0
            ? 'Different starts give the connections different locks. Both see free bytes, and both get permission.'
            : videoWaits
              ? 'Both video requests succeed. The second still waits for the first to release their shared lock.'
              : 'The second video request finishes before the first. Each gets its own bytes.'}{' '}
        {photoWaits
          ? 'The server lock delays the photo too.'
          : 'The photo can finish during the first validation.'}
      </div>
    </>
  )
}
