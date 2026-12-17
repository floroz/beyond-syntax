import { useHydrated } from '#ui/useHydrated'
import { Outlet, useMatches, useRouterState } from '@tanstack/react-router'
import { ArrowRight, Map as MapIcon } from 'lucide-react'
import { createContext, useContext, useEffect, useLayoutEffect, useState } from 'react'
import { sampleLesson } from './Home'
import type { Run } from './features/replication-example/model'
import { useLastLesson } from './lastLesson'
import { anchors, isId, type Entry } from './model'
import { PageHead } from './PageHead'
import { curriculumLink } from './journey/routes'
import { ReadingBoundary } from './features/lesson-tools/ReadingBoundary'
import { SiteLink } from '#ui/SiteLink'

function useSession() {
  const [sample, setSample] = useState<Entry>()
  const [handoff, setHandoff] = useState<Run>()
  const current = useLastLesson()
  return { sample, setSample, handoff, setHandoff, current }
}

const Session = createContext<
  | (ReturnType<typeof useSession> & {
      guidedStep: (typeof anchors)[number] | undefined
    })
  | null
>(null)

export function useReadingSession() {
  const session = useContext(Session)
  if (!session) throw new Error('Missing reading session')
  return session
}

export function App() {
  const session = useSession()
  const { setSample, setHandoff } = session
  const { pathname, searchStr, hash } = useRouterState({
    select: (state) => state.resolvedLocation ?? state.location,
  })
  const path = pathname.replace(/\/+$/, '') || '/'
  const matchedPath = useMatches({ select: (matches) => matches.at(-1)?.pathname })
  const hydrated = useHydrated()
  // The static document and its first hydration pass render the full essay.
  const guidedStep =
    hydrated &&
    path.startsWith('/lesson/') &&
    isId(path.slice('/lesson/'.length)) &&
    path !== '/lesson/05.08' &&
    new URLSearchParams(searchStr).get('view') === 'guided'
      ? (anchors.find((key) => key === hash) ?? 'situation')
      : undefined
  const readingSampleLesson = matchedPath === curriculumLink(sampleLesson)
  const prototype = matchedPath === '/prototype'
  useEffect(() => {
    if (readingSampleLesson) return () => setHandoff(undefined)
  }, [readingSampleLesson, setHandoff])
  useEffect(() => {
    if (prototype) return () => setSample(undefined)
  }, [prototype, setSample])
  useLayoutEffect(() => {
    if (!hydrated) return
    const target = document.getElementById(guidedStep ? 'guided-content' : hash || 'main')
    target?.focus({ preventScroll: true })
    if (!guidedStep && hash && target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [hydrated, path, searchStr, hash, guidedStep])

  return (
    <Session.Provider value={{ ...session, guidedStep }}>
      <PageHead path={path} />
      <SiteLink className="skip" href={guidedStep ? '#' + guidedStep : '#main'}>
        Skip to content
      </SiteLink>
      <header className="site-head">
        <nav className="wrap">
          <SiteLink className="brand" href="/">
            <img src="/mark.svg" alt="" width="34" height="34" />
            Beyond Syntax
          </SiteLink>
          <div className="nav-right">
            <SiteLink href="/curriculum" aria-current={path === '/curriculum' ? 'page' : undefined}>
              <MapIcon />
              Curriculum
            </SiteLink>
          </div>
        </nav>
      </header>
      <main
        className="wrap"
        data-pending-controls={hydrated ? undefined : true}
        id="main"
        tabIndex={-1}
      >
        <ReadingBoundary key={matchedPath}>
          <Outlet />
        </ReadingBoundary>
      </main>
      <footer className="wrap footer">
        <SiteLink className="brand" href="/">
          <img src="/mark.svg" width="23" height="23" alt="" />
          Beyond Syntax
        </SiteLink>
        <SiteLink href="/curriculum">
          Curriculum <ArrowRight />
        </SiteLink>
      </footer>
    </Session.Provider>
  )
}
