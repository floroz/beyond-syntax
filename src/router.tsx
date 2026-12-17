import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  notFound,
  redirect,
} from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { App, useReadingSession } from './App'
import { Home, sampleLesson } from './Home'
import { Introduction, introductionRoute } from './Introduction'
import { Recap } from './Pages'
import { Prototype } from './Prototype'
import { origin } from './PageHead'
import { Reader } from './Reader'
import { SiteLink } from '#ui/SiteLink'
import { SampleRecap } from './features/replication-example/Example'
import { Curriculum } from './journey/Curriculum'
import { JourneyReader } from './journey/JourneyReader'
import { aliases, lessonRoute } from './journey/routes'
import { isId } from './model'

function MissingPage() {
  return (
    <div className="missing">
      <h1>Page not found</h1>
      <SiteLink href="/curriculum" className="button">
        View curriculum <ArrowRight />
      </SiteLink>
    </div>
  )
}

const root = createRootRoute({
  component: App,
  notFoundComponent: MissingPage,
  beforeLoad: ({ location }) => {
    const url = new URL(location.href, origin)
    if (canonicalize(url)) {
      throw redirect({ href: url.pathname + url.search + url.hash, replace: true })
    }
  },
})

const home = createRoute({
  getParentRoute: () => root,
  path: '/',
  component: function HomePage() {
    const { current, setHandoff } = useReadingSession()
    return <Home current={current} onContinue={setHandoff} />
  },
})

const curriculum = createRoute({
  getParentRoute: () => root,
  path: '/curriculum',
  component: function CurriculumPage() {
    return <Curriculum current={useReadingSession().current} />
  },
})

function loadCurriculumEntry(path: string) {
  const introduction = introductionRoute(path)
  if (introduction) return { introduction }
  const journey = lessonRoute(path)
  if (journey) return { journey }
  throw notFound()
}

function CurriculumEntry({ journey, introduction }: ReturnType<typeof loadCurriculumEntry>) {
  const { handoff } = useReadingSession()
  if (introduction) return <Introduction {...introduction} />
  return (
    <JourneyReader {...journey}>
      {journey.lesson === sampleLesson && handoff && <SampleRecap sample={handoff} />}
    </JourneyReader>
  )
}

const curriculumSection = createRoute({
  getParentRoute: () => root,
  path: '/curriculum/$section',
  loader: ({ params }) => loadCurriculumEntry('/curriculum/' + params.section),
  component: function CurriculumSectionPage() {
    return <CurriculumEntry {...curriculumSection.useLoaderData()} />
  },
})

const curriculumLesson = createRoute({
  getParentRoute: () => root,
  path: '/curriculum/$section/$lesson',
  loader: ({ params }) =>
    loadCurriculumEntry('/curriculum/' + params.section + '/' + params.lesson),
  component: function CurriculumLessonPage() {
    return <CurriculumEntry {...curriculumLesson.useLoaderData()} />
  },
})

const discipline = createRoute({
  getParentRoute: () => root,
  path: '/discipline/$id',
  loader: ({ params }) => {
    const introduction = introductionRoute('/discipline/' + params.id)
    if (!introduction) throw notFound()
    return introduction
  },
  component: function DisciplinePage() {
    return <Introduction {...discipline.useLoaderData()} />
  },
})

const lesson = createRoute({
  getParentRoute: () => root,
  path: '/lesson/$id',
  loader: ({ params }) => {
    if (!isId(params.id)) throw notFound()
    return params.id
  },
  component: function LessonPage() {
    const id = lesson.useLoaderData()
    const { guidedStep, sample } = useReadingSession()
    return <Reader id={id} guidedStep={guidedStep} initial={id === '05.08' ? sample : undefined} />
  },
})

const recap = createRoute({
  getParentRoute: () => root,
  path: '/recap/$id',
  loader: ({ params }) => {
    if (params.id !== '01' && params.id !== '05') throw notFound()
    return params.id
  },
  component: function RecapPage() {
    return <Recap section={recap.useLoaderData()} />
  },
})

const prototype = createRoute({
  getParentRoute: () => root,
  path: '/prototype',
  component: function PrototypePage() {
    const { current, sample, setSample } = useReadingSession()
    return (
      <Prototype
        current={current}
        sample={sample}
        onSample={(outcome) => setSample({ outcome })}
        onDraft={(draft) => setSample({ draft })}
      />
    )
  },
})

// Match legacy aliases so a client-side navigation can redirect as well as a direct request.
const legacy = createRoute({
  getParentRoute: () => root,
  path: '$',
  loader: () => {
    throw notFound()
  },
})

const routeTree = root.addChildren([
  home,
  curriculum,
  curriculumSection,
  curriculumLesson,
  discipline,
  lesson,
  recap,
  legacy,
  ...(import.meta.env.DEV ? [prototype] : []),
])

export function canonicalize(url: URL) {
  const path = url.pathname.replace(/\/+$/, '') || '/'
  const alias = aliases.get(path)
  if (alias) url.pathname = alias
  const canonicalPath = alias ?? path
  const obsoleteParam =
    canonicalPath === '/curriculum' || canonicalPath.startsWith('/curriculum/')
      ? 'version'
      : canonicalPath === '/lesson/05.08'
        ? 'view'
        : undefined
  if (obsoleteParam && url.searchParams.has(obsoleteParam)) {
    url.searchParams.delete(obsoleteParam)
    return true
  }
  return !!alias
}

export function createAppRouter(path?: string) {
  return createRouter({
    routeTree,
    caseSensitive: true,
    history: path === undefined ? undefined : createMemoryHistory({ initialEntries: [path] }),
  })
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof createAppRouter>
  }
}
