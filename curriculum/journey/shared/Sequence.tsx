import { Button } from '#ui/Button'
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react'
import './sequence.css'

type Frame = { label: string; text: string }

type Props = {
  title: string
  frames: readonly Frame[]
  captions?: 'current' | 'steps'
  children: (step: number) => ReactNode
}

// Play once, when someone reaches the illustration. Stepping always presents
// the settled frame so a reader can inspect a handoff without waiting for it.
export function Sequence({ title, frames, captions = 'current', children }: Props) {
  const playbackArea = useRef<HTMLSpanElement>(null)
  const replay = useRef<HTMLButtonElement>(null)
  const next = useRef<HTMLButtonElement>(null)
  const manualFocus = useRef<HTMLButtonElement | null>(null)
  const [step, setStep] = useState(0)
  const [visible, setVisible] = useState(false)
  // Reserve the controls' space until their handlers and motion preference are ready.
  const [reduced, setReduced] = useState<boolean>()
  const [mode, setMode] = useState<'play' | 'pause' | 'step'>('play')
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
    change()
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

  // An endpoint disables the button that took us there. Wait until React has
  // enabled its replacement. Automatic frame changes never request focus.
  useLayoutEffect(() => {
    manualFocus.current?.focus({ preventScroll: true })
    manualFocus.current = null
  }, [step])

  function selectStep(index: number) {
    setMode('step')
    setStep(index)
  }

  function seek(index: number) {
    if (index === 0) manualFocus.current = next.current
    if (index === frames.length - 1) manualFocus.current = replay.current
    selectStep(index)
  }

  function toggle() {
    if (reduced) {
      seek(0)
    } else if (playing) {
      setMode('pause')
    } else {
      // Play can be in reach while the visibility check still blocks the timer.
      if (!visible) playbackArea.current?.scrollIntoView({ block: 'nearest' })
      if (last) setStep(0)
      setMode('play')
    }
  }

  return (
    <figure className="arch-sequence">
      <figcaption>{title}</figcaption>
      <span className="arch-playback-area" aria-hidden="true" ref={playbackArea} />
      <div className="arch-scene" data-mode={mode === 'play' && !visible ? 'pause' : mode}>
        {children(step)}
      </div>
      {captions === 'steps' && (
        <ol className="arch-steps" aria-label="Illustration steps">
          {frames.map(({ label, text }, index) => (
            <li key={index}>
              <Button
                aria-current={index === step ? 'step' : undefined}
                onClick={() => selectStep(index)}
              >
                <span className="arch-number">{index + 1}</span>
                <span className="arch-label">{label}</span>
                <span>{text}</span>
              </Button>
            </li>
          ))}
        </ol>
      )}
      <div className="arch-commentary" role="status" aria-atomic="true">
        {frames.map(({ label, text }, index) => (
          <div key={index} hidden={index !== step}>
            <span>{label}</span> {text}
          </div>
        ))}
      </div>
      <div
        className="arch-transport"
        role="group"
        aria-label="Illustration playback"
        style={{ visibility: reduced === undefined ? 'hidden' : undefined }}
      >
        <Button ref={replay} onClick={toggle} disabled={reduced && step === 0}>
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
        </Button>
        <Button aria-label="Previous step" onClick={() => seek(step - 1)} disabled={step === 0}>
          <ChevronLeft />
        </Button>
        <span>
          {step + 1} of {frames.length}
        </span>
        <Button ref={next} aria-label="Next step" onClick={() => seek(step + 1)} disabled={last}>
          {reduced && 'Next'} <ChevronRight />
        </Button>
      </div>
    </figure>
  )
}
