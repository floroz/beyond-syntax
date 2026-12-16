export const rates = [8, 12] as const
export const maintenance = 9600
export const ordinary = 12000
export const restoreMonth = 6
export const projectMonths = 4
export const startingPeak = 6400
export const daysPerMonth = 30

export function peak(rate: number, months: number, initial = startingPeak) {
  return initial * (1 + rate / 100) ** months
}

export function booking(rate: number, start: number, initial = startingPeak) {
  const end = start + projectMonths
  const crossing = Math.log(maintenance / initial) / Math.log(1 + rate / 100)
  const first = Math.min(restoreMonth, crossing)
  return {
    end,
    demand: peak(rate, end, initial),
    crossing,
    first,
    latest: first - projectMonths,
    margin: first - end,
  }
}

export function evening(rate: number, event: boolean, moved: boolean) {
  const month = 3 + (event ? 0 : 1 / daysPerMonth)
  const limit = event === moved ? ordinary : maintenance
  const demand = peak(rate, month) * (event ? 1.2 : 1)
  return { demand, limit, margin: limit - demand }
}

export type Proposal = 'lookup' | 'scan'

export function savings(month: number, proposal: Proposal) {
  const original = peak(12, month)
  const revised = proposal === 'lookup' ? peak(12, month, startingPeak - 300) : original - 300
  return { original, revised, removed: original - revised, margin: maintenance - revised }
}

export function format(value: number, digits = 0) {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
}
