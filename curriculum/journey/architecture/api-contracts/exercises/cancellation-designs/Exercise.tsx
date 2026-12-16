import { useState } from 'react'
import { CalendarDays, FolderOpen, PanelsTopLeft, Unplug } from 'lucide-react'
import { investigate, type Design, type Tap, type Link } from './model'
import './designs.css'

function Route({
  design,
  tap,
  arrival,
  lostReply,
}: {
  design: Design
  tap: Tap
  arrival?: string
  lostReply: boolean
}) {
  const support = design === 'support'
  const viaSupport = 'M10 60 C24 60 24 30 40 30 H60 C76 30 76 60 90 60'
  const direct = 'M10 60 H90'
  return (
    <div className="cd-route" data-design={design}>
      <div className="cd-rail" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d={viaSupport} />
          <path d={direct} />
          <path
            className="cd-delivery"
            d={support ? viaSupport : arrival ? direct : 'M10 60 H50'}
          />
        </svg>
        <span className="cd-packet" data-stop={support ? 'support' : arrival ? 'billing' : 'break'}>
          July
        </span>
        {lostReply && (
          <span className="cd-packet" data-stop="reply">
            Reply
          </span>
        )}
      </div>
      <span className="cd-source">
        <PanelsTopLeft />
        Web app<time>{tap}</time>
      </span>
      <span className="cd-support">
        <FolderOpen />
        Support
      </span>
      <span className="cd-billing">
        <CalendarDays />
        Billing<time>{arrival ?? 'No request'}</time>
      </span>
      {(!arrival || lostReply) && (
        <span className="cd-break" data-reply={lostReply}>
          <Unplug />
          {lostReply ? 'Reply lost' : 'Timed out'}
        </span>
      )}
    </div>
  )
}

export default function Exercise() {
  const [design, setDesign] = useState<Design>('support')
  const [tap, setTap] = useState<Tap>('11:59')
  const [link, setLink] = useState<Link>('reachable')
  const [checked, setChecked] = useState(false)
  const result = investigate(design, tap, link)

  function chooseDesign(next: Design) {
    if (next === 'support' && link === 'lost-reply') setLink('reachable')
    setDesign(next)
  }

  function options<T extends string>(
    label: string,
    value: T,
    select: (next: T) => void,
    choices: [T, string][],
  ) {
    return (
      <div role="group" aria-label={label} className="exercise-controls">
        <span>{label}</span>
        {choices.map(([next, name]) => (
          <button
            key={next}
            aria-pressed={value === next}
            onClick={() => {
              if (next === value) return
              select(next)
              setChecked(false)
            }}
          >
            {name}
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className="cd-lab">
      {options('API design', design, chooseDesign, [
        ['support', 'Via support'],
        ['direct', 'Direct to billing'],
      ])}
      {options('Tap time', tap, setTap, [
        ['11:59', '11:59'],
        ['12:02', '12:02'],
      ])}
      <label className="cd-link">
        Billing link
        <select
          value={link}
          onChange={(event) => {
            setLink(event.target.value as Link)
            setChecked(false)
          }}
        >
          <option value="reachable">Reachable</option>
          <option value="unavailable">Unavailable at tap</option>
          {design === 'direct' && <option value="lost-reply">Only the reply is lost</option>}
        </select>
      </label>
      <div className="cd-record" role="status" aria-atomic="true">
        <code className="cd-call">
          {design === 'support' ? 'openCase' : 'cancelRenewal'}(julyRenewalId)
        </code>
        <Route
          key={[design, tap, link].join('-')}
          design={design}
          tap={tap}
          arrival={result.reachedBillingAt}
          lostReply={link === 'lost-reply'}
        />
        <div className="cd-outcome">
          <div>
            App message at {tap}
            <strong>{result.reply}</strong>
          </div>
          <div>
            July statement<strong>{result.statement}</strong>
          </div>
        </div>
        <div className="cd-reason">{result.reason}</div>
        {checked && result.checkAt && (
          <div className="cd-lookup">
            <strong>
              {result.checkAt} · {result.confirmation}
            </strong>
            The app checks the same July ID with billing. August stays scheduled.
          </div>
        )}
      </div>
      {result.checkAt && (
        <button className="button small" onClick={() => setChecked(!checked)}>
          {checked ? 'Back to timeout' : 'Check July at ' + result.checkAt}
        </button>
      )}
    </div>
  )
}
