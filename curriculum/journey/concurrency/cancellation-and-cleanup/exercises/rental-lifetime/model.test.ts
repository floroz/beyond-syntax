import { test } from 'node:test'
import assert from 'node:assert/strict'
import { record } from './model.ts'

test('returning A at the timeout exposes the drum frame to the three-byte write', () => {
  const take = record(false)
  assert.equal(take.drumRental, 'A')
  assert.deepEqual(take.afterDrums, ['Drums', 'Drums'])
  assert.deepEqual(take.track, ['Piano', 'Drums'])
})

test('holding A through the piano read leaves the mixer a complete copy from B', () => {
  const take = record(true)
  assert.equal(take.drumRental, 'B')
  assert.deepEqual(take.piano, ['Piano', null])
  assert.deepEqual(take.track, ['Drums', 'Drums'])
})
