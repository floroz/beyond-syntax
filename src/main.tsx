import { StrictMode, useEffect, useLayoutEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowRight, Map as MapIcon } from 'lucide-react'
import { Introduction, introductionRoute } from './Introduction'
import { Home, homeTitle, SampleRecap, sampleLesson } from './Home'
import { useLastLesson } from './lastLesson'
import { anchors, isId, type Entry } from './model'
import { lessons, sections } from './catalog'
import { LearningMap, Recap } from './Pages'
import { PreviewIndex, previewRoute } from './journey/Preview'
import { JourneyReader } from './journey/JourneyReader'
import { Prototype } from './Prototype'
import { Reader } from './Reader'

import '@fontsource/ibm-plex-mono/latin-500.css'
import './base.css'
import './labs.css'
import './pages.css'
import './home.css'
import './recap.css'
import './guide.css'
import './replication-essay.css'
import './journey/reader.css'

function updateLocation() {
  window.dispatchEvent(new Event('route'))
}
function scrollToFragment() {
  const target = document.getElementById(location.hash.slice(1))
  if (target) target.scrollIntoView()
  else window.scrollTo(0, 0)
}
function useLocation() {
  const [url, setUrl] = useState(() => new URL(location.href))
  useEffect(() => {
    function navigate(e: MouseEvent) {
      if (
        e.defaultPrevented ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.shiftKey ||
        e.button !== 0 ||
        !(e.target instanceof Element)
      )
        return
      const a = e.target.closest('a')
      if (!a || a.target || a.download || a.origin !== location.origin) return
      e.preventDefault()
      if (location.href !== a.href) history.pushState(null, '', a.href)
      updateLocation()
    }
    const change = () => setUrl(new URL(location.href))
    document.addEventListener('click', navigate)
    window.addEventListener('popstate', change)
    window.addEventListener('route', change)
    return () => {
      document.removeEventListener('click', navigate)
      window.removeEventListener('popstate', change)
      window.removeEventListener('route', change)
    }
  }, [])
  return url
}

function App() {
  const [sample, setSample] = useState<Entry>()
  const [handoff, setHandoff] = useState<Entry>()
  const url = useLocation()
  const path = url.pathname.replace(/\/+$/, '') || '/'
  const [, page, slug = ''] = path.split('/')
  const preview = previewRoute(path)
  const introduction = introductionRoute(path)
  const readerTitle = introduction ? 'Introduction to ' + introduction.title : preview?.lesson.title
  const lesson = path === '/lesson/' + slug && isId(slug) ? slug : null
  const recap = path === '/recap/' + slug && (slug === '01' || slug === '05') ? slug : null
  const guidedStep =
    lesson && lesson !== '05.08' && url.searchParams.get('view') === 'guided'
      ? (anchors.find((key) => key === url.hash.slice(1)) ?? 'situation')
      : undefined
  const home = path === '/'
  const prototype = import.meta.env.DEV && path === '/prototype'
  const currentCurriculum = home || page === 'preview'
  const mapPath = currentCurriculum ? '/preview' : '/map'
  const mapLabel = currentCurriculum ? 'Curriculum' : 'Learning map'
  const current = useLastLesson(lesson || preview ? path : null)
  const readingSampleLesson = preview?.lesson === sampleLesson
  useEffect(() => {
    if (readingSampleLesson) return () => setHandoff(undefined)
  }, [readingSampleLesson])
  useEffect(() => {
    // The legacy reader takes the prototype sample as its initial state on mount.
    if (prototype) return () => setSample(undefined)
  }, [prototype])
  useLayoutEffect(() => {
    const title = readerTitle
      ? readerTitle
      : path === '/preview'
        ? 'Lesson previews'
        : lesson
          ? lessons[lesson].title
          : recap
            ? sections[recap].title
            : page === 'map'
              ? 'Learning map'
              : home
                ? homeTitle.join(' ')
                : prototype
                  ? 'Landing page prototypes'
                  : 'Page missing'
    document.title = title + ' · Beyond Syntax'
    // Keep saved preview links working after the editorial comparison ended.
    if (page === 'preview' && url.searchParams.has('version')) {
      const canonical = new URL(url)
      canonical.searchParams.delete('version')
      history.replaceState(null, '', canonical)
    }
    // Preserve bookmarks to the earlier, paginated version of this essay.
    if (lesson === '05.08' && url.searchParams.has('view')) {
      const canonical = new URL(url)
      canonical.searchParams.delete('view')
      history.replaceState(null, '', canonical)
    }

    const target = document.getElementById(
      guidedStep ? 'guided-content' : url.hash.slice(1) || 'main',
    )
    target?.focus({ preventScroll: true })
    if (guidedStep) window.scrollTo(0, 0)
    else scrollToFragment()
  }, [url, lesson, recap, page, home, prototype, guidedStep, readerTitle, path])
  return (
    <>
      <a className="skip" href={guidedStep ? '#' + guidedStep : '#main'}>
        Skip to content
      </a>
      <header className="site-head">
        <nav className="wrap">
          <a className="brand" href="/">
            <img src="/mark.svg" alt="" width="34" height="34" />
            Beyond Syntax
          </a>
          <div className="nav-right">
            <a href={mapPath} aria-current={path === mapPath ? 'page' : undefined}>
              <MapIcon />
              {mapLabel}
            </a>
          </div>
        </nav>
      </header>
      <main className="wrap" id="main" tabIndex={-1}>
        {home ? (
          <Home current={current} onContinue={setHandoff} />
        ) : prototype ? (
          <Prototype
            current={current}
            sample={sample}
            onSample={(outcome) => setSample({ outcome })}
            onDraft={(draft) => setSample({ draft })}
          />
        ) : path === '/map' ? (
          <LearningMap current={current} />
        ) : path === '/preview' ? (
          <PreviewIndex current={current} />
        ) : introduction ? (
          <Introduction key={path} {...introduction} />
        ) : preview ? (
          <JourneyReader key={preview.lesson.slug} {...preview}>
            {readingSampleLesson && handoff && <SampleRecap sample={handoff} />}
          </JourneyReader>
        ) : lesson ? (
          <Reader
            key={lesson}
            guidedStep={guidedStep}
            id={lesson}
            initial={lesson === '05.08' ? sample : undefined}
          />
        ) : recap ? (
          <Recap section={recap} />
        ) : (
          <div className="missing">
            <h1>Page not found</h1>
            <a href="/map" className="button">
              View learning map <ArrowRight />
            </a>
          </div>
        )}
      </main>
      <footer className="wrap footer">
        <a className="brand" href="/">
          <img src="/mark.svg" width="23" height="23" alt="" />
          Beyond Syntax
        </a>
        <a href={mapPath}>
          {mapLabel} <ArrowRight />
        </a>
      </footer>
    </>
  )
}
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
