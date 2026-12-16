import assert from 'node:assert/strict'
import { globSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import type { MDXModule } from 'mdx/types'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer, normalizePath } from 'vite'

const journey = 'curriculum/journey'

test('Vite renders the active essays and matches each decision to its brief', async (t) => {
  const vite = await createServer({
    server: { middlewareMode: true, watch: null, ws: false },
    optimizeDeps: { noDiscovery: true },
  })
  t.after(() => vite.close())

  const lessons = globSync('**/lesson.mdx', { cwd: journey })
  assert.equal(lessons.length, 42)
  const expectedPrompts: string[] = []
  for (const lesson of lessons) {
    const path = join(journey, lesson)
    const source = readFileSync(path, 'utf8')
    const { default: Essay } = (await vite.ssrLoadModule('/' + normalizePath(path))) as MDXModule
    function Exercise({ id, title }: { id: string; title: string }) {
      assert.match(id, /^[a-z0-9]+(-[a-z0-9]+)*$/, path)
      assert.ok(title.trim(), path)
      expectedPrompts.push(join(dirname(lesson), 'exercises', id, 'prompt.md'))
      return null
    }
    const html = renderToStaticMarkup(createElement(Essay, { components: { Exercise } }))
    assert.match(html, /<h1>.+<\/h1>/, path)
    assert.doesNotMatch(html, /<details|\/research\/|README\.md|lesson\.mdx|month\.md/, path)
    assert.equal(
      html.match(/<table>/g)?.length ?? 0,
      source.match(/^\|[ :|-]+\|$/gm)?.length ?? 0,
      path,
    )
    assert.equal(
      html.match(/<pre><code/g)?.length ?? 0,
      source.match(/^```\w+/gm)?.length ?? 0,
      path,
    )
  }
  assert.equal(expectedPrompts.length, 107)
  assert.deepEqual(expectedPrompts.sort(), globSync('**/prompt.md', { cwd: journey }).sort())
})
