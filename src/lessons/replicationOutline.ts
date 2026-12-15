const outline = [
  {
    id: 'situation',
    title: 'How replication works',
    children: [
      { id: 'replay', title: 'Following a write' },
      { id: 'lag', title: 'Measuring lag' },
    ],
  },
  { id: 'decision', title: 'Reading after a write', children: [] },
  {
    id: 'trade-off',
    title: 'Session guarantees',
    children: [
      { id: 'markers', title: 'Commit markers' },
      { id: 'pause', title: 'Testing a fixed pause' },
      { id: 'deadline', title: 'Limiting the wait' },
    ],
  },
  { id: 'practice', title: 'A different reader', children: [] },
  { id: 'end', title: 'Choosing a read policy', children: [] },
] as const

export const chapters = outline.map((chapter, i) => ({
  ...chapter,
  number: String(i + 1),
  children: chapter.children.map((child, j) => ({ ...child, number: `${i + 1}.${j + 1}` })),
}))
type Chapter = (typeof chapters)[number]
export type Topic = Chapter | Chapter['children'][number]
export const topics = chapters.flatMap<Topic>((chapter) => [chapter, ...chapter.children])
