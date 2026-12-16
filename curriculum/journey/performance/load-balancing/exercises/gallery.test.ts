import { test } from 'node:test'
import assert from 'node:assert/strict'
import { gallery, compare, owed, saveOrder } from './gallery.ts'

test('the fourth click only waits for work on its own machine and for the shared save', () => {
  const a = gallery('A')
  const b = gallery('B')
  for (const jobs of [a, b]) {
    assert.equal(jobs.length, 5)
    assert.deepEqual(
      owed(jobs, 'A', 4).map((job) => job.click),
      [0, 2],
    )
    assert.deepEqual(
      owed(jobs, 'B', 4).map((job) => job.click),
      [3],
    )
  }
  assert.deepEqual(a[4], {
    click: 4,
    origin: 'A',
    start: 15,
    ready: 18,
    save: 18,
    display: 19,
    due: 8,
  })
  assert.deepEqual(b[4], { click: 4, origin: 'B', start: 4, ready: 5, save: 5, display: 6, due: 8 })
})

test('one-second saves let the counting policy recover five deadlines', () => {
  const { round, fewest, first, end } = compare(1)
  assert.equal(first, 4)
  assert.equal(end, 31)
  for (const jobs of [round, fewest]) {
    assert.equal(jobs[2]!.origin, 'A')
    assert.equal(jobs[2]!.display, 16)
    assert.equal(jobs[0]!.display, 13)
    assert.equal(jobs[11]!.save, 13)
  }
  assert.deepEqual(
    [round, fewest].map((jobs) => jobs.slice(1).filter((j) => j.display <= j.due).length),
    [6, 11],
  )
})

test('three-second saves keep replies outstanding and push the sheet behind the sixth preview', () => {
  const { round, fewest, first, end, slots } = compare(3)
  assert.equal(first, 6)
  assert.equal(slots, 5)
  assert.equal(end, 41)
  for (const jobs of [round, fewest]) {
    assert.deepEqual(
      owed(jobs, 'B', 4).map((j) => j.click),
      [1, 3],
    )
    assert.deepEqual(
      owed(jobs, 'B', 6).map((j) => j.click),
      [3, 5],
    )
    assert.deepEqual(
      jobs
        .slice(1)
        .filter((j) => j.display <= j.due)
        .map((j) => j.click),
      [1],
    )
    assert.deepEqual(
      saveOrder(jobs).map((j) => j.display),
      Array.from({ length: 13 }, (_, i) => 5 + 3 * i),
    )
  }
  assert.deepEqual(
    [round, fewest].map((jobs) =>
      saveOrder(jobs)
        .filter((j) => j.save < jobs[0]!.save)
        .map((j) => j.click),
    ),
    [
      [1, 3, 5, 7, 9],
      [1, 3, 5, 6, 7, 9],
    ],
  )
  assert.deepEqual([round[0]!.display, fewest[0]!.display], [20, 23])
  assert.deepEqual([fewest[first]!.due, fewest[first]!.display], [10, 14])
})
