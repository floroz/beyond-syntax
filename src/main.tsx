import { StrictMode, useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowRight, Map as MapIcon, UserRound } from 'lucide-react'
import { Home } from './Home'
import { changeProfile, useProfile } from './profile'
import { anchors, isId, updateEntry, type Entry } from './model'
import { homeTitle, lessons, sections } from './catalog'
import { LearningMap, Recap } from './Pages'
import { PreviewIndex, previewRoute } from './journey/Preview'
import { JourneyReader } from './journey/JourneyReader'
import { Reader } from './Reader'
import { Modal } from './Modal'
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

function Identity({
  name,
  save,
  close,
  available,
}: {
  name?: string
  save: (s: string) => void
  close: () => void
  available: boolean
}) {
  const [value, setValue] = useState(name ?? '')
  const first = name === undefined
  return (
    <Modal title="Your profile" close={close}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          save(value.trim())
        }}
      >
        <div className="eyebrow">
          <span className="slashes" />
          {first ? 'Before you begin' : 'Your profile'}
        </div>
        <h2>{first ? 'What should we call you?' : 'Your display name'}</h2>
        <p>
          {available
            ? 'Your name, notes and progress stay in this browser on this device. No account needed.'
            : 'Storage is unavailable. Your name, notes and progress will disappear when you reload.'}
        </p>
        <label htmlFor="name">
          Display name <span>(optional)</span>
        </label>
        <input
          id="name"
          autoComplete="nickname"
          autoFocus
          maxLength={40}
          placeholder="Your name"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <div className="actions">
          <button type="submit" className="button">
            {first ? 'Start lesson' : 'Save changes'}
            <ArrowRight />
          </button>
          <button type="button" className="text-link" onClick={close}>
            {first ? 'Skip for now' : 'Cancel'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

function App() {
  const { profile, available } = useProfile()
  const [editing, setEditing] = useState(false)
  const url = useLocation()
  const path = url.pathname.replace(/\/+$/, '') || '/'
  const [, page, slug = ''] = path.split('/')
  const preview = previewRoute(path)
  const previewTitle = preview?.lesson.title
  const lesson = path === '/lesson/' + slug && isId(slug) ? slug : null
  const recap = path === '/recap/' + slug && (slug === '01' || slug === '05') ? slug : null
  const guidedStep =
    lesson && lesson !== '05.08' && url.searchParams.get('view') === 'guided'
      ? (anchors.find((key) => key === url.hash.slice(1)) ?? 'situation')
      : undefined
  const first = Boolean((lesson || preview) && profile.name === undefined)
  const home = path === '/' || (import.meta.env.DEV && path === '/prototype')
  const record = useCallback(
    (patch: Entry) => {
      if (lesson) changeProfile((old) => updateEntry(old, lesson, patch))
    },
    [lesson],
  )
  useLayoutEffect(() => {
    if (lesson && !first)
      record(guidedStep ? { guided: true, anchor: guidedStep } : { guided: false })
  }, [lesson, first, record, guidedStep])
  useLayoutEffect(() => {
    const title = previewTitle
      ? previewTitle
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
    // Preserve bookmarks to the earlier, paginated version of this essay.
    if (lesson === '05.08' && url.searchParams.has('view')) {
      const canonical = new URL(url)
      canonical.searchParams.delete('view')
      history.replaceState(null, '', canonical)
    }
    if (!first) {
      const target = document.getElementById(
        guidedStep ? 'guided-content' : url.hash.slice(1) || 'main',
      )
      target?.focus({ preventScroll: true })
      if (guidedStep) window.scrollTo(0, 0)
      else scrollToFragment()
    }
  }, [url, first, lesson, recap, page, home, guidedStep, previewTitle, path])
  function save(name: string) {
    setEditing(false)
    changeProfile((old) => ({ ...old, name }))
  }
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
            <span />
            <button aria-label="Your profile" className="profile" onClick={() => setEditing(true)}>
              {profile.name ? Array.from(profile.name)[0]?.toUpperCase() : <UserRound />}
            </button>
          </div>
        </nav>
      </header>
      {!available && (
        <div className="alert" role="status">
          Browser storage unavailable. Progress and notes will last until you reload.
        </div>
      )}
      <main className="wrap" id="main" tabIndex={-1}>
        {home ? (
          <Home
            profile={profile}
            onSample={(sample) =>
              changeProfile((old) => ({ ...old, sample, sampleDraft: undefined }))
            }
            onDraft={(sampleDraft) => changeProfile((old) => ({ ...old, sampleDraft }))}
          />
        ) : path === '/map' ? (
          <LearningMap profile={profile} edit={() => setEditing(true)} />
        ) : path === '/preview' ? (
          <PreviewIndex profile={profile} />
        ) : preview ? (
          <JourneyReader
            key={preview.lesson.slug}
            {...preview}
            enabled={!first}
            entry={profile.preview?.[preview.lesson.slug]}
          />
        ) : lesson ? (
          <Reader
            key={lesson}
            fromSample={lesson === '05.08' && Boolean(profile.sample || profile.sampleDraft)}
            guidedStep={guidedStep}
            id={lesson}
            entry={
              lesson === '05.08' && (profile.sample || profile.sampleDraft)
                ? updateEntry(profile, lesson, {}).entries[lesson]
                : profile.entries[lesson]
            }
            enabled={!first}
            record={record}
            available={available}
          />
        ) : recap ? (
          <Recap section={recap} profile={profile} />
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
      {(first || editing) && (
        <Identity
          available={available}
          save={save}
          name={first ? undefined : (profile.name ?? '')}
          close={() => (first ? save('') : setEditing(false))}
        />
      )}
    </>
  )
}
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
