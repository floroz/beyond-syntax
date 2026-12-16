export type Design = 'list' | 'number' | 'check'

export const saved = { start: 14 * 60, end: 15 * 60 }
export const duration = 30
export const rest = 15
export const from = 13 * 60
export const until = 16 * 60

export function clock(minutes: number) {
  return Math.floor(minutes / 60) + ':' + String(minutes % 60).padStart(2, '0')
}

export function checkedWindow(design: Design) {
  return {
    start: saved.start - (design === 'check' ? rest : 0),
    end: saved.end + (design === 'list' ? 0 : rest),
  }
}

export function compare(design: Design, start: number) {
  const end = start + duration
  const gap = Math.max(saved.start - end, start - saved.end)
  const overlap = Math.min(end, saved.end) - Math.max(start, saved.start)
  const form = overlap > 0 ? 'Overlap' : gap < rest ? 'Short break' : 'All clear'
  const window = checkedWindow(design)
  const importer =
    design === 'check' || overlap > 0
      ? form
      : end > window.start && start < window.end
        ? 'Short break'
        : 'All clear'
  const spacing = overlap > 0 ? `${overlap} min overlap` : `${gap} min break`
  const explanation =
    overlap > 0
      ? 'Both paths catch work during the saved hour. Move the proposal outside it to test the rest rule.'
      : gap >= rest
        ? 'The break meets the 15-minute minimum. Both paths give the all clear.'
        : design === 'check'
          ? 'Both paths call checkBreaks. It counts from the earlier finish, so it catches short breaks on either side.'
          : design === 'list'
            ? 'The importer looks only for overlapping work. It misses the short break the form catches.'
            : end <= saved.start
              ? `The importer adds rest only after 15:00. The form counts from ${clock(end)} and sees that rest should last until ${clock(end + rest)}.`
              : 'The importer extends the saved finish to 15:15 for this check. It catches the short break on this side.'
  return {
    form,
    importer,
    spacing,
    explanation,
    shortage: overlap > 0 ? 0 : Math.max(0, rest - gap),
  }
}
