import { ArrowRight, BookOpen } from 'lucide-react'

export function IntroductionLink({ href, title }: { href: string; title?: string }) {
  return (
    <a className="text-link intro-link" href={href}>
      <BookOpen />
      {title ? 'Introduction to ' + title : 'Start with the introduction'}
      {!title && <ArrowRight />}
    </a>
  )
}
