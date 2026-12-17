import { Button } from '#ui/Button'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowRight, Clock3, Database, Server } from 'lucide-react'
import { Network } from './Network'
import { ContinueSample, Reset, Transport, usePlayback, type LabProps } from './Playback'
import { lessons, lessonTitle } from '../catalog'
import { defaults, readModel } from '../model'

const routes = [
  { label: 'Ask the replica now', icon: Server },
  { label: 'Ask the primary', icon: Database },
  { label: 'Wait for the replica', icon: Clock3 },
]

// Keep the hypothetical lag separate from the run carried into the full lesson.
function CompareReads({ initialLag }: { initialLag: number }) {
  const [lag, setLag] = useState(initialLag)
  const primary = readModel(1, lag)
  const wait = readModel(2, lag)
  const difference = primary.time - wait.time
  const maxTime = Math.max(primary.time, readModel(2, 1).time)
  const otherLag = 1 - lag
  return (
    <div className="refresh-comparison" role="group" aria-label="Compare ways to see your save">
      <div role="status" aria-atomic="true">
        <h3>
          {lag === initialLag
            ? `Two ways to show 8 Maple St at ${wait.replay} ms of lag`
            : `What changes if the lag grows to ${wait.replay} ms?`}
        </h3>
        <div className="refresh-times">
          {[
            { label: 'Primary', time: primary.time },
            { label: 'Wait for replica', time: wait.time },
          ].map(({ label, time }) => (
            <div className="refresh-row" key={label}>
              <span>{label}</span>
              <span className="refresh-track" aria-hidden="true">
                <span style={{ width: (time / maxTime) * 100 + '%' }} />
              </span>
              <strong>{time} ms</strong>
            </div>
          ))}
        </div>
        <p>
          {difference > 0 ? (
            <>
              <strong>Waiting saves {difference} ms.</strong> The {wait.replay} ms wait plus a{' '}
              {wait.time - wait.replay} ms local read beats the {primary.time} ms trip to the
              primary.
            </>
          ) : (
            <>
              <strong>The primary is {-difference} ms faster.</strong> The replica needs{' '}
              {wait.replay} ms to catch up before the {wait.time - wait.replay} ms read can start.
              With this much lag, go straight to the primary.
            </>
          )}
        </p>
      </div>
      <Button variant="text" onClick={() => setLag(otherLag)}>
        {lag ? 'Compare again at' : 'What if the replica took'} {readModel(2, otherLag).replay} ms
        {lag ? '' : '?'} <ArrowRight />
      </Button>
    </div>
  )
}

export function Replication(props: LabProps & { title?: string; children?: ReactNode }) {
  const p = usePlayback(props, '05.08')
  const [route, slow] = p.choice
  const { version, address, time, replay, dispatch } = readModel(route, slow)
  const updated = version === 42
  const outcome = [
    `Your save worked. The replica replied in ${time} ms, before it could apply the change at ${replay} ms. The fastest reply showed an outdated address.`,
    'The primary accepted your save, so it already had v42. Going back to it costs a longer round trip and adds work to the database handling writes.',
    'The app told the replica to wait for v42 or newer. This keeps the read off the primary, but every extra millisecond of lag adds to your wait.',
  ][route]
  const diagram = useRef<HTMLDivElement>(null)
  const explanation = useRef<HTMLDivElement>(null)
  const wasPlaying = useRef(false)
  useEffect(() => {
    const result = p.resultRef.current?.getBoundingClientRect()
    const behavior = p.reduced ? 'instant' : 'smooth'
    // On replay, bring the animation back if it fits above the playback controls.
    if (p.stage === 1 && result && diagram.current) {
      const top = diagram.current.getBoundingClientRect().top
      if (top < 0 && result.bottom - top <= innerHeight - 24)
        window.scrollBy({ top: top - 12, behavior })
    }
    // Follow a just-finished run only while the reader is still looking at it.
    if (p.done && wasPlaying.current && result && result.top < innerHeight && result.bottom > 0) {
      const bottom = explanation.current?.getBoundingClientRect().bottom ?? 0
      const shift = Math.min(bottom + 20 - innerHeight, result.top - 100)
      if (shift > 0) window.scrollBy({ top: shift, behavior })
    }
    wasPlaying.current = p.playing
  }, [p.stage, p.done, p.playing, p.resultRef, p.reduced])

  const steps = [
    '',
    [
      'The app asks the nearby replica for your address immediately.',
      'The app asks the primary, where you just saved your address.',
      'The app tells the replica to wait until it has your save (v42).',
    ][route],
    route === 2
      ? `At ${replay} ms the replica applies your save. It can now return 8 Maple St.`
      : `At ${dispatch} ms the ${route === 1 ? 'primary' : 'replica'} reads ${address} (v${version}).`,
  ]
  return (
    <div className="lab replication sample">
      <div className="lab-head">
        <span className="eyebrow">
          <span className="live-dot" />
          Try a lesson
        </span>
        <span className="lab-divider" />
        <span className="mono">{props.title ?? lessonTitle('05.08')}</span>
        <Reset reset={() => p.select(defaults['05.08'])} disabled={!p.stage} />
      </div>
      <h2>What’s the fastest way to show 8 Maple St after saving?</h2>
      <div className="dotted" ref={diagram}>
        <Network stage={p.stage} choice={p.choice} />
      </div>
      <div className="lab-pad">
        <div className="control-label">
          Choose how to refresh. Each try starts from the same save.
        </div>
        <div className="routes" role="group" aria-label="How to refresh your address">
          {routes.map(({ icon: Icon, label }, i) => (
            <Button
              key={label}
              aria-pressed={Boolean(p.stage) && i === route}
              onClick={() => p.play([i, slow])}
            >
              <Icon />
              {label}
            </Button>
          ))}
        </div>
        <div
          ref={p.resultRef}
          role="status"
          aria-atomic="true"
          className={`read-result ${p.stage ? 'visible' : ''}`}
        >
          {p.done ? (
            <div>
              <strong>{updated ? 'Saved address' : 'Old address'}</strong>
              <span className="refresh-answer">
                {address} · v{version} in {time} ms
              </span>
              <p>{outcome}</p>
            </div>
          ) : p.playing ? (
            <>
              <span>{steps[p.stage]}</span>
              <Transport player={p} label="Read" />
            </>
          ) : null}
        </div>
        {p.done && (
          <div ref={explanation} className="refresh-lesson">
            <p>
              When you check a save, you expect to see that version or a newer one. This is called{' '}
              <strong>read-your-writes consistency</strong>.{' '}
              {updated
                ? 'Only compare speeds once you know which routes keep that promise.'
                : 'Try asking the primary or waiting for the replica to reach v42.'}
            </p>
            {updated && <CompareReads initialLag={slow} />}
          </div>
        )}
        <div className="sample-link">
          {props.children ?? (
            <>
              <ContinueSample />
              <time dateTime={`PT${lessons['05.08'].minutes}M`}>
                {lessons['05.08'].minutes} min
              </time>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
