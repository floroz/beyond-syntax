declare module '*.md?journey' {
  const sequence: {
    slug: string
    title: string
    summary?: string
    lessons: import('./catalog').LessonOutline[]
    original?: import('./catalog').LessonOutline[]
  }[]
  export default sequence
}
