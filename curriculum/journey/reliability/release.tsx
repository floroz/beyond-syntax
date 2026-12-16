import type { ReactNode } from 'react'
import './release.css'

// Keep the previous value in place until the moving object lands.
// Manual steps show only the settled value.
export function Arrival({ before, children }: { before?: ReactNode; children: ReactNode }) {
  return (
    <span className="rel-arrival">
      <span aria-hidden="true">{before}</span>
      <span>{children}</span>
    </span>
  )
}

export function Dial({
  label,
  value,
  max,
  step = 1,
  format,
  onChange,
}: {
  label: string
  value: number
  max: number
  step?: number
  format: (value: number) => string
  onChange: (value: number) => void
}) {
  return (
    <label className="rel-dial">
      <span>
        {label} <strong>{format(value)}</strong>
      </span>
      <input
        type="range"
        min={0}
        max={max}
        step={step}
        value={value}
        aria-valuetext={format(value)}
        onChange={(event) => onChange(event.target.valueAsNumber)}
      />
      <span aria-hidden="true">
        <span>{format(0)}</span>
        <span>{format(max)}</span>
      </span>
    </label>
  )
}
