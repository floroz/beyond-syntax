import { expect, test } from '@playwright/test'

const path = '/curriculum/performance/tail-latency-and-throughput'

test('the desktop outline can be hidden and restored from the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto(path)
  const nav = page.getByRole('navigation', { name: 'In this lesson' })
  const chapter = nav.getByRole('link').nth(1)
  await chapter.click()
  const target = await chapter.getAttribute('href')
  const heading = page.locator(target!)
  await expect(heading).toBeFocused()
  const column = page.locator('.essay-column')
  const width = await column.evaluate((el) => el.clientWidth)
  const hide = nav.getByRole('button', { name: 'Hide lesson navigation' })
  const show = nav.getByRole('button', { name: 'Show lesson navigation' })
  await hide.focus()
  await page.keyboard.press('Enter')
  await expect(show).toBeFocused()
  await expect(heading).toBeInViewport()
  await expect(nav.getByRole('link')).toHaveCount(0)
  expect(await column.evaluate((el) => el.clientWidth)).toBeGreaterThan(width)
  await page.keyboard.press('Space')
  await expect(hide).toBeFocused()
  await expect(nav.locator('a[aria-current]')).toHaveAttribute('href', target!)
  await expect(heading).toBeInViewport()
})

test('manual copy shares the whole lesson even from an exercise on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 680 })
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', { value: undefined }),
  )
  await page.goto(path + '#exercise-arrival-pattern')
  await page.getByRole('button', { name: 'Copy lesson link' }).click()
  await expect(page.getByLabel('Lesson link')).toHaveValue(page.url().split('#')[0]!)
  await expect(page.getByRole('button', { name: 'Report a bug' })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
})

test('reports include the lesson identity and the three answers', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 680 })
  await page.goto(path)
  await page.getByRole('button', { name: 'Report a bug' }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog.getByRole('textbox')).toHaveCount(3)
  await expect(dialog).not.toContainText('http')
  await expect(dialog).not.toContainText('Copy draft')
  for (const [label, text] of [
    ['Steps to reproduce', 'Click & scroll'],
    ['Expected behavior', 'See the queue'],
    ['Actual behavior', 'Blank page'],
  ] as const)
    await dialog.getByLabel(label).fill(text)
  const link = new URL((await dialog.getByRole('link').getAttribute('href'))!)
  expect(link.protocol).toBe('mailto:')
  expect(link.searchParams.get('body')).toContain(
    'Performance and Scalability · Tail latency and throughput',
  )
  expect(link.searchParams.get('body')).toContain(page.url())
  expect(link.searchParams.get('body')).toContain(
    'Click & scroll\n\nExpected behavior\nSee the queue\n\nActual behavior\nBlank page',
  )
  expect(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
})
