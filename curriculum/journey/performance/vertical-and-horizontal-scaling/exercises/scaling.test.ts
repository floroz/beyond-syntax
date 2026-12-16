import test from 'node:test'
import assert from 'node:assert/strict'
import { capacity, second, purchase } from './fleet-bottleneck/model.ts'
import { budget } from './connection-budget/model.ts'
import { milliseconds, replay } from './van-bursts/model.ts'

test('outstanding trips wait in different queues, with the same reply rate', () => {
  const empty = { applications: 0, writer: 0 }
  assert.deepEqual(second(empty, capacity('A')), {
    arrivals: 100,
    checked: 100,
    replies: 60,
    applications: 0,
    writer: 40,
  })
  assert.deepEqual(second(empty, capacity('B')), {
    arrivals: 100,
    checked: 60,
    replies: 60,
    applications: 40,
    writer: 0,
  })
})
test('the right stage clears existing work over two minutes and stays demand-limited from empty', () => {
  for (const fleet of ['A', 'B'] as const) {
    const good = fleet === 'A' ? 'writer' : 'machines'
    const queue = fleet === 'A' ? 'writer' : 'applications'
    const run = purchase(fleet, good, true)
    assert.equal(run.start[queue], 2400)
    assert.deepEqual(
      run.minutes.map((m) => [m[queue], m.replies]),
      [
        [1200, 7200],
        [0, 7200],
      ],
    )
    assert.equal(purchase(fleet, good, false).minutes[0]?.replies, 6000)
    const wrong = purchase(fleet, good === 'writer' ? 'machines' : 'writer', true)
    assert.deepEqual(
      wrong.minutes.map((m) => m[queue]),
      [4800, 7200],
    )
  }
})
test('rollout raises claims but the model measures steady throughput on four machines', () => {
  assert.equal(budget(8, false, 50).excess, 8)
  assert.equal(budget(6, false, 50).excess, 0)
  assert.equal(budget(6, true, 50).excess, 6)
  assert.equal(budget(5, true, 200).excess, 1)
  assert.deepEqual(budget(4, true, 200), {
    claims: 20,
    excess: 0,
    needed: 5000,
    available: 4000,
    fixed: 80,
    shared: 120,
  })
  assert.equal(budget(4, true, 300).shared, 80)
  assert.equal(budget(1, false, 300).fixed, 4000 / 300)
})
test('the fifth reply hits the deadline exactly, and writes overlap across batches', () => {
  const run = replay(true)
  assert.equal(milliseconds(run.readings[0]!.reply), '66⅔')
  assert.equal(run.readings[4]!.reply, 120)
  assert.equal(run.readings[5]!.timely, false)
  assert.equal(run.readings[19]!.reply, 270)
  assert.equal(run.readings[20]!.write, 260)
  assert.deepEqual([run.timely, run.pending, run.last], [250, 3, 12030])
  const even = replay(false)
  assert.deepEqual([even.timely, even.pending, even.last], [1000, 6, 12068])
})
