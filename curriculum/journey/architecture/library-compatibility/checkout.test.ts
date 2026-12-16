import { test } from 'node:test'
import assert from 'node:assert/strict'
import { checkout, type Trial } from './checkout.ts'

const baseline: Trial = {
  version: '2.27.0',
  failure: 'oops',
  first: 'Requests',
  recovery: 'saved',
  guaranteed: false,
}

test('UTF-8 oops matches JSON in both releases, but Requests wins only after the upgrade', () => {
  const older = checkout({ ...baseline, version: '2.26.0' })
  const newer = checkout(baseline)
  assert.deepEqual(older.matches, { JSON: true, Requests: false })
  assert.deepEqual(newer.matches, { JSON: true, Requests: true })
  assert.equal(older.caught, 'JSON')
  assert.equal(older.total, 25)
  assert.equal(older.shown, undefined)
  assert.equal(newer.caught, 'Requests')
  assert.equal(newer.total, 50)
  assert.equal(newer.shown, 'B72')
})

for (const version of ['2.26.0', '2.27.0'] as const) {
  test(`JSON first holds the malformed sale in ${version} but cannot catch a dropped reply`, () => {
    const config = { ...baseline, version, first: 'JSON' as const }
    const malformed = checkout(config)
    assert.equal(malformed.caught, 'JSON')
    assert.equal(malformed.total, 25)
    assert.equal(malformed.repeat, undefined)
    const lost = checkout({ ...config, failure: 'lost-reply' })
    assert.deepEqual(lost.matches, { JSON: false, Requests: true })
    assert.equal(lost.caught, 'Requests')
    assert.equal(lost.total, 50)
  })
}

test('only an enforced repeat of R1 recovers the sold card after a lost reply', () => {
  const lost = { ...baseline, failure: 'lost-reply' as const }
  const replay = checkout({ ...lost, guaranteed: true })
  assert.equal(replay.repeat, 'R1')
  assert.equal(replay.shown, 'A41')
  assert.equal(replay.total, 25)
  assert.deepEqual(replay.issued, [{ reference: 'R1', code: 'A41' }])
  const logged = checkout(lost)
  assert.deepEqual(logged.issued, [
    { reference: 'R1', code: 'A41' },
    { reference: 'R1', code: 'B72' },
  ])
  assert.equal(logged.total, 50)
  const fresh = checkout({ ...lost, guaranteed: true, recovery: 'fresh' })
  assert.equal(fresh.repeat, 'R2')
  assert.equal(fresh.total, 50)
  assert.equal(fresh.shown, 'B72')
})

test('the same connection error can conceal zero or one sale before recovery', () => {
  for (const guaranteed of [true, false]) {
    const config = { ...baseline, guaranteed, recovery: 'hold' as const }
    const before = checkout({ ...config, failure: 'lost-request' })
    const after = checkout({ ...config, failure: 'lost-reply' })
    assert.deepEqual(before.matches, after.matches)
    assert.equal(before.total, 0)
    assert.equal(after.total, 25)
    assert.equal(before.shown, undefined)
    assert.equal(after.shown, undefined)
    const retry = checkout({ ...baseline, guaranteed, failure: 'lost-request' })
    assert.equal(retry.repeat, 'R1')
    assert.equal(retry.total, 25)
    assert.equal(retry.shown, 'A41')
  }
})
