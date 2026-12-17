import assert from 'node:assert/strict'
import test from 'node:test'
import { estimate, order, proposals } from './ledger.ts'

test('an empty search leaves two possible totals for the operator’s proposed run', () => {
  assert.deepEqual(estimate('unresolved', 90), {
    confirmed: 30,
    pending: 70,
    safe: 20,
    withoutAsh: 120,
    withAsh: 190,
  })
})

test('only proof of permanent non-execution releases the 70 bundles', () => {
  assert.deepEqual(estimate('completed', 20), {
    confirmed: 100,
    pending: 0,
    safe: 20,
    withoutAsh: null,
    withAsh: 120,
  })
  assert.deepEqual(estimate('closed', 90), {
    confirmed: 30,
    pending: 0,
    safe: 90,
    withoutAsh: 120,
    withAsh: null,
  })
})

test('the safe amount fits every possible outcome and the proposal never changes the records', () => {
  for (const evidence of ['unresolved', 'completed', 'closed'] as const) {
    const original = estimate(evidence, 0)
    for (const proposal of proposals) {
      const row = estimate(evidence, proposal)
      assert.equal(row.safe, original.safe)
      assert.equal(row.confirmed, original.confirmed)
      assert.equal(row.pending, original.pending)
      const highest = Math.max(row.withoutAsh ?? 0, row.withAsh ?? 0)
      assert.equal(highest, order - row.safe + proposal)
    }
  }
})

test('a delivered retry keeps the original ID, even when the first copy never runs', () => {
  const retry = estimate('unresolved', 'retry')
  const fresh = estimate('unresolved', 70)
  assert.deepEqual([retry.withoutAsh, retry.withAsh], [100, 100])
  assert.deepEqual([fresh.withoutAsh, fresh.withAsh], [100, 170])
  assert.equal(retry.confirmed, 30)
  assert.equal(retry.safe, 20)
  for (const proof of ['closed', 'completed'] as const) {
    assert.deepEqual(estimate(proof, 'retry'), estimate(proof, 0))
  }
})
