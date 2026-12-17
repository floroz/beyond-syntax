import { expect, test } from '@playwright/test'
import { globSync, readFileSync } from 'node:fs'

const pilot = '/curriculum/performance/tail-latency-and-throughput'

test('the curriculum reopens the last lesson without recording headings or exercises', async ({
  page,
}, info) => {
  await page.goto('/curriculum')
  const group = page.getByRole('region', { name: 'Performance and Scalability' })
  await expect(group.locator('.curriculum-row[href^="/curriculum/"]')).toHaveCount(6)
  if (process.env.CAPTURE) await page.screenshot({ path: info.outputPath('curriculum.png') })
  await expect(
    group.getByText('How can a speed test miss the people who wait longest?'),
  ).toBeVisible()
  await group.getByText('Start with the introduction').click()
  await expect(page).toHaveURL('/curriculum/performance')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Performance and Scalability')
  await expect(page.getByText('The tenth person in line')).toBeVisible()
  if (process.env.CAPTURE) {
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: info.outputPath('intro.png'), fullPage: true })
  }
  await page.locator('a[rel=next]').click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Tail latency and throughput')
  if (process.env.CAPTURE) {
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: info.outputPath('wide.png') })
    const figure = page.locator('#exercise-arrival-pattern')
    await expect(figure.getByRole('button').first()).toBeVisible()
    await figure.screenshot({ path: info.outputPath('arrival-pattern.png') })
  }
  const nav = page.getByRole('navigation', { name: 'In this lesson' })
  const chapter = nav.getByRole('link').nth(1)
  await chapter.click()
  await expect(chapter).toHaveAttribute('aria-current', 'location')
  const target = await chapter.getAttribute('href')
  await page.getByRole('banner').getByRole('link', { name: 'Curriculum' }).click()
  await expect(page).toHaveURL('/curriculum')
  await page.reload()
  await page.getByText('Resume Tail latency and throughput').click()
  await expect(page).toHaveURL(pilot)
  await page.goto(pilot + target)
  await expect(page.locator(target!)).toBeFocused()
  await page.getByText('Report a bug').click()
  const draft = new URL((await page.getByRole('dialog').getByRole('link').getAttribute('href'))!)
  expect(draft.searchParams.get('body')).toContain(pilot + '\n')
  await page.keyboard.press('Escape')
  const next = page.locator('a[rel=next]')
  await next.scrollIntoViewIfNeeded()
  expect(await page.evaluate(() => ({ ...localStorage }))).toEqual({
    'beyond-syntax.lastLesson': pilot,
  })
  await expect(page.getByText(/Lesson complete|All exercises complete|Return to “/)).toHaveCount(0)
  await next.click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Worker and connection pools')
  expect(await page.evaluate(() => localStorage.getItem('beyond-syntax.lastLesson'))).toBe(
    new URL(page.url()).pathname,
  )
  await page.locator('a[rel=prev]').click()
  await expect(page).toHaveURL(pilot)
  await page
    .locator('.curriculum-end')
    .getByRole('link', { name: /Return to Performance/ })
    .click()
  await expect(group).toBeInViewport()
})

