export const jobs = ['1', '2', '3', '4', 'A', 'B'] as const
export type Job = (typeof jobs)[number]
export const isPin = (id: Job) => id === 'A' || id === 'B'
export const arrival = (id: Job) => (isPin(id) ? 1 : 0)
export const duration = (id: Job) => (isPin(id) ? 1 : 4)
export const deadline = (id: Job) => (isPin(id) ? 5 : 10)
export const lastStart = (id: Job) => deadline(id) - duration(id)
export const name = (id: Job) => (isPin(id) ? `Pin ${id}` : `Batch ${id}`)

export type Run = { id: Job; place: number; start: number; end: number }

export function dispatch(history: Run[], now: number, pair: Job[]) {
  const runs = [...history]
  for (const id of pair) {
    const place = [1, 2].find((slot) => !runs.some((r) => r.place === slot && r.end > now))
    if (
      place === undefined ||
      lastStart(id) < now ||
      arrival(id) > now ||
      runs.some((r) => r.id === id)
    ) {
      throw new Error('Job cannot start at this time')
    }
    runs.push({ id, place, start: now, end: now + duration(id) })
  }
  return runs
}

export const initial = dispatch([], 0, ['1', '2'])

export function board(runs: Run[], now: number) {
  const active = runs.filter((r) => r.end > now)
  const pending = jobs.filter((id) => arrival(id) <= now && !runs.some((r) => r.id === id))
  const next = Math.min(...active.map((r) => r.end))
  const earliest = active.length === 2 ? next : now
  const waiting = pending.filter((id) => lastStart(id) >= earliest)
  const expired = pending.filter((id) => lastStart(id) < earliest)
  const slots = Math.min(2 - active.length, waiting.length)
  return {
    active,
    waiting,
    expired,
    slots,
    next,
    finished: active.length === 0 && waiting.length === 0,
  }
}

export type Policy = 'Periodic' | 'Notices'

export function replay(policy: Policy, delay: number, check: number | null) {
  let runs: Run[] = []
  let known = 2,
    refusals = 0,
    checks = 0
  const counted = new Set<Job>()
  return Array.from({ length: 11 }, (_, time) => {
    const released = runs.filter((r) => r.end === time)
    const actual = 2 - runs.filter((r) => r.end > time).length
    const notices = policy === 'Notices' ? runs.filter((r) => r.end + delay === time) : []
    const ignored = notices.filter((r) => counted.has(r.id))
    known += notices.length - ignored.length
    const beforeCheck = known
    const checking = policy === 'Notices' && time === check
    if (checking) {
      checks++
      known = actual
      for (const run of runs) if (run.end <= time) counted.add(run.id)
    }
    const available = known
    const pending = jobs
      .filter(
        (id) => arrival(id) <= time && lastStart(id) >= time && !runs.some((r) => r.id === id),
      )
      .sort((a, b) => deadline(a) - deadline(b))
    const attempts = policy === 'Periodic' ? pending : pending.slice(0, known)
    const starts = attempts.slice(0, actual)
    const refused = attempts.slice(actual)
    refusals += refused.length
    runs = dispatch(runs, time, starts)
    if (policy === 'Notices') known -= starts.length
    return {
      time,
      released,
      actual,
      notices,
      ignored,
      beforeCheck,
      checking,
      available,
      attempts,
      starts,
      refused,
      runs,
      refusals,
      checks,
    }
  })
}
export type Tick = ReturnType<typeof replay>[number]
