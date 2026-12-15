// Editorial estimates for one pass, including the suggested interactions.
// Each entry budgets only its own prose and activity, before any subsections.
const outline = [
  {
    id: 'situation',
    title: 'How replication works',
    seconds: 60,
    children: [
      { id: 'replay', title: 'Following a write', seconds: 30 },
      { id: 'lag', title: 'Measuring lag', seconds: 30 },
    ],
  },
  { id: 'decision', title: 'Reading after a write', seconds: 60, children: [] },
  {
    id: 'trade-off',
    title: 'Session guarantees',
    seconds: 30,
    children: [
      { id: 'markers', title: 'Commit markers', seconds: 30 },
      { id: 'pause', title: 'Testing a fixed pause', seconds: 60 },
      { id: 'deadline', title: 'Limiting the wait', seconds: 30 },
    ],
  },
  { id: 'practice', title: 'A different reader', seconds: 60, children: [] },
  { id: 'end', title: 'Choosing a read policy', seconds: 30, children: [] },
] as const

export const chapters = outline.map((chapter, i) => ({
  ...chapter,
  number: String(i + 1),
  seconds: chapter.children.reduce<number>((sum, child) => sum + child.seconds, chapter.seconds),
  children: chapter.children.map((child, j) => ({ ...child, number: `${i + 1}.${j + 1}` })),
}))
type Chapter = (typeof chapters)[number]
export type Topic = Chapter | Chapter['children'][number]
export const topics = chapters.flatMap<Topic>((chapter) => [chapter, ...chapter.children])
export const lessonSeconds = chapters.reduce((sum, chapter) => sum + chapter.seconds, 0)
