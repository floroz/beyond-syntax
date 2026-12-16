import { useState } from 'react'
import { Server, Database } from 'lucide-react'
import { budget } from './model'
import '../scaling.css'
import './pools.css'

const colors = ['#393edd', '#187565', '#925227', '#6e499d', '#346782']
const format = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 2 })

function Sockets({
  cap,
  count,
  start = 0,
  claimed,
}: {
  cap: number
  count: number
  start?: number
  claimed: number
}) {
  return (
    <div className="sl-sockets" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const owner = Math.floor((i + start) / cap)
        const occupied = i + start < claimed
        return (
          <span key={i} style={{ color: occupied ? colors[owner] : '#ccced8' }}>
            {occupied ? owner + 1 : ''}
          </span>
        )
      })}
    </div>
  )
}

export default function Exercise({ onOutcome }: { onOutcome: () => void }) {
  const [cap, setCap] = useState(8)
  const [rollout, setRollout] = useState(false)
  const [hold, setHold] = useState(50)
  const [tested, setTested] = useState(false)
  const run = budget(cap, rollout, hold)
  const poolCount = rollout ? 5 : 4
  return (
    <div className="scaling-lab">
      <label className="sl-group">
        <span className="sl-tail">
          <strong>Cap per machine</strong>
          <b>{cap} of 8 connections</b>
        </span>
        <input
          type="range"
          min="1"
          max="8"
          value={cap}
          onChange={(event) => setCap(Number(event.target.value))}
        />
      </label>
      <div className="exercise-stage sl-group">
        <div className="sl-machines" aria-label={poolCount + ' pools of ' + cap}>
          {colors.slice(0, poolCount).map((color, index) => (
            <div key={index} style={{ color }} className="sl-machine sl-pop">
              <div>
                <Server aria-hidden="true" /> {index + 1}
              </div>
              <div>
                {Array.from({ length: 8 }, (_, i) => (
                  <i key={i} style={{ background: i < cap ? color : 'transparent' }} />
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="sl-light sl-group">
          <div className="sl-tail">
            <strong>
              <Database aria-hidden="true" /> Writer
            </strong>
            <span>{run.claims} claims · 24 places</span>
          </div>
          <Sockets cap={cap} count={24} claimed={run.claims} />
          {run.claims < 24 && <span className="sl-note">{24 - run.claims} places unclaimed</span>}
          {run.excess > 0 && (
            <div className="sl-overflow sl-group">
              <strong>Possible contention · {run.excess} over</strong>
              <Sockets cap={cap} start={24} count={run.excess} claimed={run.claims} />
            </div>
          )}
        </div>
        <div className="sl-note">
          Numbers identify pools.{' '}
          {run.excess
            ? 'The order shown is one possibility. Any pool could face contention.'
            : 'Every pool can reach its cap at the same time.'}
        </div>
      </div>
      <div className="exercise-controls">
        <button aria-pressed={rollout} onClick={() => setRollout(!rollout)}>
          {rollout ? 'Remove fifth machine' : 'Add fifth machine'}
        </button>
        <span role="status">
          {poolCount} × {cap} = {run.claims}.{' '}
          {rollout
            ? 'Actual rollout demand is unknown.'
            : run.excess
              ? 'The pools can overbook the writer.'
              : 'All claims fit.'}
        </span>
      </div>
      <div className="sl-post sl-group">
        <strong>Time per reading on the four steady machines</strong>
        <div className="exercise-controls" role="group" aria-label="Connection hold">
          {[50, 200, 300].map((ms) => (
            <button key={ms} aria-pressed={ms === hold} onClick={() => setHold(ms)}>
              {ms} ms
            </button>
          ))}
        </div>
        <div className="exercise-controls">
          <button
            className="button small"
            onClick={() => {
              setTested(true)
              onOutcome()
            }}
          >
            Test 100 readings/s
          </button>
          <button
            onClick={() => {
              setTested(false)
              setCap(8)
              setHold(50)
              setRollout(false)
            }}
          >
            Reset
          </button>
        </div>
      </div>
      {tested && (
        <div className="sl-group" role="status">
          <div className="sl-caption">Connection time per machine each second</div>
          {[
            { label: 'Needed for 25/s', value: run.needed },
            { label: 'Pool allowance', value: run.available },
          ].map(({ label, value }) => (
            <div className="sl-group" key={label}>
              <div className="sl-tail">
                <span>{label}</span>
                <b>{format(value)} ms</b>
              </div>
              <span className="sl-track" aria-hidden="true">
                <i
                  style={{
                    width: value / 80 + '%',
                    background: label.startsWith('Needed') ? 'var(--primary)' : 'var(--safe)',
                  }}
                />
              </span>
            </div>
          ))}
          <span className="sl-note">
            Holds can cross a second boundary. At {hold} ms each, 25 readings need an average of{' '}
            {format(run.needed / 1000)} connections per machine.
          </span>
          <div className="exercise-result">
            <strong>Fixed pools · {format(run.fixed)}/s maximum</strong>
            <br />
            Perfect sharing · {format(run.shared)}/s maximum
            <br />
            {run.shared < 100
              ? 'Even all 24 places together fall short. Sharing alone cannot fix a hold this long.'
              : run.fixed < 100
                ? 'The cap leaves places idle. Sharing all 24 would cover 100/s.'
                : run.fixed === 120
                  ? 'Checks and writes now set the 120/s limit.'
                  : 'The pools cover demand, with no spare capacity.'}
            {run.excess > 0 && ' These rates assume even use within the 24 places.'}
          </div>
        </div>
      )}
    </div>
  )
}
