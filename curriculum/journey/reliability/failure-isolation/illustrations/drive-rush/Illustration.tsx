import { Sequence } from '../../../../shared/Sequence'
import { Work, Worker } from '../../Work'
import './rush.css'

const frames = [
  {
    label: 'Arrival',
    text: 'Four purchases reach the dispatcher just before two file requests. All four workers are free.',
  },
  {
    label: 'Dispatch',
    text: 'Each purchase takes a worker and calls the silent provider. Both file lists have to wait.',
  },
  {
    label: '1 minute',
    text: 'Both lists miss their deadline. Every worker is still waiting for a payment reply.',
  },
  {
    label: '2 minutes',
    text: 'The four calls time out and the breaker opens. The workers are free again, but the charges are still uncertain.',
  },
]
export default function Illustration() {
  return (
    <Sequence title="The file deadline comes before the breaker opens" frames={frames}>
      {(step) => (
        <div className="rr-rush" aria-hidden="true">
          <strong>
            {step === 0
              ? 'Purchases first'
              : step === 3
                ? 'Breaker open · 4 pending'
                : '4 payment calls'}
          </strong>
          <div className="rr-rack">
            {[1, 2, 3, 4].map((id) => (
              <div className="rr-column" key={id}>
                <div className="rr-incoming">
                  <div
                    className={step === 1 ? 'rr-to-worker' : step === 3 ? 'rr-from-worker' : ''}
                    key={step}
                  >
                    {step !== 2 && <Work job={'P' + id} />}
                  </div>
                </div>
                <div key={step === 2 ? 1 : step} className={step === 1 ? 'rr-arrival' : ''}>
                  <Worker id={id} job={step === 1 || step === 2 ? 'P' + id : undefined} />
                </div>
                {step === 1 && (
                  <div className="rr-before">
                    <Worker id={id} />
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="rr-files" data-late={step >= 2}>
            <Work job="F1" />
            <Work job="F2" />
            <strong>
              {step === 0 ? 'Next in line' : step === 1 ? 'Both waiting' : 'Both late'}
            </strong>
          </div>
        </div>
      )}
    </Sequence>
  )
}
