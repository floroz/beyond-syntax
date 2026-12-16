export type Design = 'support' | 'direct'
export type Tap = '11:59' | '12:02'
export type Link = 'reachable' | 'unavailable'

export function investigate(design: Design, tap: Tap, link: Link) {
  const early = tap === '11:59'
  const outage = link === 'unavailable'
  const recovery = early ? '12:02' : '12:05'

  // The outage blocks delivery in this particular history. The caller only
  // observes a timeout and cannot use this fact until it checks July.
  const timeout = design === 'direct' && outage
  const cancelled = design === 'direct' && early && !outage

  const reply =
    design === 'support'
      ? 'Request received · S-41'
      : timeout
        ? 'Checking July renewal'
        : cancelled
          ? 'July cancelled'
          : 'July already charged'

  const followUp = early ? '12:02' : '12:05'
  const reason =
    design === 'support'
      ? `${outage ? 'Support can save the case even while billing is unreachable.' : 'The reference guarantees a saved case.'} Support asks billing at ${followUp}, after the noon charge.`
      : timeout
        ? 'In this run the request never reaches billing. Its noon job still runs. The app sees a timeout, which could also mean a lost reply.'
        : cancelled
          ? 'Billing removes July from its schedule before noon. The app can promise there will be no July charge because billing confirmed the change.'
          : 'Billing recorded the charge at noon. Asking about July now gives a final answer and leaves August alone.'

  return {
    reply,
    statement: cancelled ? 'No charge' : 'Charged at noon',
    reason,
    checkAt: timeout ? recovery : undefined,
    reachedBillingAt: design === 'support' ? followUp : timeout ? undefined : tap,
  }
}
