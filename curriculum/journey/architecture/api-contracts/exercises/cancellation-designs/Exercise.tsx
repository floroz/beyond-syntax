import { useState } from 'react'
import { CalendarDays, FolderOpen, PanelsTopLeft, Unplug } from 'lucide-react'
import { investigate, type Design, type Tap, type Link } from './model'
import './designs.css'

function Route({ design, tap, arrival }: { design: Design; tap: Tap; arrival?: string }) {
  const support = design === 'support'
  const viaSupport = 'M10 60 C24 60 24 30 40 30 H60 C76 30 76 60 90 60'
  const direct = 'M10 60 H90'
  return (
    <div className="cd-route" data-design={design}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d={viaSupport} />
        <path d={direct} />
        <path
          key={[design, tap, arrival].join('-')}
          className="cd-delivery"
          d={support ? viaSupport : arrival ? direct : 'M10 60 H50'}
        />
      </svg>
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
      {!arrival && (
        <span className="cd-break">
          <Unplug />
          Timed out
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
      {options('API design', design, setDesign, [
        ['support', 'Via support'],
        ['direct', 'Direct to billing'],
      ])}
      {options('Tap time', tap, setTap, [
        ['11:59', '11:59'],
        ['12:02', '12:02'],
      ])}
      {options('Billing at tap', link, setLink, [
        ['reachable', 'Reachable'],
        ['unavailable', 'Unavailable'],
      ])}
      <div className="cd-record" role="status" aria-atomic="true">
        <Route design={design} tap={tap} arrival={result.reachedBillingAt} />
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
            <strong>{result.checkAt} · July already charged</strong>
            Billing is reachable again. The app can now confirm the charge.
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
