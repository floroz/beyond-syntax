import { useHydrated } from '#ui/useHydrated'
import { Alert } from '#ui/Alert'
import { Component, lazy, Suspense, useId, type ComponentType, type ReactNode } from 'react'
import './exercise.css'

// Keep component identity stable across renders. Only mounted components load their code.
const modules = import.meta.glob<{ default: ComponentType }>([
  '/curriculum/journey/**/exercises/*/Exercise.tsx',
  '/curriculum/journey/**/illustrations/*/Illustration.tsx',
])
const implementations = Object.fromEntries(
  Object.entries(modules).map(([path, load]) => [path, lazy(load)]),
)

function exercisePath(slug: string, id: string) {
  return `/curriculum/journey/${slug}/exercises/${id}/Exercise.tsx`
}

export function hasExercise(slug: string, id: string) {
  return implementations[exercisePath(slug, id)] !== undefined
}

// A failed component should leave the rest of the essay usable.
class EmbedBoundary extends Component<{ kind: string; children: ReactNode }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? (
      <Alert role="alert">
        This {this.props.kind} couldn’t run. You can keep reading or reload to try again.
      </Alert>
    ) : (
      this.props.children
    )
  }
}

function ExerciseContent({ children }: { children: ReactNode }) {
  const ready = useHydrated()
  return (
    <div className="exercise-content" data-pending-controls={ready ? undefined : true}>
      {!ready && <span className="exercise-loading">Loading exercise…</span>}
      {children}
    </div>
  )
}

type HostProps = { slug: string; id: string; title: string }

export function ExerciseHost({ slug, id, title }: HostProps) {
  const Exercise = implementations[exercisePath(slug, id)]
  const titleId = useId()
  return (
    <figure
      className="journey-exercise"
      id={`exercise-${id}`}
      tabIndex={-1}
      aria-labelledby={titleId}
    >
      <figcaption>
        <span className="eyebrow">Exercise</span>
        <strong id={titleId}>{title}</strong>
      </figcaption>
      {Exercise ? (
        <EmbedBoundary kind="exercise" key={`${slug}/${id}`}>
          <Suspense fallback={<p role="status">Loading exercise…</p>}>
            <ExerciseContent>
              <Exercise />
            </ExerciseContent>
          </Suspense>
        </EmbedBoundary>
      ) : (
        <p className="exercise-missing">This exercise isn’t available yet. You can keep reading.</p>
      )}
    </figure>
  )
}

export function IllustrationHost({ slug, id }: { slug: string; id: string }) {
  const Illustration =
    implementations[`/curriculum/journey/${slug}/illustrations/${id}/Illustration.tsx`]
  return (
    <div className="journey-illustration" id={`illustration-${id}`} tabIndex={-1}>
      {Illustration ? (
        <EmbedBoundary kind="illustration" key={`${slug}/${id}`}>
          <Suspense fallback={<p role="status">Loading illustration…</p>}>
            <Illustration />
          </Suspense>
        </EmbedBoundary>
      ) : (
        <p>This illustration isn’t available yet. You can keep reading.</p>
      )}
    </div>
  )
}
