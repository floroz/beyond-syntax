export const scopes = ['Whole server', 'Per file', 'File + start'] as const
export type Scope = (typeof scopes)[number]

export function claims(scope: Scope, start: number) {
  function key(file: string, offset: number) {
    if (scope === 'Whole server') return 'the whole server'
    return scope === 'Per file' ? `the ${file}` : `${file} · start ${offset}`
  }

  // The first token check is slow. An independent request can finish before it returns.
  const held = key('video', 0)
  const videoWaits = key('video', start) === held
  const photoWaits = key('photo', 0) === held
  const overlap = Math.max(0, Math.min(1000, start + 1000) - Math.max(0, start))
  const refused = videoWaits && overlap > 0
  return { held, videoWaits, photoWaits, overlap, refused }
}
