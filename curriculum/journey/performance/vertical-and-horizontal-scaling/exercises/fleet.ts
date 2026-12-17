export type Fleet = 'A' | 'B'
export type Quote = 'writer' | 'machines'

export function capacity(fleet: Fleet, quote?: Quote) {
  const checks = (fleet === 'A' ? 60 : 30) * (quote === 'machines' ? 4 : 2)
  const writes = (fleet === 'A' ? 60 : 120) * (quote === 'writer' ? 2 : 1)
  return { checks, writes, max: Math.min(checks, writes) }
}

export function second(
  before: { applications: number; writer: number },
  limits: ReturnType<typeof capacity>,
) {
  const arrivals = 100
  const checked = Math.min(before.applications + arrivals, limits.checks)
  const replies = Math.min(before.writer + checked, limits.writes)
  return {
    arrivals,
    checked,
    replies,
    applications: before.applications + arrivals - checked,
    writer: before.writer + checked - replies,
  }
}

export function purchase(fleet: Fleet, quote: Quote, backlog: boolean) {
  const limits = capacity(fleet, quote)
  let queues = { applications: 0, writer: 0 }
  if (backlog) for (let n = 0; n < 60; n++) queues = second(queues, capacity(fleet))
  const start = { applications: queues.applications, writer: queues.writer }
  const minutes = [1, 2].map((minute) => {
    let arrivals = 0,
      checked = 0,
      replies = 0
    for (let n = 0; n < 60; n++) {
      const tick = second(queues, limits)
      arrivals += tick.arrivals
      checked += tick.checked
      replies += tick.replies
      queues = tick
    }
    return {
      minute,
      arrivals,
      checked,
      replies,
      applications: queues.applications,
      writer: queues.writer,
    }
  })
  return { limits, start, minutes }
}
