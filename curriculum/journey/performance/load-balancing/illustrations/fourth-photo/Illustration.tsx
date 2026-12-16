import { Sequence } from '../../../../shared/Sequence'
import { Photograph } from '../../exercises/Photograph'
import './fourth.css'

const frames = [
  {
    label: '4 s',
    text: 'On A, preview 4 queues behind the sheet and preview 2. B could start 4 now while the database saves 3.',
  },
  {
    label: '5 s',
    text: 'B finishes resizing 4 just as the save for 3 ends. The database takes 4 immediately.',
  },
  {
    label: '6 s',
    text: 'On the B route, 4 is visible with two seconds to spare. On A it hasn’t started.',
  },
  {
    label: '15 s',
    text: 'A finished the sheet at 12 and has just sent 2 for saving. Preview 4 finally starts, seven seconds past its deadline.',
  },
  { label: '18 s', text: 'A hands off 4. The viewer still has to wait one second for the save.' },
  {
    label: '19 s',
    text: 'A’s route takes 15 seconds from click to display. B’s took two. Both included a one-second save.',
  },
]

// Each row follows one possible assignment of click 4, with no later arrivals.
const routes = [
  {
    name: 'A',
    positions: [0, 0, 0, 1, 2, 3],
    descriptions: [
      'Behind the sheet and 2',
      'Behind the sheet and 2',
      'Behind the sheet and 2',
      'Resizing 4',
      'Saving 4',
      'Visible at 19 s · late',
    ],
  },
  {
    name: 'B',
    positions: [1, 2, 3, 3, 3, 3],
    descriptions: [
      'Resizing 4',
      'Saving 4',
      'Visible at 6 s · on time',
      'Visible at 6 s · on time',
      'Visible at 6 s · on time',
      'Visible at 6 s · on time',
    ],
  },
]

function Print({ id }: { id: number }) {
  return (
    <div className="fourth-print" data-four={id === 4}>
      <Photograph id={id} />
      <span>{id || 'Sheet'}</span>
    </div>
  )
}

export default function Illustration() {
  return (
    <Sequence title="Two routes for preview 4 · Due at 8 s" frames={frames}>
      {(step) => (
        <div className="fourth-photo" aria-hidden="true">
          <div className="fourth-track">
            {['Waiting', 'Resize', 'Save', 'Visible'].map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
          {routes.map(({ name, positions, descriptions }) => {
            const position = positions[step]!
            const moving = step > 0 && position !== positions[step - 1]
            const queued = name === 'A' && step < 3
            return (
              <div className="fourth-route" key={name}>
                <div className="fourth-title">
                  <strong>Via {name}</strong>
                  <span>{descriptions[step]}</span>
                </div>
                <div className="fourth-track">
                  <div>{queued && <Print id={2} />}</div>
                  <div>{queued && <Print id={0} />}</div>
                  <div>
                    {step === 0 ? <Print id={3} /> : name === 'A' && step === 3 && <Print id={2} />}
                  </div>
                  <div />
                  <div
                    className="fourth-moving"
                    key={position}
                    data-moving={moving}
                    data-queued={queued}
                    style={{ gridColumn: position + 1 }}
                  >
                    <Print id={4} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </Sequence>
  )
}
