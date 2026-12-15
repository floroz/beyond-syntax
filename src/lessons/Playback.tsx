import { useEffect, useEffectEvent, useState } from 'react'
import { ArrowRight, Pause, Play, RotateCcw, StepForward } from 'lucide-react'
import type { Choice } from '../model'

export interface LabProps {
  saved?: Choice
  onResult: (choice: Choice) => void
  sample?: boolean
}
export function usePlayback({ saved, onResult }: LabProps, initial: Choice, steps = 3) {
  const [choice, setChoice] = useState(saved ?? initial)
  const [stage, setStage] = useState(saved ? steps : 0)
  const [auto, setAuto] = useState(false)
  const [reduced, setReduced] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      setReduced(mq.matches)
      if (mq.matches) setAuto(false)
    }
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  const done = stage === steps
  const playing = stage > 0 && !done
  function select(next: Choice) {
    setAuto(false)
    setChoice(next)
    setStage(0)
  }
  function play(next: Choice = choice) {
    setChoice(next)
    setAuto(!reduced)
    setStage(1)
  }
  function advance() {
    if (stage + 1 === steps) {
      onResult(choice)
      setAuto(false)
    }
    setStage(stage + 1)
  }
  const advanceTimer = useEffectEvent(advance)
  useEffect(() => {
    if (!auto || !playing) return
    const handle = window.setTimeout(advanceTimer, steps > 3 ? 900 : 1350)
    return () => clearTimeout(handle)
  }, [auto, playing, stage, choice, steps])
  return { choice, select, play, playing, done, stage, steps, auto, setAuto, reduced, advance }
}
export type Playback = ReturnType<typeof usePlayback>

export function Transport({ player: p, label }: { player: Playback; label: string }) {
  if (!p.playing)
    return (
      <button className="button small" onClick={() => p.play()}>
        {p.done ? <RotateCcw /> : <Play />}
        {p.done ? 'Replay' : label}
      </button>
    )
  return (
    <div className="transport">
      {!p.reduced && (
        <button
          className="icon-btn"
          aria-label={p.auto ? 'Pause' : 'Play'}
          onClick={() => p.setAuto(!p.auto)}
        >
          {p.auto ? <Pause /> : <Play />}
        </button>
      )}
      <button
        className="button small"
        onClick={() => {
          p.setAuto(false)
          p.advance()
        }}
      >
        Next step <StepForward />
      </button>
    </div>
  )
}
export function Timeline({ player: p, frames }: { player: Playback; frames: string[] }) {
  return (
    <div className="timeline" role="status">
      <span className="mono">
        {String(p.stage).padStart(2, '0')} / {String(p.steps).padStart(2, '0')}
      </span>
      <div>{frames[p.stage]}</div>
    </div>
  )
}
export function Reset({ reset, disabled }: { reset: () => void; disabled: boolean }) {
  return (
    <button
      className="icon-btn"
      title="Reset experiment"
      aria-label="Reset experiment"
      disabled={disabled}
      onClick={reset}
    >
      <RotateCcw size={17} />
    </button>
  )
}
export function ContinueSample() {
  return (
    <a className="text-link" href="/lesson/05.08">
      Continue this lesson <ArrowRight />
    </a>
  )
}
