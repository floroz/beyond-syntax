import { expect, test } from '@playwright/test'

const lesson = '/curriculum/distributed/replication-and-read-consistency'
const oldLesson = '/preview/distributed/replication-and-read-consistency'

test('the curriculum contains only six disciplines and the closing incident', async ({ page }) => {
  await page.goto('/preview#distributed')
  await expect(page).toHaveURL('/curriculum#distributed')
  await expect(page.locator('#distributed')).toBeFocused()
  const index = page.locator('.curriculum-index')
  await expect(index.locator('h2')).toHaveCount(7)
  await expect(index.locator('.curriculum-links a')).toHaveCount(7)
  await expect(index.locator('.intro-link')).toHaveCount(6)
  await expect(index.locator('.curriculum-row')).toHaveCount(42)
  await expect(index.locator('a:not([href^="#"]):not([href^="/curriculum/"])')).toHaveCount(0)
  await expect(index.locator('section').last()).toHaveId('reopening')
})

test('an unknown saved path is cleared and cannot appear in Resume', async ({ page }) => {
  await page.goto('/')
  const key = 'beyond-syntax.lastLesson'
  await page.evaluate((key) => localStorage.setItem(key, '/unavailable'), key)
  await page.reload()
  await expect.poll(() => page.evaluate((key) => localStorage.getItem(key), key)).toBeNull()
  await expect(page.getByRole('link', { name: /^Resume / })).toHaveCount(0)
  await page.goto(lesson)
  await expect.poll(() => page.evaluate((key) => localStorage.getItem(key), key)).toBe(lesson)
  await page.evaluate((key) => localStorage.removeItem(key), key)
  await page.goto('/curriculum')
  await expect(page.getByRole('link', { name: /^Resume / })).toHaveCount(0)
})

test('old lesson bookmarks and stored paths resolve to canonical lessons without losing context', async ({
  page,
}) => {
  await page.goto('/')
  await page.evaluate((path) => localStorage.setItem('beyond-syntax.lastLesson', path), oldLesson)
  await page.reload()
  await expect(page.getByRole('link', { name: /^Resume / })).toHaveAttribute('href', lesson)
  await page.goto(oldLesson + '?version=old&ref=shared#exercise-query-start')
  await expect(page).toHaveURL(lesson + '?ref=shared#exercise-query-start')
  await expect(page.locator('#exercise-query-start')).toBeFocused()
  await page.getByRole('banner').getByRole('link', { name: 'Curriculum' }).click()
  await expect(page.getByRole('link', { name: /^Resume / })).toHaveAttribute('href', lesson)
  await page.goBack()
  await expect(page).toHaveURL(lesson + '?ref=shared#exercise-query-start')
  await page.goBack()
  await expect(page).toHaveURL('/')
})
