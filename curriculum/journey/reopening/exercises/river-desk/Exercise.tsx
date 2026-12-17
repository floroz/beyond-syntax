import { Alert } from '#ui/Alert'
import { Button } from '#ui/Button'
import { SelectField } from '#ui/SelectField'
import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowUp, PencilLine } from 'lucide-react'
import {
  editions,
  schedule,
  swap,
  times,
  type Approval,
  type Connections,
  type Edition,
  type Task,
} from './model'
import './desk.css'

const drawings = {
  Harbour: 'M1 22h42v2H1zm8-5h28l-5 4H13zm12-2H8L21 2zm2 0V5l10 10zM3 26h13v1H3zm19 0h19v1H22z',
  Market: 'M2 11l5-8h30l5 8zM5 13h4v11h26V13h4v13H5zm7 2h10v7H12zm13 0h7v9h-7z',
  Hill: 'M1 25L14 8l5 7 9-13 15 23zm20-8 7-5 4 2-4-8zM3 4h6v2H3z',
  Park: 'M8 18H1L10 3l9 15h-7v6H8zm20-2h-6l8-15 9 15h-7v8h-4zM1 24h42v2H1z',
}

function Sheet({ task }: { task: Task }) {
  if (task === 'Approve score')
    return (
      <span className="rd-proof">
        <PencilLine aria-hidden="true" />
        Approve score
      </span>
    )
  return (
    <span className="rd-paper" data-river={task === 'River 38'}>
      <strong>{task}</strong>
      <svg viewBox="0 0 100 30" aria-hidden="true">
        {task === 'River 38' ? (
          <path
            fill="currentColor"
            d="M1 3h43v4H1zm0 8h32v3H1zm0 7h43v2H1zm0 4h43v2H1zm0 4h30v2H1z"
          />
        ) : (
          <path fill="currentColor" fillRule="evenodd" d={drawings[task]} />
        )}
        <path
          stroke="currentColor"
          strokeWidth="1.5"
          d="M50 4h48m-48 4h48m-48 4h42m-42 6h48m-48 4h48m-48 4h32"
        />
      </svg>
    </span>
  )
}

// Follow each physical sheet between slots, including across the cutoff.
function useSheetMotion() {
  const board = useRef<HTMLDivElement>(null)
  const last = useRef(new Map<string, { x: number; y: number }>())
  useLayoutEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const next = new Map<string, { x: number; y: number }>()
    for (const sheet of board.current!.querySelectorAll<HTMLElement>('[data-job]')) {
      const job = sheet.dataset.job!
      const x = sheet.offsetLeft
      const y = sheet.offsetTop
      const from = last.current.get(job)
      next.set(job, { x, y })
      for (const move of sheet.getAnimations()) move.cancel()
      if (reducedMotion || !from || (x === from.x && y === from.y)) continue
      sheet.animate(
        [{ transform: `translate(${from.x - x}px, ${from.y - y}px)` }, { transform: 'none' }],
        {
          duration: 340,
          easing: 'ease-out',
        },
      )
    }
    last.current = next
  })
  return board
}

export default function Exercise() {
  const [connections, setConnections] = useState<Connections>(3)
  const [approval, setApproval] = useState<Approval>('Defer')
  const [order, setOrder] = useState<readonly Edition[]>(editions)
  const [swapIndex, setSwapIndex] = useState<number>()
  const board = useSheetMotion()
  const plan = schedule(connections, approval, order)
  const canSwap = connections === 2 && approval !== 'Defer'
  const replacement = plan.localBuilds.at(swapIndex ?? -1)!
  const explanation =
    approval === 'Defer'
      ? 'River 37 stays eligible. All four builds finish by 05:58:40 without the score.'
      : approval === 'Round 1'
        ? 'Approval retires River 37 at 05:58:00. River 38 takes the next 40 seconds.'
        : 'Approval retires River 37 at 05:58:40. River 38 needs 40 seconds, with only 20 left.'

  return (
    <div className="river-desk">
      <div className="rd-settings">
        <div className="exercise-controls" role="group" aria-label="Database connections">
          <span>Connections</span>
          {([2, 3] as const).map((count) => (
            <Button
              variant="outline"
              key={count}
              aria-pressed={connections === count}
              onClick={() => setConnections(count)}
            >
              {count}
            </Button>
          ))}
        </div>
        <div className="exercise-controls" role="group" aria-label="Approve the score">
          <span>Approve score</span>
          {(['Defer', 'Round 1', 'Round 2'] as const).map((choice) => (
            <Button
              variant="outline"
              key={choice}
              aria-pressed={approval === choice}
              onClick={() => {
                if (approval !== choice) setSwapIndex(undefined)
                setApproval(choice)
              }}
            >
              {choice}
            </Button>
          ))}
        </div>
      </div>
      <div role="status" aria-atomic="true" className="rd-summary">
        <strong>{plan.eligible} of 24 ready for 06:00</strong>
        <div>
          {plan.late.length
            ? `Hold ${plan.late.join(' and ')} for a later launch.`
            : `All editions can go, including River ${approval === 'Defer' ? 37 : 38}.`}
        </div>
      </div>
      <div className="exercise-stage rd-board" ref={board}>
        {plan.rounds.map((jobs, index) => (
          <div className="rd-round" key={index} data-late={index === 2}>
            {index === 2 && !jobs.length ? (
              <div className="rd-spare">All files ready 20 seconds before the 05:59 cutoff.</div>
            ) : (
              <>
                {index === 2 && canSwap && (
                  <div className="rd-priority">
                    Let
                    <SelectField
                      aria-label="Let this edition wait"
                      value={replacement}
                      onValueChange={(edition) => setSwapIndex(plan.localBuilds.indexOf(edition))}
                      options={plan.localBuilds.map((edition) => ({
                        value: edition,
                        label: edition,
                      }))}
                    />
                    wait. <span>Pick a late file to take its place.</span>
                  </div>
                )}
                <div className="rd-clock">
                  <strong>{index === 2 ? 'Late finish' : 'Round ' + (index + 1)}</strong>
                  <span>
                    <time dateTime={times[index]}>
                      <span>Start </span>
                      {times[index]}
                    </time>
                    <span className="rd-separator"> – </span>
                    <time dateTime={times[index + 1]}>
                      <span>End </span>
                      {times[index + 1]}
                    </time>
                  </span>
                </div>
                {[0, 1, 2].map((slot) => {
                  const job = jobs[slot]
                  if (!job)
                    return index === 2 ? null : (
                      <span className="rd-gap" key={slot} data-offline={slot >= connections}>
                        {slot >= connections ? 'Offline' : 'Free'}
                      </span>
                    )
                  return index === 2 && job !== 'River 38' && job !== 'Approve score' ? (
                    <Button
                      className="rd-slot"
                      data-job={job}
                      key={slot}
                      aria-label={`Swap ${job} with ${replacement}`}
                      onClick={() => setOrder(swap(order, job, replacement))}
                    >
                      <Sheet task={job} />
                      <ArrowUp aria-hidden="true" />
                    </Button>
                  ) : (
                    <div key={slot} className="rd-slot" data-job={job}>
                      <Sheet task={job} />
                    </div>
                  )
                })}
                {index === 2 && (
                  <div className="rd-cutoff">
                    <div>
                      <span>05:58:40</span>
                      <strong>05:59 cutoff</strong>
                      <span>05:59:20</span>
                    </div>
                    <div>
                      <span>20 s left</span>
                      <span>20 s late</span>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>
      <Alert>
        <div>Publish {plan.publish.join(', ')} and the other 19.</div>
        <div>{explanation}</div>
      </Alert>
    </div>
  )
}
