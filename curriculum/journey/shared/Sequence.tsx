import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react'
import './sequence.css'

type Frame = { label: string; text: string }

type Props = {
  title: string
  frames: readonly Frame[]
  children: (step: number) => ReactNode
}

// Play once, when someone reaches the illustration. Stepping always presents
// the settled frame so a reader can inspect a handoff without waiting for it.
export function Sequence({ title, frames, children }: Props) {
  const playbackArea = useRef<HTMLSpanElement>(null)
  const [step, setStep] = useState(0)
  const [visible, setVisible] = useState(false)
  const [reduced, setReduced] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [mode, setMode] = useState<'play' | 'pause' | 'step'>(reduced ? 'step' : 'play')
  const last = step === frames.length - 1
  const playing = mode === 'play' && !last

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible((entry?.intersectionRatio ?? 0) >= 0.99),
      { threshold: 0.99 },
    )
    observer.observe(playbackArea.current!)
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    function change() {
      setReduced(query.matches)
      if (query.matches) setMode('step')
    }
    query.addEventListener('change', change)
    return () => {
      query.removeEventListener('change', change)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!playing || !visible) return
    const timer = window.setTimeout(() => setStep(step + 1), 4200)
    return () => clearTimeout(timer)
  }, [step, playing, visible])

  function seek(index: number) {
    setMode('step')
    setStep(index)
  }

  function toggle() {
    if (last || reduced) {
      setStep(0)
      setMode(reduced ? 'step' : 'play')
    } else {
      setMode(playing ? 'pause' : 'play')
    }
  }

  return (
    <figure className="arch-sequence">
      <figcaption>{title}</figcaption>
      <span className="arch-playback-area" aria-hidden="true" ref={playbackArea} />
      <div className="arch-scene" data-mode={mode === 'play' && !visible ? 'pause' : mode}>
        {children(step)}
      </div>
      <div className="arch-commentary" role="status" aria-atomic="true">
        {frames.map(({ label, text }, index) => (
          <div key={index} hidden={index !== step}>
            <span>{label}</span> {text}
          </div>
        ))}
      </div>
      <div className="arch-transport" role="group" aria-label="Illustration playback">
        <button onClick={toggle} disabled={reduced && step === 0}>
          {last || reduced ? (
            <>
              <RotateCcw /> {reduced ? 'Start over' : 'Replay'}
            </>
          ) : playing ? (
            <>
              <Pause /> Pause
            </>
          ) : (
            <>
              <Play /> Play
            </>
          )}
        </button>
        <button aria-label="Previous step" onClick={() => seek(step - 1)} disabled={step === 0}>
          <ChevronLeft />
        </button>
        <span>
          {step + 1} of {frames.length}
        </span>
        <button aria-label="Next step" onClick={() => seek(step + 1)} disabled={last}>
          {reduced && 'Next'} <ChevronRight />
        </button>
      </div>
    </figure>
  )
}
