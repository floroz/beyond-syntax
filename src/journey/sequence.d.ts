declare module '*.md?journey' {
  const sequence: {
    slug: string
    title: string
    lessons: import('./catalog').LessonOutline[]
  }[]
  export default sequence
}
