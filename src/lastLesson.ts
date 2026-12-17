import { useLayoutEffect, useSyncExternalStore } from 'react'
import { lessonNumber, lessons } from './catalog'
import { previewRoute } from './journey/Preview'
import { isId } from './model'

const key = 'beyond-syntax.lastLesson'
export type LastLesson = { path: string; label: string }

function resolve(path: string | null): LastLesson | undefined {
  if (!path) return
  const id = path.slice('/lesson/'.length)
  if (path.startsWith('/lesson/') && isId(id))
    return { path, label: `lesson ${lessonNumber(id)} · ${lessons[id].title}` }
  const preview = previewRoute(path)
  if (preview) return { path, label: preview.lesson.title }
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
  return resolve(last)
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
