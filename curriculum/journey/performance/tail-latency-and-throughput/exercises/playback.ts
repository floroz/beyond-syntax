import { useEffect, useRef, useState } from 'react'

type Cue = { time: number; name: string }
type Options = { events: readonly Cue[]; preview: number; pauseAt?: number }

// Simulated milliseconds per wall second. Slow the handoffs enough to see the
// individual 2 ms ranks. Compress the stretches where the line stays empty.
function speed(time: number, cut?: number) {
  const resume = cut === undefined ? 80 : cut + 40
  if (time >= resume - 2 && time < resume + 10) return 3
  if (cut && time >= 39 && time < 51) return 4
  if (cut === 500 && time >= 85 && time < 493) return 210
  if (time >= resume + 54) return 350
  return 16
}

export function usePlayback({ events, preview: previewEnd, pauseAt }: Options) {
  const scene = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [reduced, setReduced] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [preview, setPreview] = useState(true)
  const [playing, setPlaying] = useState(!reduced)
  const [time, setTime] = useState(previewEnd * 0.6)
  const position = useRef(time)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting))
    observer.observe(scene.current!)
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    function motion() {
      setReduced(query.matches)
      if (query.matches) setPlaying(false)
    }
    query.addEventListener('change', motion)
    return () => {
      observer.disconnect()
      query.removeEventListener('change', motion)
    }
  }, [])

  function seek(value: number, play = false) {
    setPreview(false)
    setPlaying(play)
    position.current = value
    setTime(value)
  }

  useEffect(() => {
    if (!playing || reduced || !visible) return
    let frame = 0
    let last = performance.now()
    function tick(now: number) {
      const current = position.current
      const elapsed = Math.max(0, Math.min(60, now - last)) / 1000
      last = now
      const stop = pauseAt && current < pauseAt ? pauseAt : 1000
      const next = preview
        ? (current + elapsed * 10) % previewEnd
        : Math.min(stop, current + elapsed * speed(current, pauseAt))
      position.current = next
      setTime(next)
      if (!preview && next === stop) setPlaying(false)
      else frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [preview, playing, visible, reduced, previewEnd, pauseAt])

  function reset() {
    setPreview(true)
    setPlaying(!reduced)
    position.current = previewEnd * 0.6
    setTime(position.current)
  }

  return { scene, time, events, preview, playing, reduced, reset, seek, setPlaying }
}
