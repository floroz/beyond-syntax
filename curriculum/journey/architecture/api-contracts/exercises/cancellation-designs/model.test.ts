import { test } from 'node:test'
import assert from 'node:assert/strict'
import { investigate } from './model.ts'

for (const tap of ['11:59', '12:02'] as const) {
  for (const link of ['reachable', 'unavailable'] as const) {
    test(`Support at ${tap}, billing ${link} — the receipt only confirms a saved case`, () => {
      const result = investigate('support', tap, link)
      assert.equal(result.reply, 'Request received · S-41')
      assert.equal(result.statement, 'Charged at noon')
      assert.equal(result.reachedBillingAt, tap === '11:59' ? '12:02' : '12:05')
      assert.equal(result.checkAt, undefined)
    })
  }
  test(`Direct at ${tap}, billing unavailable — the app needs a status check`, () => {
    const result = investigate('direct', tap, 'unavailable')
    assert.equal(result.reply, 'Checking July renewal')
    assert.equal(result.statement, 'Charged at noon')
    assert.equal(result.reachedBillingAt, undefined)
    assert.equal(result.checkAt, tap === '11:59' ? '12:02' : '12:05')
    assert.equal(result.confirmation, 'July already charged')
  })
}

test('Direct at 11:59, billing reachable — a confirmed cancellation prevents the charge', () => {
  const result = investigate('direct', '11:59', 'reachable')
  assert.equal(result.reply, 'July cancelled')
  assert.equal(result.statement, 'No charge')
  assert.equal(result.reachedBillingAt, '11:59')
  assert.equal(result.checkAt, undefined)
})

test('Direct at 12:02, billing reachable — a final answer can come too late', () => {
  const result = investigate('direct', '12:02', 'reachable')
  assert.equal(result.reply, 'July already charged')
  assert.equal(result.statement, 'Charged at noon')
  assert.equal(result.reachedBillingAt, '12:02')
  assert.equal(result.checkAt, undefined)
})

test('identical timeouts at 11:59 can hide opposite billing decisions', () => {
  const missing = investigate('direct', '11:59', 'unavailable')
  const lost = investigate('direct', '11:59', 'lost-reply')
  assert.equal(lost.reply, missing.reply)
  assert.equal(lost.checkAt, missing.checkAt)
  assert.equal(lost.reachedBillingAt, '11:59')
  assert.equal(lost.statement, 'No charge')
  assert.equal(lost.confirmation, 'July cancelled')
})
test('a late cancellation with a lost reply still needs a July lookup', () => {
  const lost = investigate('direct', '12:02', 'lost-reply')
  assert.equal(lost.reply, 'Checking July renewal')
  assert.equal(lost.checkAt, '12:05')
  assert.equal(lost.statement, 'Charged at noon')
  assert.equal(lost.confirmation, 'July already charged')
})
