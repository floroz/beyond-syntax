export const charts = { T1: 'Temperature', H1: 'Humidity', L1: 'Light', T2: 'Temperature' }
export type Job = keyof typeof charts
export type Purchase = 'Neither' | 'Worker' | 'Connection'
export const originals = ['T1', 'H1', 'L1'] as const
export const deadline = 5
const duration = 4

export type Trace = {
  id: Job
  arrival: number
  worker: number
  pickup: number
  connection: number
  start: number
  save: number
}

// Each slot records when it becomes free. A job keeps its worker through the
// connection wait. A slot released at t can immediately serve the next job.
function acquire(slots: number[], request: number) {
  const time = Math.max(request, Math.min(...slots))
  const index = slots.findIndex((available) => available <= time)
  return { time, index }
}

export function refresh(purchase: Purchase = 'Neither', early = false, retry = false) {
  const workers = Array<number>(purchase === 'Worker' ? 3 : 2).fill(0)
  const connections = Array<number>(purchase === 'Connection' ? 4 : 3).fill(0)
  const summaryUntil = early ? 0 : 4
  connections[2] = summaryUntil
  const queue: Job[] = [...originals]
  if (retry) queue.push('T2')
  const jobs = queue.map((id) => {
    const arrival = id === 'T2' ? 1 : 0
    const worker = acquire(workers, arrival)
    const connection = acquire(connections, worker.time)
    const save = connection.time + duration
    workers[worker.index] = connections[connection.index] = save
    return {
      id,
      arrival,
      worker: worker.index + 1,
      pickup: worker.time,
      connection: connection.index + 1,
      start: connection.time,
      save,
    }
  })
  return { jobs, workers: workers.length, connections: connections.length, summaryUntil }
}

export type Run = ReturnType<typeof refresh>

export function snapshot(run: Run, now: number, beforePickup = false) {
  const workers = Array<string>(run.workers).fill('Free')
  const connections = Array<string>(run.connections).fill('Free')
  if (now < run.summaryUntil) connections[2] = 'Summary'
  const queue: Job[] = []
  let occupied = 0
  for (const job of run.jobs) {
    if (job.arrival > now) continue
    occupied += Math.max(0, Math.min(now, 4, job.save) - job.pickup)
    if (job.save <= now) continue
    if (beforePickup || job.pickup > now) queue.push(job.id)
    else {
      workers[job.worker - 1] = job.id
      if (job.start <= now) connections[job.connection - 1] = job.id
    }
  }
  return { workers, connections, queue, occupied }
}

export function panel(retry: boolean) {
  const run = refresh('Neither', false, retry)
  const job = run.jobs.find(({ id }) => id === (retry ? 'T2' : 'T1'))!
  return { run, job, extra: retry ? job.save - job.start : 0 }
}
