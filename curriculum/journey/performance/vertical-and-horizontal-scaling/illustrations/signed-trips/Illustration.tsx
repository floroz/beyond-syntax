import { Sequence } from '../../../../shared/Sequence'
import { Van } from '../../exercises/Van'
import './trips.css'

const frames = [
  {
    label: '100 sent',
    text: 'Follow one second’s worth of readings. The vans keep a copy of every trip until they hear back.',
  },
  {
    label: '100 checked',
    text: 'Two application servers verify all ten bundles. The readings are ready to write.',
  },
  {
    label: '60 saved',
    text: 'Only six bundles fit through the writer per second. Four more join the queue, already checked.',
  },
  {
    label: '60 confirmed',
    text: 'With both copies safe, six bundles earn replies. Vans must keep the other 40 readings.',
  },
]

const stages = ['Vans send', 'Checked', 'Writer + standby', 'Vans can erase']

function Station({ row }: { row: number }) {
  if (row === 0 || row === 3) return <Van />
  return (
    <svg viewBox="0 0 64 42" stroke="currentColor" strokeWidth="1.7" fill="#fffffb">
      {[0, 1].map((id) =>
        row === 1 ? (
          <g key={id} transform={`translate(7 ${4 + id * 18})`}>
            <rect width="50" height="14" rx="3" />
            <path d="M6 5h16M6 9h11" />
            <circle cx="40" cy="7" r="2" fill="#7dc5ad" />
          </g>
        ) : (
          <g key={id} transform={`translate(${3 + id * 31} ${id * 6})`}>
            <path d="M0 7v21a13 5 0 0 0 26 0V7" fill="#d2d7fe" />
            <ellipse cx="13" cy="7" rx="13" ry="5" />
            <path d="M0 14a13 5 0 0 0 26 0M0 21a13 5 0 0 0 26 0" fill="none" />
          </g>
        ),
      )}
    </svg>
  )
}

function Reading({ confirmed }: { confirmed: boolean }) {
  return (
    <svg
      viewBox="0 0 32 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    >
      <path d="M2 2h20l8 8v28H2Z" fill="#fffdf5" />
      <path d="M22 2v9h8M7 10h10M7 15h15" />
      {confirmed ? (
        <path d="m8 26 5 5 11-11" strokeWidth="3" />
      ) : (
        <path d="M6 31c8-8 9-16 5-10s0 14 5 5c1-3 0 6 9 1" />
      )}
    </svg>
  )
}

export default function Illustration() {
  return (
    <Sequence title="Fleet A · One second of arrivals · 10 trips per slip" frames={frames}>
      {(step) => (
        <div className="trip-flow" aria-hidden="true">
          {stages.map((name, row) => {
            const waiting = row === 1 && step >= 2
            return (
              <div key={name} data-wait={waiting} data-current={step === row}>
                <Station row={row} />
                <div>
                  {name}
                  <strong>
                    {waiting
                      ? '40 waiting'
                      : row === step
                        ? step < 2
                          ? '100 trips'
                          : '60 trips'
                        : ''}
                  </strong>
                </div>
                <div className="trip-slips">
                  {Array.from({ length: 10 }, (_, index) => {
                    const here = index < 6 ? row === step : row === Math.min(step, 1)
                    return (
                      <span
                        key={index}
                        data-arriving={here && step > 0 && !waiting}
                        style={{ animationDelay: `${index * 45}ms` }}
                      >
                        {here && <Reading confirmed={row === 3} />}
                      </span>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </Sequence>
  )
}
