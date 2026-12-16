import { FlagTriangleRight } from 'lucide-react'
import type { Request } from './schedule'
import './race.css'

export function Runner() {
  return (
    <svg className="tl-runner" viewBox="0 0 24 20" fill="currentColor" aria-hidden="true">
      <path d="M14 1h6v2h2v5h-2v1h-6V7h-2V3h2zM9 8h5v2h2v2h3v-2h3v4h-7v-1h-2v1h2v2h2v4h-3v-3h-4v-2H8v3H3v-3h3v-3h2v-2H6v2H3V9h3V8z" />
      <path fill="white" d="M18 3h2v3h-2z" />
      <path opacity=".5" d="M2 4h7v1H2zM0 6h6v1H0zM1 13h4v1H1z" />
    </svg>
  )
}

export function Axis({ max = 100 }: { max?: number }) {
  return (
    <div className="tl-axis" aria-hidden="true">
      {Array.from({ length: 6 }, (_, index) => (
        <span key={index}>
          {(index * max) / 5}
          {index === 0 && ' ms'}
        </span>
      ))}
    </div>
  )
}

export function segment(from: number, to: number, max = 100) {
  return { left: (from / max) * 100 + '%', width: ((to - from) / max) * 100 + '%' }
}

export function Trace({
  player,
  time,
  deadline,
  origin = 0,
}: {
  player: Request
  time: number
  deadline: boolean
  origin?: number
}) {
  const { ask, start, reply, id } = player
  const wait = Math.max(0, Math.min(time, start) - ask)
  const service = Math.max(0, Math.min(time, reply) - start)
  const due = ask + 50
  return (
    <div className="tl-trace">
      <div className="tl-label">
        <strong>Player {id}</strong>
        <span>
          {time < ask ? 'Asks' : 'Asked'} at {ask} ms
        </span>
      </div>
      <div className="tl-track" aria-hidden="true">
        <i className="tl-wait" style={segment(ask - origin, ask + wait - origin)} />
        <i className="tl-service" style={segment(start - origin, start + service - origin)} />
        {deadline && (
          <span className="tl-finish" style={{ left: due - origin + '%' }}>
            <FlagTriangleRight />
          </span>
        )}
        <span className="tl-pin" style={{ left: ask + wait + service - origin + '%' }}>
          <Runner />
        </span>
      </div>
      <div className="tl-label">
        <span>
          {wait} ms waiting · {service} ms service
        </span>
        {deadline && <b>Due {due} ms</b>}
      </div>
    </div>
  )
}
