import { Clock3, Database, Server, Timer } from 'lucide-react'
import { Network } from './Network'
import { ContinueSample, Reset, Transport, usePlayback, type LabProps } from './Playback'
import { lessons, lessonTitle } from '../catalog'
import { defaults, readModel } from '../model'

const routes = [
  { label: 'Nearest replica', icon: Server },
  { label: 'Primary', icon: Database },
  { label: 'Wait for replica', icon: Clock3 },
  { label: 'Sleep 100 ms', icon: Timer },
]

export function Replication(props: LabProps) {
  const { sample } = props
  const initial = defaults['05.08']
  const p = usePlayback(props, '05.08')
  const [route, slow] = p.choice
  const { version, address, time, replay } = readModel(route, slow)
  const updated = version === 42
  const reading = route === 1 ? 'the primary' : 'the replica'
  const outcome = [
    'The replica still had 2 Pine St. Your save at 8 Maple St is on the primary.',
    'The longer trip reaches the writer. Each such read adds work there.',
    'Waiting for v42 protects your read. The delay grows with lag.',
    updated
      ? 'The pause happened to cover the lag. Try a slower replica.'
      : 'The pause ended before the replica caught up.',
  ][route]
  const steps = [
    '',
    [
      'Your browser asks the nearby replica for the address.',
      'Your browser sends the read to the primary.',
      'The session asks the replica for at least v42.',
      'The app waits 100 ms before asking the replica.',
    ][route],
    route === 2
      ? `At ${replay} ms the replica applies v42 and releases the read.`
      : `At ${route === 3 ? 100 : 0} ms, ${reading} reads v${version}.`,
  ]
  return (
    <div className={`lab replication ${sample ? 'sample' : ''}`}>
      <div className="lab-head">
        <span className="eyebrow">
          <span className="live-dot" />
          {sample ? 'Try a lesson' : 'Read routing'}
        </span>
        <span className="lab-divider" />
        <span className="mono">{sample ? lessonTitle('05.08') : 'Single writer'}</span>
        <Reset reset={() => p.select(initial)} disabled={!p.stage && !slow} />
      </div>
      {sample && <h2>{lessons['05.08'].question}</h2>}
      <div className="dotted">
        <Network stage={p.stage} choice={p.choice} />
      </div>
      <div className="lab-pad">
        {!sample && (
          <div className="inline-control">
            <span>Replica catches up after</span>
            <div className="segmented">
              {[80, 360].map((n, i) => (
                <button key={n} aria-pressed={slow === i} onClick={() => p.select([route, i])}>
                  {n} ms
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="control-label">Where should the next read go?</div>
        <div className="routes">
          {routes.slice(0, sample ? 3 : 4).map(({ icon: Icon, label }, i) => (
            <button
              key={label}
              aria-pressed={Boolean(p.stage) && i === route}
              onClick={() => p.play([i, slow])}
            >
              <Icon />
              {label}
            </button>
          ))}
        </div>
        <div ref={p.resultRef} role="status" className={`read-result ${p.stage ? 'visible' : ''}`}>
          {p.done ? (
            <div>
              <strong>
                {address} · v{version} in {time} ms
              </strong>
              <br />
              {outcome}
            </div>
          ) : p.playing ? (
            <>
              <span>{steps[p.stage]}</span>
              <Transport player={p} label="Read" />
            </>
          ) : !sample ? (
            <span>
              The primary saved <b>8 Maple St</b> (v42). The replica still shows <b>2 Pine St</b>{' '}
              (v41). Choose a route to refresh.
            </span>
          ) : null}
        </div>
        {sample && (
          <div className="sample-link">
            <ContinueSample />
            <time dateTime={`PT${lessons['05.08'].minutes}M`}>{lessons['05.08'].minutes} min</time>
          </div>
        )}
      </div>
    </div>
  )
}
