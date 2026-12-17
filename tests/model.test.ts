import { inspections } from '../src/features/run-comparison/inspect.ts'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { backlog, payroll, readModel, retries, updateEntry, type Entry } from '../src/model.ts'

test('the cutoff separates a scheduling delay from an impossible deadline', () => {
  assert.deepEqual(
    payroll(60).rows.map((r) => r.submitted),
    [68, 128],
  )
  assert.deepEqual(
    payroll(5).rows.map((r) => r.onTime),
    [true, false],
  )
  assert.equal(payroll(5).locked, 30)
  assert.equal(payroll(15).locked, 10)
})
test('cleanup buys 20 workdays, preventing exactly 20 returns holds steady', () => {
  assert.equal(backlog(0, 1, 0), 200)
  assert.equal(backlog(0, 1, 20), 600)
  assert.equal(backlog(20, 1, 20), 200)
  assert.equal(backlog(30, 1, 20), 0)
  assert.equal(backlog(0, 0, 20), 1000)
})
test('the session floor holds through longer lag, a fixed sleep can miss it', () => {
  assert.equal(readModel(0, 0).version, 41)
  assert.equal(readModel(1, 1).time, 120)
  assert.equal(readModel(2, 0).time, 92)
  assert.equal(readModel(2, 1).time, 372)
  assert.equal(readModel(2, 1).version, 42)
  assert.equal(readModel(3, 0).version, 42)
  assert.equal(readModel(3, 1).version, 41)
})
test('each attempt includes the first call', () => {
  assert.deepEqual(retries([3, 3, 3]), [3, 9, 27])
  assert.deepEqual(retries([3, 1, 1]), [3, 3, 3])
  assert.deepEqual(retries([1, 1, 1]), [1, 1, 1])
})
test('moving an approval past 15:45 separates the two faster schedules', () => {
  assert.equal(payroll(15, 48).rows[0].submitted, 68)
  assert.equal(payroll(5, 48).rows[0].submitted, 58)
})
test('repeat runs keep at most four distinct prior comparisons', () => {
  let result: Entry = {}
  for (const n of [0, 5, 10, 15, 20, 25, 20, 20]) result = updateEntry(result, { outcome: [n, 1] })
  assert.deepEqual(result.previous, [
    [25, 1],
    [15, 1],
    [10, 1],
    [5, 1],
  ])
  assert.deepEqual(result.outcome, [20, 1])
})
test('the comparison freezes completed reads, even when the replica catches up later', () => {
  const snapshot = inspections['05.08'].snapshot
  assert.equal(snapshot([3, 1], 99).state, 'Sleeping')
  assert.equal(snapshot([3, 1], 100).state, 'Reading v41')
  assert.deepEqual(snapshot([3, 1], 112), snapshot([3, 1], 372))
  assert.equal(snapshot([2, 1], 112).state, 'Waiting for v42')
  assert.equal(snapshot([2, 1], 360).state, 'Reading v42')
  assert.equal(snapshot([2, 1], 372).state, 'Returned v42')
})

test('the payroll comparison distinguishes the import from bank receipt', () => {
  const snapshot = inspections['01.01'].snapshot
  assert.equal(snapshot([15, 32], 31).state, 'Awaiting approval')
  assert.equal(snapshot([15, 32], 32).state, 'Waiting for import')
  assert.equal(snapshot([15, 32], 45).state, 'Processing')
  assert.equal(snapshot([15, 32], 53).state, 'Received on time')
  assert.equal(snapshot([15, 48], 60).state, 'Processing')
  assert.equal(snapshot([15, 48], 68).state, 'Received late')
})

test('the queue and call-tree comparisons use the same scales across runs', () => {
  const queue = inspections['01.03'].snapshot
  assert.equal(queue([0, 1], 0).fraction, 0.2)
  assert.equal(queue([0, 1], 20).fraction, 0.6)
  assert.equal(queue([20, 1], 20).fraction, 0.2)
  const calls = inspections['05.11'].snapshot
  assert.equal(calls([3, 3, 3], 0).fraction, 1 / 27)
  assert.equal(calls([3, 1, 1], 3).fraction, 3 / 27)
  assert.equal(calls([3, 3, 3], 3).fraction, 1)
})
