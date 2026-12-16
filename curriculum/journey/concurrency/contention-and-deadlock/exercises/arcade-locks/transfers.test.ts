import { test } from 'node:test'
import assert from 'node:assert/strict'
import { transfers } from './transfers.ts'

test('two locks are held before the second request completes a cycle', () => {
  const before = transfers('Source first', 'paused')
  assert.equal(before.owner14, 'East')
  assert.equal(before.owner27, 'West')
  assert.equal(before.west, 'Waits for 14')
  assert.equal(before.cycle, false)
  const blocked = transfers('Source first', before.next)
  assert.equal(blocked.cycle, true)
  assert.equal(blocked.east, 'Waits for 27')
  assert.deepEqual(blocked.balances, [10, 10, 9, 11])
  assert.equal(blocked.next, 'paused')
})

test('only the arcade lock stalls the third kiosk and neither safe order reverses the debit', () => {
  for (const rule of ['Whole arcade', 'Lower first'] as const) {
    const paused = transfers(rule, 'paused')
    assert.equal(paused.owner27, rule === 'Whole arcade' ? 'East' : 'Free')
    assert.equal(paused.third, rule === 'Whole arcade' ? 'Waits for arcade' : 'Done')
    const resumed = transfers(rule, paused.next)
    assert.deepEqual(resumed.balances, [9, 11, 9, 11])
    assert.equal(resumed.owner14, 'West')
    assert.equal(resumed.owner27, 'West')
    const done = transfers(rule, resumed.next)
    assert.deepEqual(done.balances, [10, 10, 9, 11])
    assert.equal(done.owner14, 'Free')
    assert.equal(done.owner27, 'Free')
    assert.equal(done.next, 'paused')
  }
})
