import assert from 'node:assert/strict'
import { globSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { createElement } from 'react'
import { renderToReadableStream } from 'react-dom/server'
import { createServer } from 'vite'

const journey = 'curriculum/journey'

test('Vite renders the active essays and matches each decision to its brief', async (t) => {
  const vite = await createServer({
    server: { middlewareMode: true, watch: null, ws: false },
    optimizeDeps: { noDiscovery: true },
  })
  t.after(() => vite.close())

  const { journeys } = (await vite.ssrLoadModule(
    '/src/journey/catalog.ts',
  )) as typeof import('../src/journey/catalog.ts')
  assert.deepEqual(
    journeys.map(({ slug }) => slug),
    [
      'architecture',
      'concurrency',
      'data',
      'performance',
      'distributed',
      'reliability',
      'reopening',
    ],
  )
  for (const { slug, summary, Introduction, lessons } of journeys.slice(0, -1)) {
    assert.ok(Introduction, slug)
    assert.ok(summary, slug)
    const readme = readFileSync(join(journey, slug, 'README.md'), 'utf8')
    assert.ok(readme.includes(summary), slug)
    for (const lesson of lessons) {
      assert.ok(lesson.question && readme.includes(lesson.question), lesson.slug)
    }
    const sequence = Array.from(
      readme.matchAll(/\]\(([\w-]+)\/lesson\.mdx\)/g),
      (match) => `${slug}/${match[1]}`,
    )
    assert.deepEqual(
      lessons.map((lesson) => lesson.slug),
      sequence,
    )
  }

  const lessons = journeys.flatMap((group) => group.lessons)
  assert.equal(lessons.length, 42)
  assert.deepEqual(
    lessons.map(({ slug }) => join(slug, 'lesson.mdx')).sort(),
    globSync('**/lesson.mdx', { cwd: journey }).sort(),
  )
  const pilot = lessons.find((lesson) => lesson.slug === 'performance/tail-latency-and-throughput')
  assert.deepEqual(pilot?.chapters[0], {
    id: 'what-happened-during-those-85-milliseconds',
    title: 'What happened during those 85 milliseconds?',
    number: '1',
    children: [],
  })
  const closing = lessons.at(-1)
  assert.equal(closing?.slug, 'reopening')
  assert.equal(closing?.chapters.at(-1)?.children.at(-1)?.number, '5.2')
  const expectedPrompts: string[] = []
  for (const { slug, title, chapters, exercises, Essay } of lessons) {
    const path = join(journey, slug, 'lesson.mdx')
    const source = readFileSync(path, 'utf8')
    const renderedExercises: typeof exercises = []
    function Exercise({ id, title }: { id: string; title: string }) {
      assert.match(id, /^[a-z0-9]+(-[a-z0-9]+)*$/, path)
      assert.ok(title.trim(), path)
      renderedExercises.push({ id, title })
      expectedPrompts.push(join(slug, 'exercises', id, 'prompt.md'))
      return null
    }
    const stream = await renderToReadableStream(createElement(Essay, { components: { Exercise } }))
    const html = await new Response(stream).text()
    assert.equal(html.match(/<h1>(.+)<\/h1>/)?.[1], title, path)
    assert.deepEqual(renderedExercises, exercises, path)
    const headings = chapters.flatMap((chapter, i) => {
      assert.equal(chapter.number, String(i + 1), path)
      chapter.children.forEach((section, j) =>
        assert.equal(section.number, `${i + 1}.${j + 1}`, path),
      )
      return [chapter, ...chapter.children]
    })
    const ids = headings.map(({ id }) => id)
    assert.equal(new Set(ids).size, ids.length, path)
    assert.deepEqual(
      Array.from(html.matchAll(/<h[23] id="([^"]+)" tabindex="-1">/g), (match) => match[1]),
      ids,
      path,
    )
    assert.equal(ids.length, source.match(/^#{2,3} /gm)?.length, path)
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
