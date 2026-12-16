import { Sequence } from '../../../../shared/Sequence'
import { Drawing } from '../../Drawing'
import './plans.css'

const frames = [
  {
    label: '08:01',
    text: 'The studio has all three records. The log can reconstruct this point, including the contractor’s access.',
  },
  {
    label: '08:02',
    text: 'Cleanup erases the staircase drawing, notes and model. The live record keeps a deletion marker.',
  },
  {
    label: '08:03',
    text: 'The architect corrects the roof measurement. The earlier plan still has the old dimension.',
  },
  {
    label: '08:04',
    text: 'The studio revokes the contractor’s access. Replacing everything with the old copy would reverse both changes.',
  },
  {
    label: '08:13',
    text: 'After discovery at 08:05, the team restores 08:01 in private. The old permission cannot let anyone into the live studio.',
  },
  {
    label: '08:19',
    text: 'Only the checked staircase content moves. No one saved in the meantime. The roof and the access rule stay current.',
  },
]
function Roof({ corrected }: { corrected: boolean }) {
  return (
    <g transform="translate(104 0)">
      <rect x="1" y="1" width="82" height="65" fill="#fff8e6" />
      <g transform={corrected ? undefined : 'translate(8 0) scale(.81 1)'}>
        <path
          d="M10 54h64M12 46v13m60 -13v13m-56 -8-4 3 4 3m52 -6 4 3-4 3"
          fill="none"
          strokeWidth=".9"
        />
        <g className={corrected ? 'studio-roof' : ''}>
          <path d="M12 44V32L42 8l30 24v12Z" fill="#fffdf8" />
          <path d="M7 33 42 5l35 28-5 2-30-23-30 23Z" fill={corrected ? '#f5bd67' : '#edd4a7'} />
          <path d="M12 35h60M42 12v23M20 35l22-9 22 9m-45 0v9m45 -9v9" fill="none" />
        </g>
      </g>
    </g>
  )
}

function Key({ blocked }: { blocked: boolean }) {
  return (
    <g transform="translate(208 0)">
      <rect x="1" y="1" width="82" height="65" fill="#fffefa" />
      <g transform="translate(41 34) rotate(-35)">
        <path
          d="M-5 -5a14 14 0 1 0 0 10h14v6h6v-6h5v4h6V-5Z"
          fill={blocked ? '#dfded6' : '#ffcc75'}
        />
        <circle cx="-21" r="4" fill="white" />
      </g>
      {blocked && (
        <path className="studio-strike" d="M16 8 68 58" stroke="#a13219" strokeWidth="4" />
      )}
    </g>
  )
}

export default function Illustration() {
  return (
    <Sequence title="Which records should travel back?" frames={frames}>
      {(step) => (
        <svg
          className="studio-board"
          viewBox="0 0 310 305"
          role="img"
          aria-label={frames[step]!.text}
        >
          <g transform="translate(9 0)">
            <text x="146" y="21">
              {step < 4 ? '08:01 · Recoverable from log' : '08:01 · Private restore'}
            </text>
            <g transform="translate(0 34)">
              <Drawing design="original" />
              <Roof corrected={false} />
              <Key blocked={false} />
              <text x="42" y="86">
                Stairs
              </text>
              <text x="146" y="86">
                Old roof
              </text>
              <text x="250" y="86">
                Allowed
              </text>
            </g>
            <path d="M0 146H292" stroke="#a7abc7" strokeDasharray="3 4" />
            <rect x="87" y="134" width="172" height="25" rx="12" stroke="none" fill="#353c79" />
            <text x="173" y="152" style={{ fill: '#fffefa' }}>
              Live studio · {frames[step]!.label}
            </text>
            {step === 5 && <path d="M42 127v42m-5 -6 5 6 5 -6" strokeWidth="2" fill="none" />}
            <g transform="translate(0 179)">
              <Drawing design={step === 0 || step === 5 ? 'original' : 'missing'} />
              {step === 1 && (
                <g className="studio-remove">
                  <Drawing design="original" />
                </g>
              )}
              <Roof corrected={step >= 2} />
              <Key blocked={step >= 3} />
              <text x="42" y="86">
                {step === 0 ? 'Stairs' : step === 5 ? 'Restored' : 'Missing'}
              </text>
              <text x="146" y="86">
                {step < 2 ? 'Old roof' : 'Corrected'}
              </text>
              <text x="250" y="86">
                {step < 3 ? 'Allowed' : 'Denied'}
              </text>
              {step === 5 && (
                <g>
                  <g className="studio-previous">
                    <Drawing design="missing" />
                    <rect x="-2" y="70" width="89" height="25" fill="#f3f4fd" stroke="none" />
                    <text x="42" y="86">
                      Missing
                    </text>
                  </g>
                  <g className="studio-copy">
                    <Drawing design="original" />
                  </g>
                </g>
              )}
            </g>
            <text x="146" y="292" className="studio-note">
              Staircase · drawing, notes and model
            </text>
          </g>
        </svg>
      )}
    </Sequence>
  )
}
