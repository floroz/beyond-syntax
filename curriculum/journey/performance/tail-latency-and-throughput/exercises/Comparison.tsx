import { useSyncExternalStore, type ComponentType } from 'react'
import { flushSync } from 'react-dom'
import './comparison.css'

function subscribe(update: () => void) {
  window.addEventListener('tournament-version', update)
  window.addEventListener('popstate', update)
  return () => {
    window.removeEventListener('tournament-version', update)
    window.removeEventListener('popstate', update)
  }
}

function isLive() {
  return new URLSearchParams(location.search).get('version') === 'live'
}

export function Comparison({ Original, Live }: { Original: ComponentType; Live: ComponentType }) {
  const live = useSyncExternalStore(subscribe, isLive)
  function change(button: HTMLButtonElement, version: string) {
    const top = button.getBoundingClientRect().top
    const url = new URL(location.href)
    url.searchParams.set('version', version)
    history.replaceState(history.state, '', url)
    // The other exercise may grow above the reader. Keep this control in place.
    flushSync(() => window.dispatchEvent(new Event('tournament-version')))
    window.scrollBy({ top: button.getBoundingClientRect().top - top, behavior: 'instant' })
  }

  return (
    <>
      <div className="tl-comparison" role="group" aria-label="Compare both exercises">
        <span>Both exercises</span>
        <button aria-pressed={!live} onClick={(event) => change(event.currentTarget, 'original')}>
          Original
        </button>
        <button aria-pressed={live} onClick={(event) => change(event.currentTarget, 'live')}>
          Live
        </button>
      </div>
      {live ? <Live /> : <Original />}
    </>
  )
}
