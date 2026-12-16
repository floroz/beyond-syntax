import { Sequence } from '../../../../shared/Sequence'
import './airtime.css'

const frames = [
  {
    label: 'Save',
    text: 'A writes the concert at 41 in term 7. All three calendars still show the hour as free.',
  },
  {
    label: 'Copy',
    text: 'B stores the same request at 41. C misses it. A is still waiting for a reply.',
  },
  {
    label: 'Commit',
    text: 'B’s reply reaches A. A counts two copies of its term 7 entry and commits through 41.',
  },
  {
    label: 'Apply',
    text: 'A books the free hour and replies Confirmed. The commit notice never reaches B, so B’s calendar stays free.',
  },
]

function Slip() {
  return (
    <g>
      <path d="M0 0h109l9 9v35H0Z" fill="#ffe1a0" />
      <path d="M109 0v9h9" fill="#fffdf7" />
      <path d="M31 0v44" fill="none" strokeDasharray="3 2" />
      <text x="16" y="28" className="air-index">
        41
      </text>
      <text x="72" y="18">
        Concert
      </text>
      <text x="72" y="36" className="air-mono">
        term 7
      </text>
    </g>
  )
}

export default function Illustration() {
  return (
    <Sequence title="Who can see the concert on Sunday?" frames={frames}>
      {(step) => (
        <svg
          className="airtime"
          viewBox="0 0 310 300"
          role="img"
          aria-label={`Log and calendar for each server. ${frames[step]!.text} C stays at 40.`}
        >
          <text x="104" y="21">
            Last saved
          </text>
          <text x="244" y="21">
            10:00–11:00
          </text>
          {['A', 'B', 'C'].map((server, i) => (
            <g key={server} transform={`translate(0 ${34 + i * 83})`}>
              <rect x="7" width="296" height="62" rx="6" fill="#fffdf7" />
              <path d="M7 6q0-6 6-6h23v62H13q-6 0-6-6Z" fill="#313873" />
              <text x="22" y="37" style={{ fill: '#fff' }} className="air-index">
                {server}
              </text>
              <g transform="translate(45 9)">
                {i === 0 ? (
                  <Slip />
                ) : (
                  <>
                    <rect
                      x="1"
                      y="1"
                      width="116"
                      height="42"
                      strokeDasharray="3 3"
                      fill="#f3f3fb"
                    />
                    <text x="59" y="28" className="air-mono">
                      40 · term 6
                    </text>
                    {i === 1 && step >= 1 && (
                      <g className={step === 1 ? 'air-copy' : undefined}>
                        <Slip />
                      </g>
                    )}
                  </>
                )}
              </g>
              <g transform="translate(193 10)">
                <rect width="101" height="43" rx="3" fill="#fffdf7" />
                <path d="M0 12h101M13-4v9m75-9v9" strokeWidth="2" />
                <text x="50" y="33">
                  Free
                </text>
                {i === 0 && step === 3 && (
                  <g className="air-apply">
                    <rect y="13" width="101" height="30" fill="#343aab" stroke="none" />
                    <path
                      d="M12 32v-10l8-2v9m-8 3a3 2 0 1 1-3-2h3m8-1a3 2 0 1 1-3-2h3"
                      stroke="#fff"
                      fill="#fff"
                    />
                    <text x="60" y="33" style={{ fill: '#fff' }}>
                      Concert
                    </text>
                  </g>
                )}
              </g>
            </g>
          ))}
          {step === 2 && (
            <g className="air-reply">
              <rect x="72" y="80" width="64" height="25" rx="12" fill="#373caa" />
              <text x="104" y="98" style={{ fill: '#fff' }}>
                Saved
              </text>
            </g>
          )}
          {step === 3 && (
            <g>
              <path d="M242 97v15m-5-5 10 10m0-10-10 10" stroke="#a43525" strokeWidth="2" />
              <g className="air-notice">
                <rect
                  x="191"
                  y="95"
                  width="103"
                  height="22"
                  rx="4"
                  fill="#fff2ec"
                  stroke="#a43525"
                />
                <text x="242" y="111" style={{ fill: '#92311e' }}>
                  Notice lost
                </text>
              </g>
            </g>
          )}
          <path d="M14 271h282" stroke="#aeb2d8" />
          <text x="155" y="292" key={step} className={step >= 1 ? 'air-decision' : undefined}>
            {
              [
                'A needs a second copy',
                'B has saved 41',
                'A commits through 41',
                'Producer hears “Confirmed”',
              ][step]
            }
          </text>
        </svg>
      )}
    </Sequence>
  )
}
