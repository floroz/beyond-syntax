export type Machine = 'A' | 'B'
export type SaveTime = 1 | 3
export type Picture = {
  click: number
  due: number
  origin: Machine
  start: number
  ready: number
  save: number
  display: number
}

export function owed(jobs: Picture[], machine: Machine, time: number) {
  return jobs.filter((job) => job.origin === machine && job.click < time && job.display > time)
}

// The two machines do not wait for storage. Inserting a new resize into the
// save order can shift future replies, but never a save that has already begun.
export function gallery(rule: 'round' | 'fewest' | Machine, seconds: SaveTime = 1) {
  const jobs: Picture[] = []
  const free = { A: 0, B: 0 }
  const lastClick = rule === 'A' || rule === 'B' ? 4 : 12
  for (let click = 0; click <= lastClick; click++) {
    let origin: Machine = click % 2 ? 'B' : 'A'
    if (rule === 'fewest') {
      const a = owed(jobs, 'A', click).length
      const b = owed(jobs, 'B', click).length
      if (a !== b) origin = a < b ? 'A' : 'B'
    } else if (click === 4 && rule !== 'round') origin = rule
    const start = Math.max(free[origin], click)
    const ready = start + (click ? 1 : 4) * (origin === 'A' ? 3 : 1)
    free[origin] = ready
    jobs.push({ click, origin, start, ready, due: click ? click + 4 : 20, save: 0, display: 0 })
    let available = 0
    for (const job of saveOrder(jobs)) {
      job.save = Math.max(job.ready, available)
      job.display = available = job.save + seconds
    }
  }
  return jobs
}

export function saveOrder(jobs: Picture[]) {
  return [...jobs].sort((a, b) => a.ready - b.ready || a.click - b.click)
}

export function compare(seconds: SaveTime) {
  const round = gallery('round', seconds)
  const fewest = gallery('fewest', seconds)
  const first = round.find((job) => job.origin !== fewest[job.click]!.origin)!.click
  const end = Math.max(...[...round, ...fewest].map((job) => job.display))
  const sheet = round[0]!
  const firstSave = saveOrder(round)[0]!.save
  const slots = Math.floor((sheet.due - firstSave) / seconds) - 1
  return { round, fewest, first, end, sheet, slots }
}
