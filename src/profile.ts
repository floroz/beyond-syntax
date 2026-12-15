import { useSyncExternalStore } from 'react'
import { decode, emptyProfile, type Profile } from './model'

const key = 'beyond-syntax.prototype.v1'
function read() {
  try {
    return { profile: decode(localStorage.getItem(key)), available: true }
  } catch {
    return { profile: emptyProfile(), available: false }
  }
}

let snapshot = read()
const subscribers = new Set<() => void>()
function publish(value: typeof snapshot) {
  snapshot = value
  for (const notify of subscribers) notify()
}
function subscribe(fn: () => void) {
  subscribers.add(fn)
  return () => {
    subscribers.delete(fn)
  }
}
window.addEventListener('storage', (event) => {
  if ((event.key === key || event.key === null) && snapshot.available) publish(read())
})

export function useProfile() {
  return useSyncExternalStore(subscribe, () => snapshot)
}

export function changeProfile(update: (profile: Profile) => Profile) {
  const profile = update(snapshot.profile)
  let available = snapshot.available
  if (available) {
    try {
      localStorage.setItem(key, JSON.stringify(profile))
    } catch {
      available = false
    }
  }
  publish({ profile, available })
}
