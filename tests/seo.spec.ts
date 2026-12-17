import { expect, test } from '@playwright/test'

const origin = 'https://beyond-syntax.pages.dev'
const lesson = '/curriculum/distributed/replication-and-read-consistency'

test('navigation and history keep one canonical URL and one social preview', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto(lesson + '?version=old#main')
  const canonical = page.locator('head link[rel="canonical"]')
  const image = page.locator('head meta[property="og:image"]')
  await expect(canonical).toHaveAttribute('href', origin + lesson)
  await expect(image).toHaveAttribute('content', origin + '/og' + lesson + '.png')
  await expect(page).toHaveTitle('Replication and read consistency · Beyond Syntax')
  await page.getByRole('banner').getByRole('link', { name: 'Curriculum' }).click()
  await expect(canonical).toHaveAttribute('href', origin + '/curriculum')
  await expect(image).toHaveAttribute('content', origin + '/og/curriculum.png')
  await page.goBack()
  await expect(canonical).toHaveAttribute('href', origin + lesson)
  await page.goto('/curriculum/architecture')
  await expect(canonical).toHaveAttribute('href', origin + '/curriculum/architecture')
  expect(errors).toEqual([])
})

test.describe('production HTML', () => {
  test.skip(process.env.TEST_PREVIEW !== '1', 'Static output is generated during the build')
  test.use({ javaScriptEnabled: false })

  test('crawlers can follow the curriculum and read an essay without JavaScript', async ({
    page,
  }) => {
    await page.goto('/')
    await page.getByRole('link', { name: 'Explore the curriculum' }).click()
    await page.locator('a[href="' + lesson + '"]').click()
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.locator('h1')).toHaveText('Replication and read consistency')
    await expect(page.locator('.mdx-body')).toBeVisible()
    await expect(page.locator('.mdx-body')).toContainText('read-your-writes')
    await expect(page.locator('head meta[property="og:type"]')).toHaveAttribute(
      'content',
      'article',
    )
    await expect(page.locator('head meta[name="description"]')).toHaveAttribute(
      'content',
      /Can an editor/,
    )
    await expect(page.locator('head meta[name="twitter:card"]')).toHaveAttribute(
      'content',
      'summary_large_image',
    )
    const schema = JSON.parse(
      (await page.locator('script[type="application/ld+json"]').textContent())!,
    )
    expect(schema.url).toBe(origin + lesson)
    expect(schema['@type']).toBe('LearningResource')
    const missing = await page.goto('/curriculum/unknown')
    expect(missing?.status()).toBe(404)
    await expect(page.locator('head meta[name=robots]')).toHaveAttribute('content', 'noindex')
    await expect(page.locator('link[rel=canonical]')).toHaveCount(0)
  })

  test('every sitemap entry serves its own initial metadata and a large PNG', async ({
    request,
  }) => {
    const robots = await request.get('/robots.txt')
    expect(await robots.text()).toContain('Sitemap: ' + origin + '/sitemap.xml')
    const sitemap = await request.get('/sitemap.xml')
    const urls = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(
      (match) => match[1]!,
    )
    const index = await request.get('/curriculum')
    const links = [...(await index.text()).matchAll(/href="(\/curriculum\/[^"]+)"/g)].map(
      (match) => origin + match[1],
    )
    expect(links).toHaveLength(48)
    expect(urls.sort()).toEqual([origin + '/', origin + '/curriculum', ...links].sort())
    const images = new Set<string>()
    for (const url of urls) {
      const { pathname } = new URL(url)
      const response = await request.get(pathname)
      expect(response.status(), url).toBe(200)
      const html = await response.text()
      const head = html.split('</head>')[0]!
      expect(head).toContain('<link rel="canonical" href="' + url + '"')
      expect(head).toContain('<meta property="og:url" content="' + url + '"')
      expect(head).toMatch(/<meta property="og:image:alt" content="[^"]+"/)
      const image = head.match(/<meta property="og:image" content="([^"]+)"/)![1]!
      expect(new URL(image).origin).toBe(origin)
      expect(head).toContain('<meta name="twitter:image" content="' + image + '"')
      images.add(image)
      const png = await request.get(new URL(image).pathname)
      expect(png.headers()['content-type']).toContain('image/png')
      const data = await png.body()
      expect([data.readUInt32BE(16), data.readUInt32BE(20)]).toEqual([1200, 630])
    }
    expect(images.size).toBe(urls.length)
  })
})

test('old shared links serve canonical documents without scripts and stay out of the sitemap', async ({
  request,
}) => {
  test.skip(process.env.TEST_PREVIEW !== '1', 'Requires generated HTML')
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).not.toMatch(/pages\.dev\/preview\b/)
  for (const [oldPath, path] of [
    ['/preview', '/curriculum'],
    ['/preview/architecture', '/curriculum/architecture'],
    ['/preview/distributed/replication-and-read-consistency', lesson],
  ] as const) {
    const response = await request.get(oldPath)
    expect(response.status()).toBe(200)
    const html = await response.text()
    expect(html).toContain('<link rel="canonical" href="' + origin + path + '"')
    expect(html).toContain('<h1')
    expect(html).not.toMatch(/href="\/preview\b/)
  }
})
