export type Evidence = 'unresolved' | 'completed' | 'closed'

export const order = 120
export const pine = 30
export const ash = 70
export const proposals = [0, 20, 70, 90] as const
export type Proposal = (typeof proposals)[number] | 'retry'

export function estimate(evidence: Evidence, proposal: Proposal) {
  const confirmed = pine + (evidence === 'completed' ? ash : 0)
  const pending = evidence === 'unresolved' ? ash : 0
  // Project a successful next instruction. A retry can complete the same run
  // if the first copy is lost, but cannot reopen a permanently closed ID.
  const fresh = proposal === 'retry' ? 0 : proposal
  const recovered = proposal === 'retry' && evidence === 'unresolved' ? ash : 0
  return {
    confirmed,
    pending,
    safe: order - confirmed - pending,
    withoutAsh: evidence === 'completed' ? null : pine + recovered + fresh,
    withAsh: evidence === 'closed' ? null : pine + ash + fresh,
  }
}
