import { test } from 'node:test'
import assert from 'node:assert/strict'
import { clock, compare, duration, from, until } from './model.ts'

test('A 14-minute break before the saved hour needs one more minute', () => {
  const result = compare('number', 13 * 60 + 16)
  assert.equal(result.spacing, '14 min break')
  assert.equal(result.shortage, 1)
  assert.equal(result.form, 'Short break')
  assert.equal(result.importer, 'All clear')
  assert.match(result.explanation, /13:46.*14:01/)
  assert.equal(compare('number', 13 * 60 + 15).form, 'All clear')
  assert.equal(compare('number', 13 * 60 + 15).shortage, 0)
  assert.equal(compare('number', 15 * 60 + 10).importer, 'Short break')
})

test('Six proposed shifts expose three missed warnings in the overlap-only copy', () => {
  const starts = [13 * 60 + 16, 13 * 60 + 15, 15 * 60 + 14, 15 * 60 + 15, 15 * 60, 14 * 60 + 45]
  function missed(design: Parameters<typeof compare>[0]) {
    return starts
      .filter((start) => {
        const result = compare(design, start)
        return result.form !== result.importer
      })
      .map(clock)
  }
  assert.deepEqual(missed('list'), ['13:16', '15:14', '15:00'])
  assert.deepEqual(missed('number'), ['13:16'])
  assert.deepEqual(missed('check'), [])
  assert.equal(compare('check', 15 * 60).spacing, '0 min break')
  assert.equal(compare('list', 14 * 60 + 45).spacing, '15 min overlap')
  assert.equal(compare('number', 14 * 60 + 10).spacing, '30 min overlap')
})

test('Across the full slider, each path warns exactly where its painted interval intersects the proposal', () => {
  for (let start = from; start <= until - duration; start++) {
    for (const design of ['list', 'number', 'check'] as const) {
      const { form, importer } = compare(design, start)
      const before = design === 'check' ? 13 * 60 + 45 : 14 * 60
      const after = design === 'list' ? 15 * 60 : 15 * 60 + 15
      assert.equal(importer !== 'All clear', start + duration > before && start < after)
      assert.equal(form !== 'All clear', start + duration > 13 * 60 + 45 && start < 15 * 60 + 15)
    }
  }
})
