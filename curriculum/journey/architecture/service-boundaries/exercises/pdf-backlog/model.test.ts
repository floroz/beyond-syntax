import { test } from 'node:test'
import assert from 'node:assert/strict'
import { backlog } from './model.ts'

test('the joint release waits a full day, then frees twenty slots an hour', () => {
  const at = (hour: number) => backlog('joint', 30, hour)
  assert.equal(at(0).pending, 0)
  assert.equal(at(23).pending, 230)
  assert.deepEqual(at(24), { pending: 240, spare: 20, clearsAt: 36 })
  assert.equal(at(25).pending, 220)
  assert.equal(at(35).pending, 20)
  assert.equal(at(36).pending, 0)
  assert.equal(at(48).pending, 0)
})

test('matching arrivals keeps an empty list empty but cannot drain an inherited backlog', () => {
  assert.equal(backlog('joint', 10, 48).clearsAt, Infinity)
  for (let hour = 24; hour <= 48; hour++) {
    assert.equal(backlog('joint', 10, hour).pending, 240)
    assert.equal(backlog('renderer', 10, hour).pending, 0)
  }
})

test('each point on both traces matches a fresh hour-by-hour run at the selected rate', () => {
  for (const release of ['joint', 'renderer'] as const) {
    for (const capacity of [10, 20, 30, 40]) {
      let waiting = 0
      for (let hour = 1; hour <= 48; hour++) {
        const repaired = release === 'renderer' || hour > 24
        waiting = Math.max(0, waiting + 10 - (repaired ? capacity : 0))
        const result = backlog(release, capacity, hour)
        assert.equal(result.pending, waiting)
        assert.equal(result.clearsAt <= hour, waiting === 0)
      }
    }
  }
})
