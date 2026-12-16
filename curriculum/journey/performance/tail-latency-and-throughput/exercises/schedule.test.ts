import { test } from 'node:test'
import assert from 'node:assert/strict'
import { checkpoint, simulate } from './schedule.ts'

test('the script waits through the first reply and preparation while players keep asking', () => {
  const script = simulate('new', 'benchmark')
  const race = simulate('new')
  assert.deepEqual(
    [script, race].map((run) => checkpoint(run, 79).waiting.length),
    [1, 16],
  )
  assert.equal(script.requests[1]!.ask, 85)
  assert.deepEqual(race.requests[2], { id: 3, ask: 10, start: 84, reply: 86, latency: 76 })
  assert.equal(race.percentile.id, 3)
  assert.equal(race.requests[10]!.latency, 52)
  assert.equal(race.requests[11]!.latency, 49)
})

test('rank deadlines and nearest-rank p99 use each clock’s own sample', () => {
  const runs = [
    simulate('old', 'benchmark'),
    simulate('new', 'benchmark'),
    simulate('old'),
    simulate('new'),
  ]
  assert.deepEqual(
    runs.map((r) => [r.requests.length, r.position, r.percentile.latency, r.timely, r.ready]),
    [
      [143, 142, 4, 143, 80],
      [184, 183, 2, 183, 80],
      [200, 198, 4, 200, 80],
      [200, 198, 76, 189, 80],
    ],
  )
  for (const run of runs) assert.equal(checkpoint(run, 1000).done.length, run.requests.length)
})

test('pass boundaries include simultaneous arrivals and replies, with 80 ms of total work', () => {
  const split = ([50, 500] as const).map((at) => {
    const run = simulate(at)
    const { waiting, done } = checkpoint(run, at)
    const first = waiting[0]!
    assert.equal(
      run.passes.reduce((sum, [from, to]) => sum + to - from, 0),
      80,
    )
    return [
      done.length,
      waiting.length,
      first.id,
      first.ask,
      first.reply,
      run.timely,
      run.longest,
      run.ready,
    ]
  })
  assert.deepEqual(split, [
    [5, 6, 6, 25, 92, 194, 67, 90],
    [100, 1, 101, 500, 542, 200, 42, 540],
  ])
})

test('a player starting service is no longer waiting, even at a simultaneous arrival or reply', () => {
  const race = simulate('new')
  for (const at of [80, 82, 85]) {
    const { waiting, arrived, done } = checkpoint(race, at)
    assert.equal(arrived.length - done.length - waiting.length, 1)
    assert.equal(waiting[0]!.id, done.length + 2)
  }
})
