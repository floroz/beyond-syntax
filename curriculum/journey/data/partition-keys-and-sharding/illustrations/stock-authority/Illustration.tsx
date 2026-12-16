import { Sequence } from '../../../../shared/Sequence'
import './stock.css'

const frames = [
  {
    label: 'One writer',
    text: 'Orders 61 and 62 both ask for the last blue tent at Coast. Both updates need the same stock row.',
  },
  {
    label: 'Claim',
    text: '61 gets a row containing zero. Its transaction is still open, so 62 waits and dispatch has no confirmed orders yet.',
  },
  {
    label: 'Commit',
    text: '61 commits. The writer checks for stock again for 62, finds zero and returns no rows. Only 61 is confirmed.',
  },
  {
    label: 'Start again',
    text: 'Give each shop a writer. Each copy says one tent remains at Coast. Hold the messages between them.',
  },
  {
    label: 'Two commits',
    text: 'Each writer returns a row containing zero and commits its own order. Dispatch has two confirmations and just one tent.',
  },
]

function Ticket({ x, shop, id, result }: { x: number; shop: string; id: number; result: string }) {
  return (
    <g transform={`translate(${x},6)`}>
      <path d="M3 3h132v49H3z" fill="#c7c9ed" stroke="none" />
      <path d="M0 0h132v18a7 7 0 0 0 0 14v17H0V32a7 7 0 0 0 0-14Z" fill="#fffdf7" />
      <path d="M36 0v49" strokeDasharray="3 3" stroke="#8286a7" />
      <text x="19" y="30" className="tent-id">
        {id}
      </text>
      <text x="83" y="19">
        {shop}
      </text>
      <text
        x="83"
        y="39"
        className={
          result === 'Request' || result === 'Waiting' ? 'tent-result' : 'tent-result tent-arrival'
        }
        key={result}
      >
        {result}
      </text>
    </g>
  )
}

function Ledger({
  x,
  name,
  units,
  changed,
}: {
  x: number
  name: string
  units: string
  changed: boolean
}) {
  return (
    <g transform={`translate(${x},106)`}>
      <path d="M5 4h131v66H5z" fill="#a5a9e4" />
      <rect width="132" height="66" rx="3" fill="#fffdf7" />
      <path d="M0 3q0-3 3-3h126q3 0 3 3v26H0Z" fill="#dedfff" />
      <text x="66" y="20">
        {name}
      </text>
      <g key={units} className={changed ? 'tent-arrival' : undefined}>
        <rect
          x="7"
          y="35"
          width="118"
          height="25"
          rx="2"
          fill={changed ? '#ffe4a0' : '#eeeffc'}
          stroke="none"
        />
        <text x="66" y="53" className="tent-result">
          Coast · {units}
        </text>
      </g>
    </g>
  )
}

function Dispatch({ step }: { step: number }) {
  return (
    <g transform="translate(0,191)">
      <path d="M14 8h282v75H14z" fill="#fffdf7" />
      <path d="M10 72h290v10H10z" fill="#e0c599" />
      <path d="M21 71 52 21l44 6 24 44Z" fill="#6774ed" />
      <path d="M21 71 52 21l29 50Z" fill="#b9ccff" />
      <path d="M36 71 52 40l14 31Z" fill="#2c3c91" />
      <path d="M101 42l21 28m-95-9-9 10m64-9 18 2" fill="none" />
      <path d="M82 34l9 21 16 2-10-21Z" fill="#f3f5ff" />
      <path d="M51 18l4 4m-7 0 4-4M135 18v44" stroke="#7b7da4" />
      <text x="215" y="33">
        Dispatch · 1 tent
      </text>
      <text
        x="215"
        y="57"
        className={step === 4 || step === 2 ? 'tent-result tent-arrival' : 'tent-result'}
        key={step}
      >
        {step === 4 ? '2 owed · 1 short' : step === 2 ? '1 owed to 61' : '0 owed'}
      </text>
    </g>
  )
}

export default function Illustration() {
  return (
    <Sequence title="Who can promise the tent at Coast?" frames={frames}>
      {(step) => {
        const split = step >= 3
        const claimed = step === 1 || step === 2 || step === 4
        return (
          <svg
            className="tent-stock"
            viewBox="0 0 310 284"
            role="img"
            aria-label={
              split
                ? 'Each order goes to its own shop writer. Dispatch still has one tent.'
                : 'Both orders go to one writer. Dispatch has one tent.'
            }
          >
            <Ticket x={10} shop="Camping" id={61} result={claimed ? 'Row [0]' : 'Request'} />
            <Ticket
              x={166}
              shop="Hiking"
              id={62}
              result={
                step === 1 ? 'Waiting' : step === 2 ? 'No rows' : step === 4 ? 'Row [0]' : 'Request'
              }
            />
            {[false, true].map((right) => {
              const x = right ? 232 : 76
              const end = split ? x : right ? 182 : 128
              const waiting = right && step === 1
              return (
                <g key={String(right)} stroke="#4849af" strokeWidth="2">
                  <path
                    d={`M${x} 59 C${x} 83 ${end} 78 ${end} 101`}
                    fill="none"
                    strokeDasharray={waiting ? '4 4' : undefined}
                  />
                  {waiting ? (
                    <path d={`M${end - 5} 95h10`} />
                  ) : (
                    <path d={`M${end - 4} 96l4 6 4-6`} fill="none" />
                  )}
                  {((step === 1 && !right) || (step === 2 && right) || step === 4) && (
                    <circle
                      key={step}
                      cx={end}
                      cy="100"
                      r="5"
                      fill="#ffd46a"
                      className="tent-travel"
                      style={
                        {
                          transformOrigin: `${end}px 100px`,
                          '--tent-offset': `${x - end}px`,
                        } as React.CSSProperties
                      }
                    />
                  )}
                </g>
              )
            })}
            {split ? (
              <>
                <Ledger
                  x={10}
                  name="Camping"
                  units={claimed ? '0 left' : '1 left'}
                  changed={claimed}
                />
                <Ledger
                  x={166}
                  name="Hiking"
                  units={claimed ? '0 left' : '1 left'}
                  changed={claimed}
                />
              </>
            ) : (
              <Ledger
                x={89}
                name={step === 1 ? 'Pending' : 'One writer'}
                units={claimed ? '0 left' : '1 left'}
                changed={claimed}
              />
            )}
            <Dispatch step={step} />
          </svg>
        )
      }}
    </Sequence>
  )
}
