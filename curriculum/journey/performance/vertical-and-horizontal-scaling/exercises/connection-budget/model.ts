export function budget(cap: number, rollout: boolean, hold: number) {
  const claims = cap * (rollout ? 5 : 4)
  const rate = (connections: number) => Math.min(120, (connections * 1000) / hold)
  return {
    claims,
    excess: Math.max(0, claims - 24),
    needed: 25 * hold,
    available: cap * 1000,
    fixed: rate(Math.min(24, cap * 4)),
    shared: rate(24),
  }
}
