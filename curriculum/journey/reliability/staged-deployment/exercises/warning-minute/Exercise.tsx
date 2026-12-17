import { Alert } from '#ui/Alert'
import { Button } from '#ui/Button'
import { useState } from 'react'
import { Dial } from '../../../release'
import './warnings.css'

const minutes = Array.from({ length: 10 }, (_, i) => i)
const welsh = [1, 4, 5, 8]

function trial(expand: number, allFail: boolean, targetWelsh = false) {
  const alarm = allFail ? 0 : welsh.find((m) => targetWelsh || m >= expand)!
  const stop = alarm + 2
  const rows = minutes.map((minute) => {
    const count = minute >= stop ? 0 : minute >= expand && expand <= alarm ? 10 : 1
    const affected = allFail
      ? count
      : (count === 10 || (count === 1 && targetWelsh)) && welsh.includes(minute)
        ? 1
        : 0
    return { minute, count, affected }
  })
  return { alarm, stop, rows, total: rows.reduce((sum, row) => sum + row.affected, 0) }
}

function Envelope({
  kind,
  welshRequest,
}: {
  kind: 'new' | 'old' | 'fault'
  welshRequest?: boolean
}) {
  return (
    <svg className="warning-letter" data-kind={kind} viewBox="0 0 26 22" aria-hidden="true">
      <rect x="1" y="2" width="24" height="18" rx="2" />
      {kind === 'fault' ? (
        <path d="M9 7l8 8m0-8-8 8" strokeWidth="2.6" />
      ) : (
        <path d="M2 4l10 8q1 1 2 0L24 4" />
      )}
      {welshRequest && <path d="M1 1h8v8H1Z" fill="#ffdb72" stroke="#674720" />}
    </svg>
  )
}

export default function Exercise() {
  const [expand, setExpand] = useState(3)
  const [allFail, setAllFail] = useState(false)
  const [targetWelsh, setTargetWelsh] = useState(false)
  const { alarm, stop, rows, total } = trial(expand, allFail, targetWelsh)
  const affected = rows.filter((row) => row.affected).map((row) => row.minute)
  return (
    <div className="rel-lab">
      <div role="group" aria-label="Fault in the new sender" className="exercise-controls">
        <Button variant="outline" aria-pressed={!allFail} onClick={() => setAllFail(false)}>
          Wrong language
        </Button>
        <Button variant="outline" aria-pressed={allFail} onClick={() => setAllFail(true)}>
          New sender always fails
        </Button>
      </div>
      <div>
        <div>One signup per minute before expansion</div>
        <div role="group" aria-label="Canary traffic" className="exercise-controls">
          <Button
            variant="outline"
            aria-pressed={!targetWelsh}
            onClick={() => setTargetWelsh(false)}
          >
            First signup
          </Button>
          <Button variant="outline" aria-pressed={targetWelsh} onClick={() => setTargetWelsh(true)}>
            Prefer Welsh
          </Button>
        </div>
      </div>
      <Dial
        label="Expand at"
        value={expand}
        max={8}
        format={(n) => 'minute ' + n}
        onChange={setExpand}
      />
      <div className="warning-sheet" aria-hidden="true">
        <div className="warning-legend">
          <span>
            <Envelope kind="old" />
            Old
          </span>
          <span>
            <Envelope kind="new" />
            New
          </span>
          <span>
            <Envelope kind="fault" />
            Affected
          </span>
          <span>
            <i />
            Welsh request
          </span>
        </div>
        <div className="warning-row">
          <span>Min</span>
          <span>10 signups in order</span>
        </div>
        {rows.map(({ minute, count, affected }) => (
          <div key={minute} className="warning-row" data-alarm={minute === alarm}>
            <span>{minute}</span>
            <div>
              {minutes.map((person) => {
                const cy = person === 9 && welsh.includes(minute)
                const selected =
                  count === 10 ||
                  (count === 1 && person === (targetWelsh && welsh.includes(minute) ? 9 : 0))
                const kind = !selected ? 'old' : affected && (allFail || cy) ? 'fault' : 'new'
                return <Envelope key={person + kind} kind={kind} welshRequest={cy} />
              })}
            </div>
            <strong>
              {minute === alarm
                ? 'Alarm'
                : minute === alarm + 1
                  ? 'Delay'
                  : minute === stop
                    ? 'All old'
                    : minute === expand && expand < alarm
                      ? 'All new'
                      : ''}
            </strong>
          </div>
        ))}
      </div>
      <Alert role="status">
        <strong>
          {total} affected · {trial(0, allFail).total} with an immediate switch
        </strong>
        <div>
          {allFail
            ? expand > 0
              ? 'The first failure freezes expansion. Only one person a minute uses the new sender.'
              : 'All ten signups fail in each of the first two minutes.'
            : 'Wrong language in ' +
              (affected.length === 1 ? 'minute ' : 'minutes ') +
              affected.join(' and ') +
              '.'}{' '}
          {!allFail &&
            expand > 1 &&
            (targetWelsh
              ? 'The canary tests Welsh in minute 1, freezing expansion. '
              : 'Only English reached the canary before expansion. ')}
          Alarm at the end of minute {alarm}. After one minute’s delay, all signups use the old
          sender from minute {stop}.
        </div>
      </Alert>
    </div>
  )
}
