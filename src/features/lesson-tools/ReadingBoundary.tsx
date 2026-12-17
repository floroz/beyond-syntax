import { SiteLink } from '#ui/SiteLink'
import { Component, type ReactNode } from 'react'
import { Button } from '#ui/Button'

export class ReadingBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false, retrying: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  async retry() {
    this.setState({ retrying: true })
    const page = location.href
    // WebKit can reuse a failed preload across reloads. Refresh those files first.
    const failed = document.querySelectorAll<HTMLLinkElement>(
      'link[rel="modulepreload"][data-failed]',
    )
    await Promise.allSettled(
      Array.from(failed, async ({ href }) => {
        if (new URL(href).origin !== location.origin) return
        const response = await fetch(href, { cache: 'reload', signal: AbortSignal.timeout(3000) })
        await response.arrayBuffer()
      }),
    )
    // A rejected dynamic import is cached for the lifetime of the document.
    if (location.href === page) location.reload()
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="missing" role="alert">
        <h1>We couldn’t load this page.</h1>
        <div className="actions">
          <Button variant="primary" disabled={this.state.retrying} onClick={() => this.retry()}>
            {this.state.retrying ? 'Retrying…' : 'Try again'}
          </Button>
          <SiteLink className="text-link" href="/curriculum">
            Return to curriculum
          </SiteLink>
        </div>
      </div>
    )
  }
}
