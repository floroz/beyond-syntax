export type Design = 'support' | 'direct'
export type Tap = '11:59' | '12:02'
export type Link = 'reachable' | 'unavailable' | 'lost-reply'

export function investigate(design: Design, tap: Tap, link: Link) {
  const followUp = tap === '11:59' ? '12:02' : '12:05'
  const charged = 'Charged at noon'
  if (design === 'support') {
    // Support replies from its own records and contacts billing three minutes later.
    return {
      reply: 'Request received · S-41',
      statement: charged,
      reachedBillingAt: followUp,
      reason: `${link === 'unavailable' ? 'Support can save the case even while billing is unreachable.' : 'The reference guarantees a saved case.'} Support asks billing at ${followUp}, after the noon charge.`,
    }
  }

  const delivered = link !== 'unavailable'
  const cancelled = delivered && tap === '11:59'
  const decision = cancelled ? 'July cancelled' : 'July already charged'
  const timeout = link !== 'reachable'
  const reason = !delivered
    ? tap === '11:59'
      ? 'The request never reaches billing. Its noon job still runs. The app sees only a timeout.'
      : 'Billing already charged July at noon. The request never reaches billing, so the app sees only a timeout.'
    : timeout
      ? cancelled
        ? 'Billing cancels July before noon. Only the reply is lost. The app sees the same timeout as if its request had never arrived.'
        : 'Billing has already charged July. The reply never reaches the app, so it still needs to check.'
      : cancelled
        ? 'Billing removes July from its schedule before noon. The app can promise there will be no July charge because billing confirmed the change.'
        : 'Billing recorded the charge at noon. Asking about July now gives a final answer and leaves August alone.'

  return {
    reply: timeout ? 'Checking July renewal' : decision,
    statement: cancelled ? 'No charge' : charged,
    reason,
    checkAt: timeout ? followUp : undefined,
    confirmation: timeout ? decision : undefined,
    reachedBillingAt: delivered ? tap : undefined,
  }
}
