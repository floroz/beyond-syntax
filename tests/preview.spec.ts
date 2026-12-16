import { expect, test } from '@playwright/test'
import { existsSync, readFileSync } from 'node:fs'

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
    const figure = page.locator('#exercise-tournament-latency')
    await expect(figure.getByRole('button').first()).toBeVisible()
    await figure.screenshot({ path: info.outputPath('tournament-latency.png') })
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
  expect(routes).toHaveLength(42)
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
      if (path.startsWith('/preview/performance/')) {
        await expect(exercise.getByRole('button').first(), path + '#' + id).toBeVisible()
      } else if (!existsSync(folder + '/exercises/' + id + '/Exercise.tsx')) {
        await expect(exercise).toContainText('isn’t available yet')
        await expect(exercise.getByRole('button')).toHaveCount(0)
      }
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
