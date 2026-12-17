import { SiteLink } from '#ui/SiteLink'
import { Button } from '#ui/Button'
import { useRef, type ReactNode } from 'react'
import { ArrowRight, ArrowLeft, Play, RotateCcw } from 'lucide-react'
import { IntroductionLink } from './IntroductionLink'
import type { ClassicProps as ReaderProps } from './Reader'
import type { LabHandle } from './lessons/Playback'
import { essays } from './lessons/essays'
import { lessons, sections } from './catalog'
import { Compare, comparisons } from './features/run-comparison/Compare'
import { Illustration } from './Illustrations'
import type { Anchor, Settings } from './model'

const setups: { [K in ReaderProps['id']]: [string, Settings[K]][] } = {
  '01.01': [
    ['Keep hourly imports', [60, 32]],
    ['Try every 15 minutes', [15, 32]],
    ['Approve A later at 15:48', [15, 48]],
  ],
  '01.03': [
    ['Clear 400 once', [0, 1]],
    ['Also prevent 20 returns a day', [20, 1]],
    ['Prevent all 30 without cleanup', [30, 0]],
  ],
  '05.11': [
    ['Allow three attempts everywhere', [3, 3, 3]],
    ['Retry only at the gateway', [3, 1, 1]],
    ['Turn off all retries', [1, 1, 1]],
  ],
}
const chapters = [
  ['situation', 'Situation'],
  ['decision', 'Experiment'],
  ['trade-off', 'Trade-off'],
  ['practice', 'New case'],
] as const

function GuidedLab({ id, entry, record }: ReaderProps) {
  const { Lab, invitation } = essays[id]
  const lab = useRef<LabHandle>(null)
  const slot = useRef<HTMLDivElement>(null)
  return (
    <div className="guided-lab">
      <div>
        <div className="eyebrow">
          <span className="slashes" />
          {lessons[id].title}
        </div>
        <h1>
          Make the <em>call.</em>
        </h1>
        <p>{invitation}</p>
        <h2>Run a suggested setup or build your own</h2>
        <div className="presets">
          {setups[id].map(([label, choice]) => (
            <Button
              key={label}
              onClick={() => {
                lab.current?.run(choice)
                slot.current?.focus({ preventScroll: true })
                if (matchMedia('(max-width:900px)').matches) slot.current?.scrollIntoView()
              }}
            >
              <Play />
              {label}
            </Button>
          ))}
        </div>
      </div>
      <div ref={slot} tabIndex={-1}>
        <Lab
          ref={lab}
          saved={entry?.outcome}
          draft={entry?.draft}
          onDraft={(draft) => record({ draft })}
          onResult={(outcome) => record({ outcome })}
        />
        <div className="lab-caption">
          <Compare id={id} entry={entry} />
        </div>
      </div>
    </div>
  )
}

function GuidedExplanation({ id, entry }: ReaderProps) {
  const result = entry?.outcome
  const { headings, row } = comparisons[id]
  const values = result ? row(result) : []
  return (
    <div className="guided-explanation">
      <div className="prose">
        <h1>{lessons[id].title}</h1>
        {essays[id].trade}
      </div>
      <aside>
        <div className="eyebrow">{result ? 'Your last run' : 'Try it yourself'}</div>
        {result ? (
          <>
            <dl>
              {headings.map((label, i) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{values[i]}</dd>
                </div>
              ))}
            </dl>
            <Compare id={id} entry={entry} />
          </>
        ) : (
          <p>You can return to the experiment at any time to see how this decision plays out.</p>
        )}
        <SiteLink className="text-link" href="#decision">
          <RotateCcw />
          {result ? 'Change a constraint' : 'Open experiment'}
        </SiteLink>
      </aside>
    </div>
  )
}

export function Guide(props: ReaderProps & { step: Anchor; children: ReactNode }) {
  const { step, id, children } = props
  const index = step === 'end' ? 3 : chapters.findIndex(([key]) => key === step)
  const lesson = lessons[id]
  const essay = essays[id]
  const previous = chapters[index - 1],
    next = chapters[index + 1]
  return (
    <section className="guide">
      <nav aria-label="Guided lesson">
        {chapters.map(([key, label], i) => (
          <SiteLink key={key} href={'#' + key} aria-current={index === i ? 'step' : undefined}>
            <span className="mono">0{i + 1}</span> {label}
          </SiteLink>
        ))}
      </nav>
      <div tabIndex={-1} id="guided-content" key={step}>
        {index === 0 ? (
          <div className="situation">
            <div>
              <IntroductionLink
                title={sections[lesson.section].title}
                href={'/discipline/' + lesson.section}
              />
              <div className="eyebrow">
                <span className="slashes" />
                {lesson.title}
              </div>
              <h1>{lesson.question}</h1>
              <div className="prose">{essay.opening}</div>
            </div>
            <aside>
              <Illustration section={lesson.section} />
              <h2>Your decision</h2>
              <p>{essay.invitation}</p>
              <SiteLink href="#decision" className="button">
                Open experiment <ArrowRight />
              </SiteLink>
            </aside>
          </div>
        ) : index === 1 ? (
          <GuidedLab {...props} />
        ) : index === 2 ? (
          <GuidedExplanation {...props} />
        ) : (
          <>
            <h1>
              Take it to <em>another case.</em>
            </h1>
            {children}
          </>
        )}
      </div>
      {previous && (
        <div className="guide-footer">
          <SiteLink className="text-link" href={'#' + previous[0]}>
            <ArrowLeft />
            {previous[1]}
          </SiteLink>
          {next && (
            <SiteLink className="button" href={'#' + next[0]}>
              {index === 1 ? 'Explain the trade-off' : 'Try a new case'} <ArrowRight />
            </SiteLink>
          )}
        </div>
      )}
    </section>
  )
}
