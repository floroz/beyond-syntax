import assert from 'node:assert/strict'
import { existsSync, globSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { createElement } from 'react'
import { renderToReadableStream } from 'react-dom/server'
import { createServer } from 'vite'

const journey = 'curriculum/journey'

test('Vite renders each manuscript with its own outline and matches every embed to its brief', async (t) => {
  const vite = await createServer({
    server: { middlewareMode: true, watch: null, ws: false },
    optimizeDeps: { noDiscovery: true },
  })
  t.after(() => vite.close())

  const { journeys, originals } = (await vite.ssrLoadModule(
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
  const archived = originals.flatMap((group) => group.lessons)
  assert.deepEqual(
    [...originals.filter((group) => group.Introduction), ...archived]
      .map(({ slug }) => join(slug, 'original.mdx'))
      .sort(),
    globSync('**/original.mdx', { cwd: journey }).sort(),
  )
  for (const group of originals) {
    const current = journeys.find(({ slug }) => slug === group.slug)
    assert.equal(current?.version, 'revised')
    assert.deepEqual(
      group.lessons.map(({ slug }) => slug),
      current.lessons.map(({ slug }) => slug),
    )
    for (const { Introduction } of [group, current]) {
      if (group.slug === 'reopening') {
        assert.equal(Introduction, undefined)
        continue
      }
      assert.ok(Introduction)
      const intro = await renderToReadableStream(createElement(Introduction))
      assert.doesNotMatch(
        await new Response(intro).text(),
        /\/research\/|README\.md|original\.mdx|lesson\.mdx/,
      )
    }
  }
  assert.deepEqual(
    lessons.map(({ slug }) => join(slug, 'lesson.mdx')).sort(),
    globSync('**/lesson.mdx', { cwd: journey }).sort(),
  )
  const pilot = archived.find((lesson) => lesson.slug === 'performance/tail-latency-and-throughput')
  assert.deepEqual(pilot?.chapters[0], {
    id: 'what-happened-during-those-85-milliseconds',
    title: 'What happened during those 85 milliseconds?',
    number: '1',
    children: [],
  })
  const closing = lessons.at(-1)
  assert.equal(closing?.slug, 'reopening')
  const earlierClosing = archived.find((lesson) => lesson.slug === 'reopening')
  assert.equal(earlierClosing?.chapters.at(-1)?.children.at(-1)?.number, '5.2')
  // Both editions can reference the same brief.
  const expectedPrompts = new Set<string>()
  const expectedIllustrations = new Set<string>()
  for (const { slug, title, chapters, exercises, illustrations, Essay, version } of [
    ...lessons,
    ...archived,
  ]) {
    const path = join(journey, slug, version === 'original' ? 'original.mdx' : 'lesson.mdx')
    if (version !== 'original') {
      assert.equal(version, 'revised', path)
      assert.ok(illustrations.length, `Missing illustration in ${path}`)
      assert.ok(exercises.length, `Missing exercise in ${path}`)
      for (const { id } of exercises) {
        const implementation = join(journey, slug, 'exercises', id, 'Exercise.tsx')
        assert.ok(existsSync(implementation), `Missing ${implementation}`)
      }
    }
    const source = readFileSync(path, 'utf8')
    const renderedExercises: typeof exercises = []
    const renderedIllustrations: string[] = []
    function Illustration({ id }: { id: string }) {
      assert.match(id, /^[a-z0-9]+(-[a-z0-9]+)*$/, path)
      renderedIllustrations.push(id)
      expectedPrompts.add(join(slug, 'illustrations', id, 'prompt.md'))
      expectedIllustrations.add(join(slug, 'illustrations', id, 'Illustration.tsx'))
      return null
    }
    function Exercise({ id, title }: { id: string; title: string }) {
      assert.match(id, /^[a-z0-9]+(-[a-z0-9]+)*$/, path)
      assert.ok(title.trim(), path)
      renderedExercises.push({ id, title })
      expectedPrompts.add(join(slug, 'exercises', id, 'prompt.md'))
      return null
    }
    const stream = await renderToReadableStream(
      createElement(Essay, { components: { Exercise, Illustration } }),
    )
    const html = await new Response(stream).text()
    assert.equal(html.match(/<h1>(.+)<\/h1>/)?.[1], title, path)
    assert.deepEqual(renderedExercises, exercises, path)
    assert.deepEqual(renderedIllustrations, illustrations, path)
    const headings = chapters.flatMap((chapter, i) => {
      assert.equal(chapter.number, String(i + 1), path)
      chapter.children.forEach((section, j) =>
        assert.equal(section.number, `${i + 1}.${j + 1}`, path),
      )
      return [chapter, ...chapter.children]
    })
    const ids = headings.map(({ id }) => id)
    const anchors = [
      ...ids,
      ...exercises.map(({ id }) => 'exercise-' + id),
      ...illustrations.map((id) => 'illustration-' + id),
    ]
    assert.equal(new Set(anchors).size, anchors.length, path)
    assert.deepEqual(
      Array.from(html.matchAll(/<h[23] id="([^"]+)" tabindex="-1">/g), (match) => match[1]),
      ids,
      path,
    )
    assert.equal(ids.length, source.match(/^#{2,3} /gm)?.length, path)
    assert.doesNotMatch(
      html,
      /<details|\/research\/|README\.md|lesson\.mdx|original\.mdx|month\.md|prompt\.md/,
      path,
    )
    assert.equal(
      html.match(/<table>/g)?.length ?? 0,
      source.match(/^\|[ :|-]+\|$/gm)?.length ?? 0,
      path,
    )
    // Highlighted markup must already be present before the browser runs any code.
    const fences = Array.from(source.matchAll(/^```(\w+)/gm), (match) => match[1])
    const blocks = Array.from(
      html.matchAll(/<pre><code class="([^"]+)">([\s\S]*?)<\/code><\/pre>/g),
    )
    assert.equal(blocks.length, fences.length, path)
    for (const [index, [, classes, content]] of blocks.entries()) {
      const language = fences[index]
      if (language === 'text') {
        assert.equal(classes, 'language-text', path)
        assert.doesNotMatch(content!, /<span/, path)
      } else {
        assert.equal(classes, 'hljs language-' + language, path)
        assert.match(content!, /<span class="hljs-/, path)
      }
    }
  }
  assert.deepEqual([...expectedPrompts].sort(), globSync('**/prompt.md', { cwd: journey }).sort())
  assert.deepEqual(
    [...expectedIllustrations].sort(),
    globSync('**/illustrations/*/Illustration.tsx', { cwd: journey }).sort(),
  )
  for (const path of expectedIllustrations) {
    const module = await vite.ssrLoadModule('/' + join(journey, path))
    assert.ok(module.default, `Missing default export in ${path}`)
  }
})
