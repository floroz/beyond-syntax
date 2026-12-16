import { Droplets, Moon, Sun, Thermometer } from 'lucide-react'
import { Sequence } from '../../../../shared/Sequence'
import './handoff.css'

const frames = [
  {
    label: '0 s',
    text: 'Temperature and humidity each take a worker and a connection. Light stays on the list. The summary has its own worker.',
  },
  {
    label: '4 s',
    text: 'Three jobs finish. Light takes worker 1 and connection 1 together. With only a second left, it will miss the five-second deadline.',
  },
  {
    label: '8 s',
    text: 'Light saves and returns both places. The four seconds on the list took as long as the query itself.',
  },
]

const jobs = [
  {
    name: 'Temperature',
    icon: Thermometer,
    curve: 'M0 25L10 22 17 24 28 16 35 17 48 10 54 12 67 5 80 7',
    worker: 1,
    connection: 1,
    start: 0,
  },
  {
    name: 'Humidity',
    icon: Droplets,
    curve: 'M0 10L8 9 15 13 24 8 35 18 42 17 57 23 66 16 80 20',
    worker: 2,
    connection: 2,
    start: 0,
  },
  {
    name: 'Light',
    icon: Sun,
    curve: 'M0 28L18 28 27 26 38 18 45 14 56 6 70 4 80 3',
    worker: 1,
    connection: 1,
    start: 4,
  },
  { name: 'Summary', icon: Moon, curve: '', worker: 'Own', connection: 3, start: 0 },
]

export default function Illustration() {
  return (
    <Sequence title="Who holds each place?" frames={frames}>
      {(step) => (
        <div className="gh-handoff" aria-hidden="true">
          <div className="gh-columns">
            <strong>{step * 4} s</strong>
            <span>Worker</span>
            <span>Connection</span>
          </div>
          {jobs.map(({ name, icon: Icon, curve, worker, connection, start }) => {
            const waiting = step * 4 < start
            const done = step * 4 >= start + 4
            return (
              <div key={name} className="gh-columns gh-job">
                <div className="gh-job-name">
                  <Icon />
                  <div>
                    <strong>{name}</strong>
                    <span>
                      {waiting ? 'On list' : done ? 'Saved at ' + (start + 4) + ' s' : 'Running'}
                    </span>
                  </div>
                </div>
                {waiting ? (
                  <div className="gh-unclaimed">Waiting for a worker</div>
                ) : done ? (
                  <div className="gh-saved">
                    {curve && (
                      <svg viewBox="0 0 80 32" fill="none">
                        <path d="M0 3H80M0 16H80M0 29H80" stroke="#d4e4dc" />
                        <path
                          pathLength="1"
                          d={curve}
                          stroke="currentColor"
                          strokeWidth="2.3"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                    <span>Released</span>
                  </div>
                ) : (
                  <div className="gh-pair">
                    <div className="gh-pool-worker">{worker}</div>
                    <div className="gh-link" />
                    <div className="gh-db">{connection}</div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </Sequence>
  )
}
