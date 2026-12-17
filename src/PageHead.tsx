import { lessons, published } from './catalog'
import { journeys } from './journey/catalog'
import { previewLink } from './journey/Preview'

export const origin = 'https://beyond-syntax.pages.dev'

export type Page = {
  title: string
  description: string
  section?: string
  question?: string
}

export const pages = new Map<string, Page>([
  [
    '/',
    {
      title: 'Interactive software engineering lessons',
      description:
        'Practice software engineering decisions in short interactive essays. Change a constraint, see how the system responds and explain the trade-offs.',
    },
  ],
  [
    '/preview',
    {
      title: 'Software engineering curriculum',
      description:
        'Explore lessons on software design, concurrency, data, performance, distributed systems and reliability. Start with a question from your own work.',
    },
  ],
  [
    '/map',
    {
      title: 'Learning map',
      description:
        'Explore earlier interactive essays on problem framing, replication lag and retry amplification, with discipline introductions, recaps and credits.',
    },
  ],
])

for (const group of journeys) {
  const section = group.slug
  if (group.Introduction && group.summary) {
    pages.set(previewLink(group), {
      title: 'Introduction to ' + group.title,
      description: group.summary,
      section,
    })
  }
  for (const lesson of group.lessons) {
    const { title, question } = lesson
    pages.set(previewLink(lesson), {
      title,
      section,
      question,
      description: question ?? group.summary ?? title,
    })
  }
}

for (const group of published) {
  const section = group.id
  pages.set('/discipline/' + section, {
    title: 'Introduction to ' + group.title,
    description: group.summary,
    section,
  })
  pages.set('/recap/' + section, {
    title: group.title + ' recap and credits',
    description: group.recap,
    section,
  })
  for (const id of group.lessons) {
    const { title, question } = lessons[id]
    pages.set('/lesson/' + id, { title, description: question, section, question })
  }
}

export function imagePath(path: string) {
  return '/og' + (path === '/' ? '/home' : path) + '.png'
}

export function PageHead({ path }: { path: string }) {
  const page = pages.get(path)
  if (!page) {
    const prototype = import.meta.env.DEV && path === '/prototype'
    return (
      <>
        <title>
          {(prototype ? 'Landing page prototypes' : 'Page not found') + ' · Beyond Syntax'}
        </title>
        <meta name="robots" content="noindex" />
      </>
    )
  }
  const url = origin + path
  const title = page.title + ' · Beyond Syntax'
  const image = origin + imagePath(path)
  const alt = page.question ? title + '. ' + page.question : title
  const type = page.section ? 'article' : 'website'
  const schema = {
    '@context': 'https://schema.org',
    '@type':
      path === '/'
        ? 'WebSite'
        : page.question
          ? 'LearningResource'
          : page.section
            ? 'Article'
            : 'CollectionPage',
    name: path === '/' ? 'Beyond Syntax' : page.title,
    description: page.description,
    url,
    image,
    inLanguage: 'en',
  }
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={page.description} />
      <link rel="canonical" href={url} />
      <meta name="robots" content="max-image-preview:large" />
      <meta property="og:site_name" content="Beyond Syntax" />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={alt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={alt} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll('<', '\\u003c') }}
      />
    </>
  )
}
