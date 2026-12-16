import { Sequence } from '../../../shared/Sequence'
import './gateway.css'

const frames = [
  {
    label: 'Before the hold',
    text: 'The printer confirms 30 bundles for Pine. The print desk prepares Ash for 70.',
  },
  {
    label: 'First copy',
    text: 'Ash passes the gateway. The connection closes without a reply. We can’t tell if Ash printed.',
  },
  {
    label: 'Hold',
    text: 'You pause outgoing instructions at the gateway. The hold can’t recall Ash from the other side.',
  },
  {
    label: 'Retry',
    text: 'The gateway blocks a second copy with the same ID and quantity. The first 70 could still print.',
  },
]

function Press() {
  return (
    <div className="gs-press">
      <strong>Printer</strong>
      <svg viewBox="0 0 162 140">
        <ellipse cx="82" cy="128" rx="74" ry="7" stroke="none" fill="#d2cfea" />
        <path d="M27 67V19h105v48" fill="#9196ea" />
        <path d="M44 56 39 7h74l5 49" fill="#fffdf3" />
        <path d="M48 15h58m-57 6h56" strokeWidth="3" />
        <path d="M50 28h23v19H50z" fill="#efb855" />
        <path d="M79 29h27m-26 5h26m-26 5h17" strokeWidth="1.5" />
        <path d="M20 42h114l15 19v51H10V61Z" fill="#999cef" />
        <rect x="10" y="61" width="139" height="59" rx="5" fill="#6469d6" />
        <path d="M19 120v6h16v-6m91 0v6h15v-6" fill="#25254c" />
        <path d="M24 50h99" strokeWidth="5" />
        <rect x="21" y="71" width="97" height="39" rx="4" fill="#292948" />
        <rect x="26" y="75" width="86" height="10" rx="5" fill="#bcbffa" />
        <circle cx="133" cy="78" r="6" fill="#ffdb7c" />
        <path d="M128 94h10m-10 5h10m-10 5h10" />
        <path d="M33 87h73q0 26 15 41H37q-8-6-4-41Z" fill="#fffdf3" />
        <path d="M40 95h59m-59 6h59" strokeWidth="3" />
        <path d="M40 108h25m-24 5h23m-21 5h16" strokeWidth="1.5" />
        <path d="M71 107h30l4 14H73Z" fill="#bcbffa" />
      </svg>
      <div>
        <b>Pine · 30</b> Confirmed
      </div>
    </div>
  )
}

function Gateway({ held }: { held: boolean }) {
  return (
    <svg className="gs-gateway" viewBox="0 0 78 132" preserveAspectRatio="none">
      <path d="M7 126V16h64v110H61V24H17v102Z" fill="#b9bbff" />
      <path d="M2 122h20v7H2zm54 0h20v7H56z" fill="#696fc4" />
      {held && (
        <g className="gs-shutter">
          <path d="M13 18h52v101H13Z" fill="#ffda79" />
          {[29, 46, 63, 80, 97].map((y) => (
            <path key={y} d={`M13 ${y}h52`} stroke="#9e6124" strokeWidth="1.3" />
          ))}
          <path d="M13 111h52v9H13z" fill="#393658" />
          <circle cx="39" cy="66" r="20" fill="#a33a23" />
          <path d="M27 66h24" stroke="white" strokeWidth="6" />
        </g>
      )}
      <rect x="3" y="5" width="72" height="19" rx="3" fill="#666bca" />
      <path d="M12 14h25" stroke="#fffdf5" strokeWidth="3" />
      <circle cx="62" cy="14" r="4.5" fill={held ? '#ffda79' : '#9fe6d9'} />
    </svg>
  )
}

function Slip({ copy }: { copy: 'First' | 'Retry' }) {
  return (
    <div className="gs-slip" data-copy={copy}>
      <span>{copy}</span>
      <b>Ash</b>
      <strong>70</strong>
    </div>
  )
}

export default function Illustration() {
  return (
    <Sequence title="Which copy of Ash can the gateway stop?" frames={frames}>
      {(step) => (
        <div className="gateway-shift" aria-hidden="true">
          <div className="gs-route">
            <strong>Print desk</strong>
            <strong>Gateway</strong>
            <strong>Past gate</strong>
            <div className="gs-lane" data-step={step}>
              <Gateway held={step >= 2} />
              <Slip copy="First" />
              {step === 3 && <Slip copy="Retry" />}
            </div>
            <span>{['Ready', 'Sent', 'Sent', 'Blocked'][step]}</span>
            <span>{step < 2 ? 'Open' : 'On hold'}</span>
            <span className={step === 1 ? 'gs-arrival' : undefined}>
              {step === 0 ? '—' : 'No reply'}
            </span>
          </div>
          <Press />
        </div>
      )}
    </Sequence>
  )
}
