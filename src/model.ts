export const ids = ['01.01', '01.03', '05.08', '05.11'] as const
export type Id = (typeof ids)[number]
export const isId = (id: string): id is Id => ids.some((key) => id === key)
export type Section = '01' | '05'
export type Settings = {
  '01.01': [intervalMinutes: number, approvalMinutes: number]
  '01.03': [returnsPrevented: number, cleanup: number]
  '05.08': [route: number, slowReplica: number]
  '05.11': [gateway: number, service: number, worker: number]
}
export type Choice = Settings[Id]
export const anchors = ['situation', 'decision', 'trade-off', 'practice', 'end'] as const
export type Anchor = (typeof anchors)[number]
export type Draft = { choice: Choice; stage: number }
export const stepCounts: Record<Id, number> = { '01.01': 3, '01.03': 5, '05.08': 3, '05.11': 3 }
export interface Entry {
  draft?: Draft
  outcome?: Choice
  previous?: Choice[]
  note?: string
  revealed?: boolean
}
export function updateEntry(entry: Entry, patch: Entry): Entry {
  const { outcome } = patch
  const previous =
    outcome && entry.outcome
      ? [entry.outcome, ...(entry.previous ?? [])]
          .filter((run) => run.join() !== outcome.join())
          .slice(0, 4)
      : entry.previous
  return { ...entry, ...patch, previous, draft: outcome ? undefined : (patch.draft ?? entry.draft) }
}

export const defaults: Settings = {
  '01.01': [5, 32],
  '01.03': [0, 1],
  '05.08': [0, 0],
  '05.11': [3, 3, 3],
}
export function validChoice<K extends Id>(id: K, value: unknown): value is Settings[K] {
  if (
    !Array.isArray(value) ||
    value.length !== defaults[id].length ||
    !value.every(Number.isInteger)
  )
    return false
  switch (id) {
    case '01.01':
      return [5, 15, 60].includes(value[0]) && [32, 48].includes(value[1])
    case '01.03':
      return value[0] >= 0 && value[0] <= 30 && [0, 1].includes(value[1])
    case '05.08':
      return [0, 1, 2, 3].includes(value[0]) && [0, 1].includes(value[1])
    case '05.11':
      return value.every((x) => x >= 1 && x <= 3)
  }
}
// Minutes after 15:00. An approved item is eligible at the next scheduled import.
export function clock(min: number) {
  return `${15 + Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`
}
export function payroll(interval: number, approval = 32) {
  function submit(approved: number) {
    const imported = Math.ceil(approved / interval) * interval
    const submitted = imported + 8
    return { approved, imported, submitted, onTime: submitted <= 60 }
  }
  return { rows: [submit(approval), submit(62)] as const, locked: 150 / interval }
}
export function backlog(avoided: number, clear: number, day: number) {
  return Math.max(0, 600 - 400 * clear + (20 - avoided) * day)
}
export function retries(limits: Choice) {
  if (limits.length !== 3) throw new RangeError('Set an attempt limit for each layer')
  const [gateway, service, worker] = limits
  return [gateway, gateway * service, gateway * service * worker] as const
}

// Refresh starts at t=0. In this example the local replica samples at dispatch,
// and sends its response 12 ms later. A marker can hold dispatch until replay.
export function readModel(route: number, slow: number) {
  const replay = slow ? 360 : 80
  const dispatch = route === 2 ? replay : route === 3 ? 100 : 0
  const time = dispatch + (route === 1 ? 120 : 12)
  const version = route === 1 || dispatch >= replay ? 42 : 41
  return { replay, dispatch, time, version, address: version === 42 ? '8 Maple St' : '2 Pine St' }
}
