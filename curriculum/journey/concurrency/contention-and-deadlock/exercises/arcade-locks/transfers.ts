export const rules = ['Source first', 'Whole arcade', 'Lower first'] as const
export type Rule = (typeof rules)[number]
export type Phase = 'paused' | 'resumed' | 'done'

// Under the arcade lock, let the third kiosk run between East and West.
// This schedule is illustrative. The lock makes no fairness guarantee.
export function transfers(rule: Rule, phase: Phase) {
  const global = rule === 'Whole arcade'
  const split = rule === 'Source first'
  const paused = phase === 'paused'
  const cycle = !paused && split
  const eastDone = !paused && !cycle
  const westDone = eastDone && phase === 'done'
  const thirdDone = !global || eastDone
  const pending = Number(eastDone) - Number(westDone)
  const owner = !eastDone ? 'East' : westDone ? 'Free' : 'West'
  const west = westDone
    ? 'Done'
    : eastDone
      ? 'Has both cards'
      : global
        ? 'Waits for arcade'
        : 'Waits for 14'
  return {
    east: paused ? 'Paused' : cycle ? 'Waits for 27' : 'Done',
    west: global && pending ? 'Has arcade lock' : west,
    third: thirdDone ? 'Done' : 'Waits for arcade',
    cycle,
    owner14: owner,
    owner27: split ? 'West' : paused && !global ? 'Free' : owner,
    balances: [10 - pending, 10 + pending, thirdDone ? 9 : 10, thirdDone ? 11 : 10] as const,
    next: paused ? 'resumed' : cycle || westDone ? 'paused' : 'done',
  } as const
}
