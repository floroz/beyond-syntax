import { Sequence } from '../../../../shared/Sequence'
import '../../../response.css'
import './station.css'

const frames = [
  {
    label: 'Start',
    text: 'Dispatch has a station pickup to offer. The usual route is still carrying every offer.',
  },
  {
    label: 'Minute 1',
    text: 'Offer 1 arrives expired. Its report triggers a page at the end of the minute.',
  },
  {
    label: 'Minute 2',
    text: 'Offer 2 expires on the usual route while the engineer switches to the spare.',
  },
  {
    label: 'Minute 3',
    text: 'Offer 3 is the first to take the spare route. The driver can still accept it.',
  },
  {
    label: 'Minutes 4–6',
    text: 'Three more arrive in time. The switch saved four offers and came too late for two.',
  },
]
function Display({ count }: { count: number }) {
  return (
    <g>
      <rect
        x="270"
        y="58"
        width="79"
        height="52"
        rx="6"
        fill={count === 0 ? '#f0effb' : count < 3 ? '#ffe4cd' : '#bcf0db'}
      />
      <text x="309.5" y="79">
        {count ? 'Offer ' + count : 'Waiting'}
      </text>
      <text x="309.5" y="99">
        {count === 0 ? '…' : count < 3 ? 'Expired' : 'In time'}
      </text>
    </g>
  )
}
const usual = 'M92 80 C125 80 114 36 154 36 H207 C237 36 225 80 263 80'
const spare = 'M92 80 C125 80 114 125 154 125 H207 C237 125 225 80 263 80'
export default function Illustration() {
  return (
    <Sequence title="Which offer reaches the spare route first?" frames={frames}>
      {(step) => {
        const count = step === 4 ? 6 : step
        const switched = step >= 3
        const offers = step === 4 ? [4, 5, 6] : [step]
        return (
          <div className="rr-station" aria-hidden="true">
            <svg className="rr-art" viewBox="0 0 360 160">
              <text x="178" y="20">
                Usual
              </text>
              <text x="178" y="152">
                Spare
              </text>
              {[usual, spare].map((route, i) => (
                <path
                  key={route}
                  d={route}
                  fill="none"
                  stroke={Number(switched) === i ? '#444bd4' : '#999bb4'}
                  strokeWidth={Number(switched) === i ? 4 : 2}
                  strokeDasharray={Number(switched) === i ? '' : '4 6'}
                />
              ))}
              <path d="M12 61h77v60H12Z" fill="#c6caff" />
              <path d="M7 64 50 31l44 33Z" fill="#636ad9" />
              <circle cx="50" cy="50" r="13" />
              <path d="M50 42v8l6 3" fill="none" />
              <path d="M21 109V82c0-14 21-14 21 0v27m16 0V82c0-14 21-14 21 0v27" />
              <path d="M4 123h93M9 115h83" />
              <path d="m23 105 8-12h31l13 12 9 2v12H12v-10Z" fill="#ffda75" />
              <path d="M44 93v12H23m21 0h31M40 89h12" />
              {[27, 68].map((x) => (
                <circle key={x} cx={x} cy="119" r="6" fill="#484c87" />
              ))}
              <rect x="263" y="16" width="93" height="125" rx="14" fill="#888de8" />
              <rect x="260" y="13" width="94" height="125" rx="14" />
              <path d="M297 22h21M297 130h21" strokeWidth="3" />
              <text x="308" y="46">
                Pickup
              </text>
              {step > 0 && (
                <g key={'previous' + step} className="rr-before">
                  <Display count={step - 1} />
                </g>
              )}
              {offers.map((n, i) => (
                <g
                  key={'arrival' + n}
                  className={step ? 'rr-arrival' : ''}
                  style={{ animationDelay: 900 + i * 500 + 'ms' }}
                >
                  <Display count={n} />
                </g>
              ))}
              {step > 0 &&
                offers.map((n, i) => (
                  <g
                    key={n}
                    className="rr-trip"
                    style={{
                      offsetPath: 'path("' + (switched ? spare : usual) + '")',
                      animationDelay: i * 500 + 'ms',
                    }}
                  >
                    <rect x="-15" y="-13" width="30" height="26" rx="4" fill="#ffda75" />
                    <text x="0" y="5">
                      {n}
                    </text>
                  </g>
                ))}
            </svg>
            <div className="rr-places">
              <strong>Dispatch</strong>
              <strong>Driver</strong>
            </div>
            <div className="rr-offers">
              {Array.from({ length: 6 }, (_, i) => (
                <span key={i} data-state={i >= count ? 'due' : i < 2 ? 'lost' : 'saved'}>
                  {i + 1}
                  {i < count && (
                    <b
                      className={i >= step - 1 ? 'rr-arrival' : ''}
                      style={{ animationDelay: step === 4 ? 0.9 + (i - 3) * 0.5 + 's' : undefined }}
                    >
                      {i < 2 ? 'Lost' : 'Saved'}
                    </b>
                  )}
                </span>
              ))}
            </div>
          </div>
        )
      }}
    </Sequence>
  )
}
