import { Component, lazy, Suspense, useId, type ComponentType, type ReactNode } from 'react'
import './exercise.css'

export type ExerciseProps = { onOutcome: () => void }

const modules = import.meta.glob<{ default: ComponentType<ExerciseProps> }>(
  '/curriculum/journey/**/exercises/*/Exercise.tsx',
)

// Keep component identity stable across progress updates. Only mounted exercises load their code.
const exercises = Object.fromEntries(
  Object.entries(modules).map(([path, load]) => [path, lazy(load)]),
)

function exercisePath(slug: string, id: string) {
  return `/curriculum/journey/${slug}/exercises/${id}/Exercise.tsx`
}

export function hasExercise(slug: string, id: string) {
  return exercises[exercisePath(slug, id)] !== undefined
}

// A failed exercise should leave the essay and its other decisions usable.
class ExerciseBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? (
      <p role="alert">This exercise couldn’t run. You can keep reading or reload to try again.</p>
    ) : (
      this.props.children
    )
  }
}

type HostProps = ExerciseProps & { slug: string; id: string; title: string }

export function ExerciseHost({ slug, id, title, onOutcome }: HostProps) {
  const Exercise = exercises[exercisePath(slug, id)]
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
        <ExerciseBoundary key={`${slug}/${id}`}>
          <Suspense fallback={<p role="status">Loading exercise…</p>}>
            <Exercise onOutcome={onOutcome} />
          </Suspense>
        </ExerciseBoundary>
      ) : (
        <p className="exercise-missing">This exercise isn’t available yet. You can keep reading.</p>
      )}
    </figure>
  )
}
