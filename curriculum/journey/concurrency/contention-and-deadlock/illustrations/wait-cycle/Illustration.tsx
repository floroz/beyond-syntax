import { LockKeyhole, LockKeyholeOpen } from 'lucide-react'
import { Sequence } from '../../../../shared/Sequence'
import { ArcadeCard } from '../../ArcadeCard'
import './cycle.css'

const frames = [
  {
    label: 'East pauses',
    text: 'East has locked 14. It hasn’t asked for 27 yet. Neither transfer is waiting for a lock.',
  },
  {
    label: 'West starts',
    text: 'West locks its source, 27. Each now holds one card. There are still no outstanding requests.',
  },
  {
    label: 'One wait',
    text: 'West asks for 14. Follow the arrow to East, the holder. East still has no outstanding request.',
  },
  {
    label: 'Deadlock',
    text: 'East resumes and asks for 27. Each now waits for the other. Neither can reach the debit or release its locks.',
  },
]

function Wait({ east, active }: { east?: boolean; active: boolean }) {
  return (
    <div className="arcade-wait" data-east={east}>
      <span>
        {east
          ? active
            ? 'East waits for 27'
            : 'East is paused'
          : active
            ? 'West waits for 14'
            : 'West has no wait'}
      </span>
      {active && (
        <div aria-hidden="true">
          <svg viewBox="0 0 200 30" preserveAspectRatio="none">
            <path d="M1 28V15Q1 2 14 2H186Q199 2 199 15V24" pathLength="1" />
          </svg>
          <i />
        </div>
      )}
    </div>
  )
}

export default function Illustration() {
  return (
    <Sequence title="Follow each wait to the lock holder" frames={frames}>
      {(step) => (
        <div className="arcade-cycle">
          <Wait east active={step === 3} />
          <div className="arcade-holders">
            <div>
              <strong>
                <LockKeyhole aria-hidden="true" /> East holds
              </strong>
              <ArcadeCard number={14} credits={10} />
            </div>
            <div>
              <strong key={String(step > 0)}>
                {step > 0 ? (
                  <>
                    <LockKeyhole aria-hidden="true" />
                    West holds
                  </>
                ) : (
                  <>
                    <LockKeyholeOpen aria-hidden="true" />
                    Unlocked
                  </>
                )}
              </strong>
              <ArcadeCard number={27} credits={10} />
            </div>
          </div>
          <Wait active={step >= 2} />
        </div>
      )}
    </Sequence>
  )
}
