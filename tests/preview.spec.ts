import { expect, test } from '@playwright/test'
import { existsSync, readFileSync } from 'node:fs'

const pilot = '/preview/performance/tail-latency-and-throughput'
const profileKey = 'beyond-syntax.prototype.v1'

test('the preview uses the same identity and resumes the last unfinished heading', async ({
  page,
}, info) => {
  await page.goto('/map')
  const group = page.getByRole('region', { name: 'Performance and Scalability' })
  await expect(group.locator('.preview-row')).toHaveCount(6)
  if (process.env.CAPTURE) await page.screenshot({ path: info.outputPath('map.png') })
  await group.getByText('Start the preview').click()
  await page.getByLabel('Display name').fill('Alex')
  await page.getByText('Start lesson').click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Tail latency and throughput')
  if (process.env.CAPTURE) {
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: info.outputPath('wide.png') })
    const figure = page.locator('.journey-exercise').first()
    if (await figure.locator('.exercise-missing').count()) {
      await figure.evaluate((el) => el.scrollIntoView({ block: 'center' }))
      await expect(page.locator('.mdx-body > h2').nth(1)).toBeInViewport()
      await expect(page.locator('.mdx-body > h2 + p').nth(1)).toBeInViewport()
      await page.screenshot({ path: info.outputPath('placeholder.png') })
    }
  }
  const nav = page.getByRole('navigation', { name: 'In this lesson' })
  const chapter = nav.getByRole('link').nth(1)
  await chapter.click()
  await expect(chapter).toHaveAttribute('aria-current', 'location')
  const target = await chapter.getAttribute('href')
  await page.getByRole('banner').getByText('Learning map').click()
  await page.reload()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Alex')
  await expect(group.getByText('0 of 6 complete')).toBeVisible()
  await group.getByText('Resume Tail latency and throughput').click()
  await expect(page).toHaveURL(pilot + target)
  await expect(page.locator(target!)).toBeInViewport()
  await page.reload()
  await expect(page.locator(target!)).toBeFocused()
  await page.getByText('Report a bug').click()
  const draft = new URL((await page.getByRole('dialog').getByRole('link').getAttribute('href'))!)
  expect(draft.searchParams.get('body')).toContain(pilot + '\n')
  await page.keyboard.press('Escape')
  const next = page.locator('a[rel=next]')
  await next.scrollIntoViewIfNeeded()
  await expect
    .poll(() =>
      page.evaluate(
        (key) =>
          JSON.parse(localStorage.getItem(key)!).preview['performance/tail-latency-and-throughput']
            .end,
        profileKey,
      ),
    )
    .toBe(true)
  await expect(page.getByText('Lesson complete', { exact: true })).toHaveCount(0)
  await next.click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Worker and connection pools')
  await page.locator('a[rel=prev]').click()
  await expect(page).toHaveURL(pilot)
  await page
    .locator('.preview-end')
    .getByRole('link', { name: /Return to Performance/ })
    .click()
  await expect(group).toBeInViewport()
  await expect(group.getByText('0 of 6 complete')).toBeVisible()
  await expect(page.getByText('0 of 2 complete')).toHaveCount(2)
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
  for (const [index, path] of routes.entries()) {
    const folder = path.replace('/preview/', 'curriculum/journey/')
    const source = readFileSync(folder + '/lesson.mdx', 'utf8')
    await page.goto(path)
    if (index === 0) await page.getByText('Skip for now').click()
    await expect(page.getByRole('heading', { level: 1 }), path).toHaveText(
      source.split('\n')[0]!.slice(2),
    )
    const slots = Array.from(source.matchAll(/<Exercise id="([^"]+)" title="([^"]+)"/g))
    const body = page.locator('.mdx-body')
    await expect(body.locator('.journey-exercise')).toHaveCount(slots.length)
    for (const [, id, title] of slots) {
      const exercise = body.locator('#exercise-' + id)
      await expect(exercise).toHaveAccessibleName(title!)
      if (!existsSync(folder + '/exercises/' + id + '/Exercise.tsx')) {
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
