export type Release = 'joint' | 'renderer'

export const arrivals = 10
export const freeze = 24
export const peak = arrivals * freeze

export function backlog(release: Release, capacity: number, hour: number) {
  const start = release === 'joint' ? freeze : 0
  const workingHours = Math.max(0, hour - start)
  const pending = Math.max(0, hour * arrivals - workingHours * capacity)
  const spare = capacity - arrivals
  const recovery = start === 0 ? 0 : spare > 0 ? Math.ceil(peak / spare) : Infinity
  return { pending, spare, clearsAt: start + recovery }
}
