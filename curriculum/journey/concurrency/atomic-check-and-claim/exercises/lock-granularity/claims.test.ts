import { test } from 'node:test'
import assert from 'node:assert/strict'
import { claims, scopes } from './claims.ts'

test('the lock key determines which requests can finish during the slow check', () => {
  for (const scope of scopes) {
    const run = claims(scope, 500)
    assert.equal(run.photoWaits, scope === 'Whole server')
    assert.equal(run.videoWaits, scope !== 'File + start')
    assert.equal(run.refused, run.videoWaits)
    assert.equal(run.overlap, 500)
  }
})

test('equal starts share a lock, whereas even one shared byte can escape distinct locks', () => {
  assert.equal(claims('File + start', 0).refused, true)
  assert.equal(claims('File + start', 999).overlap, 1)
  assert.equal(claims('File + start', 999).refused, false)
  assert.equal(claims('Per file', 999).refused, true)
  for (const scope of scopes) {
    const adjacent = claims(scope, 1000)
    assert.equal(adjacent.overlap, 0)
    assert.equal(adjacent.refused, false)
    assert.equal(adjacent.videoWaits, scope !== 'File + start')
  }
})
