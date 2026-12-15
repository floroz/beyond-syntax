import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  type Profile,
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
  let p: Profile = { ...emptyProfile(), sample: [0, 0] }
  assert.equal(resume(p), undefined)
  p = updateEntry(p, '05.08', {})
  assert.deepEqual(p.entries['05.08']?.outcome, [0, 0])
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
test('moving an approval past 15:45 separates the two faster schedules', () => {
  assert.equal(payroll(15, 48).rows[0].submitted, 68)
  assert.equal(payroll(5, 48).rows[0].submitted, 58)
})
test('repeat runs keep at most four distinct prior comparisons', () => {
  let p = emptyProfile()
  for (const n of [0, 5, 10, 15, 20, 25, 20, 20]) p = updateEntry(p, '01.03', { outcome: [n, 1] })
  const result = decode(JSON.stringify(p)).entries['01.03']
  assert.ok(result)
  assert.deepEqual(result.previous, [
    [25, 1],
    [15, 1],
    [10, 1],
    [5, 1],
  ])
  assert.deepEqual(result.outcome, [20, 1])
})
test('a later sample carries into an existing lesson exactly once', () => {
  const first = updateEntry(emptyProfile(), '05.08', { outcome: [1, 1] })
  const second = updateEntry({ ...first, sample: [2, 0] }, '05.08', {})
  assert.deepEqual(second.entries['05.08']?.outcome, [2, 0])
  assert.deepEqual(second.entries['05.08']?.previous, [[1, 1]])
  assert.equal(second.sample, undefined)
})
test('a saved draft must be an intermediate stage and cannot grant completion', () => {
  const p = decode(
    JSON.stringify({
      entries: {
        '05.08': { end: true, draft: { choice: [1, 0], stage: 3 } },
        '01.03': { end: true, draft: { choice: [10, 1], stage: 4 } },
      },
    }),
  )
  assert.equal(p.entries['05.08']?.draft, undefined)
  assert.equal(p.entries['01.03']?.draft?.stage, 4)
  assert.equal(complete(p.entries['01.03']), false)
})
