import { SiteLink } from '#ui/SiteLink'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Manuscript from '../../../curriculum/landing/example.mdx'
import { ProfileStory } from './ProfileStory'
import { ProfileExperiment } from './Experiment'
import { read, type Run } from './model'
import './example.css'

export function SampleRecap({ sample }: { sample: Run }) {
  const { reader, route, lag } = sample
  const { time, city } = read(sample)
  const action = [
    'read from the replica immediately',
    'read from the primary',
    'waited for the replica',
  ][route]
  return (
    <aside className="sample-recap" aria-label="Your homepage example">
      With {lag} ms of lag, you {action}. The {reader.toLowerCase()} saw{' '}
      <strong>
        {city} in {time} ms
      </strong>
      .{' '}
      {reader === 'Visitor'
        ? 'What would the editor need to see?'
        : 'How can the app verify that a copy has applied your edit?'}
    </aside>
  )
}

export function Example({
  href,
  onContinue,
}: {
  href: string
  onContinue: (sample?: Run) => void
}) {
  const [run, setRun] = useState<Run>()
  return (
    <section id="example" tabIndex={-1} aria-labelledby="example-title">
      <span className="profile-kicker">Try a lesson · Replication lag</span>
      <Manuscript components={{ ProfileStory, ProfileExperiment }} run={run} onRun={setRun}>
        <SiteLink
          className="text-link"
          href={href}
          onClick={(event) => {
            if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey)
              onContinue(run)
          }}
        >
          Read the replication lesson <ArrowRight />
        </SiteLink>
      </Manuscript>
    </section>
  )
}
