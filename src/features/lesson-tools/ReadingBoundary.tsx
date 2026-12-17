import { SiteLink } from '#ui/SiteLink'
import { Component, type ReactNode } from 'react'
import { Button } from '#ui/Button'

export class ReadingBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    // A rejected dynamic import is cached for the lifetime of the document.
    return (
      <div className="missing" role="alert">
        <h1>We couldn’t load this page.</h1>
        <div className="actions">
          <Button variant="primary" onClick={() => location.reload()}>
            Try again
          </Button>
          <SiteLink className="text-link" href="/curriculum">
            Return to curriculum
          </SiteLink>
        </div>
      </div>
    )
  }
}
