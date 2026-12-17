import { Alert } from '#ui/Alert'
import { Button } from '#ui/Button'
import { useState } from 'react'
import { BellRing, Wrench, Check, X } from 'lucide-react'
import '../../../response.css'
import './dispatch.css'

const shifts = [
  { name: 'A · Rush', losses: [0, 0, 0, 0, 0, 0], busy: true },
  { name: 'B · Brief', losses: [2, 0, 0, 0, 0, 0], busy: false },
  { name: 'C · Long', losses: [1, 1, 1, 1, 1, 1], busy: true },
  { name: 'D · Quiet', losses: [1, null, 1, null, 1, null], busy: false },
]
const triggers = ['First expiry', 'Two minutes in a row', 'All computers busy'] as const
type Trigger = (typeof triggers)[number]

function replay(trigger: Trigger, delay: number) {
  return shifts.map(({ name, losses, busy }) => {
    const alert =
      trigger === 'All computers busy'
        ? busy
          ? 0
          : -1
        : losses.findIndex((n, i) => n && (trigger === 'First expiry' || losses[i - 1]))
    const saved = losses.reduce<number>(
      (sum, n, i) => sum + (alert >= 0 && i > alert + delay ? (n ?? 0) : 0),
      0,
    )
    return { name, losses, alert, saved }
  })
}
export default function Exercise() {
  const [trigger, setTrigger] = useState<Trigger>('First expiry')
  const [delay, setDelay] = useState(1)
  const rows = replay(trigger, delay)
  const pages = rows.filter((row) => row.alert >= 0).length
  const saved = rows.reduce((sum, row) => sum + row.saved, 0)
  return (
    <div className="rr-lab">
      <div role="group" aria-label="Page on" className="exercise-controls">
        {triggers.map((rule) => (
          <Button
            variant="outline"
            key={rule}
            aria-pressed={trigger === rule}
            onClick={() => setTrigger(rule)}
          >
            {rule}
          </Button>
        ))}
      </div>
      <label className="rr-delay">
        Switch time · {delay} min
        <input
          type="range"
          min="1"
          max="4"
          value={delay}
          onChange={(e) => setDelay(+e.target.value)}
        />
      </label>
      <div className="rr-dispatch">
        <div aria-hidden="true">
          <span>Minute</span>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <span key={n}>{n}</span>
          ))}
        </div>
        {rows.map(({ name, losses, alert }) => (
          <div key={name}>
            <strong>{name}</strong>
            {losses.map((n, i) => {
              const paged = i === alert
              const switching = alert >= 0 && i > alert && i <= alert + delay
              const spared = n && alert >= 0 && i > alert + delay
              const outcome =
                n === null ? 'No offers' : n === 0 ? 'On time' : spared ? 'Saved' : 'Expired'
              return (
                <span
                  key={i}
                  role="img"
                  aria-label={`Minute ${i + 1}, ${outcome}${n ? ' ' + n : ''}${paged ? ', page' : switching ? ', switching' : ''}`}
                  data-outcome={outcome}
                >
                  <span className="rr-change" key={outcome} aria-hidden="true">
                    {n === null ? (
                      '–'
                    ) : n === 0 ? (
                      '·'
                    ) : spared ? (
                      <Check />
                    ) : (
                      <>
                        <X />
                        {n === 2 ? '2' : ''}
                      </>
                    )}
                  </span>
                  {paged ? (
                    <BellRing aria-hidden="true" />
                  ) : switching ? (
                    <Wrench aria-hidden="true" />
                  ) : null}
                </span>
              )
            })}
          </div>
        ))}
      </div>
      <div className="rr-symbols" aria-hidden="true">
        <span>
          <BellRing /> Page
        </span>
        <span>
          <Wrench /> Switching
        </span>
        <span>
          <X /> Expired
        </span>
        <span>
          <Check /> Saved
        </span>
        <span>· On time anyway</span>
        <span>– No offers</span>
      </div>
      <Alert className="rr-consequence" role="status">
        <strong>
          {pages} {pages === 1 ? 'page' : 'pages'} · {saved} {saved === 1 ? 'offer' : 'offers'}{' '}
          saved
        </strong>
        {trigger === 'First expiry'
          ? 'Both losses on B happen before the page. '
          : trigger === 'All computers busy'
            ? 'A wakes someone for a healthy rush. D never fills the machines. '
            : 'Every quiet minute on D resets the rule, even though no driver gets an offer then. '}
        {rows[2]!.saved} saved on C and {rows[3]!.saved} on D.
      </Alert>
    </div>
  )
}
