import { useHydrated } from '#ui/useHydrated'
import { Outlet, useMatches, useRouterState } from '@tanstack/react-router'
import { ArrowRight, Map as MapIcon } from 'lucide-react'
import { createContext, useContext, useEffect, useLayoutEffect, useState } from 'react'
import { sampleLesson } from './Home'
import type { Run } from './features/replication-example/model'
import { useLastLesson } from './lastLesson'
import { PageHead } from './PageHead'
import { curriculumLink } from './journey/routes'
import { ReadingBoundary } from './features/lesson-tools/ReadingBoundary'
import { SiteLink } from '#ui/SiteLink'

function useSession() {
  const [handoff, setHandoff] = useState<Run>()
  const current = useLastLesson()
  return { handoff, setHandoff, current }
}

const Session = createContext<ReturnType<typeof useSession> | null>(null)

export function useReadingSession() {
  const session = useContext(Session)
  if (!session) throw new Error('Missing reading session')
  return session
}

export function App() {
  const session = useSession()
  const { setHandoff } = session
  const { pathname, searchStr, hash } = useRouterState({
    select: (state) => state.resolvedLocation ?? state.location,
  })
  const path = pathname.replace(/\/+$/, '') || '/'
  const matchedPath = useMatches({ select: (matches) => matches.at(-1)?.pathname })
  const hydrated = useHydrated()
  const readingSampleLesson = matchedPath === curriculumLink(sampleLesson)
  useEffect(() => {
    if (readingSampleLesson) return () => setHandoff(undefined)
  }, [readingSampleLesson, setHandoff])
  useLayoutEffect(() => {
    if (!hydrated) return
    const target = document.getElementById(hash || 'main')
    target?.focus({ preventScroll: true })
    if (hash && target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [hydrated, path, searchStr, hash])

  return (
    <Session.Provider value={session}>
      <PageHead path={path} />
      <SiteLink className="skip" href="#main">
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
