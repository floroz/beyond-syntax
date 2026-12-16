import { useState } from 'react'
import { jobs, replay, type Policy, type Tick } from '../calendar.ts'
import { RouteMap } from '../RouteMap.tsx'
import '../planner.css'

function RecordGrid({
  periodic,
  notices,
  index,
  policy,
  move,
}: {
  periodic: Tick[]
  notices: Tick[]
  index: number
  policy: Policy
  move: (index: number) => void
}) {
  return (
    <div className="bp-record">
      <table aria-label="Submission replies by job and second">
        <thead>
          <tr>
            <th rowSpan={2}>s</th>
            {(['Periodic', 'Notices'] as const).map((rule) => (
              <th
                key={rule}
                colSpan={6}
                scope="colgroup"
                className={policy === rule ? 'bp-focus' : ''}
              >
                {rule}
              </th>
            ))}
          </tr>
          <tr>
            {['Periodic', 'Notices'].map((rule) =>
              jobs.map((id) => (
                <th key={rule + id} scope="col">
                  {id}
                </th>
              )),
            )}
          </tr>
        </thead>
        <tbody>
          {periodic.map((tick, i) => (
            <tr key={i} className={i === index ? 'bp-current' : ''}>
              <th scope="row">
                <button
                  onClick={() => move(i)}
                  aria-current={index === i ? 'step' : undefined}
                  aria-label={`Review second ${i}`}
                >
                  {i}
                </button>
              </th>
              {[tick, notices[i]!].map((row, side) =>
                jobs.map((id) => {
                  const start = row.starts.includes(id)
                  const refused = row.refused.includes(id)
                  const busy = row.runs.some((run) => run.id === id && run.end > i)
                  const label =
                    i > index ? '' : start ? 'Start' : refused ? 'Refused' : busy ? 'Running' : ''
                  return (
                    <td key={side + id} aria-label={label || undefined}>
                      {label && (
                        <span aria-hidden="true" className={'bp-' + label}>
                          {start ? '●' : refused ? '×' : '│'}
                        </span>
                      )}
                    </td>
                  )
                }),
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="bp-key">
        <span className="bp-Start">● Start</span>
        <span className="bp-Refused">× Refusal</span>
        <span>│ Busy</span>
      </div>
      <div className="bp-note">
        1–4 are batches. A and B are pins. Select a second to inspect it.
      </div>
    </div>
  )
}

function Events({ tick, policy }: { tick: Tick; policy: Policy }) {
  const noticed = policy === 'Notices'
  return (
    <div className="bp-events">
      <div>
        <b>1 · Finish</b>
        <span>
          {tick.released.map((r) => r.id).join(', ') || 'None'} · {tick.actual} free
        </span>
      </div>
      {noticed && (
        <div>
          <b>2 · Notice</b>
          <span>
            {tick.ignored.length ? (
              <>
                <s>{tick.ignored.map((r) => r.id).join(', ')}</s> already counted
              </>
            ) : (
              tick.notices.map((r) => r.id).join(', ') || 'None'
            )}
            {' · '}
            {tick.beforeCheck} known
          </span>
        </div>
      )}
      {noticed && (
        <div>
          <b>3 · Check</b>
          <span>{tick.checking ? `${tick.available} free now` : 'Skipped'}</span>
        </div>
      )}
      <div>
        <b>{noticed ? 4 : 2} · Try</b>
        <span>{tick.attempts.join(', ') || 'No calls'}</span>
      </div>
      <div>
        <b>{noticed ? 5 : 3} · Reply</b>
        <span>
          {tick.starts.length ? `Start ${tick.starts.join(', ')}` : 'No starts'}
          {tick.refused.length ? ` · Refuse ${tick.refused.join(', ')}` : ''}
        </span>
      </div>
    </div>
  )
}

export default function VacancyNotices({ onOutcome }: { onOutcome: () => void }) {
  const [policy, setPolicy] = useState<Policy>('Periodic')
  const [delay, setDelay] = useState(0)
  const [check, setCheck] = useState<number | null>(null)
  const [index, setIndex] = useState(-1)
  const periodic = replay('Periodic', 0, null)
  const notices = replay('Notices', delay, check)
  const tick = (policy === 'Periodic' ? periodic : notices)[index]
  const atFour = notices[4]!
  function move(i: number) {
    setIndex(i)
    if (i === 10) onOutcome()
  }
  return (
    <div className="bp-lab">
      <div className="exercise-controls" role="group" aria-label="Send rule">
        {(['Periodic', 'Notices'] as const).map((rule) => (
          <button
            key={rule}
            aria-pressed={policy === rule}
            onClick={() => {
              setPolicy(rule)
              setIndex(-1)
            }}
          >
            {rule === 'Periodic' ? 'Try every second' : 'Wait for notices'}
          </button>
        ))}
      </div>
      {policy === 'Periodic' ? (
        <div className="bp-note">
          {delay === 0
            ? 'Compare with instant notices. Choose “Wait for notices” to delay them.'
            : `Compare with notices delayed by 1 s · ${check === null ? 'no check' : `one check at ${check} s`}.`}
        </div>
      ) : (
        <div className="bp-inspector">
          <label>
            Notice delay{' '}
            <select
              value={delay}
              onChange={(e) => {
                setDelay(Number(e.target.value))
                setCheck(null)
                setIndex(-1)
              }}
            >
              <option value="0">Instant</option>
              <option value="1">1 second</option>
            </select>
          </label>
          {delay === 1 && (
            <label>
              Check once{' '}
              <select
                value={check ?? ''}
                onChange={(e) => {
                  setCheck(e.target.value === '' ? null : Number(e.target.value))
                  setIndex(-1)
                }}
              >
                <option value="">Skip check</option>
                {Array.from({ length: 11 }, (_, i) => (
                  <option key={i} value={i}>
                    At {i} s
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      )}
      <div className="exercise-controls">
        <button className="button small" onClick={() => move(index + 1)} disabled={index === 10}>
          {index < 0 ? 'Start at 0 s' : index === 10 ? 'At 10 s' : `Step to ${index + 1} s`}
        </button>
        <button disabled={index < 0} onClick={() => move(index - 1)}>
          Back
        </button>
        <button onClick={() => move(index < 4 ? 4 : 10)} disabled={index === 10}>
          {index < 4 ? 'Jump to 4 s' : 'Run to 10 s'}
        </button>
        <button onClick={() => setIndex(-1)}>Reset</button>
      </div>
      <div className="exercise-stage bp-comparison">
        <RecordGrid
          periodic={periodic}
          notices={notices}
          index={index}
          policy={policy}
          move={move}
        />
        <div className="bp-detail" role="status">
          <div className="bp-row">
            <strong>{policy}</strong>
            <b>{Math.max(0, index)} s</b>
          </div>
          {tick ? (
            <Events tick={tick} policy={policy} />
          ) : (
            <div className="bp-note">
              Two places are free. Step through the calls in deadline order and watch for the first
              release at 4 s.
            </div>
          )}
          <RouteMap runs={tick?.runs ?? []} now={Math.max(0, index)} />
          <div className="bp-totals">
            <strong>{(tick?.runs.length ?? 0) + (tick?.refusals ?? 0)} calls</strong> ·{' '}
            {tick?.runs.length ?? 0} starts · {tick?.refusals ?? 0} refusals
            {policy === 'Notices' && (tick?.checks ? ' · 1 check' : ' · 0 checks')}
          </div>
        </div>
      </div>
      {index >= 4 && (
        <div className="exercise-result" role="status">
          <strong>At 4 s</strong> the service had {atFour.actual} free places.{' '}
          {atFour.beforeCheck
            ? 'Instant notices reported both openings.'
            : atFour.checking
              ? 'The planner still saw zero until the check found both openings.'
              : 'The planner waiting for notices still saw zero.'}
          {index >= 5 &&
            (atFour.starts.length
              ? ' Both rules delivered the route at 5 s.'
              : ' Only periodic attempts delivered the route. The notices arrived after the last start for both pins.')}
          {index === 10 && (
            <>
              {' '}
              The last batches finished at {Math.max(...notices[10]!.runs.map((r) => r.end))} s with
              notices and at 9 s with periodic calls.{' '}
              <strong>
                {notices[10]!.runs.length} submissions{notices[10]!.checks ? ' + 1 check' : ''}{' '}
                versus {periodic[10]!.runs.length + periodic[10]!.refusals} calls.
              </strong>
            </>
          )}
        </div>
      )}
    </div>
  )
}
