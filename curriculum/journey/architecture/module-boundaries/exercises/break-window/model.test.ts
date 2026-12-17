import { test } from 'node:test'
import assert from 'node:assert/strict'
import { compare, type Design, type Request } from './model.ts'

const designs = ['hours', 'minimum', 'check'] as const
const requests = ['raise', 'order', 'reason'] as const

function affected(design: Design, request: Request) {
  return compare(design, request)
    .files.filter((f) => f.needsEdit)
    .map((f) => f.name)
}

test('sharing the number localizes a numeric edit but leaves two comparisons to revise', () => {
  assert.deepEqual(affected('hours', 'raise'), ['form', 'importer'])
  assert.deepEqual(affected('minimum', 'raise'), ['timecard'])
  assert.deepEqual(affected('check', 'raise'), ['timecard'])
  assert.deepEqual(affected('hours', 'order'), ['form', 'importer'])
  assert.deepEqual(affected('minimum', 'order'), ['form', 'importer'])
  assert.deepEqual(affected('check', 'order'), ['timecard'])
  for (const design of designs) assert.deepEqual(affected(design, 'reason'), ['form'])
})

test('the two callers use one value even when their order checks disagree', () => {
  const missed = compare('minimum', 'order', ['importer'])
  assert.deepEqual(
    missed.files.map((file) => file.code),
    ['export const MIN = 15', 'gap < MIN', 'after && gap < MIN'],
  )
  assert.equal(missed.after, false)
  assert.equal(missed.form, 'Shows warning')
  assert.equal(missed.importer, 'No warning')
})

test('undoing any subset of edits changes exactly the responses that depend on them', () => {
  for (const design of designs) {
    for (const request of requests) {
      const edits = affected(design, request)
      for (let mask = 0; mask < 2 ** edits.length; mask++) {
        const omitted = edits.filter((_, index) => mask & (1 << index))
        const result = compare(design, request, omitted)
        assert.deepEqual(
          result.files.filter((f) => f.edited).map((f) => f.name),
          edits.filter((name) => !omitted.includes(name)),
        )
        if (request === 'reason') {
          assert.equal(
            result.form,
            omitted.includes('form') ? 'Shows warning' : 'Asks for a reason',
          )
          assert.equal(result.importer, 'Reports short break')
        } else {
          const both = omitted.includes('timecard')
          assert.equal(
            result.form,
            both || omitted.includes('form') ? 'All clear' : 'Shows warning',
          )
          assert.equal(
            result.importer,
            both || omitted.includes('importer') ? 'No warning' : 'Reports short break',
          )
        }
      }
    }
  }
})
