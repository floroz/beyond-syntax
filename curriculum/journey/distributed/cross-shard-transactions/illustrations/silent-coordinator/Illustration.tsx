import { Sequence } from '../../../../shared/Sequence'
import './silent.css'

const frames = [
  {
    label: 'Prepare',
    text: 'Dock holds its stage in both runs. On the left Cedar also holds the actor. On the right Cedar never prepares.',
  },
  {
    label: 'Decide',
    text: 'The coordinator receives both yes votes on the left and saves Commit. On the right it times out waiting for Cedar and saves Abort.',
  },
  {
    label: 'Ten minutes later',
    text: 'Cedar learns the decision in each run. Dock has heard nothing. Its stage is still on hold in both runs.',
  },
  {
    label: 'Recover',
    text: 'Dock recovers the saved decision. It books the stage on the left and releases it on the right. The wait alone told it neither answer.',
  },
]

function CallSheet({ stage, commit, step }: { stage: boolean; commit: boolean; step: number }) {
  const knows = step >= (stage ? 3 : 2)
  const prepared = stage || commit
  return (
    <g transform={`translate(4,${stage ? 31 : 228})`}>
      <path d="M3 4h134v66H3Z" fill="#c8c9ea" stroke="none" />
      <rect width="134" height="66" rx="3" fill="#fffdf8" />
      {stage ? (
        <>
          <path d="M0 0h134v10H0z" fill="#33365c" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} d={`M${i * 22 + 3} 9l8-8h8l-8 8Z`} fill="#fffdf8" stroke="none" />
          ))}
        </>
      ) : (
        <>
          <path d="M0 10h134" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <path key={i} d={`M${i * 19 + 10} -3v9`} strokeWidth="2.5" />
          ))}
        </>
      )}
      <text x="67" y="30">
        {stage ? 'Dock stage' : 'Actor 7 · Cedar'}
      </text>
      <rect
        x="7"
        y="36"
        width="120"
        height="24"
        rx="3"
        fill={prepared ? '#ffe4a6' : '#edecfa'}
        stroke="none"
      />
      <text x="67" y="53">
        {prepared ? 'On hold' : 'Free'}
      </text>
      {knows && (
        <g className="shoot-record">
          <rect
            x="7"
            y="36"
            width="120"
            height="24"
            rx="3"
            fill={commit ? '#373b93' : '#edecfa'}
            stroke="none"
          />
          <text x="67" y="53" style={{ fill: commit ? '#fff' : '#31345e' }}>
            {commit ? 'Booked' : 'Free'}
          </text>
        </g>
      )}
    </g>
  )
}

function Message({ up, label }: { up: boolean; label: string }) {
  return (
    <g className={up ? 'shoot-up' : 'shoot-down'}>
      <rect x="34" y="148" width="74" height="24" rx="12" fill="#ffe4a6" />
      <text x="71" y="165">
        {label}
      </text>
    </g>
  )
}

function Run({ commit, step }: { commit: boolean; step: number }) {
  const decision = commit ? 'Commit' : 'Abort'
  return (
    <g transform={`translate(${commit ? 8 : 168},0)`}>
      <text x="71" y="20">
        {commit ? 'Two yes votes' : 'Dock alone'}
      </text>
      <path d="M71 100v31m0 61v32" stroke="#525899" strokeWidth="2" strokeDasharray="4 4" />
      <CallSheet stage commit={commit} step={step} />
      <CallSheet stage={false} commit={commit} step={step} />
      <g transform="translate(7 132)">
        <path d="M4 4h128v59H4Z" fill="#b9bbda" stroke="none" />
        <rect width="128" height="59" rx="5" fill="#373958" />
        <text x="64" y="21" style={{ fill: '#fff' }}>
          Coordinator
        </text>
        <text
          x="64"
          y="46"
          className="shoot-decision"
          key={Number(step > 0)}
          style={{ animationName: step ? 'shoot-reveal' : 'none' }}
        >
          {step ? decision : 'Waiting'}
        </text>
      </g>
      {step === 1 && (
        <g className="shoot-votes">
          <Message key="dock-yes" label="Yes" up={false} />
          {commit && <Message key="cedar-yes" label="Yes" up />}
        </g>
      )}
      {step === 2 && (
        <>
          <Message key="to-cedar" label={decision} up={false} />
          <path d="M61 105l20 20m0-20-20 20" stroke="#a53b1c" strokeWidth="3" />
        </>
      )}
      {step === 3 && <Message key="to-dock" label={decision} up />}
    </g>
  )
}

export default function Illustration() {
  return (
    <Sequence title="What can Dock learn from silence?" frames={frames}>
      {(step) => (
        <svg
          className="silent-shoot"
          viewBox="0 0 318 309"
          role="img"
          aria-label={`Two possible decisions for Friday’s shoot. ${frames[step]!.text}`}
        >
          <path d="M159 4v295" stroke="#aaafd4" strokeDasharray="3 5" />
          <Run commit step={step} />
          <Run commit={false} step={step} />
        </svg>
      )}
    </Sequence>
  )
}
