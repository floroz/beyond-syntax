import { Sequence } from '../../../Sequence'
import './timecard.css'

const frames = [
  {
    label: 'Two copies',
    text: 'The timecard returns saved hours. The form and importer each compare the 17-minute break with their own 15-minute minimum. Both give the all clear.',
  },
  {
    label: 'One edit',
    text: 'Raise the minimum to 20 in the form. It flags the 17-minute break. The importer still uses 15 and leaves the warning out of its report.',
  },
  {
    label: 'Same starting point',
    text: 'Try the original 15-minute rule inside checkBreaks instead. The form and importer both get an empty list for the same 17-minute break.',
  },
  {
    label: 'One edit',
    text: 'Raise the minimum to 20 in checkBreaks. Both callers get a short-break finding. Neither caller’s code changed.',
  },
]

function Caller({ form, step }: { form: boolean; step: number }) {
  const shared = step >= 2
  const warning = (form && step === 1) || step === 3
  return (
    <div className="mb-caller">
      <div className="mb-window">
        <strong>
          <svg width="32" height="28" viewBox="0 0 32 28">
            {form ? (
              <>
                <rect x="2" y="3" width="28" height="22" rx="3" fill="#fffdf7" />
                <path d="M2 9H30M6 6h1m3 0h1m3 0h1" />
                <path d="M7 14H24m-17 5h9" stroke="#7477bd" strokeWidth="2.5" />
              </>
            ) : (
              <>
                <path d="M5 2h16l6 6v18H5Z" fill="#fffdf7" />
                <path d="M21 2v6h6M5 11h22M5 16h22M5 21h22M12 11v15M20 11v15" />
                <path d="M9 7h8" stroke="#7477bd" strokeWidth="2.5" />
              </>
            )}
          </svg>
          {form ? 'Form' : 'Importer'}
        </strong>
        <div className="mb-rule-slot">
          {shared ? (
            <span className="mb-return" key={step}>
              {warning ? '1 finding' : 'No findings'}
            </span>
          ) : (
            <span className="mb-rule" data-edit={warning}>
              {warning ? 20 : 15} min rule
            </span>
          )}
        </div>
      </div>
      <b className="mb-result" data-warning={warning} key={String(warning)}>
        {warning ? 'Short break' : 'All clear'}
      </b>
    </div>
  )
}

export default function Illustration() {
  return (
    <Sequence title="A 17-minute break under two designs" frames={frames}>
      {(step) => (
        <div className="mb-diagram" aria-hidden="true" data-step={step}>
          {step === 2 && (
            <div className="mb-merge">
              <span className="mb-rule">15 min rule</span>
              <span className="mb-rule">15 min rule</span>
            </div>
          )}
          <div className="mb-timecard">
            <strong>Timecard module</strong>
            <div className="mb-rule-slot">
              <code>{step < 2 ? 'getHours()' : 'checkBreaks()'}</code>
              {step < 2 ? (
                <span className="mb-return">Saved shifts</span>
              ) : (
                <span className="mb-rule" key={step} data-edit={step === 3}>
                  {step === 3 ? 20 : 15} min rule
                </span>
              )}
            </div>
          </div>
          <div className="mb-routes">
            <svg width="100%" height="100%" viewBox="0 0 100 60" preserveAspectRatio="none">
              <path d="M50 0V20Q50 30 47 30H28Q25 30 25 40V60M50 20Q50 30 53 30H72Q75 30 75 40V60" />
            </svg>
            {step === 3 && (
              <>
                <i />
                <i />
              </>
            )}
          </div>
          <div className="mb-callers">
            <Caller step={step} form />
            <Caller step={step} form={false} />
          </div>
        </div>
      )}
    </Sequence>
  )
}
