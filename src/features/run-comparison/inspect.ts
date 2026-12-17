import { backlog, clock, payroll, readModel, retries, type Choice, type Id } from '../../model.ts'

type Snapshot = {
  setup: string
  state: string
  // Bars use a fixed, shared scale across every setup in the comparison.
  fraction: number
  reference?: number
}
type Inspection = {
  axis: string
  stops: number[]
  initial: number
  label: (value: number) => string
  describe: string
  snapshot: (choice: Choice, value: number) => Snapshot
}

export const readRoutes = ['Replica', 'Primary', 'Wait for v42', 'Sleep 100 ms']

export const inspections: Record<Id, Inspection> = {
  '01.01': {
    axis: 'Payment A',
    stops: Array.from({ length: 39 }, (_, i) => 30 + i),
    initial: 60,
    label: clock,
    describe:
      'Each bar stops when the bank receives A. The mark is the 16:00 cutoff. B was approved too late for every schedule.',
    snapshot: ([interval, approval], t) => {
      const {
        rows: [a],
      } = payroll(interval, approval)
      const state =
        t < a.approved
          ? 'Awaiting approval'
          : t < a.imported
            ? 'Waiting for import'
            : t < a.submitted
              ? 'Processing'
              : a.onTime
                ? 'Received on time'
                : 'Received late'
      return {
        setup: `Every ${interval} min · approved ${clock(approval)}`,
        state,
        fraction: (Math.min(t, a.submitted) - 30) / 38,
        reference: 30 / 38,
      }
    },
  },
  '01.03': {
    axis: 'Pending cases',
    stops: Array.from({ length: 21 }, (_, day) => day),
    initial: 20,
    label: (day) => 'Day ' + day,
    describe:
      'Day 0 starts after any cleanup. The mark shows the original 600 cases. Moving a day at a time reveals the daily change.',
    snapshot: ([avoided, clear], day) => {
      const total = backlog(avoided, clear, day)
      return {
        setup: `${clear ? 'Clear 400' : 'No cleanup'} · prevent ${avoided}/day`,
        state: total + ' pending',
        fraction: total / 1000,
        reference: 0.6,
      }
    },
  },
  '05.08': {
    axis: 'Time since refresh',
    stops: [0, 12, 80, 92, 100, 112, 120, 360, 372],
    initial: 112,
    label: (ms) => ms + ' ms',
    describe:
      'Step between events. Each bar stops at the response. The mark shows when the replica applies v42. A later update can’t change an earlier answer.',
    snapshot: ([route, slow], ms) => {
      const { replay, dispatch, time, version } = readModel(route, slow)
      const status =
        ms >= time
          ? 'Returned v' + version
          : ms < dispatch
            ? route === 3
              ? 'Sleeping'
              : 'Waiting for v42'
            : 'Reading v' + version
      return {
        setup: readRoutes[route] + ' · ' + replay + ' ms lag',
        state: status,
        fraction: Math.min(ms, time) / 372,
        reference: replay / 372,
      }
    },
  },
  '05.11': {
    axis: 'Calls reaching',
    stops: [0, 1, 2, 3],
    initial: 3,
    label: (layer) => ['Gateway', 'Service', 'Worker', 'Database'][layer]!,
    describe:
      'Follow one incoming request downstream. Each bar uses the same scale of up to 27 calls. Every attempt times out.',
    snapshot: (limits, layer) => {
      const count = [1, ...retries(limits)][layer]!
      return {
        setup: limits.join(' × ') + ' attempts',
        state: count + (count === 1 ? ' call' : ' calls'),
        fraction: count / 27,
      }
    },
  },
}
