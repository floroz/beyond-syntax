import { useEffect, useEffectEvent, useState, useRef } from 'react'
import { ArrowRight, Pause, Play, RotateCcw, StepForward } from 'lucide-react'
import type { Choice } from '../model'

export interface LabProps {
  saved?: Choice
  onResult: (choice: Choice) => void
  sample?: boolean
}
export function usePlayback({ saved, onResult, sample }: LabProps, initial: Choice, steps = 3) {
  const [choice, setChoice] = useState(saved ?? initial)
  const [stage, setStage] = useState(saved ? steps : 0)
  const [auto, setAuto] = useState(false)
  const resultRef = useRef<HTMLDivElement>(null)
  const pending = useRef(false)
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
    pending.current = false
    setChoice(next)
    setStage(0)
  }
  function play(next: Choice = choice) {
    pending.current = true
    setChoice(next)
    setAuto(!reduced)
    setStage(1)
  }
  function advance() {
    if (stage + 1 === steps) setAuto(false)
    setStage(stage + 1)
  }
  useEffect(() => {
    // Leave room for the outcome on short screens, even if the run button
    // was just visible at the bottom of the viewport.
    if (stage !== 1) return
    const target = resultRef.current
    if (!target) return
    const rect = target.getBoundingClientRect()
    if (rect.bottom > innerHeight - 30)
      window.scrollBy({
        top: rect.bottom - innerHeight + 60,
        behavior: reduced ? 'instant' : 'smooth',
      })
  }, [stage, reduced])
  // Only award the interaction when the result reaches the reader. A timer
  // finishing in a background tab or below the viewport isn't participation.
  const deliver = useEffectEvent(() => onResult(choice))
  useEffect(() => {
    const target = resultRef.current
    if (!done || !target || !pending.current) return
    let visible = false
    const viewed = () => {
      if (!visible || document.hidden || !pending.current) return
      pending.current = false
      deliver()
      observer.disconnect()
    }
    const observer = new IntersectionObserver(
      ([event]) => {
        visible = event.intersectionRatio >= 0.5
        viewed()
      },
      { threshold: 0.5 },
    )
    observer.observe(target)
    document.addEventListener('visibilitychange', viewed)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', viewed)
    }
  }, [done])
  const advanceTimer = useEffectEvent(advance)
  useEffect(() => {
    if (!auto || !playing) return
    const handle = window.setTimeout(advanceTimer, sample ? 1400 : steps > 3 ? 1150 : 2100)
    return () => clearTimeout(handle)
  }, [auto, playing, stage, choice, steps, sample])
  return {
    choice,
    select,
    play,
    playing,
    done,
    stage,
    steps,
    auto,
    setAuto,
    reduced,
    advance,
    resultRef,
  }
}
export type Playback = ReturnType<typeof usePlayback>

export function Transport({ player: p, label }: { player: Playback; label: string }) {
  return (
    <div className="transport">
      {p.playing && !p.reduced && (
        <button
          className="icon-btn"
          aria-label={p.auto ? 'Pause' : 'Play'}
          onClick={() => p.setAuto(!p.auto)}
        >
          {p.auto ? <Pause /> : <Play />}
        </button>
      )}
      <button
        key="action"
        className="button small"
        onClick={() => {
          if (p.playing) {
            p.setAuto(false)
            p.advance()
          } else p.play()
        }}
      >
        {p.playing ? (
          <>
            Next step <StepForward />
          </>
        ) : p.done ? (
          <>
            <RotateCcw />
            Replay
          </>
        ) : (
          <>
            <Play />
            {label}
          </>
        )}
      </button>
    </div>
  )
}
export function Timeline({ player: p, frames }: { player: Playback; frames: string[] }) {
  return (
    <div ref={p.resultRef} className="timeline" role="status">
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
