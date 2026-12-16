import { Sequence } from '../../../../shared/Sequence'
import './pairs.css'

const frames = [
  { label: 'Lei', text: 'Track 31 pairs with Lei. That row contributes the first 180 seconds.' },
  {
    label: 'Kit',
    text: 'Track 31 also pairs with Kit. We’re up to 360 seconds before we even reach Sketch.',
  },
  {
    label: 'No match',
    text: 'The left join keeps track 32 with a NULL writer. Its 180 seconds bring the sum to 540.',
  },
]

function Track({ id }: { id: 31 | 32 }) {
  const blue = id === 31
  return (
    <div className="ink-track">
      <svg viewBox="0 0 114 80" aria-hidden="true" stroke="#262742" strokeWidth="1.7" fill="none">
        <circle cx="74" cy="40" r="36" fill="#262742" />
        {[23, 27, 31].map((r) => (
          <circle key={r} cx="74" cy="40" r={r} stroke="#7978ac" strokeWidth="1" />
        ))}
        <circle cx="74" cy="40" r="15" fill="#fff5ce" />
        <circle cx="74" cy="40" r="2" fill="#262742" />
        <path d="M5 4h72v72H5z" fill={blue ? '#4146bb' : '#ffd384'} />
        {blue ? (
          <g stroke="#b8cdff">
            <path d="M5 4l21 23h32L77 4M5 76l21-17h32l19 17M26 27v32m32 0V27" />
            <path d="M12 12h58M12 69h58M15 15v52M67 15v52" />
            <circle cx="42" cy="43" r="11" fill="#fff7db" stroke="none" />
          </g>
        ) : (
          <g stroke="#9e421d" strokeWidth="2.4">
            <path d="M12 52C83 9 60 8 45 21S5 76 41 47S76 26 61 46S19 73 38 59S74 50 70 58" />
            <path d="M13 16q17 7 28-3M50 68l17-4" />
          </g>
        )}
      </svg>
      <strong>
        {id} · {blue ? 'Blue Room' : 'Sketch'}
      </strong>
      <span>180 s</span>
    </div>
  )
}

export default function Illustration() {
  return (
    <Sequence title="Follow Ink’s two tracks into the left join" frames={frames}>
      {(step) => (
        <div className="ink-pairs">
          <strong>Tracks</strong>
          <strong>Joined rows</strong>
          <Track id={31} />
          <Track id={32} />
          <svg
            className="ink-lines"
            viewBox="0 0 100 300"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {['M0 100C48 100 52 50 100 50', 'M0 100C48 100 52 150 100 150', 'M0 250H100'].map(
              (d, i) => (
                <path
                  key={d}
                  d={d}
                  pathLength="1"
                  data-joined={step >= i}
                  vectorEffect="non-scaling-stroke"
                />
              ),
            )}
          </svg>
          {['31 · Lei', '31 · Kit', '32 · NULL'].map((label, i) => (
            <div className="ink-row" key={label} data-joined={step >= i}>
              {step >= i && (
                <div>
                  <strong>{label}</strong>
                  <span>180 s</span>
                </div>
              )}
            </div>
          ))}
          <div className="ink-totals">
            Playback <b>360 s</b>
          </div>
          <div className="ink-totals">
            Sum <b key={step}>{180 * (step + 1)} s</b>
          </div>
        </div>
      )}
    </Sequence>
  )
}
