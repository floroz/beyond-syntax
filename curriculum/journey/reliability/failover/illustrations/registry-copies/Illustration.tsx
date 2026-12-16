import { Sequence } from '../../../../shared/Sequence'
import './registry.css'

const frames = [
  {
    label: 'Before 805',
    text: 'North has saved 804 but still reads 803. South has applied 804. Neither version assigns acorn.',
  },
  {
    label: 'Registration',
    text: 'The original records Fern’s claim at 805. North saves a copy. South misses it when the link breaks.',
  },
  {
    label: 'Two votes',
    text: 'Two controllers choose North. Its lookup still returns null. A vote moves no registration.',
  },
  {
    label: 'Apply 804',
    text: 'North catches up by one change. The lookup still has no owner for acorn.',
  },
  {
    label: 'Apply 805',
    text: 'North now returns Fern. Only a check of the old writer’s history can rule out a later transfer there.',
  },
]

function Entry() {
  return (
    <g>
      <path d="M-23 -13h38l8 8v18h-46Z" fill="#ffda88" />
      <path d="M15 -13v8h8" fill="#fffdf8" />
      <text y="5" className="reg-number">
        805
      </text>
    </g>
  )
}

export default function Illustration() {
  return (
    <Sequence title="Follow acorn from disk to lookup" frames={frames}>
      {(step) => (
        <svg
          className="reg-copies"
          viewBox="0 0 306 303"
          role="img"
          aria-label={frames[step]!.text}
        >
          <g transform="translate(53 34) rotate(26)" strokeWidth="1.7" strokeLinecap="round">
            <path d="M-11 -7q-2 17 11 22Q14 8 11 -7" fill="#f3b965" />
            <path d="M0 -10Q-3 -19 3 -22M1 -17Q9 -28 18 -22Q12 -14 1 -17" fill="#99cda4" />
            <path d="M-14 -4Q-13 -21 0 -16Q15 -16 14 -4Q2 1 -14 -4Z" fill="#c88048" />
            <path d="m-7 -10 3 2 3 -3 4 2 3 -3M-5 3l2 5" fill="none" />
          </g>
          <text x="88" y="24" style={{ textAnchor: 'start' }}>
            acorn
          </text>
          <text x="88" y="44" className="reg-detail" style={{ textAnchor: 'start' }}>
            Last observed
          </text>
          <rect x="205" y="9" width="91" height="43" rx="5" fill="#fffdf8" />
          <text x="250" y="28" className="reg-number">
            {step ? '805' : '804'}
          </text>
          <text x="250" y="44" className="reg-detail">
            {step ? 'Fern' : 'Free'}
          </text>
          <path d="M250 52v14H105v49m145 -49v49" strokeDasharray="4 4" fill="none" />
          {step > 0 && <path d="m240 76 17 17m0 -17-17 17" stroke="#a43212" strokeWidth="3.5" />}
          {[0, 1].map((i) => {
            const north = i === 0
            const applied = north ? (step === 4 ? 805 : step === 3 ? 804 : 803) : 804
            const applying = north && step >= 3
            return (
              <g transform={`translate(${north ? 77 : 229} 0)`} key={i}>
                <path d="M-67 106l9 -12H58l9 12v117H-67Z" fill="#d4d7f0" />
                <rect x="-67" y="106" width="134" height="124" rx="4" fill="#fffdf8" />
                <text y="126">{north ? 'North' : 'South'}</text>
                <rect x="-59" y="134" width="118" height="32" rx="3" fill="#eeeeff" />
                <text x="-28" y="155" className="reg-detail">
                  Saved
                </text>
                <g transform="translate(28 150)">
                  {north && step > 0 ? (
                    <g key={step} className={step === 1 ? 'reg-receive' : ''}>
                      <Entry />
                    </g>
                  ) : (
                    <text y="5" className="reg-number">
                      804
                    </text>
                  )}
                  {north && step === 1 && (
                    <text y="5" className="reg-number reg-before">
                      804
                    </text>
                  )}
                </g>
                <text y="186" className="reg-detail">
                  Applied
                </text>
                <g key={step}>
                  {applying && (
                    <text y="214" className="reg-before">
                      {applied - 1} · null
                    </text>
                  )}
                  <g className={applying ? 'reg-receive' : ''}>
                    <rect
                      x="-59"
                      y="193"
                      width="118"
                      height="30"
                      rx="3"
                      fill={applied === 805 ? '#bce6ce' : '#f1f0eb'}
                      stroke="none"
                    />
                    <text y="214">
                      {applied} · {applied === 805 ? 'Fern' : 'null'}
                    </text>
                  </g>
                  {applying && (
                    <g transform="translate(28 150)">
                      <g className="reg-apply">
                        {step === 4 ? (
                          <Entry />
                        ) : (
                          <g>
                            <rect x="-23" y="-13" width="46" height="26" fill="#eeeefe" />
                            <text y="5">804</text>
                          </g>
                        )}
                      </g>
                    </g>
                  )}
                </g>
              </g>
            )
          })}
          <text x="216" y="267" className="reg-detail">
            Controllers
          </text>
          <g transform="translate(77 262)">
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${(i - 1) * 42} 0)`}>
                <circle r="16" fill={step >= 2 && i < 2 ? '#373eac' : '#fffdf8'} />
                <text y="5" style={{ fill: step >= 2 && i < 2 ? 'white' : undefined }}>
                  {step >= 2 && i < 2 ? 'N' : '–'}
                </text>
                {step >= 2 && i < 2 && (
                  <path
                    d="M0 -16v-14m-4 5 4-5 4 5"
                    fill="none"
                    stroke="#373eac"
                    strokeWidth="2"
                    className={step === 2 ? 'reg-vote' : ''}
                  />
                )}
              </g>
            ))}
          </g>
          <text x="153" y="295" className="reg-detail">
            {step >= 2 ? '2 of 3 choose North' : 'No votes yet'}
          </text>
          {step === 1 && (
            <g transform="translate(250 31)">
              <g className="reg-ship">
                <Entry />
              </g>
            </g>
          )}
        </svg>
      )}
    </Sequence>
  )
}
