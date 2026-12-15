import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  backlog,
  complete,
  decode,
  emptyProfile,
  next,
  payroll,
  readModel,
  resume,
  retries,
  updateEntry,
} from '../src/model.ts'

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
test('sample stays outside progress until first entry, ending and replay count once', () => {
  let p = { ...emptyProfile(), sample: [0, 0] }
  assert.equal(resume(p), undefined)
  p = updateEntry(p, '05.08', {})
  assert.deepEqual(p.entries['05.08'].outcome, [0, 0])
  assert.equal(complete(p.entries['05.08']), false)
  p = updateEntry(p, '01.03', { end: true })
  assert.equal(next(p), '01.03')
  p = updateEntry(p, '01.03', { outcome: [20, 1] })
  p = updateEntry(p, '01.03', { outcome: [0, 1] })
  assert.equal(next(p), '05.08')
  assert.equal(p.visits.length, 2)
  assert.deepEqual(decode(JSON.stringify(p)).visits, p.visits)
})
test('recover from bad local records without inventing completion', () => {
  assert.deepEqual(decode('{'), emptyProfile())
  const p = decode(
    JSON.stringify({
      entries: { '05.11': { end: true, outcome: [-1, 3, 300] } },
      visits: ['99.00', '05.11'],
    }),
  )
  assert.equal(complete(p.entries['05.11']), false)
  assert.equal(next(p), '05.11')
})
