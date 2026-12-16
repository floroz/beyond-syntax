import { strict as assert } from 'node:assert'
import test from 'node:test'
import { booking, daysPerMonth, evening, maintenance, ordinary, savings } from './forecast.ts'

test('the last evening includes the retry month, even after a month of waiting', () => {
  const slow = booking(8, 1)
  assert.equal(slow.end, 5)
  assert.equal(Math.round(slow.demand), 9404)
  assert.equal(slow.latest.toFixed(2), '1.27')
  assert.equal(Math.round(slow.margin * daysPerMonth), 8)
  const fast = booking(12, 0)
  assert.equal(Math.round(fast.demand), 10071)
  assert.equal(fast.first.toFixed(2), '3.58')
  assert.equal(Math.round(fast.margin * daysPerMonth), -13)
  assert.equal(booking(12, 1).margin, fast.margin - 1)
})

test('the restore deadline wins when cheaper queries postpone saturation', () => {
  const improved = booking(8, 0, 5000)
  assert.equal(improved.crossing.toFixed(2), '8.48')
  assert.equal(improved.latest, 2)
})

test('moving maintenance swaps the tests while only the event gets the extra 20%', () => {
  for (const [rate, event, next] of [
    [8, 9675, 8083],
    [12, 10790, 9026],
  ] as const) {
    for (const moved of [false, true]) {
      const qa = evening(rate, true, moved)
      const following = evening(rate, false, moved)
      assert.equal(Math.round(qa.demand), event)
      assert.equal(Math.round(following.demand), next)
      assert.equal(qa.limit, moved ? ordinary : maintenance)
      assert.equal(following.limit, moved ? maintenance : ordinary)
      assert.equal(qa.margin > 0, moved)
      assert.ok(following.margin > 0)
    }
  }
})

test('the lookup saving compounds, the scan saving stays fixed', () => {
  assert.deepEqual(savings(0, 'lookup'), savings(0, 'scan'))
  assert.equal(savings(1, 'lookup').removed.toFixed(2), '336.00')
  assert.equal(savings(4, 'lookup').margin.toFixed(2), '1.53')
  assert.equal(savings(4, 'scan').removed, 300)
  assert.equal(savings(4, 'scan').margin.toFixed(2), '-170.52')
})