test('the curriculum links every essay and the closing incident to the matching manuscript', async ({
  page,
}, info) => {
  test.setTimeout(120000)
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.setViewportSize({ width: 320, height: 720 })
  await page.goto('/curriculum')
  const routes = await page
    .locator('.curriculum-row[href^="/curriculum/"]')
    .evaluateAll((rows) => rows.map((row) => row.getAttribute('href')!))
  expect([...routes].sort()).toEqual(
    globSync('**/lesson.mdx', { cwd: 'curriculum/journey' })
      .map((path) => '/curriculum/' + path.replace('/lesson.mdx', ''))
      .sort(),
  )
  for (const path of routes) {
    const folder = path.replace('/curriculum/', 'curriculum/journey/')
    const source = readFileSync(folder + '/lesson.mdx', 'utf8')
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 }), path).toHaveText(
      source.split('\n')[0]!.slice(2),
    )
    await expect(page.getByRole('navigation', { name: 'Reading version' })).toHaveCount(0)
    const slots = Array.from(source.matchAll(/<Exercise id="([^"]+)" title="([^"]+)"/g))
    const body = page.locator('.mdx-body')
    await expect(body.locator('.journey-exercise')).toHaveCount(slots.length)
    for (const [, id, title] of slots) {
      const exercise = body.locator('#exercise-' + id)
      await expect(exercise).toHaveAccessibleName(title!)
      const control = exercise.locator(':is(button, input, select):enabled:visible').first()
      await expect(control, path + '#' + id).toBeVisible()
    }
    const illustrations = Array.from(source.matchAll(/<Illustration id="([^"]+)"/g))
    await expect(body.locator('.journey-illustration')).toHaveCount(illustrations.length)
    for (const [, id] of illustrations) {
      const illustration = body.locator('#illustration-' + id)
      await expect(illustration.getByRole('figure')).toBeVisible()
      await expect(illustration.locator('.journey-exercise')).toHaveCount(0)
    }
    await page.evaluate(() => document.fonts.ready)
    expect
      .soft(await page.evaluate(() => document.documentElement.scrollWidth), path)
      .toBeLessThanOrEqual(320)
    if (path === pilot) {
      const nav = page.getByRole('navigation', { name: 'In this lesson' })
      await nav.getByRole('button').click()
      await nav.getByRole('link').nth(2).click()
      await expect(body.locator('h2').nth(2)).toBeInViewport()
      if (process.env.CAPTURE) {
        await page.screenshot({ path: info.outputPath('mobile.png') })
      }
    }
  }
  expect(errors).toEqual([])
})

const architecture = '/curriculum/architecture'
const api = architecture + '/api-contracts'
test('old introduction links lead into the current sequence on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await page.goto('/preview/architecture?version=original')
  await expect(page).toHaveURL(architecture)
  await expect(page.getByRole('heading', { name: 'What a caller needs to know' })).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'Reading version' })).toHaveCount(0)
  const paths = await page
    .locator('.intro-lessons a')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href')!))
  expect(paths[0]).toBe(api)
  for (const [i, path] of paths.entries()) {
    await page.locator('a[rel=next]').click()
    await expect(page).toHaveURL(path)
    await expect(page.locator('.intro-link')).toHaveAttribute('href', architecture)
    if (i > 0) await expect(page.locator('a[rel=prev]')).toHaveAttribute('href', paths[i - 1]!)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  }
  await page.locator('.intro-link').click()
  await expect(page).toHaveURL(architecture)
})

test('old comparison bookmarks keep valid fragments and unrelated parameters', async ({ page }) => {
  const section = '#follow-one-player-through-the-queue'
  await page.goto(pilot + '?version=live&ref=review' + section)
  await expect(page).toHaveURL(pilot + '?ref=review' + section)
  await expect(page.locator(section)).toBeFocused()
  await expect(page.locator('#exercise-arrival-pattern')).toBeVisible()
  await expect(page.locator('.intro-link')).toHaveAttribute('href', '/curriculum/performance')
  await expect(page.locator('.curriculum-end > a')).toHaveAttribute(
    'href',
    '/curriculum#performance',
  )
})

test('a saved lesson opens the current outline, embeds and report link', async ({ page }) => {
  const outline = page.getByRole('navigation', { name: 'In this lesson' })
  await page.goto(api + '?version=original')
  await expect(page).toHaveURL(api)
  await expect(page.locator('#exercise-cancellation-designs')).toBeVisible()
  await page.getByText('Report a bug').click()
  const draft = new URL((await page.getByRole('dialog').getByRole('link').getAttribute('href'))!)
  expect(draft.searchParams.get('body')).toContain(api + '\n')
  await page.keyboard.press('Escape')
  const source = readFileSync('curriculum/journey/architecture/api-contracts/lesson.mdx', 'utf8')
  const ids = Array.from(
    source.matchAll(/<(Illustration|Exercise) id="([^"]+)"/g),
    ([, kind, id]) => kind!.toLowerCase() + '-' + id,
  )
  expect(
    await page
      .locator('.journey-exercise, .journey-illustration')
      .evaluateAll((nodes) => nodes.map((node) => node.id)),
  ).toEqual(ids)
  const headings = await page
    .locator('.mdx-body > :is(h2,h3)')
    .evaluateAll((nodes) => nodes.map((node) => '#' + node.id))
  expect(
    await outline
      .getByRole('link')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href'))),
  ).toEqual(headings)
  expect(await page.evaluate(() => ({ ...localStorage }))).toEqual({
    'beyond-syntax.lastLesson': api,
  })
})
