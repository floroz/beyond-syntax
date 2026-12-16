import { Sequence } from '../../../../shared/Sequence'
import './signs.css'

const frames = [
  {
    label: 'After the move',
    text: 'Window plays the same £3 offer at 10:00 and 16:00. Compare two ways to cut the morning price.',
  },
  {
    label: 'By offer',
    text: 'Both rows match “Two loaves for £3”. The update puts £2 on the afternoon sign as well.',
  },
  {
    label: 'By ID instead',
    text: 'Start again from £3. Only 17 matches the ID, so the 16:00 offer stays at £3.',
  },
]

function Loaves() {
  return (
    <svg
      viewBox="0 0 148 76"
      aria-hidden="true"
      fill="none"
      stroke="#382a2a"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="76" cy="63" rx="60" ry="7" stroke="none" fill="#edc989" />
      {[0, 1].map((n) => (
        <g
          key={n}
          transform={n ? 'translate(33,16) rotate(7 52 34)' : 'translate(5,2) rotate(-8 52 34)'}
        >
          <path d="M5 38C5 23 24 8 53 8S104 22 104 39Q103 52 55 52T5 38Z" fill="#d98735" />
          <path d="M6 38C6 22 25 8 53 8S102 21 104 38Q75 46 47 44T6 38Z" fill="#ffca63" />
          {[27, 47, 67].map((x) => (
            <path key={x} d={`M${x} 13q10 3 12 17q-5-8-16-12`} fill="#fff1bc" strokeWidth="1.6" />
          ))}
          <path d="M16 33l2-2m4 5 1-1m60-4 2-1m2 6 2-2" stroke="#924710" />
        </g>
      ))}
    </svg>
  )
}

export default function Illustration() {
  return (
    <Sequence title="Two price cuts from the same £3 schedule" frames={frames}>
      {(step) => (
        <div className="bakery-signs">
          <div className="bakery-selector">
            {['Window · Monday', "WHERE offer = 'Two loaves for £3'", 'WHERE id = 17'][step]}
          </div>
          {[17, 24].map((id) => {
            const changed = step === 1 || (step === 2 && id === 17)
            return (
              <div key={id}>
                <strong>
                  ID {id} · {id === 17 ? '10:00' : '16:00'}
                </strong>
                <div className="bakery-display">
                  <Loaves />
                  Two loaves for
                  <b key={step} data-cut={changed}>
                    {changed ? '£2' : '£3'}
                  </b>
                </div>
                <span>{step === 0 ? 'Window' : changed ? 'Updated' : 'Untouched'}</span>
              </div>
            )
          })}
        </div>
      )}
    </Sequence>
  )
}
