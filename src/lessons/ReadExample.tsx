import { useState } from 'react'
import { Play, Pause, StepForward } from 'lucide-react'
import { Compare } from '../Compare'
import { readModel, validChoice, type Entry, type Settings } from '../model'
import { Network } from './Network'
import type { usePlayback } from './Playback'

type Read = Settings['05.08']
type Player = ReturnType<typeof usePlayback<'05.08'>>
const routes = [
  'Read from the replica',
  'Read from the primary',
  'Wait for v42',
  'Sleep 100 ms',
] as const

function ReadTimeline({ choice, stage }: { choice: Read; stage: number }) {
  const [route, slow] = choice
  const { time, version, dispatch, replay } = readModel(route, slow)
  const width = (ms: number) => (ms / 400) * 100 + '%'
  return (
    <div className="read-clock" role="group" aria-label="Read timing">
      <div>
        <span>Replica applies v42</span>
        <strong>{replay} ms</strong>
      </div>
      <div className="time-track">
        <span style={{ width: width(replay) }} />
      </div>
      <div>
        <span>
          {route === 2 ? 'Wait for v42' : 'Sleep 100 ms'}
          {stage === 3 ? ' + local read' : ''}
        </span>
        <strong>
          {stage === 3 ? `v${version} in ${time} ms` : stage === 2 ? dispatch + ' ms' : '—'}
        </strong>
      </div>
      <div className="time-track read-track">
        <span style={{ width: width(stage === 3 ? time : stage === 2 ? dispatch : 0) }} />
        <i style={{ left: width(replay) }} />
      </div>
      <div className="mono">
        {[0, 100, 200, 300, 400].map((ms) => (
          <span key={ms}>
            {ms}
            {ms === 400 ? ' ms' : ''}
          </span>
        ))}
      </div>
    </div>
  )
}

function detail([route, slow]: Read, stage: number) {
  const { version, address, time, dispatch, replay } = readModel(route, slow)
  if (!stage)
    return route < 2
      ? 'The replica is 80 ms behind. Try refreshing from the closest copy.'
      : slow
        ? 'The replica now takes 360 ms to catch up. Will the same 100 ms pause work?'
        : 'First, wait until the replica can serve v42. Then try a fixed delay.'
  if (stage === 1)
    return [
      'The browser asks the nearby replica for the address.',
      'The browser goes back to the primary that accepted your write.',
      'The replica checks the session marker. It must apply v42 before it can read.',
      'The application starts a 100 ms timer. It has no information about replay progress.',
    ][route]
  if (stage === 2)
    return route === 2
      ? `At ${replay} ms the replica applies v42 and releases the read.`
      : `At ${dispatch} ms, ${route === 1 ? 'the primary' : 'the replica'} reads v${version}.`
  return (
    <>
      <strong>
        {address} · v{version} in {time} ms
      </strong>
      {
        [
          'The replica answered before it applied your save. Try the same refresh at the primary.',
          'The primary saw the new address. The longer trip added 108 ms to the refresh.',
          `The read waited ${replay} ms for replay, then took 12 ms to return the new address.`,
          slow
            ? 'The timer expired 260 ms before v42 became visible. You paid for the pause and still saw the old address.'
            : 'The replica caught up with 20 ms to spare. Increase the lag and try the same pause.',
        ][route]
      }
    </>
  )
}

export function ReadExample({
  player: p,
  entry,
  timing = false,
  revisiting,
}: {
  player: Player
  entry?: Entry
  timing?: boolean
  revisiting: boolean
}) {
  // Both figures follow a single playback. Keep the last completed run of the
  // other figure visible when the reader moves between the two experiments.
  const [started, setStarted] = useState(!revisiting)
  const belongs = (run: Read) => (timing ? run[0] >= 2 : run[0] < 2)
  const active = belongs(p.choice)
  const saved = !started
    ? undefined
    : [entry?.outcome, ...(entry?.previous ?? [])].find(
        (run): run is Read => validChoice('05.08', run) && belongs(run),
      )
  const choice: Read = active ? p.choice : (saved ?? [timing ? 2 : 0, 0])
  const stage = active ? p.stage : saved ? 3 : 0
  const [route, slow] = choice
  const playing = active && p.playing
  const next = timing ? (stage === 3 && route === 2 ? 3 : 2) : stage === 3 && route === 0 ? 1 : 0
  const explore = timing && Boolean(saved) && !playing
  const compareHere = started && active && !playing && !!entry?.previous?.length
  return (
    <figure
      id={timing ? 'timing' : 'routing'}
      tabIndex={-1}
      className={'read-example lab ' + (timing ? 'wait-example' : 'route-example')}
      aria-label={timing ? 'Timing a read' : 'Routing a read'}
    >
      {timing ? (
        <ReadTimeline choice={choice} stage={stage} />
      ) : (
        <div className="dotted">
          <Network choice={choice} stage={stage} />
        </div>
      )}
      <figcaption>
        <div
          ref={active ? p.resultRef : undefined}
          className="read-copy"
          role="status"
          aria-atomic="true"
        >
          {detail(choice, stage)}
        </div>
        {explore && (
          <div className="lag-setting">
            <span>Replica lag</span>
            <div className="segmented" role="group" aria-label="Replica lag">
              {[80, 360].map((n, i) => (
                <button
                  key={n}
                  aria-pressed={i === slow}
                  onClick={() => {
                    if (i !== slow) p.select([2, i])
                  }}
                >
                  {n} ms
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="read-actions">
          {playing && !p.reduced && (
            <button
              className="icon-btn"
              aria-label={p.auto ? 'Pause' : 'Play'}
              onClick={() => p.setAuto(!p.auto)}
            >
              {p.auto ? <Pause /> : <Play />}
            </button>
          )}
          <button
            key="run"
            className="button small"
            onClick={() => {
              if (playing) {
                p.setAuto(false)
                p.advance()
              } else {
                setStarted(true)
                p.play([next, slow])
              }
            }}
          >
            {playing ? (
              <>
                <StepForward />
                Next step
              </>
            ) : (
              <>
                <Play />
                {routes[next]}
              </>
            )}
          </button>
          {explore && (
            <button className="alternative" onClick={() => p.play([next === 2 ? 3 : 2, slow])}>
              {routes[next === 2 ? 3 : 2]}
            </button>
          )}
          {compareHere && <Compare id="05.08" entry={entry} />}
        </div>
      </figcaption>
    </figure>
  )
}
