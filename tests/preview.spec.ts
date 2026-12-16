import { expect, test } from '@playwright/test'
import { existsSync, globSync, readFileSync } from 'node:fs'

const pilot = '/preview/performance/tail-latency-and-throughput'

test('the map reopens the last preview without recording headings or exercises', async ({
  page,
}, info) => {
  await page.goto('/map')
  const group = page.getByRole('region', { name: 'Performance and Scalability' })
  await expect(group.locator('.preview-row')).toHaveCount(6)
  if (process.env.CAPTURE) await page.screenshot({ path: info.outputPath('map.png') })
  await expect(
    group.getByText('How can a speed test miss the people who wait longest?'),
  ).toBeVisible()
  await group.getByText('Start with the introduction').click()
  await expect(page).toHaveURL('/preview/performance')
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
    await page.goto(pilot + '?version=original')
    const figure = page.locator('#exercise-tournament-latency')
    await expect(figure.getByRole('button').first()).toBeVisible()
    await figure.screenshot({ path: info.outputPath('tournament-latency.png') })
    await page.goto(pilot)
  }
  const nav = page.getByRole('navigation', { name: 'In this lesson' })
  const chapter = nav.getByRole('link').nth(1)
  await chapter.click()
  await expect(chapter).toHaveAttribute('aria-current', 'location')
  const target = await chapter.getAttribute('href')
  await page.getByRole('banner').getByText('Learning map').click()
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
    .locator('.preview-end')
    .getByRole('link', { name: /Return to Performance/ })
    .click()
  await expect(group).toBeInViewport()
})

test('the preview index links every essay and the closing incident to the matching manuscript', async ({
  page,
}, info) => {
  test.setTimeout(120000)
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.setViewportSize({ width: 320, height: 720 })
  await page.goto('/preview')
  const routes = await page
    .locator('.preview-row')
    .evaluateAll((rows) => rows.map((row) => row.getAttribute('href')!))
  expect([...routes].sort()).toEqual(
    globSync('**/lesson.mdx', { cwd: 'curriculum/journey' })
      .map((path) => '/preview/' + path.replace('/lesson.mdx', ''))
      .sort(),
  )
  for (const path of routes) {
    const folder = path.replace('/preview/', 'curriculum/journey/')
    const source = readFileSync(folder + '/lesson.mdx', 'utf8')
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 }), path).toHaveText(
      source.split('\n')[0]!.slice(2),
    )
    const slots = Array.from(source.matchAll(/<Exercise id="([^"]+)" title="([^"]+)"/g))
    const body = page.locator('.mdx-body')
    await expect(body.locator('.journey-exercise')).toHaveCount(slots.length)
    for (const [, id, title] of slots) {
      const exercise = body.locator('#exercise-' + id)
      await expect(exercise).toHaveAccessibleName(title!)
      if (
        path.startsWith('/preview/performance/') ||
        existsSync(folder + '/exercises/' + id + '/Exercise.tsx')
      ) {
        await expect(exercise.getByRole('button').first(), path + '#' + id).toBeVisible()
      } else {
        await expect(exercise).toContainText('isn’t available yet')
        await expect(exercise.getByRole('button')).toHaveCount(0)
      }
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

const architecture = '/preview/architecture'
const api = architecture + '/api-contracts'
const original = '?version=original'

test('the original introduction and lesson links stay in the same edition', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await page.goto(architecture)
  const versions = page.getByRole('navigation', { name: 'Reading version' })
  await expect(versions.getByRole('link', { name: 'Revised' })).toHaveAttribute(
    'aria-current',
    'page',
  )
  const entries = page.locator('.intro-lessons a')
  const paths = await entries.evaluateAll((links) =>
    links.map((link) => link.getAttribute('href')!),
  )
  await versions.getByRole('link', { name: 'Original' }).click()
  await expect(page).toHaveURL(architecture + original)
  await expect(page.getByRole('heading', { name: 'What did the mail service keep?' })).toBeVisible()
  expect(
    await entries.evaluateAll((links) => links.map((link) => link.getAttribute('href'))),
  ).toEqual(paths.map((path) => path + original))
  for (const [i, path] of paths.entries()) {
    await page.locator('a[rel=next]').click()
    await expect(page).toHaveURL(path + original)
    await expect(page.locator('.intro-link')).toHaveAttribute('href', architecture + original)
    await expect(versions.getByRole('link', { name: 'Revised' })).toHaveAttribute('href', path)
    if (i > 0)
      await expect(page.locator('a[rel=prev]')).toHaveAttribute('href', paths[i - 1] + original)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  }
  await page.locator('a[rel=prev]').click()
  await expect(page).toHaveURL(paths.at(-2) + original)
  await page.locator('.intro-link').click()
  await expect(page).toHaveURL(architecture + original)
  await versions.getByRole('link', { name: 'Revised' }).click()
  await expect(page.locator('a[rel=next]')).toHaveAttribute('href', api)
  await page.goto(pilot + original)
  await expect(page.locator('h1')).toHaveText('Tail latency and throughput')
  await expect(versions.getByRole('link', { name: 'Original' })).toHaveAttribute(
    'aria-current',
    'page',
  )
  await expect(page.locator('.intro-link')).toHaveAttribute(
    'href',
    '/preview/performance' + original,
  )
  await expect(page.locator('.preview-end > a')).toHaveAttribute('href', '/map#performance')
  await page.locator('.intro-link').click()
  await expect(page.locator('.intro-parent')).toHaveAttribute('href', '/map#performance')
  await expect(page.locator('a[rel=next]')).toHaveAttribute('href', pilot + original)
  await versions.getByRole('link', { name: 'Revised' }).click()
  await expect(page.locator('a[rel=next]')).toHaveAttribute('href', pilot)
})

