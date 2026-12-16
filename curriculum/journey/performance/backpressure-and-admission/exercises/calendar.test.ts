import test from 'node:test'
import assert from 'node:assert/strict'
import { board, dispatch, initial, replay, type Job } from './calendar.ts'

test('the first pair determines which pins can return before the route deadline', () => {
  for (const [pair, lost, end] of [
    [['3', '4'], ['A', 'B'], 8],
    [['A', '3'], ['B'], 9],
    [['A', 'B'], [], 9],
  ] as [Job[], Job[], number][]) {
    const runs = dispatch(initial, 4, pair)
    const first = board(runs, 4)
    assert.deepEqual(first.expired, lost)
    const remaining = board(runs, first.next)
    const final = dispatch(runs, first.next, remaining.waiting)
    assert.equal(Math.max(...final.map((r) => r.end)), end)
    assert.equal(board(final, end).finished, true)
    assert.equal(final.find((r) => r.id === '4')?.start, end - 4)
  }
  assert.throws(() => dispatch(initial, 3, ['A']))
  assert.throws(() => dispatch(initial, 5, ['A']))
})

test('periodic calls and prompt notices produce identical starts', () => {
  const polling = replay('Periodic', 0, null)
  const instant = replay('Notices', 0, null)
  assert.deepEqual(
    polling.slice(0, 6).map((t) => t.refused.length),
    [2, 4, 4, 4, 2, 0],
  )
  assert.deepEqual(polling[10]!.runs, instant[10]!.runs)
  assert.equal(polling[10]!.refusals, 16)
  assert.equal(instant[10]!.refusals, 0)
  assert.deepEqual(instant[4]!.starts, ['A', 'B'])
  assert.deepEqual(instant[5]!.starts, ['3', '4'])
})

test('a single check at release buys the route and consumes both late notices', () => {
  const checked = replay('Notices', 1, 4)
  assert.equal(checked[4]!.actual, 2)
  assert.equal(checked[4]!.beforeCheck, 0)
  assert.equal(checked[4]!.available, 2)
  assert.equal(checked[5]!.ignored.length, 2)
  assert.equal(checked[5]!.attempts.length, 0)
  assert.deepEqual(checked[6]!.starts, ['3', '4'])
  assert.equal(checked[10]!.released.length, 2)
  assert.equal(checked[10]!.checks, 1)
  assert.equal(checked[10]!.runs.length, 6)
  for (const time of [null, 0, 1, 2, 3, 5, 6]) {
    const missed = replay('Notices', 1, time)
    assert.deepEqual(missed[5]!.starts, ['3', '4'])
    assert.equal(missed[9]!.released.length, 2)
    assert.equal(missed[10]!.runs.length, 4)
    assert.equal(missed[10]!.refusals, 0)
  }
})
