import { useState } from 'react'
import { ChartNoAxesCombined, Check } from 'lucide-react'
import {
  backlog,
  clock,
  payroll,
  readModel,
  retries,
  type Choice,
  type Entry,
  type Id,
} from './model'
import { readRoutes } from './inspect'
import { RunExplorer } from './RunExplorer'
import { Modal } from './Modal'
import { lessons } from './catalog'

export const comparisons: Record<Id, { headings: string[]; row: (choice: Choice) => string[] }> = {
  '01.01': {
    headings: ['Interval', 'Approval A', 'Bank receipt A', 'Locked'],
    row: ([interval, approved]) => {
      const {
        rows: [a],
        locked,
      } = payroll(interval, approved)
      return [
        interval + ' min',
        clock(approved),
        clock(a.submitted) + (a.onTime ? ' · on time' : ' · late'),
        locked + '%',
      ]
    },
  },
  '01.03': {
    headings: ['Cleared', 'Prevented / day', 'Change / day', 'Day 20'],
    row: ([avoided, clear]) => [
      String(400 * clear),
      String(avoided),
      (avoided < 20 ? '+' : '') + (20 - avoided),
      String(backlog(avoided, clear, 20)),
    ],
  },
  '05.08': {
    headings: ['Route', 'Lag', 'Response', 'Read time'],
    row: ([route, slow]) => {
      const { replay, time, version } = readModel(route, slow)
      return [readRoutes[route] ?? 'Unknown', replay + ' ms', 'v' + version, time + ' ms']
    },
  },
  '05.11': {
    headings: ['Limits', 'Service calls', 'Worker calls', 'DB calls'],
    row: (limits) => [limits.join(' × '), ...retries(limits).map(String)],
  },
}
export function Compare({ id, entry }: { id: Id; entry?: Entry }) {
  const [open, setOpen] = useState(false)
  const [explore, setExplore] = useState(false)
  if (!entry?.outcome) return <span>Illustrative model</span>
  if (!entry.previous?.length)
    return (
      <span>
        <Check /> Outcome seen
      </span>
    )
  const runs = [entry.outcome, ...entry.previous]
  const { headings, row } = comparisons[id]
  return (
    <>
      <button
        className="compare"
        onClick={(event) => {
          // WebKit can leave focus on a different control after a pointer click.
          // Give the native dialog the correct place to restore focus on Escape.
          event.currentTarget.focus({ preventScroll: true })
          setExplore(false)
          setOpen(true)
        }}
      >
        <ChartNoAxesCombined />
        Compare {runs.length} runs
      </button>
      {open && (
        <Modal title="Compare runs" close={() => setOpen(false)}>
          <div className="eyebrow">
            {id} · {lessons[id].title}
          </div>
          <h2>Compare runs</h2>
          <p>Your last {runs.length} distinct setups, most recent first.</p>
          <div className="segmented run-mode" role="group" aria-label="Comparison view">
            <button aria-pressed={!explore} onClick={() => setExplore(false)}>
              Outcomes
            </button>
            <button aria-pressed={explore} onClick={() => setExplore(true)}>
              Step through
            </button>
          </div>
          {explore ? (
            <RunExplorer id={id} runs={runs} />
          ) : (
            <>
              <table className="comparison">
                <thead>
                  <tr>
                    {headings.map((label) => (
                      <th key={label} scope="col">
                        {label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {runs.map((run) => (
                    <tr key={run.join()}>
                      {row(run).map((cell, i) => (
                        <td key={headings[i]}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {id === '01.01' && (
                <p>Payment B missed in every run. Approval came after the cutoff.</p>
              )}
              {id === '05.11' && (
                <p>
                  Limits run from gateway to service to worker. Counts assume every attempt times
                  out.
                </p>
              )}
            </>
          )}
        </Modal>
      )}
    </>
  )
}
