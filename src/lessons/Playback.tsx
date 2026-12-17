import { SiteLink } from '#ui/SiteLink'
import { Button } from '#ui/Button'
import { useImperativeHandle, type Ref, useEffect, useEffectEvent, useState, useRef } from 'react'
import { ArrowRight, Pause, Play, RotateCcw, StepForward } from 'lucide-react'
import {
  defaults,
  validChoice,
  stepCounts,
  type Draft,
  type Id,
  type Choice,
  type Settings,
} from '../model'

export type LabHandle = { run: (choice: Choice) => void }
export interface LabProps {
  ref?: Ref<LabHandle>
  saved?: Choice
  draft?: Draft
  onDraft: (draft: Draft) => void
  onResult: (choice: Choice) => void
  sample?: boolean
}
export function usePlayback<K extends Id>(
  { saved, draft, onResult, onDraft, sample, ref }: LabProps,
  id: K,
) {
  const steps = stepCounts[id]
  const interrupted = draft && validChoice(id, draft.choice) ? draft.choice : undefined
  const restored = validChoice(id, saved) ? saved : undefined
  const [choice, setChoice] = useState<Settings[K]>(interrupted ?? restored ?? defaults[id])
  const [stage, setStage] = useState(draft?.stage ?? (restored ? steps : 0))
  const [auto, setAuto] = useState(false)
  const resultRef = useRef<HTMLDivElement>(null)
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      setReduced(mq.matches)
      if (mq.matches) setAuto(false)
    }
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  const done = stage === steps
  const playing = stage > 0 && !done
  function select(next: Settings[K]) {
    setAuto(false)
    setChoice(next)
    setStage(0)
    onDraft({ choice: next, stage: 0 })
  }
  function play(next: Settings[K] = choice) {
    setChoice(next)
    setAuto(!reduced)
    setStage(1)
    onDraft({ choice: next, stage: 1 })
  }
  useImperativeHandle(ref, () => ({
    run(next) {
      if (validChoice(id, next)) play(next)
    },
  }))
  function advance() {
    if (stage + 1 === steps) {
      setAuto(false)
      onResult(choice)
    } else onDraft({ choice, stage: stage + 1 })
    setStage(stage + 1)
  }
  useEffect(() => {
    // Leave room for the outcome on short screens, even if the run button
    // was just visible at the bottom of the viewport.
    if (stage !== 1 || (!auto && !reduced)) return
    const target = resultRef.current
    if (!target) return
    const rect = target.getBoundingClientRect()
    if (rect.bottom > innerHeight - 30)
      window.scrollBy({
        top: rect.bottom - innerHeight + 60,
        behavior: reduced ? 'instant' : 'smooth',
      })
  }, [stage, reduced, auto])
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
type Playback = Omit<ReturnType<typeof usePlayback>, 'select' | 'play'> & { play: () => void }

export function Transport({ player: p, label }: { player: Playback; label: string }) {
  return (
    <div className="transport">
      {p.playing && !p.reduced && (
        <Button
          variant="icon"
          aria-label={p.auto ? 'Pause' : 'Play'}
          onClick={() => p.setAuto(!p.auto)}
        >
          {p.auto ? <Pause /> : <Play />}
        </Button>
      )}
      <Button
        key="action"
        variant="primary"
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
      </Button>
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
    <Button
      variant="icon"
      title="Reset experiment"
      aria-label="Reset experiment"
      disabled={disabled}
      onClick={reset}
    >
      <RotateCcw size={17} />
    </Button>
  )
}
export function ContinueSample() {
  return (
    <SiteLink className="text-link" href="/lesson/05.08">
      Continue this lesson <ArrowRight />
    </SiteLink>
  )
}
