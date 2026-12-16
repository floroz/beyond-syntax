import { Sequence } from '../../../Sequence'
import './invoices.css'

const frames = [
  {
    label: 'First save',
    text: 'Each solid outline holds one process. Both setups have saved invoice 1 and its PDF request.',
  },
  {
    label: 'Load logo',
    text: 'Each renderer loads the logo from invoice 1. The PDF request stays in the database.',
  },
  {
    label: 'Crash',
    text: 'The renderer takes its whole process down. Only the web server in its own process survives.',
  },
  {
    label: 'Second save',
    text: 'Only the surviving web server saves invoice 2. Its database now has two PDFs waiting.',
  },
]

function Logo() {
  return (
    <g fill="#ffcd56" strokeWidth="1.25">
      <path d="M0-10 3-5 9-5 6 0 9 5 3 5 0 10-3 5-9 5-6 0-9-5-3-5Z" />
      <circle r="2" fill="#fffefa" />
    </g>
  )
}

function Process({ x, width, exited }: { x: number; width: number; exited: boolean }) {
  return (
    <rect
      x={x}
      y="5"
      width={width}
      height="97"
      rx="12"
      fill={exited ? '#fff1e9' : '#e1e3ff'}
      stroke={exited ? '#af5439' : '#4249c8'}
      strokeDasharray={exited ? '5 5' : undefined}
      strokeWidth="2"
    />
  )
}

function Server() {
  return (
    <>
      <rect x="38" y="21" width="72" height="46" rx="6" fill="#8086ec" />
      <rect x="34" y="17" width="72" height="46" rx="6" fill="#fffefa" />
      <path d="M35 30h70" />
      {[42, 48, 54].map((x) => (
        <circle key={x} cx={x} cy="24" r="1.5" stroke="none" fill="#575dc7" />
      ))}
      <path d="M43 40h50m-50 7h30" stroke="#8285af" strokeWidth="3" />
      <rect x="80" y="46" width="17" height="10" rx="2" fill="#555de2" />
      <path d="m88 51 3 14 4-5 6-1Z" fill="#ffcf60" />
    </>
  )
}

function Renderer() {
  return (
    <>
      <path d="M183 37V14h43l8 8v15" fill="#fffefa" />
      <path d="M226 14v9h8m-43 0h24m-24 5h16" />
      <rect x="172" y="32" width="72" height="29" rx="5" fill="#747bec" />
      <circle cx="235" cy="40" r="3" fill="#ffcd56" />
      <path d="M181 50h54" strokeWidth="5" />
      <path d="M186 50h44l3 19h-50Z" fill="#fffefa" />
      <path d="M192 57h22m-23 6h33" stroke="#8285af" />
    </>
  )
}

function Role({
  renderer,
  exited,
  saving,
}: {
  renderer: boolean
  exited: boolean
  saving?: boolean
}) {
  const x = renderer ? 208 : 72
  const label = renderer ? 'Renderer' : 'Web server'
  return (
    <>
      <path
        d={exited ? `M${x} 114v12` : `M${x} 103v23`}
        stroke={exited ? '#a8a9c5' : '#484eba'}
        strokeWidth="2"
      />
      <g className={exited ? 'inv-gone' : undefined}>{renderer ? <Renderer /> : <Server />}</g>
      {exited && (
        <g transform={`translate(${x} 42)`}>
          <path
            className="inv-cross"
            d="M-14-14 14 14m-28 0 28-28"
            stroke="#aa3b19"
            strokeWidth="5"
          />
        </g>
      )}
      <text x={x} y="90" fill={exited ? '#8d341a' : '#272953'}>
        {saving ? (exited ? 'Save failed' : 'Saved #2') : exited ? label + ' off' : label}
      </text>
    </>
  )
}

function Ledger({ saved }: { saved: boolean }) {
  return (
    <>
      <rect x="11" y="130" width="262" height="50" rx="7" fill="#b4b8f5" />
      <rect x="7" y="126" width="262" height="50" rx="7" fill="#fffefa" />
      <path d="M142 126v50" stroke="#9d9fbd" />
      <path d="M7 151h262" stroke="#bdbed2" strokeDasharray="3 4" />
      <text x="138" y="119">
        Database
      </text>
      {[1, 2].map((number) =>
        number === 1 || saved ? (
          <g key={number} className={number === 2 ? 'inv-arrived' : undefined}>
            <text x="65" y={118 + 25 * number}>
              Invoice {number}
            </text>
            <text x="206" y={118 + 25 * number} fill="#393db0">
              PDF waiting
            </text>
          </g>
        ) : null,
      )}
      <g transform="translate(121 138)">
        <Logo />
      </g>
    </>
  )
}

function Setup({ split, step }: { split: boolean; step: number }) {
  const crashed = step >= 2
  const saving = step === 3
  return (
    <div>
      <strong>{split ? 'Two processes' : 'One process'}</strong>
      <svg viewBox="0 0 280 185" aria-hidden="true">
        <Process x={7} width={split ? 130 : 266} exited={crashed && !split} />
        {split && <Process x={143} width={130} exited={crashed} />}
        <Role renderer={false} exited={crashed && !split} saving={saving} />
        <Role renderer exited={crashed} />
        <Ledger saved={split && saving} />
        {step === 1 && (
          <g className="inv-load">
            <Logo />
          </g>
        )}
        {saving && (
          <g className={split ? 'inv-post' : 'inv-refused'}>
            <path d="M-17-16H10l7 7v25h-34Z" fill="#ffdd86" />
            <path d="M10-16v7h7" />
            <text y="7">#2</text>
          </g>
        )}
      </svg>
    </div>
  )
}

export default function Illustration() {
  return (
    <Sequence title="Which web server survives?" frames={frames}>
      {(step) => (
        <div className="inv-pair">
          <Setup split={false} step={step} />
          <Setup split step={step} />
        </div>
      )}
    </Sequence>
  )
}
