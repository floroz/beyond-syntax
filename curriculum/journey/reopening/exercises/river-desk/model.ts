export const editions = ['Harbour', 'Market', 'Hill', 'Park'] as const
export type Edition = (typeof editions)[number]
export type Approval = 'Defer' | 'Round 1' | 'Round 2'
export type Connections = 2 | 3
export type Task = Edition | 'Approve score' | 'River 38'

export const times = ['05:57:20', '05:58:00', '05:58:40', '05:59:20'] as const

export function schedule(connections: Connections, approval: Approval, order: readonly Edition[]) {
  const waiting = [...order]
  function fillRound(priority?: Task) {
    const jobs: Task[] = priority ? [priority] : []
    jobs.push(...waiting.splice(0, connections - jobs.length))
    return jobs
  }

  const first = fillRound(approval === 'Round 1' ? 'Approve score' : undefined)
  const second = fillRound(
    first.includes('Approve score')
      ? 'River 38'
      : approval === 'Round 2'
        ? 'Approve score'
        : undefined,
  )
  const localBuilds = order.slice(0, order.length - waiting.length)
  const late = fillRound(second.includes('Approve score') ? 'River 38' : undefined)
  const onTime = [...first, ...second].filter((job) => job !== 'Approve score')
  const publish = approval === 'Defer' ? ['River 37', ...onTime] : onTime
  return {
    rounds: [first, second, late],
    publish,
    eligible: 19 + publish.length,
    late,
    localBuilds,
  }
}

export function swap(order: readonly Edition[], a: Edition, b: Edition) {
  return order.map((edition) => (edition === a ? b : edition === b ? a : edition))
}
