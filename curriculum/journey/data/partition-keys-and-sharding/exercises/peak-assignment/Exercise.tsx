import { Alert } from '#ui/Alert'
import { Button } from '#ui/Button'
import { useState } from 'react'
import './assignment.css'

const capacity = 100
// Keep the capacity marker fixed even with all 240 units on one writer.
const scale = 100 / 240

export default function Exercise() {
  const [contract, setContract] = useState(false)
  const [split, setSplit] = useState(false)
  const [writers, setWriters] = useState(2)
  const [assignment, setAssignment] = useState([1, 1, 2])
  const keys = split ? ['North', 'Valley', 'Hill', 'South'] : ['Coast', 'Valley', 'Hill']
  const weights = split ? [60, 65, 60, 55] : contract ? [115, 65, 60] : [60, 60, 60]
  const destinations = Array.from({ length: writers }, (_, i) => i + 1)
  const loads = destinations.map((writer) =>
    weights.reduce((sum, work, i) => sum + (assignment[i] === writer ? work : 0), 0),
  )
  const busiest = Math.max(...loads)
  const busiestWriter = loads.indexOf(busiest) + 1
  const total = weights.reduce((sum, n) => sum + n, 0)
  const heaviest = Math.max(...weights)

  function chooseDepots(enabled: boolean) {
    // Both depots start with Coast’s writer. Merging returns South to North’s writer.
    if (enabled === split) return
    setAssignment(enabled ? [...assignment, assignment[0]!] : assignment.slice(0, 3))
    setSplit(enabled)
  }

  function resize(count: number) {
    setAssignment(assignment.map((writer) => (writer > count ? 1 : writer)))
    setWriters(count)
  }

  return (
    <div className="peak-assignment">
      <div className="exercise-controls" role="group" aria-label="Peak minute">
        <Button
          variant="outline"
          aria-pressed={!contract}
          onClick={() => {
            chooseDepots(false)
            setContract(false)
          }}
        >
          Current peak
        </Button>
        <Button variant="outline" aria-pressed={contract} onClick={() => setContract(true)}>
          New contract
        </Button>
      </div>
      {contract && (
        <>
          <div className="exercise-controls" role="group" aria-label="Partition key">
            <Button variant="outline" aria-pressed={!split} onClick={() => chooseDepots(false)}>
              By warehouse
            </Button>
            <Button variant="outline" aria-pressed={split} onClick={() => chooseDepots(true)}>
              By depot
            </Button>
          </div>
          <div className="peak-note">
            {split
              ? 'Coast’s North and South depots have separate stock. Recombine them on North’s writer to use the warehouse key again.'
              : 'Each order draws from one depot. Coast can be split into North and South without copying any stock.'}
          </div>
        </>
      )}
      <div className="peak-count exercise-controls" role="group" aria-label="Writer count">
        <strong>Writers</strong>
        {[2, 3, 4].map((count) => (
          <Button
            variant="outline"
            key={count}
            aria-pressed={count === writers}
            onClick={() => resize(count)}
          >
            {count}
          </Button>
        ))}
      </div>
      <div className="peak-glance" data-over={busiest > capacity}>
        {busiest <= capacity
          ? `All fit · busiest writer uses ${busiest} of ${capacity}`
          : `Writer ${busiestWriter} · ${busiest} of ${capacity} · ${busiest - capacity} over`}
        {heaviest > capacity && <span>Coast alone is {heaviest - capacity} over.</span>}
      </div>
      <div>
        <strong>Choose a writer for each {split ? 'depot' : 'warehouse'}</strong>
        {keys.map((name, i) => (
          <div className="peak-key" key={name} role="group" aria-label={name}>
            <span>
              <i data-place={name} />
              {name} · {weights[i]}
            </span>
            {destinations.map((writer) => (
              <Button
                key={writer}
                aria-label={`Move ${name} to writer ${writer}`}
                aria-pressed={assignment[i] === writer}
                onClick={() =>
                  setAssignment(assignment.map((previous, j) => (i === j ? writer : previous)))
                }
              >
                {writer}
              </Button>
            ))}
          </div>
        ))}
        <div className="peak-note">
          Counts show stock updates per minute. Writer 1 takes over for removed writers.
        </div>
      </div>
      <div className="peak-plot">
        <div className="peak-limit" style={{ left: `${capacity * scale}%` }}>
          <span>Limit of 100</span>
        </div>
        {loads.map((load, i) => (
          <div key={i} className="peak-writer">
            <div className="peak-total">
              <strong>
                Writer {i + 1} · {load}
              </strong>
              <span data-over={load > capacity}>
                {load > capacity ? `${load - capacity} over` : `${capacity - load} free`}
              </span>
            </div>
            <div className="peak-track">
              {keys.map(
                (name, j) =>
                  assignment[j] === i + 1 && (
                    <div key={name} data-place={name} style={{ width: `${weights[j]! * scale}%` }}>
                      <span>{name}</span>
                    </div>
                  ),
              )}
            </div>
          </div>
        ))}
      </div>
      <Alert role="status">
        <strong>
          Peak of {total} · average {total / writers} · heaviest key {heaviest}
        </strong>

        {busiest <= capacity ? (
          split ? (
            'Every writer fits. Each depot has its own writer. A Coast report now needs both North and South.'
          ) : (
            'Every writer fits. Each warehouse has its own writer.'
          )
        ) : (
          <>
            Writer {busiestWriter} is {busiest - capacity} over.{' '}
            {heaviest > capacity
              ? 'Even alone, Coast needs 115 units. Moving it can’t remove the last 15 units of overload.'
              : split
                ? writers < keys.length
                  ? 'Even the lightest pair needs 115 units. The four depots need four writers.'
                  : 'The depots still share a writer. Move one to an empty writer to separate their work.'
                : writers < keys.length
                  ? 'Two writers force at least two warehouses together. That pair needs 120 units.'
                  : 'An empty writer can take a whole warehouse. Give each its own writer.'}
          </>
        )}
      </Alert>
    </div>
  )
}