test('the closing incident switches editions without a separate introduction', async ({ page }) => {
  const path = '/preview/reopening'
  const versions = page.getByRole('navigation', { name: 'Reading version' })
  await page.setViewportSize({ width: 320, height: 720 })
  await page.goto(path + original)
  await expect(page.locator('#exercise-print-gateway')).toBeVisible()
  for (const [label, url] of [
    ['Original', path + original],
    ['Revised', path],
  ] as const) {
    await expect(page).toHaveURL(url)
    await expect(page.locator('h1')).toContainText('Closing incident')
    await expect(versions.getByRole('link', { name: label })).toHaveAttribute(
      'aria-current',
      'page',
    )
    await expect(page.locator('.intro-link, a[rel=prev], a[rel=next]')).toHaveCount(0)
    await expect(page.locator('.preview-end > a')).toHaveAttribute('href', '/preview#reopening')
    if (label === 'Original') await versions.getByRole('link', { name: 'Revised' }).click()
  }
  await versions.getByRole('link', { name: 'Original' }).click()
  await expect(page).toHaveURL(path + original)
  await expect(page.locator('#exercise-print-gateway')).toBeVisible()
  await page.locator('.preview-end > a').click()
  await expect(page.locator('#reopening')).toBeFocused()
})

test('switching editions replaces the outline and embeds while preserving reader preferences', async ({
  page,
}) => {
  const versions = page.getByRole('navigation', { name: 'Reading version' })
  const outline = page.getByRole('navigation', { name: 'In this lesson' })
  await page.goto(api + original + '#which-renewal-did-you-mean')
  await expect(page.locator('#which-renewal-did-you-mean')).toBeFocused()
  await expect(outline.getByRole('link', { name: /Which renewal/ })).toHaveAttribute(
    'aria-current',
    'location',
  )
  for (const id of ['support-promise', 'renewal-order']) {
    await expect(page.locator('#exercise-' + id)).toContainText('isn’t available yet')
  }
  await expect(page.locator('.journey-illustration')).toHaveCount(0)
  await page.getByText('Report a bug').click()
  const draft = new URL((await page.getByRole('dialog').getByRole('link').getAttribute('href'))!)
  expect(draft.searchParams.get('body')).toContain(api + original + '\n')
  await page.keyboard.press('Escape')

  await outline.getByRole('button', { name: 'Hide lesson navigation' }).click()
  await versions.getByRole('link', { name: 'Revised' }).click()
  await expect(page).toHaveURL(api)
  await expect(versions.getByRole('link', { name: 'Revised' })).toHaveAttribute(
    'aria-current',
    'page',
  )
  await outline.getByRole('button', { name: 'Show lesson navigation' }).click()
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
  await page.goBack()
  await expect(page.locator('#which-renewal-did-you-mean')).toBeFocused()
  await expect(page.locator('.journey-illustration')).toHaveCount(0)
  expect(await page.evaluate(() => ({ ...localStorage }))).toEqual({
    'beyond-syntax.lastLesson': api,
  })
})
