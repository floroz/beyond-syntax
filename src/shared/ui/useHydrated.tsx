import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

// Each Suspense boundary becomes interactive independently of the page around it.
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
}
