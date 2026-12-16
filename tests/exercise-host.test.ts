import assert from 'node:assert/strict'
import { globSync } from 'node:fs'
import { test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer, normalizePath } from 'vite'

test('only a lesson’s own implementation makes its exercise available', async (t) => {
  const vite = await createServer({
    // The essay test starts another Vite server in parallel.
    cacheDir: 'node_modules/.vite-test/exercise-host',
    server: { middlewareMode: true, watch: null, ws: false },
    optimizeDeps: { noDiscovery: true },
  })
  t.after(() => vite.close())
  const { ExerciseHost, hasExercise } = (await vite.ssrLoadModule(
    '/src/journey/Exercise.tsx',
  )) as typeof import('../src/journey/Exercise.tsx')

  const cwd = 'curriculum/journey'
  const implementations = new Set(
    globSync('**/exercises/*/Exercise.tsx', { cwd }).map(normalizePath),
  )
  for (const prompt of globSync('**/exercises/*/prompt.md', { cwd })) {
    const path = normalizePath(prompt)
    const [slug, directory] = path.split('/exercises/')
    const id = directory?.split('/')[0]
    assert.ok(slug && id, path)
    const implementation = path.replace(/prompt\.md$/, 'Exercise.tsx')
    assert.equal(hasExercise(slug, id), implementations.has(implementation), path)
    if (implementations.delete(implementation)) {
      const module = await vite.ssrLoadModule(`/${cwd}/${implementation}`)
      assert.ok(module.default, `Missing default export in ${implementation}`)
      assert.equal(hasExercise('another-lesson', id), false)
    }
  }
  assert.deepEqual([...implementations], [], 'Every implementation needs a matching brief')

  const html = renderToStaticMarkup(
    createElement(ExerciseHost, {
      slug: 'reopening',
      id: 'missing-example',
      title: 'Review the next decision',
    }),
  )
  assert.match(html, /id="exercise-missing-example"/)
  assert.match(html, /tabindex="-1"/i)
  assert.match(html, /Review the next decision/)
  assert.match(html, /isn’t available yet/)
  assert.doesNotMatch(html, /<button|<input|prompt\.md/)
})
