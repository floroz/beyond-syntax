import { Checkbox } from '#ui/Checkbox'
import { Button } from '#ui/Button'
import { useState } from 'react'
import { JobMark } from '../../JobMark'
import './places.css'

function CycleMap({ a, b, early }: { a: boolean; b: boolean; early: boolean }) {
  const route = 'M67 98 123 98 156 65 212 65 240 93 305 93 305 56'
  return (
    <svg
      className="bp4-streets"
      aria-hidden="true"
      viewBox="0 0 380 147"
      fill="none"
      strokeLinejoin="round"
    >
      <path fill="#e1dfd4" d="M0 0H380V147H0Z" />
      <path fill="#c0d8bc" d="M0 0H68V51H0ZM241 94H305V147H241ZM305 56H380V93H305Z" />
      <path
        stroke="#fffdf8"
        strokeWidth="6"
        d="M67 0V147M123 0V147M156 0V147M240 0V147M305 0V147M346 0V147M0 51H124M0 98H124M0 128H380M156 32H240M240 56H380M240 93H380M123 98 156 65H212L240 93M123 51 174 0M305 93 360 147"
      />
      <path d="M183 -10C221 44 156 80 202 156" stroke="#fdfcf4" strokeWidth="37" />
      <path d="M183 -10C221 44 156 80 202 156" stroke="#a9d8e6" strokeWidth="27" />
      <path stroke="#bab8b4" strokeWidth="16" d={route} />
      <path stroke="var(--white)" strokeWidth="12" d={route} />
      {a && b && (
        <path
          className="bp4-directions"
          pathLength="1"
          stroke="#373cb9"
          strokeWidth="6"
          strokeLinecap="round"
          d={route}
        />
      )}
      {[
        [29, 24],
        [343, 115],
        [102, 27],
        [263, 31],
      ].map(([x, y], i) => {
        const ready = i < 2 || !early || (i === 2 ? !a : !b)
        return (
          <g transform={`translate(${x} ${y})`} key={i}>
            <rect
              x="-18"
              y="-17"
              width="36"
              height="34"
              rx="5"
              fill="#fffdf8"
              stroke={ready ? '#ad8953' : '#746658'}
              strokeWidth="1.5"
              strokeDasharray={ready ? undefined : '4 3'}
            />
            {ready ? (
              <g transform="translate(-15 -15)" color="#77451a">
                <JobMark />
              </g>
            ) : (
              <path stroke="#9c3920" strokeWidth="3" d="M-7 -7 7 7M-7 7 7 -7" />
            )}
          </g>
        )
      })}
      {[a, b].map((returned, i) => (
        <g key={i} transform={i ? 'translate(305 56)' : 'translate(67 98)'}>
          {returned ? (
            <path
              d="M0 0Q-18 -16 -18 -27a18 18 0 1 1 36 0Q18 -16 0 0Z"
              fill="#393eb2"
              stroke="white"
              strokeWidth="2"
            />
          ) : (
            <circle
              r="15"
              cy="-26"
              fill="#fffdf9"
              stroke="#454763"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
          )}
          <text
            y="-20"
            textAnchor="middle"
            fill={returned ? 'white' : '#454763'}
            fontWeight="750"
            fontSize="18"
          >
            {i ? 'B' : 'A'}
          </text>
        </g>
      ))}
    </svg>
  )
}

export default function Exercise() {
  const [a, setA] = useState(false)
  const [b, setB] = useState(false)
  const [early, setEarly] = useState(false)
  const pins = Number(a) + Number(b)
  const batches = early ? 4 - pins : 4
  return (
    <div className="bp4-lab">
      <div>
        Batches 1 and 2 just finished. Pick one job per place at 4 s. Any batch you leave out runs
        at 5 s if it can still finish on time.
      </div>
      {([a, b] as const).map((selected, i) => {
        const setAddress = i === 0 ? setA : setB
        const batch = i + 3
        const address = i === 0 ? 'A' : 'B'
        return (
          <div key={i} role="group" aria-label={'Place ' + (i + 1)} className="bp4-lane">
            <div className="bp4-lane-title">
              <strong>Place {i + 1}</strong>
              <span>
                {selected
                  ? early
                    ? '4–5 s · Batch ' + batch + ' misses'
                    : '4–5 s · Batch ' + batch + ' at 5–9 s'
                  : '4–8 s · Address ' + address + ' misses'}
              </span>
            </div>
            <div className="bp4-switch">
              <Button aria-pressed={selected} onClick={() => setAddress(true)}>
                <JobMark address />
                Address {address}
              </Button>
              <Button aria-pressed={!selected} onClick={() => setAddress(false)}>
                <JobMark />
                Batch {batch}
              </Button>
            </div>
          </div>
        )
      })}
      <label className="bp4-early">
        <Checkbox checked={early} onCheckedChange={setEarly} />
        Move the map deadline from 10 s to 8 s
      </label>
      <div>
        <CycleMap a={a} b={b} early={early} />
        <div className="bp4-verdict" role="status" aria-atomic="true">
          <strong>
            {pins === 2
              ? 'Route at 5 s'
              : pins === 1
                ? 'Only ' + (a ? 'A' : 'B') + ' at 5 s'
                : 'No coordinates at 5 s'}{' '}
            · {batches === 4 ? 'Map ready at ' + (pins ? 9 : 8) + ' s' : batches + ' of 4 batches'}
          </strong>
          <div>
            {pins === 2
              ? 'Both addresses took their last chance at 4 s.'
              : pins === 1
                ? 'One coordinate can’t give the cyclist directions.'
                : 'Both places stay busy past the last start for either address.'}{' '}
            {pins === 0
              ? 'The map gets all four batches.'
              : early
                ? 'A batch starting at 5 s would finish at 9 s. The map loses ' +
                  (pins === 1 ? 'one batch.' : 'two batches.')
                : 'With the map due at 10 s, ' +
                  (pins === 1 ? 'the last batch can wait.' : 'both batches can wait.')}
          </div>
        </div>
      </div>
    </div>
  )
}
