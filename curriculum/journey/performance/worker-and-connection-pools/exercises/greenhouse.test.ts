import { test } from 'node:test'
import assert from 'node:assert/strict'
import { panel, refresh, snapshot } from './greenhouse.ts'

test('the panel times out before either worker releases its connection', () => {
  const follow = panel(false)
  const retry = panel(true)
  assert.deepEqual(retry.run.jobs.slice(0, 3), follow.run.jobs)
  assert.deepEqual(snapshot(retry.run, 1), {
    workers: ['T1', 'H1'],
    connections: ['T1', 'H1', 'Summary'],
    queue: ['L1', 'T2'],
    occupied: 2,
  })
  assert.deepEqual(snapshot(retry.run, 4).workers, ['L1', 'T2'])
  assert.deepEqual(snapshot(follow.run, 4).workers, ['L1', 'Free'])
  assert.deepEqual([follow.job.save, retry.job.save, retry.extra], [4, 8, 4])
})

test('borrowing only a worker shifts the wait into the connection pool', () => {
  for (const purchase of ['Neither', 'Connection', 'Worker'] as const) {
    const run = refresh(purchase)
    const light = run.jobs[2]!
    const borrowed = purchase === 'Worker'
    assert.deepEqual(snapshot(run, 0, true).queue, ['T1', 'H1', 'L1'])
    assert.deepEqual(snapshot(run, 0).queue, borrowed ? [] : ['L1'])
    if (purchase === 'Connection') assert.equal(snapshot(run, 0).connections[3], 'Free')
    assert.deepEqual([light.pickup, light.start, light.save], [borrowed ? 0 : 4, 4, 8])
    assert.equal(snapshot(run, 8).occupied, borrowed ? 12 : 8)
  }
})

test('when the summary ends before refresh, a third worker gets a connection immediately', () => {
  for (const purchase of ['Neither', 'Connection', 'Worker'] as const) {
    const run = refresh(purchase, true)
    assert.equal(snapshot(run, 0, true).connections[2], 'Free')
    assert.equal(run.jobs[2]!.save, purchase === 'Worker' ? 4 : 8)
  }
})
