export const ids = ['01.01', '01.03', '05.08', '05.11'] as const
export type Id = (typeof ids)[number]
export const isId = (id: string): id is Id => ids.some((key) => id === key)
export type Section = '01' | '05'
export type Choice = number[]
export const anchors = ['decision', 'trade-off', 'practice', 'end'] as const
export type Anchor = (typeof anchors)[number]
export interface Entry {
  outcome?: Choice
  previous?: Choice[]
  end?: boolean
  note?: string
  revealed?: boolean
  anchor?: Anchor
}
export type Profile = {
  name?: string
  entries: Partial<Record<Id, Entry>>
  visits: Id[]
  sample?: Choice
}
export const emptyProfile = (): Profile => ({ entries: {}, visits: [] })
export const complete = (entry?: Entry) => Boolean(entry?.outcome && entry.end)
export const resume = (profile: Profile) =>
  profile.visits.find((id) => !complete(profile.entries[id]))
export const next = (profile: Profile) =>
  resume(profile) ?? ids.find((id) => !complete(profile.entries[id]))
export function updateEntry(profile: Profile, id: Id, patch: Entry): Profile {
  const entry = profile.entries[id] ?? {}
  const incomingSample = id === '05.08' ? profile.sample : undefined
  const outcome = patch.outcome ?? incomingSample
  const previous =
    outcome && entry.outcome
      ? [entry.outcome, ...(entry.previous ?? [])]
          .filter((run) => run.join() !== outcome.join())
          .slice(0, 4)
      : entry.previous
  return {
    ...profile,
    sample: incomingSample ? undefined : profile.sample,
    entries: {
      ...profile.entries,
      [id]: { ...entry, ...patch, outcome: outcome ?? entry.outcome, previous },
    },
    visits: [id, ...profile.visits.filter((key) => key !== id)],
  }
}

export const defaults: Record<Id, Choice> = {
  '01.01': [5, 32],
  '01.03': [0, 1],
  '05.08': [0, 0],
  '05.11': [3, 3, 3],
}
function validChoice(id: Id, value: unknown): value is Choice {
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
export function decode(raw: string | null): Profile {
  const clean = emptyProfile()
  if (!raw) return clean
  let data
  try {
    data = JSON.parse(raw)
  } catch {
    return clean
  }
  if (typeof data?.name === 'string') clean.name = data.name.slice(0, 40)
  if (validChoice('05.08', data?.sample)) clean.sample = data.sample
  for (const id of ids) {
    const record = data?.entries?.[id]
    if (!record || typeof record !== 'object') continue
    clean.entries[id] = {
      end: record.end === true,
      previous: Array.isArray(record.previous)
        ? record.previous.filter((v: unknown) => validChoice(id, v)).slice(0, 4)
        : undefined,
      outcome: validChoice(id, record.outcome) ? record.outcome : undefined,
      note: typeof record.note === 'string' ? record.note.slice(0, 1200) : undefined,
      revealed: record.revealed === true,
      anchor: anchors.includes(record.anchor) ? record.anchor : undefined,
    }
  }
  if (Array.isArray(data?.visits))
    clean.visits = ids
      .filter((id) => clean.entries[id] && data.visits.includes(id))
      .sort((a, b) => data.visits.indexOf(a) - data.visits.indexOf(b))
  return clean
}

// Minutes after 15:00. An approved item is eligible at the next scheduled import.
export function clock(min: number) {
  return `${15 + Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`
}
export function payroll(interval: number, approval = 32) {
  const rows = [approval, 62].map((approved) => {
    const imported = Math.ceil(approved / interval) * interval
    const submitted = imported + 8
    return { approved, imported, submitted, onTime: submitted <= 60 }
  })
  return { rows, locked: 150 / interval }
}
export function backlog(avoided: number, clear: number, day: number) {
  return Math.max(0, 600 - 400 * clear + (20 - avoided) * day)
}
export function retries(limits: Choice) {
  let total = 1
  return limits.map((limit) => (total *= limit))
}

// Refresh starts at t=0. In this example the local replica samples at dispatch,
// and sends its response 12 ms later. A marker can hold dispatch until replay.
export function readModel(route: number, slow: number) {
  const replay = slow ? 360 : 80
  const dispatch = [0, 0, replay, 100][route]
  const time = dispatch + (route === 1 ? 120 : 12)
  const version = route === 1 || dispatch >= replay ? 42 : 41
  return { replay, dispatch, time, version, address: version === 42 ? '8 Maple St' : '2 Pine St' }
}
