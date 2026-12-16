import { Sequence } from '../../../../shared/Sequence'
import './ferry.css'

const frames = [
  {
    label: 'F12',
    text: 'The dispatch list covers 52 people. Gull names 18 and Tern names 34. Each passenger is owed €40.',
  },
  {
    label: 'First send',
    text: 'Here Gull succeeds on the first attempt. The partner issues 18 vouchers. Its reply breaks off on the way back.',
  },
  {
    label: 'Same ID',
    text: 'Gull arrives again under the same account. The partner recognizes that batch. The same 18 vouchers cover both sends.',
  },
  {
    label: 'Queue empty',
    text: 'The ferry app sends Tern. No reply comes back. Sending the last batch tells the app nothing about its completion.',
  },
  {
    label: 'Partner report',
    text: 'Gull matches 18 names at €40 each. No completed Tern appears. Its 34 passengers still need checking.',
  },
]

function Ferry() {
  return (
    <g transform="translate(9 5)" strokeWidth="1.5" strokeLinecap="round">
      <path d="M22 18V7h8v11m14 -4V1l11 4-11 3" fill="#fdaf65" />
      <path d="M9 33V17h26v-5h22l7 21Z" fill="#fffdf7" />
      <path d="M15 24h7m6 0h7m6 0h7m-6 -7h13" stroke="#354092" strokeWidth="3" />
      <path d="M1 30h43l26 -5-10 15H11Z" fill="#594fc6" />
      <path d="M0 42q6 -5 12 0t12 0t12 0t12 0t12 0t12 0" fill="none" stroke="#287274" />
    </g>
  )
}

function Voucher({ tern = false }: { tern?: boolean }) {
  return (
    <g>
      <path
        d="M-50 -24h100v18a6 6 0 0 0 0 12v18h-100V6a6 6 0 0 0 0-12Z"
        fill={tern ? '#fbd78d' : '#c1e7d5'}
      />
      <path d="M13 -24v48" strokeDasharray="3 3" />
      <text x="-17" y="-3">
        {tern ? 'Tern' : 'Gull'}
      </text>
      <text x="-17" y="15" className="ferry-small">
        €40
      </text>
      <text x="30" y="6">
        {tern ? '34' : '18'}
      </text>
    </g>
  )
}

export default function Illustration() {
  return (
    <Sequence title="What the ferry app can confirm" frames={frames}>
      {(step) => (
        <svg
          className="ferry-manifest"
          viewBox="0 0 310 289"
          role="img"
          aria-label={frames[step]!.text}
        >
          <Ferry />
          <text x="192" y="25">
            Sailing F12 · 52 passengers
          </text>
          <text className="ferry-small" x="192" y="45">
            One €40 voucher each
          </text>
          <path d="M9 60h292" stroke="#a2a7c7" />
          <text x="62" y="83">
            Ferry app
          </text>
          <text x="247" y="83">
            Partner
          </text>
          <g transform="translate(62 118)">
            <Voucher />
          </g>
          <g transform="translate(62 206)">
            <Voucher tern />
          </g>
          <text className="ferry-small" x="62" y="163">
            {step === 0 ? 'Queued' : step === 1 ? 'Sent once' : 'Sent twice'}
          </text>
          <text className="ferry-small" x="62" y="251">
            {step < 3 ? 'Queued' : 'Sent once'}
          </text>
          <g transform="translate(247 118)">
            <rect
              x="-51"
              y="-24"
              width="102"
              height="48"
              rx="4"
              fill="#fffdf8"
              strokeDasharray="4 3"
            />
            {step > 0 && (
              <g className={step === 1 ? 'ferry-receive' : ''}>
                <Voucher />
                <text className="ferry-small" y="45">
                  18 issued
                </text>
              </g>
            )}
          </g>
          <rect
            x="196"
            y="182"
            width="102"
            height="48"
            rx="4"
            fill="#fffdf8"
            strokeDasharray="4 3"
          />
          <text x="247" y="212">
            {step === 4 ? 'null' : step === 3 ? '?' : '—'}
          </text>
          {step >= 3 && (
            <text x="247" y="251" className="ferry-small">
              {step === 4 ? 'No match' : 'Unknown'}
            </text>
          )}
          {step > 0 && (
            <g>
              <path d="M118 106h69m-6 -5 6 5-6 5" fill="none" />
              {step >= 2 && <path d="M118 118h69m-6 -5 6 5-6 5" fill="none" />}
              <path d="M187 134h-34" strokeDasharray="4 3" />
              <path d="m148 127 14 14m0 -14-14 14" stroke="#a73619" strokeWidth="3" />
            </g>
          )}
          {step >= 3 && <path d="M118 206h50" fill="none" strokeDasharray="4 3" />}
          {step === 1 && (
            <g transform="translate(187 134)">
              <g className="ferry-reply">
                <path d="M-10 -7h20V7h-20Zm0 0L0 1l10 -8" fill="#fff" />
              </g>
            </g>
          )}
          {step >= 1 && step <= 3 && (
            <g key={step} transform={`translate(62 ${step === 3 ? 206 : 118})`}>
              <g className={step === 3 ? 'ferry-unknown' : 'ferry-send'}>
                <Voucher tern={step === 3} />
              </g>
            </g>
          )}
          <text x="155" y="279">
            {
              [
                '2 batches waiting',
                '1 batch waiting',
                '1 batch waiting',
                '0 batches waiting',
                '18 confirmed · 34 unresolved',
              ][step]
            }
          </text>
        </svg>
      )}
    </Sequence>
  )
}
