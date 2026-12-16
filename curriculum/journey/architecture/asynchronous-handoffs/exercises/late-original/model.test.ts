import { test } from 'node:test'
import assert from 'node:assert/strict'
import { expiresAt, forgetAt, receiveOriginal, retryAt } from './model.ts'

test('the first attempt starts the shared deadline, the retry starts provider memory', () => {
  assert.equal(retryAt, 6)
  assert.equal(expiresAt, 24)
  assert.equal(forgetAt, 30)
  assert.equal(receiveOriginal(31, false).copies, 2)
  assert.equal(receiveOriginal(31, true).copies, 1)
})

test('expiry is enforced at acceptance, even while the provider remembers M7', () => {
  assert.equal(receiveOriginal(23, true).decision, 'Returns #81')
  assert.equal(receiveOriginal(24, true).decision, 'Expired')
  assert.equal(receiveOriginal(24, false).decision, 'Returns #81')
  assert.equal(receiveOriginal(29, false).decision, 'Returns #81')
  assert.equal(receiveOriginal(30, false).decision, 'Accepts #82')
  assert.equal(receiveOriginal(30, true).decision, 'Expired')
})

test('no allowed delay can create two acceptances with a shared expiry', () => {
  for (let hour = 7; hour <= 36; hour++) {
    assert.equal(receiveOriginal(hour, true).copies, 1)
    assert.equal(receiveOriginal(hour, false).copies, hour < 30 ? 1 : 2)
  }
})
