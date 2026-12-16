import type { CSSProperties } from 'react'
import { Sequence } from '../../../../shared/Sequence'
import { Arrival } from '../../../release'
import './songs.css'

const frames = [
  { label: 'Snapshot', text: 'Both copies of Long Run start at revision 8. Track A plays first.' },
  {
    label: 'Edit 42',
    text: 'The listener moves C to the front. The old database saves C, A, B and records the move.',
  },
  {
    label: 'Copy',
    text: 'The new database saves C, A, B. The copier crashes before marking edit 42 complete.',
  },
  {
    label: 'Retry',
    text: 'The copier repeats the same move on C, A, B. Now B plays first, although the listener made only one edit.',
  },
]

function Sleeve({ song }: { song: string }) {
  return (
    <svg viewBox="0 0 56 56" className="rel-ink">
      <rect
        x="2"
        y="2"
        width="52"
        height="52"
        rx="3"
        fill={song === 'A' ? '#ffcd79' : song === 'B' ? '#a9ded5' : '#b0b4ff'}
      />
      {song === 'A' ? (
        <>
          <circle cx="29" cy="24" r="13" fill="#ffefae" />
          <path d="M3 32q15-9 29 1t21-1v19H3Z" fill="#dc6a46" />
          <path d="M3 42q15-8 29 0t21 0" fill="none" />
        </>
      ) : song === 'B' ? (
        <>
          <path d="m3 42 17-28 9 14 7-11 17 26v9H3Z" fill="#438477" />
          <path d="m13 26 7-12 9 14-8-4Zm15 4 8-13 9 14-8-4Z" />
        </>
      ) : (
        <>
          <circle cx="28" cy="28" r="20" fill="#3c419c" />
          <path d="M13 28a15 15 0 0 1 15-15m15 15a15 15 0 0 1-15 15" stroke="#cbcafa" fill="none" />
          <circle cx="28" cy="28" r="7" fill="#ffda71" />
        </>
      )}
    </svg>
  )
}

function Player({ source, step }: { source: boolean; step: number }) {
  const order = source
    ? step === 0
      ? 'ABC'
      : 'CAB'
    : step < 2
      ? 'ABC'
      : step === 2
        ? 'CAB'
        : 'BCA'
  const moving = source ? step === 1 : step >= 2
  const status = source
    ? step === 0
      ? 'Revision 8'
      : 'Revision 9'
    : step < 2
      ? 'Snapshot'
      : step === 2
        ? 'No marker'
        : 'Moved twice'
  return (
    <div className="move-player">
      <strong>{source ? 'Old database' : 'New database'}</strong>
      <div className="move-deck">
        <div className="move-name">
          <i />
          Long Run
        </div>
        <div className="move-songs" key={order} data-moving={moving} data-local={source}>
          {order.split('').map((song, index) => (
            <div key={song} style={{ '--shift': index === 0 ? '200%' : '-100%' } as CSSProperties}>
              <Sleeve song={song} />
              <b>{song}</b>
            </div>
          ))}
        </div>
        <div className="move-head">
          <span />
          First track
        </div>
      </div>
      <div className="move-note">
        {!source && moving ? (
          <Arrival key={step} before={step === 2 ? 'Snapshot' : 'No marker'}>
            {status}
          </Arrival>
        ) : (
          status
        )}
      </div>
    </div>
  )
}

export default function Illustration() {
  return (
    <Sequence title="One listener edit, two moves on the copy" frames={frames}>
      {(step) => (
        <div className="move-library" aria-hidden="true">
          <Player source step={step} />
          <div className="move-track">
            {step >= 2 && (
              <span className="rel-flight" key={step}>
                42
              </span>
            )}
            <span>{step === 0 ? 'Log' : step === 3 ? 'Retry 42' : 'Edit 42'}</span>
          </div>
          <Player source={false} step={step} />
        </div>
      )}
    </Sequence>
  )
}
