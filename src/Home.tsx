import { ArrowRight, Play } from 'lucide-react'
import { useState } from 'react'
import { Illustration } from './Illustrations'
import { journeys } from './journey/catalog'
import { previewLink, previewParent } from './journey/Preview'
import type { LastLesson } from './lastLesson'
import { Replication } from './lessons/Replication'
import { readModel, type Entry } from './model'

export const homeTitle = [
  'Learn the software',
  'engineering principles',
  'that matter in the age of AI',
] as const

const disciplines = journeys.filter((group) => group.Introduction)
const incident = journeys.find((group) => !group.Introduction)?.lessons[0]
export const sampleLesson = journeys
  .flatMap((group) => group.lessons)
  .find((lesson) => lesson.slug === 'distributed/replication-and-read-consistency')!

function Curriculum() {
  return (
    <section id="curriculum" tabIndex={-1} aria-labelledby="curriculum-title">
      <h2 id="curriculum-title">What you’ll learn</h2>
      <ul className="subjects" role="list">
        {disciplines.map((group) => (
          <li key={group.slug}>
            <a href={previewParent(group)}>
              <Illustration section={group.slug} />
              <div>
                <h3>{group.title}</h3>
                <span className="subject-aim">{group.lessons[0]?.question ?? group.summary}</span>
              </div>
              <span className="subject-state">
                {group.lessons.length} lessons <ArrowRight />
              </span>
            </a>
          </li>
        ))}
      </ul>
      {incident && (
        <a className="landing-incident" href={previewLink(incident)}>
          <span>
            <strong>{incident.title}</strong>
            <span className="subject-aim">{incident.question}</span>
          </span>
          <ArrowRight />
        </a>
      )}
    </section>
  )
}

export function SampleRecap({ sample }: { sample: Entry }) {
  const choice = sample.outcome ?? sample.draft?.choice
  if (!choice || sample.draft?.stage === 0) return null
  const [route, slow] = choice
  const { address, time } = readModel(route, slow)
  const action = ['asked the replica immediately', 'asked the primary', 'waited for the replica'][
    route
  ]
  return (
    <aside className="sample-recap" aria-label="Your homepage example">
      You {action}.{' '}
      {sample.outcome && (
        <>
          Your browser showed <strong>{address}</strong> in {time} ms.{' '}
        </>
      )}
      What happens when you refresh a profile after saving it?
    </aside>
  )
}

type Props = {
  current?: LastLesson
  onContinue: (sample?: Entry) => void
}

export function Home({ current, onContinue }: Props) {
  const [sample, setSample] = useState<Entry>()
  return (
    <div className="landing">
      <header className="landing-intro">
        <div>
          <h1>
            {homeTitle[0]} <span>{homeTitle[1]}</span>{' '}
            <span className="ink-mark">{homeTitle[2]}.</span>
          </h1>
          <p>
            Through short interactive lessons, you’ll run experiments, see how systems respond to
            your choices and learn to explain the trade-offs.
          </p>
          <div className="landing-links">
            {current && (
              <a className="button resume" href={current.path}>
                Resume {current.label} <ArrowRight />
              </a>
            )}
            <a className={current ? 'text-link' : 'button'} href="/preview">
              Explore the curriculum <ArrowRight />
            </a>
            <a className="text-link" href="#example">
              <Play /> Try an example
            </a>
          </div>
        </div>
        <img src="/handbook.svg" width="480" height="340" alt="" />
      </header>
      <Curriculum />
      <section id="example" tabIndex={-1} aria-labelledby="example-title">
        <h2 id="example-title">How the lessons work</h2>
        <p>
          Each lesson explains a principle, then lets you test it. There’s no score. Try as many
          times as you like.
        </p>
        <p>
          You change your shipping address from <strong>2 Pine St</strong> (version 41) to{' '}
          <strong>8 Maple St</strong> (version 42). The main database, called the{' '}
          <strong>primary</strong>, confirms the save. You refresh immediately.
        </p>
        <p>
          A nearby copy, the <strong>replica</strong>, can answer quickly, but it takes another 80
          milliseconds to apply the change. That delay is <strong>replication lag</strong>.
        </p>
        <Replication
          sample
          saved={sample?.outcome}
          draft={sample?.draft}
          onResult={(outcome) => setSample({ outcome })}
          onDraft={(draft) => setSample({ draft })}
          title={sampleLesson.title}
        >
          <a
            className="text-link"
            href={previewLink(sampleLesson)}
            onClick={(event) => {
              if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey)
                onContinue(sample)
            }}
          >
            Read the replication lesson <ArrowRight />
          </a>
        </Replication>
      </section>
      <section className="landing-about">
        <h2>About Beyond Syntax</h2>
        <p>
          These lessons are for people who know the basics of programming and want to understand why
          a particular design works. You can follow the examples without knowing a specific language
          or framework.
        </p>
        <p>
          The scenarios are illustrative. You can start with a discipline introduction or go
          straight to a question you’ve faced at work.
        </p>
        <a className="text-link" href="/preview">
          View all lessons <ArrowRight />
        </a>
      </section>
    </div>
  )
}
