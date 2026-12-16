export type Evidence = 'unresolved' | 'completed' | 'closed'

export const order = 120
export const pine = 30
export const ash = 70
export const proposals = [0, 20, 90] as const
export type Proposal = (typeof proposals)[number]

export function estimate(evidence: Evidence, proposal: Proposal) {
  const confirmed = pine + (evidence === 'completed' ? ash : 0)
  const pending = evidence === 'unresolved' ? ash : 0
  return {
    confirmed,
    pending,
    safe: order - confirmed - pending,
    withoutAsh: evidence === 'completed' ? null : pine + proposal,
    withAsh: evidence === 'closed' ? null : pine + ash + proposal,
  }
}
