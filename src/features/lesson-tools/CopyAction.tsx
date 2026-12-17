import { useEffect, useRef, useState } from 'react'
import { Check, Link2 } from 'lucide-react'
import { Button } from '#ui/Button'
import { Input } from '#ui/TextField'

export function CopyAction({ text }: { text: string }) {
  const [state, setState] = useState<'ready' | 'copied' | 'manual'>('ready')
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (state === 'manual') ref.current?.select()
    if (state !== 'copied') return
    const timer = setTimeout(() => setState('ready'), 1800)
    return () => clearTimeout(timer)
  }, [state])
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setState('copied')
    } catch {
      setState('manual')
    }
  }
  if (state === 'manual')
    return (
      <Input
        aria-label="Lesson link"
        readOnly
        value={text}
        ref={ref}
        onFocus={(e) => e.target.select()}
      />
    )
  return (
    <Button onClick={copy} className="copy-action" type="button" aria-live="polite">
      {state === 'copied' ? (
        <>
          <Check /> Copied
        </>
      ) : (
        <>
          <Link2 /> Copy lesson link
        </>
      )}
    </Button>
  )
}
