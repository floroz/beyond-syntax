import { Sequence } from '../../../../shared/Sequence'
import './lookup.css'

const bookings = [
  { start: '30,000', id: 50007, fee: 105 },
  { start: '30,060', id: 50107, fee: 100 },
  { start: '30,120', id: 50207, fee: 102 },
]

const frames = [
  {
    label: 'Find the start',
    text: 'The first matching entry gives SQLite booking ID 50007. The fee lives in the table.',
  },
  {
    label: 'First fee',
    text: 'Follow 50007 to the table and read 105. The other nine bookings still need their fees.',
  },
  {
    label: 'Next entry',
    text: '50107 is next in the index. Its fee is 100. The lookup jumps past 99 other bookings in the table.',
  },
  {
    label: 'Third fee',
    text: 'Another jump of 100 IDs finds 102. The first three fees add up to 307. Seven more lookups bring the total to 1,028.',
  },
]

export default function Illustration() {
  return (
    <Sequence title="Follow room 7 from the index to the table" frames={frames}>
      {(step) => (
        <svg
          className="fee-lookup"
          viewBox="0 0 310 234"
          role="img"
          aria-label="Three consecutive index entries point to bookings 100 IDs apart. The highlighted fees have been read."
        >
          <g stroke="#373864" strokeLinejoin="round">
            <path d="M12 43h124v121H12zM178 25h124v173H178z" fill="#b9bbeb" />
            <path d="M8 39h124v121H8zM174 21h124v173H174z" fill="#fffdf7" />
            <path d="M8 39h124v31H8zM174 21h124v31H174z" fill="#e2e4ff" />
            <path d="M70 39v121m-62-60h124m-124 30h124M244 21v173" stroke="#cbcbd8" />
          </g>
          <text x="70" y="29" className="lookup-label">
            Room 7 index
          </text>
          <text x="236" y="15" className="lookup-label">
            Booking table
          </text>
          <g className="lookup-key">
            <text x="39" y="59">
              Start
            </text>
            <text x="100" y="59">
              ID
            </text>
            <text x="209" y="41">
              ID
            </text>
            <text x="271" y="41">
              Fee
            </text>
          </g>
          {bookings.map(({ start, id, fee }, i) => {
            const from = 85 + 30 * i
            const to = 67 + 56 * i
            const active = step === i + 1
            return (
              <g key={id}>
                {i === Math.max(0, step - 1) && (
                  <rect x="9" y={from - 14} width="122" height="28" fill="#4649bb" />
                )}
                <g fill={i === Math.max(0, step - 1) ? 'white' : undefined}>
                  <text x="39" y={from + 5}>
                    {start}
                  </text>
                  <text x="100" y={from + 5}>
                    {id}
                  </text>
                </g>
                {i < 2 && (
                  <>
                    <rect x="175" y={to + 15} width="122" height="26" fill="#ebebf4" />
                    <text x="236" y={to + 33} className="lookup-key">
                      99 other rows
                    </text>
                  </>
                )}
                {i < step && (
                  <>
                    <path
                      d={`M132 ${from} C152 ${from}, 152 ${to}, 173 ${to}`}
                      fill="none"
                      stroke={active ? '#4345b4' : '#8586b7'}
                      strokeWidth={active ? 2.5 : 1.5}
                      pathLength="1"
                      className={active ? 'lookup-link' : undefined}
                    />
                    <g className={active ? 'lookup-read' : undefined}>
                      <path d={`M166 ${to - 5}l8 5-8 5Z`} fill="#4345b4" />
                      <rect x="245" y={to - 14} width="52" height="28" fill="#ffda76" />
                    </g>
                  </>
                )}
                <text x="209" y={to + 5}>
                  {id}
                </text>
                <text x="271" y={to + 5}>
                  {fee}
                </text>
              </g>
            )
          })}
          <text x="155" y="222" className="lookup-label" key={step}>
            <tspan className={step ? 'lookup-read' : undefined}>
              {step
                ? `Fees read so far · ${bookings
                    .slice(0, step)
                    .map((row) => row.fee)
                    .join(' + ')}`
                : 'Waiting for the first fee'}
            </tspan>
          </text>
        </svg>
      )}
    </Sequence>
  )
}
