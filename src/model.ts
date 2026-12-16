import { readPreview, type PreviewEntry } from './journey/progress.ts'
import { topics, type Topic } from './lessons/replicationOutline.ts'

export const ids = ['01.01', '01.03', '05.08', '05.11'] as const
export type Id = (typeof ids)[number]
export const isId = (id: string): id is Id => ids.some((key) => id === key)
export type Section = '01' | '05'
// These tuples are also the compact format of a run in browser storage.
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
  guided?: boolean
  draft?: Draft
  outcome?: Choice
  previous?: Choice[]
  end?: boolean
  note?: string
  revealed?: boolean
  anchor?: Anchor | Topic['id']
}
export type Profile = {
  name?: string
  preview?: Record<string, PreviewEntry>
  entries: Partial<Record<Id, Entry>>
  visits: Id[]
  sample?: Choice
  sampleDraft?: Draft
}
export const emptyProfile = (): Profile => ({ entries: {}, visits: [] })
export const complete = (entry?: Entry) => Boolean(entry?.outcome && entry.end)
export const resume = (profile: Profile) =>
  profile.visits.find((id) => !complete(profile.entries[id]))
export const next = (profile: Profile) =>
  resume(profile) ?? ids.find((id) => !complete(profile.entries[id]))
export function updateEntry(profile: Profile, id: Id, patch: Entry): Profile {
  const entry = profile.entries[id] ?? {}
  const fromSample = id === '05.08' && (profile.sample || profile.sampleDraft)
  const incomingSample = fromSample ? profile.sample : undefined
  const draft =
    patch.draft ?? (patch.outcome ? undefined : fromSample ? profile.sampleDraft : entry.draft)
  const outcome = patch.outcome ?? incomingSample
  const previous =
    outcome && entry.outcome
      ? [entry.outcome, ...(entry.previous ?? [])]
          .filter((run) => run.join() !== outcome.join())
          .slice(0, 4)
      : entry.previous
  return {
    ...profile,
    sample: fromSample ? undefined : profile.sample,
    sampleDraft: fromSample ? undefined : profile.sampleDraft,
    entries: {
      ...profile.entries,
      [id]: { ...entry, ...patch, outcome: outcome ?? entry.outcome, previous, draft },
    },
    visits: [id, ...profile.visits.filter((key) => key !== id)],
  }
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
function readDraft(id: Id, draft: unknown): Draft | undefined {
  if (!draft || typeof draft !== 'object' || !('choice' in draft) || !('stage' in draft)) return
  const { stage, choice } = draft
  if (
    typeof stage === 'number' &&
    Number.isInteger(stage) &&
    stage >= 0 &&
    stage < stepCounts[id] &&
    validChoice(id, choice)
  )
    return { stage, choice }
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
  if (data?.preview) clean.preview = readPreview(data.preview)
  if (typeof data?.name === 'string') clean.name = data.name.slice(0, 40)
  if (data?.sampleDraft) clean.sampleDraft = readDraft('05.08', data.sampleDraft)
  if (validChoice('05.08', data?.sample)) clean.sample = data.sample
  for (const id of ids) {
    const record = data?.entries?.[id]
    if (!record || typeof record !== 'object') continue
    clean.entries[id] = {
      end: record.end === true,
      guided: record.guided === true,
      draft: readDraft(id, record.draft),
      previous: Array.isArray(record.previous)
        ? record.previous.filter((v: unknown) => validChoice(id, v)).slice(0, 4)
        : undefined,
      outcome: validChoice(id, record.outcome) ? record.outcome : undefined,
      note: typeof record.note === 'string' ? record.note.slice(0, 1200) : undefined,
      revealed: record.revealed === true,
      anchor:
        id === '05.08'
          ? topics.find((topic) => topic.id === record.anchor)?.id
          : anchors.includes(record.anchor)
            ? record.anchor
            : undefined,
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

export function resumeLink(profile: Profile, id: Id) {
  const entry = profile.entries[id]
  const path = '/lesson/' + id + (entry?.guided && id !== '05.08' ? '?view=guided' : '')
  if (!entry || complete(entry)) return path
  if (id === '05.08') {
    if (entry.draft?.stage) return path + (entry.draft.choice[0] < 2 ? '#routing' : '#timing')
    if (entry.end && !entry.outcome) return path + '#decision'
    return entry.anchor ? path + '#' + entry.anchor : path
  }
  if (entry.draft && entry.anchor === 'decision') return path + '#decision'
  if ((entry.note?.trim() || entry.revealed) && !entry.outcome) return path + '#practice'
  if (entry.end && !entry.outcome) return path + '#decision'
  return entry.anchor ? path + '#' + entry.anchor : path
}
