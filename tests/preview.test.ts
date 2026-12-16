import { test } from 'node:test'
import assert from 'node:assert/strict'
import { decode, emptyProfile, next, updateEntry } from '../src/model.ts'
import { finished, previewLink, visitPreview } from '../src/journey/progress.ts'

const lesson = {
  slug: 'performance/example',
  title: 'Example',
  chapters: [{ id: 'limits', number: '1', title: 'Limits', children: [] }],
  exercises: [
    { id: 'choose', title: 'Choose' },
    { id: 'change', title: 'Change' },
  ],
}
test('preview resumes at the last heading, then the first skipped decision, independently of the original path', () => {
  let profile = updateEntry(emptyProfile(), '05.08', { anchor: 'lag' })
  const { slug } = lesson
  profile = visitPreview(profile, slug, { anchor: 'limits' })
  assert.equal(previewLink(lesson, profile.preview?.[slug]), '/preview/performance/example#limits')
  profile = visitPreview(profile, slug, { end: true })
  profile = visitPreview(profile, slug, { outcome: 'change' })
  assert.equal(finished(lesson, profile.preview?.[slug]), false)
  assert.equal(
    previewLink(lesson, profile.preview?.[slug]),
    '/preview/performance/example#exercise-choose',
  )
  profile = visitPreview(profile, slug, { outcome: 'choose' })
  profile = visitPreview(profile, slug, { outcome: 'choose' })
  const restored = decode(JSON.stringify(profile))
  assert.deepEqual(restored.preview?.[slug]?.outcomes, ['change', 'choose'])
  assert.equal(finished(lesson, restored.preview?.[slug]), true)
  assert.equal(previewLink(lesson, restored.preview?.[slug]), '/preview/performance/example')
  assert.equal(next(restored), '05.08')
  assert.deepEqual(restored.visits, ['05.08'])
})
test('outcomes alone cannot finish an essay and malformed data cannot supply a link', () => {
  const { slug } = lesson
  let profile = visitPreview(emptyProfile(), slug, { outcome: 'choose' })
  profile = visitPreview(profile, slug, { outcome: 'change' })
  assert.equal(finished(lesson, profile.preview?.[slug]), false)
  profile = visitPreview(profile, slug, { end: true })
  assert.equal(finished(lesson, profile.preview?.[slug]), true)
  const invalid = decode(
    JSON.stringify({ preview: { [slug]: { end: 'true', outcomes: [{}, 3], anchor: 'invalid' } } }),
  )
  assert.equal(finished(lesson, invalid.preview?.[slug]), false)
  assert.equal(previewLink(lesson, invalid.preview?.[slug]), '/preview/performance/example')
})
