import { useLayoutEffect, useSyncExternalStore } from 'react'
import { lessonRoute, aliases } from './journey/routes'

const key = 'beyond-syntax.lastLesson'
export type LastLesson = { path: string; label: string }

function resolve(path: string | null): LastLesson | undefined {
  if (!path) return
  const canonical = aliases.get(path) ?? path
  const route = lessonRoute(canonical)
  if (route) return { path: canonical, label: route.lesson.title }
}

let temporary: string | undefined
function read() {
  try {
    return temporary ?? localStorage.getItem(key)
  } catch {
    return null
  }
}

function subscribe(refresh: () => void) {
  window.addEventListener('storage', refresh)
  return () => window.removeEventListener('storage', refresh)
}

export function useLastLesson() {
  const last = useSyncExternalStore(subscribe, read, () => null)
  const lesson = resolve(last)
  useLayoutEffect(() => {
    if (!last || lesson) return
    try {
      if (localStorage.getItem(key) === last) localStorage.removeItem(key)
    } catch {
      // Storage can be disabled between reading and removing a stale bookmark.
    }
  }, [last, lesson])
  return lesson
}

// Only a mounted reader can replace Resume. Pending or failed routes never get here.
export function useRememberLesson(path: string) {
  useLayoutEffect(() => {
    try {
      localStorage.setItem(key, path)
      temporary = undefined
    } catch {
      temporary = path
    }
  }, [path])
}
