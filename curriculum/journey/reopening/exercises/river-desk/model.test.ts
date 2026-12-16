import { deepStrictEqual, equal } from 'node:assert/strict'
import { test } from 'node:test'
import { editions, schedule, swap } from './model.ts'

test('three connections fit the score only when approval starts in round one', () => {
  const early = schedule(3, 'Round 1', editions)
  deepStrictEqual(early.rounds, [
    ['Approve score', 'Harbour', 'Market'],
    ['River 38', 'Hill', 'Park'],
    [],
  ])
  equal(early.eligible, 24)
  const late = schedule(3, 'Round 2', editions)
  deepStrictEqual(late.rounds, [
    ['Harbour', 'Market', 'Hill'],
    ['Approve score', 'Park'],
    ['River 38'],
  ])
  deepStrictEqual(late.publish, editions)
  equal(late.eligible, 23)
})

test('deferral preserves the verified River file and finishes every outstanding build', () => {
  for (const connections of [2, 3] as const) {
    const plan = schedule(connections, 'Defer', editions)
    deepStrictEqual(plan.rounds.flat(), editions)
    deepStrictEqual(plan.publish, ['River 37', ...editions])
    equal(plan.eligible, 24)
    equal(plan.rounds[1]?.length, 4 - connections)
  }
})

test('two connections leave two files late, with the identities depending on approval time', () => {
  const early = schedule(2, 'Round 1', editions)
  deepStrictEqual(early.publish, ['Harbour', 'River 38', 'Market'])
  deepStrictEqual(early.late, ['Hill', 'Park'])
  equal(early.eligible, 22)
  const late = schedule(2, 'Round 2', editions)
  deepStrictEqual(late.publish, ['Harbour', 'Market', 'Hill'])
  deepStrictEqual(late.late, ['River 38', 'Park'])
  equal(late.eligible, 22)
})

test('swapping in a late edition exchanges one place and cannot accelerate River', () => {
  for (const approval of ['Round 1', 'Round 2'] as const) {
    const plan = schedule(2, approval, editions)
    const lastLocal = plan.localBuilds.at(-1)!
    const order = swap(editions, 'Park', lastLocal)
    const changed = schedule(2, approval, order)
    equal(changed.eligible, plan.eligible)
    equal(changed.publish.includes('Park'), true)
    equal(changed.late.includes(lastLocal), true)
    equal(changed.late.includes('River 38'), approval === 'Round 2')
    deepStrictEqual(swap(order, 'Park', lastLocal), editions)
  }
})
