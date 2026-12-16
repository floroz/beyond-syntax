import { Sequence } from '../../../../shared/Sequence'
import { JobMark } from '../../JobMark'
import './boundary.css'

const frames = [
  {
    label: '0 s',
    text: 'Batches 1 and 2 run in the only two places. The planner holds batches 3 and 4.',
  },
  {
    label: '1 s',
    text: 'Both addresses arrive. Four jobs now wait in the planner while the service reports zero queued.',
  },
  {
    label: '4 s',
    text: 'Both places open. The planner sends the older batches. Neither address can now start in time to finish by 5 s.',
  },
  {
    label: '8 s',
    text: 'All four batches are ready. The service never saw either address. Only the planner recorded the two misses.',
  },
]

function Shop({ id, sent }: { id: number; sent?: boolean }) {
  return (
    <div className="bp4-ticket" data-sent={sent}>
      <JobMark />
      Batch {id}
    </div>
  )
}

export default function Illustration() {
  return (
    <Sequence title="The queue the service can’t see" frames={frames}>
      {(step) => (
        <div className="bp4-boundary" aria-hidden="true">
          <div className="bp4-heading">
            <strong>Planner</strong>
            <span>{[2, 4, 0, 0][step]} waiting</span>
          </div>
          <div className="bp4-stack">
            {step === 0 ? (
              <div className="bp4-space">Addresses arrive at 1 s</div>
            ) : (
              ['A', 'B'].map((id) => (
                <div key={id} className="bp4-ticket bp4-address" data-miss={step >= 2}>
                  <JobMark address />
                  <div>
                    Address {id}
                    <span>{step < 2 ? 'Due at 5 s' : 'Missed'}</span>
                  </div>
                </div>
              ))
            )}
            {step < 2 ? (
              <>
                <Shop id={3} />
                <Shop id={4} />
              </>
            ) : (
              <div className="bp4-space">
                {step === 2 ? 'Sent batches 3 and 4' : 'All four batches ready'}
              </div>
            )}
          </div>
          <div className="bp4-service">
            <div className="bp4-heading">
              <strong>Address service</strong>
              <span>0 queued</span>
            </div>
            <div className="bp4-stack">
              {step === 3 ? (
                <div className="bp4-space">Both places free</div>
              ) : (
                [1, 2].map((id) => (
                  <Shop
                    key={step < 2 ? id : id + 2}
                    id={step < 2 ? id : id + 2}
                    sent={step === 2}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </Sequence>
  )
}
