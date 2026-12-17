import { useId } from 'react'
import { Button } from '#ui/Button'
import { Alert } from '#ui/Alert'
import { Clock3, Database as PrimaryIcon, Server } from 'lucide-react'
import { Computer, Database, Packet } from '../../lessons/Network'
import { Hatch } from './ProfileStory'
import { initialRun, lags, read, routes, type Route, type Run } from './model'

const options = [0, 1, 2] as const
const icons = [Server, PrimaryIcon, Clock3] as const
const scale = read({ ...initialRun, route: 2, lag: 360 }).time

function explain(run: Run) {
  const { reader, route, lag } = run
  const { usable, query, wait, time } = read(run)
  const primaryTime = read({ ...run, route: 1 }).time
  const replicaTime = read({ ...run, route: 2 }).time
  if (!usable)
    return 'The replica answered before it applied York. The editor sees their change disappear. Try waiting for York or reading from the primary.'
  if (reader === 'Visitor') {
    if (route === 0)
      return 'The visitor can use a slightly older city. This is the quickest reply and leaves the primary free for writes.'
    return `The visitor gets York, but Leeds was good enough. A direct replica read would have saved ${time - read({ ...run, route: 0 }).time} ms${route === 1 ? ' and a read on the primary' : ''}.`
  }
  if (route === 1)
    return (
      'The primary already has York. This adds a read to the machine handling writes. ' +
      (replicaTime < primaryTime
        ? `Waiting for the replica would save ${primaryTime - replicaTime} ms.`
        : `Here the primary beats waiting by ${replicaTime - primaryTime} ms.`)
    )
  return (
    `Wait ${wait} ms for York, then read for ${query} ms. ` +
    (time < primaryTime
      ? `That saves ${primaryTime - time} ms and keeps the read off the primary.`
      : `At ${lag} ms of lag, the primary would show York ${time - primaryTime} ms sooner.`)
  )
}

function Reply({ run }: { run: Run }) {
  const id = useId()
  const hatch = 'url(#' + id + ')'
  const { primary, city, time } = read(run)
  return (
    <svg viewBox="0 0 378 144" className="profile-reply" aria-hidden="true">
      <Hatch id={id} />
      <path d="M75 66H306" stroke="#4849d3" strokeWidth="2" strokeDasharray="5 4" />
      <g transform="translate(62 60) scale(.8)">
        <Database hatch={hatch} x={0} y={0} primary={city === 'York'} />
      </g>
      <g transform="translate(241 -26) scale(.6)">
        <Computer hatch={hatch} screen={city} />
      </g>
      <g className="profile-label" textAnchor="middle">
        <text x="62" y="130">
          {primary ? 'Primary' : 'Replica'}
        </text>
        <text x="306" y="130">
          {run.reader}
        </text>
        <text x="178" y="46" className="profile-city">
          {city}
        </text>
        <text x="178" y="99" className="profile-ms">
          {time} ms
        </text>
      </g>
      <g key={run.route + '-' + run.lag + '-' + run.reader} className="profile-return">
        <Packet x={0} y={0} />
      </g>
    </svg>
  )
}

export function ProfileExperiment({
  run = initialRun,
  onRun,
}: {
  run?: Run
  onRun: (run: Run) => void
}) {
  function change(patch: Partial<Run>) {
    const next = { ...run, ...patch }
    onRun(next)
  }
  const { reader, lag, route } = run
  const result = read(run)
  return (
    <div className="profile-lab" role="group" aria-label="Route a profile read">
      <div className="profile-settings">
        <div role="group" aria-label="Who is reading?">
          <strong>Who’s reading?</strong>
          <div>
            {(['Editor', 'Visitor'] as const).map((person) => (
              <Button
                variant="outline"
                aria-pressed={reader === person}
                key={person}
                onClick={() => change({ reader: person })}
              >
                {person}
              </Button>
            ))}
          </div>
        </div>
        <div role="group" aria-label="Replication lag">
          <strong>Replication lag</strong>
          <div>
            {lags.map((delay) => (
              <Button
                variant="outline"
                aria-pressed={lag === delay}
                key={delay}
                onClick={() => change({ lag: delay })}
              >
                {delay} ms
              </Button>
            ))}
          </div>
        </div>
      </div>
      <div className="profile-routes" role="group" aria-label="Choose a read route">
        <div className="profile-key">
          <strong>Choose a route</strong>
          <span>Wait</span>
          <span>Read</span>
        </div>
        {options.map((i: Route) => {
          const { wait, time, query, city } = read({ ...run, route: i })
          const Icon = icons[i]
          return (
            <Button
              key={i}
              variant="outline"
              aria-pressed={route === i}
              onClick={() => change({ route: i })}
            >
              <span>
                <Icon aria-hidden="true" />
                {routes[i]}
              </span>
              <span className="profile-track" aria-hidden="true">
                <i style={{ width: (wait / scale) * 100 + '%' }} />
                <b style={{ width: (query / scale) * 100 + '%' }} />
              </span>
              <span className="profile-route-result">
                {city} <span>{time} ms</span>
              </span>
            </Button>
          )
        })}
      </div>
      <div className="profile-outcome">
        <Reply run={run} />
        <Alert role="status" className="profile-summary">
          <strong>
            {reader} sees {result.city} in {result.time} ms
          </strong>
          {explain(run)}
        </Alert>
      </div>
    </div>
  )
}
