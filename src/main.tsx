import { StrictMode, useEffect, useLayoutEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowRight, Map as MapIcon } from 'lucide-react'
import { Introduction, introductionRoute } from './Introduction'
import { Home } from './Home'
import { useLastLesson } from './lastLesson'
import { anchors, isId, type Entry } from './model'
import { homeTitle, lessons, sections } from './catalog'
import { LearningMap, Recap } from './Pages'
import { PreviewIndex, previewRoute } from './journey/Preview'
import { JourneyReader } from './journey/JourneyReader'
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
  const home = path === '/' || (import.meta.env.DEV && path === '/prototype')
  const current = useLastLesson(lesson || preview ? path : null)
  useEffect(() => {
    // The destination reader takes the sample as its initial state on mount.
    if (home) return () => setSample(undefined)
  }, [home])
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
  }, [url, lesson, recap, page, home, guidedStep, readerTitle, path])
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
            <a href="/map" aria-current={path === '/map' ? 'page' : undefined}>
              <MapIcon />
              Learning map
            </a>
          </div>
        </nav>
      </header>
      <main className="wrap" id="main" tabIndex={-1}>
        {home ? (
          <Home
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
          <JourneyReader key={preview.lesson.slug} {...preview} />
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
        <a href="/map">
          Learning map <ArrowRight />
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
