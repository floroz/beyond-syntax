export const routes = ['Replica now', 'Primary', 'Wait for replica'] as const
export const lags = [80, 360] as const
export type Reader = 'Editor' | 'Visitor'
export type Route = 0 | 1 | 2
export type Run = { reader: Reader; route: Route; lag: (typeof lags)[number] }

export const initialRun: Run = { reader: 'Editor', route: 0, lag: 80 }

export function read({ reader, route, lag }: Run) {
  // The immediate query fixes its view before replay. A gated query starts after replay.
  const wait = route === 2 ? lag : 0
  const query = route === 1 ? 120 : 12
  const city = route === 0 ? 'Leeds' : 'York'
  return {
    wait,
    query,
    city,
    time: wait + query,
    usable: reader === 'Visitor' || city === 'York',
    primary: route === 1,
  }
}
