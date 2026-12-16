export const retryAt = 6
export const expiresAt = 24
export const forgetAt = retryAt + 24

// Both requests use M7 and identical content. The retry has already been
// accepted. The provider makes each decision as the request arrives.
export function receiveOriginal(hour: number, enforceExpiry: boolean) {
  if (enforceExpiry && hour >= expiresAt) {
    return {
      decision: 'Expired',
      copies: 1,
      reason: `The provider rejects the original at hour ${hour}. The deadline was hour ${expiresAt}. The retry accepted at hour ${retryAt} still counts.`,
    }
  }
  if (hour < forgetAt) {
    return {
      decision: 'Returns #81',
      copies: 1,
      reason: `At hour ${hour} the provider still remembers M7 from hour ${retryAt}. It returns the same confirmation without accepting another copy.`,
    }
  }
  return {
    decision: 'Accepts #82',
    copies: 2,
    reason: `The provider forgets the first acceptance at hour ${forgetAt}. With no expiry to check, it accepts M7 again at hour ${hour}.`,
  }
}
