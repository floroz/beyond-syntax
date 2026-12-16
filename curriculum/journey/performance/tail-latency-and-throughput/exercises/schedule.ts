export type Plan = 'old' | 'new' | 50 | 500
export type Request = { id: number; ask: number; start: number; reply: number; latency: number }

export function simulate(plan: Plan, clock: 'benchmark' | 'tournament' = 'tournament') {
  const passes =
    typeof plan === 'number'
      ? ([
          [0, 40],
          [plan, plan + 40],
        ] as const)
      : ([[0, 80]] as const)
  const cost = plan === 'old' ? 4 : 2
  const requests: Request[] = []
  let free = 0
  for (let ask = 0; ask < 1000;) {
    let start = Math.max(ask, free)
    if (plan !== 'old') {
      for (const [from, to] of passes) {
        if (start < to && start + cost > from) start = to
      }
    }
    const reply = start + cost
    requests.push({ id: requests.length + 1, ask, start, reply, latency: reply - ask })
    free = reply
    ask = clock === 'benchmark' ? reply + 3 : ask + 5
  }
  const sorted = [...requests].sort((a, b) => a.latency - b.latency)
  const position = Math.ceil(sorted.length * 0.99)
  return {
    requests,
    sorted,
    position,
    percentile: sorted[position - 1]!,
    longest: sorted.at(-1)!.latency,
    timely: requests.filter((r) => r.latency <= 50).length,
    passes,
    ready: passes.at(-1)![1],
  }
}

export type Run = ReturnType<typeof simulate>

export function checkpoint(run: Run, at: number) {
  const arrived = run.requests.filter((r) => r.ask <= at)
  const done = arrived.filter((r) => r.reply <= at)
  const waiting = arrived.filter((r) => r.start > at)
  return { arrived, done, waiting }
}
