import { Alert } from '#ui/Alert'
import { Button } from '#ui/Button'
import { useState } from 'react'
import { ArrowLeft, RotateCcw } from 'lucide-react'
import './handover.css'

const actions = {
  announce: 'Announce',
  install: 'Install 18',
  old: 'Deliver 16',
  fresh: 'Deliver 18',
}
type Action = keyof typeof actions

function run(order: Action[]) {
  let installed = 16
  let platform = 0
  let announced = false
  let breach = false
  let announcedEarly = false
  const events = order.map((action) => {
    if (action === 'announce') {
      announced = true
      announcedEarly = installed === 16
      return `Announced with ${installed} installed.`
    }
    if (action === 'install') {
      installed = 18
      return `18 installed. ${platform ? 'Platform ' + platform + ' stays.' : 'Bath stays blank.'}`
    }
    const grant = action === 'old' ? 16 : 18
    if (grant !== installed) return `${grant} ≠ ${installed}. No rows changed.`
    platform = grant === 16 ? 2 : 4
    if (grant === 16 && announced) breach = true
    return `${grant} = ${installed}. Platform ${platform} posted.`
  })
  return { installed, platform, announced, announcedEarly, breach, events }
}

export default function Exercise() {
  const [order, setOrder] = useState<Action[]>(['announce', 'old'])
  const { installed, platform, announced, announcedEarly, breach, events } = run(order)
  function verdict() {
    if (breach) return 'Handover broken. The old writer posted 2 after the announcement.'
    if (installed === 16) {
      return announced
        ? 'The announcement leaves 16 in control. The board still accepts updates from 16.'
        : 'The handover is open. Grant 16 can still write.'
    }
    if (platform === 2) {
      return order.includes('fresh')
        ? '16 is fenced out. Platform 2 stays visible because 18’s only update arrived too early.'
        : '16 is fenced out. Its earlier platform 2 stays visible until 18 corrects it.'
    }
    if (announcedEarly)
      return '16 is fenced out now. Between announcement and installation it could still post 2.'
    return announced
      ? 'The board excludes 16. The old writer made no change after the announcement.'
      : 'The board has confirmed installation. You can now announce the handover.'
  }
  return (
    <div className="bath-lab">
      <div>
        18 has won. Start again to reorder events on a blank board with 16 installed. Installation
        includes its receipt.
      </div>
      <div className="exercise-controls bath-actions">
        {(Object.keys(actions) as Action[]).map((action) => (
          <Button
            variant="outline"
            key={action}
            focusableWhenDisabled
            disabled={order.includes(action)}
            onClick={() => {
              if (!order.includes(action)) setOrder([...order, action])
            }}
          >
            {actions[action]}
          </Button>
        ))}
        <Button
          variant="outline"
          focusableWhenDisabled
          disabled={order.length === 0}
          onClick={() => setOrder(order.slice(0, -1))}
        >
          <ArrowLeft /> Undo
        </Button>
        <Button
          variant="outline"
          focusableWhenDisabled
          disabled={order.length === 0}
          onClick={() => setOrder([])}
        >
          <RotateCcw /> Start again
        </Button>
      </div>
      <div className="bath-log" role="status" aria-atomic="true">
        <div className="bath-row">
          <div className="bath-sign">
            <span>17:26 Bath</span>
            <strong key={platform}>{platform ? `Plat. ${platform}` : 'Blank'}</strong>
          </div>
          <div className="bath-installed">
            <span>
              Installed <strong>{installed}</strong>
            </span>
            <span>{announced ? 'Announced' : 'Handover open'}</span>
          </div>
        </div>
        <Alert>{verdict()}</Alert>
        <div className="bath-history">
          {events.map((event, i) => (
            <div key={order[i]}>
              <span>{i + 1}</span> {event}
            </div>
          ))}
          {!events.length && 'Choose an event to run first.'}
        </div>
      </div>
      <div>16 requests platform 2. 18 requests platform 4. Each message can arrive only once.</div>
    </div>
  )
}
