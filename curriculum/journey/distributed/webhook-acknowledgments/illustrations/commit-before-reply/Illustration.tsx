import { Database, Terminal } from 'lucide-react'
import { Sequence } from '../../../../shared/Sequence'
import './handoff.css'

const frames = [
  {
    label: 'Push p8',
    text: 'The release branch moves from A to B. The host sends e51 about this push and waits for a reply.',
  },
  {
    label: 'In memory',
    text: 'The handler verifies e51 and prepares a test build for shop at B. A crash now would lose this copy.',
  },
  {
    label: 'Commit',
    text: 'The database saves receipt e51 and pending job 17 for push p8 together. The job names revision B.',
  },
  {
    label: 'HTTP 200',
    text: 'Only now does the handler reply. The host receives 200 and can stop sending e51. The build is still pending.',
  },
  {
    label: 'Crash',
    text: 'The server dies. Someone moves release back to A. The database still holds job 17 for B.',
  },
  {
    label: 'Recovery',
    text: 'The replacement reads job 17 and checks out B by revision. The current branch points to A.',
  },
]

export default function Illustration() {
  return (
    <Sequence title="Follow push p8 through a restart" frames={frames}>
      {(step) => (
        <div className="build-flow" aria-hidden="true">
          <div className="build-host">
            <div>
              <b>Host · release</b>
              <div className="build-branch">
                {['A', 'B', 'A'].map((revision, i) => (
                  <span key={i} data-current={i === (step < 4 ? 1 : 2)}>
                    {i === 2 && step < 4 ? '' : revision}
                  </span>
                ))}
              </div>
            </div>
            <div className="build-wait">
              <b>Event e51</b>
              {step >= 3 ? <span>200 received</span> : 'Waiting'}
            </div>
          </div>
          <div className="build-channel">
            {step <= 1 && (
              <span key={step} data-move={step === 0 ? 'leave' : 'arrive'}>
                ↓ e51 · p8 · B
              </span>
            )}
            {step === 3 && <span data-move="reply">↑ 200</span>}
          </div>
          <div className="build-worker" data-down={step === 4}>
            <Terminal />
            <b>{step === 5 ? 'New worker' : 'Handler'}</b>
            <span key={step} data-arriving={step === 1 || step === 2 || step === 5}>
              {['Ready', 'p8 · Test B', 'Saved', 'Replied', 'Offline', 'Building B'][step]}
            </span>
          </div>
          <div className="build-channel">
            {step === 2 && <span data-move="save">↓ e51 + job 17</span>}
            {step === 5 && <span data-move="read">↑ Job 17 · B</span>}
          </div>
          <div className="build-store">
            <b>
              <Database /> Database
            </b>
            {step >= 2 ? (
              <div className="build-commit">
                <span>Receipt e51</span>
                <span>→</span>
                <div>
                  <b>Job 17 · p8</b>
                  <div>shop · Test B</div>
                </div>
              </div>
            ) : (
              <div className="build-empty">No receipt or job</div>
            )}
          </div>
        </div>
      )}
    </Sequence>
  )
}
