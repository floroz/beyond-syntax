import { Sequence } from '../../../Sequence'
import './timecard.css'

const frames = [
  {
    label: 'New entry',
    text: 'The supervisor tries 15:10–15:40 in the form and in a spreadsheet. Neither entry has been saved.',
  },
  {
    label: 'One list',
    text: 'Both callers read 14:00–15:00 from the same timecard. The proposal starts ten minutes later.',
  },
  {
    label: 'Two checks',
    text: 'The form checks for 15 minutes of rest and warns. The importer checks only for overlap and reports no problem.',
  },
]

function Timecard() {
  return (
    <svg viewBox="0 0 154 94" aria-hidden="true">
      <rect x="7" y="12" width="140" height="78" rx="8" fill="#aaaffb" />
      <rect x="14" y="16" width="126" height="68" rx="3" fill="#fffefa" />
      <path d="M56 19V9q0-3 3-3h36q3 0 3 3v10Z" fill="#ffdb75" />
      <path d="M25 35h8m7 0h44m28 0h16" stroke="#8286b2" strokeWidth="3" />
      <rect x="23" y="45" width="108" height="29" rx="2" fill="#e5e6ff" />
      <text x="77" y="65">
        14:00–15:00
      </text>
    </svg>
  )
}

function Entry({ form, step }: { form: boolean; step: number }) {
  return (
    <div className="mb-entry">
      <div className="mb-copy">{step > 0 && <span>14:00–15:00</span>}</div>
      <svg viewBox="0 0 146 93" aria-hidden="true">
        {form ? (
          <>
            <rect x="10" y="10" width="132" height="79" rx="7" fill="#babdff" />
            <rect x="5" y="5" width="132" height="79" rx="7" fill="#fffefa" />
            <path d="M5 24h132" />
            {[16, 24, 32].map((x) => (
              <circle key={x} cx={x} cy="15" r="2" fill="#656ad7" stroke="none" />
            ))}
            <path d="M51 15h73M18 37h40" stroke="#abadd1" strokeWidth="4" />
            <rect x="17" y="46" width="108" height="27" rx="4" fill="#ffeaab" />
          </>
        ) : (
          <>
            <path d="M13 11h108l16 16v62H13Z" fill="#babdff" />
            <path d="M8 5h108l16 16v63H8Z" fill="#fffefa" />
            <path d="M116 5v16h16M8 24h124M8 39h124M8 67h124M25 24v60M78 24v15m0 28v17" />
            <path d="M19 15h37" stroke="#666be1" strokeWidth="5" />
            <path d="M26 40h105v26H26Z" stroke="none" fill="#ffeaab" />
            <path d="M14 31h5m-5 22h5m-5 23h5" />
          </>
        )}
        <text x={form ? 71 : 79} y={form ? 65 : 59}>
          15:10–15:40
        </text>
      </svg>
      <strong>{form ? 'Form' : 'Importer'}</strong>
      <span>{form ? '15 min required' : 'Overlap only'}</span>
      <div className="mb-stamp" data-warn={form}>
        {step === 2 && <b>{form ? 'Short break' : 'All clear'}</b>}
      </div>
    </div>
  )
}

export default function Illustration() {
  return (
    <Sequence title="One saved hour, two separate checks" frames={frames}>
      {(step) => (
        <div className="mb-read" aria-hidden="true">
          <strong>Timecard module</strong>
          <Timecard />
          <div className="mb-branches" data-read={step > 0}>
            <svg viewBox="0 0 100 48" preserveAspectRatio="none">
              <path d="M50 0V12Q50 19 45 19H30Q25 19 25 26V48M50 12Q50 19 55 19H70Q75 19 75 26V48" />
            </svg>
            {step > 0 && (
              <>
                <i />
                <i />
              </>
            )}
          </div>
          <div className="mb-callers">
            <Entry form step={step} />
            <Entry form={false} step={step} />
          </div>
        </div>
      )}
    </Sequence>
  )
}
