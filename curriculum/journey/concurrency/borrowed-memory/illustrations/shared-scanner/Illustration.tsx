import { Sequence } from '../../../../shared/Sequence'
import './scanner.css'

const frames = [
  {
    label: 'Scan 381',
    text: 'The instruction stores 381 and a view. Following the arrow now would read LIMA.',
  },
  {
    label: 'Scan 382',
    text: 'OSLO replaces LIMA in the scanner. Both views lead to the same four bytes.',
  },
  {
    label: 'Belt restarts',
    text: 'The sorter follows the first view. It reads OSLO even though the label on 381 says LIMA.',
  },
  {
    label: 'Next parcel',
    text: 'The second view reads OSLO too. Only 382 reaches the depot printed on its label.',
  },
]

function Parcel({ number, code }: { number: number; code: string }) {
  return (
    <svg
      viewBox="0 0 124 86"
      fill="none"
      stroke="#333357"
      strokeWidth="1.5"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 25 32 7h83L91 25Z" fill="#ffe5ae" />
      <path d="M91 25 115 7v52L91 78Z" fill="#cf9564" />
      <path d="M7 25h84v53H7Z" fill="#f3bf80" />
      <path d="M41 25 65 7h17L58 25v10l-4-2-4 2-4-2-5 2Z" fill="#fff5ce" strokeWidth="1" />
      <path d="m99 51 9-7m-9 12 9-7" />
      <rect x="17" y="38" width="64" height="33" rx="2" fill="#fffefa" />
      <path d="M24 45v18m4-18v18m2-18v18m4-18v18m3-18v18" strokeWidth="1.4" />
      <text x="56" y="51" textAnchor="middle">
        {number}
      </text>
      <text x="56" y="65" textAnchor="middle">
        {code}
      </text>
    </svg>
  )
}

export default function Illustration() {
  return (
    <Sequence title="Two parcel labels, one scanner array" frames={frames}>
      {(step) => (
        <div className="borrow-sorter" aria-hidden="true">
          {['LIMA', 'OSLO'].map((code, index) => {
            const queued = step >= index
            const routed = step >= index + 2
            return (
              <div key={code} className="borrow-parcel">
                <Parcel code={code} number={381 + index} />
                <div
                  key={String(routed)}
                  data-routed={routed}
                  data-mismatch={routed && index === 0}
                >
                  {routed ? 'Chute · OSLO' : queued ? `${381 + index} · View` : 'Awaiting scan'}
                </div>
                {queued && !routed && (
                  <svg viewBox="0 0 100 48" preserveAspectRatio="none" className="borrow-pointer">
                    <path d="M50 0v9q0 11 11 11h10q11 0 11 11v13m-5-6 5 6 5-6" />
                  </svg>
                )}
              </div>
            )
          })}
          <div className="borrow-reader">
            <b>Scanner array</b>
            <div key={step === 0 ? 'first' : 'second'}>
              {(step === 0 ? 'LIMA' : 'OSLO').split('').map((letter, i) => (
                <span key={i}>{letter}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </Sequence>
  )
}
