import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { text } from 'node:stream/consumers'
import { Suspense } from 'react'
import { prerenderToNodeStream } from 'react-dom/static'
import type { Manifest } from 'vite'
import { aliases } from './journey/routes'
import { RouterProvider } from '@tanstack/react-router'
import { createAppRouter } from './router'
import { imagePath, origin, pages } from './PageHead'
import { socialCard } from './socialCard'

const template = await readFile('dist/index.html', 'utf8')

const manifest: Manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'))

// Include the lazy essay's styles before first paint, even with JavaScript off.
function lessonAssets(path: string) {
  if (!path.startsWith('/curriculum/')) return ''
  const source = 'curriculum/journey/' + path.slice('/curriculum/'.length) + '/'
  if (!manifest[source + 'lesson.mdx']) return ''
  const visited = new Set(['index.html', ...(manifest['index.html']?.imports ?? [])])
  const links = new Set<string>()
  function include(key: string) {
    if (visited.has(key)) return
    visited.add(key)
    const chunk = manifest[key]!
    for (const dependency of chunk.imports ?? []) include(dependency)
    for (const css of chunk.css ?? []) links.add('<link rel="stylesheet" href="/' + css + '">')
    links.add('<link rel="modulepreload" href="/' + chunk.file + '">')
  }
  for (const key of Object.keys(manifest)) {
    if (key.startsWith(source) && manifest[key]?.isDynamicEntry) include(key)
  }
  return [...links].join('')
}

for (const path of [...pages.keys(), '/404']) {
  const router = createAppRouter(path)
  await router.load()
  const { prelude } = await prerenderToNodeStream(
    <div id="root">
      {/* Match RouterProvider’s browser Suspense boundary. Routes are loaded above. */}
      <Suspense fallback={null}>
        <RouterProvider router={router} />
      </Suspense>
    </div>,
    {
      // Inline completed Suspense content so the document is readable without scripts.
      progressiveChunkSize: Infinity,
      onError(error) {
        throw error
      },
    },
  )
  // React hoists document metadata and image preloads ahead of the root.
  const markup = await text(prelude)
  const root = markup.indexOf('<div id="root">')
  if (root < 0 || !markup.includes('<h1')) throw new Error('Missing page content for ' + path)
  const html = template
    .replace('</head>', () => markup.slice(0, root) + lessonAssets(path) + '</head>')
    .replace('<div id="root"></div>', () => markup.slice(root))
  const file = 'dist' + (path === '/' ? '/index' : path) + '.html'
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
  const page = pages.get(path)
  if (page) {
    const image = 'dist' + imagePath(path)
    await mkdir(dirname(image), { recursive: true })
    await writeFile(image, await socialCard(page))
  }
}

// Serve the same readable document and canonical metadata to old links without JavaScript.
for (const [alias, path] of aliases) {
  const file = 'dist' + alias + '.html'
  await mkdir(dirname(file), { recursive: true })
  await copyFile('dist' + path + '.html', file)
}

const urls = [...pages.keys()].map((path) => '  <url><loc>' + origin + path + '</loc></url>')
await writeFile(
  'dist/sitemap.xml',
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n'),
)
await writeFile(
  'dist/robots.txt',
  'User-agent: *\nAllow: /\n\nSitemap: ' + origin + '/sitemap.xml\n',
)
