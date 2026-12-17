import { expect, test } from '@playwright/test'

const lesson = '/curriculum/distributed/replication-and-read-consistency'
const oldLesson = '/preview/distributed/replication-and-read-consistency'

test('both indexes lead to one curriculum with every lesson and practice set', async ({ page }) => {
  for (const bookmark of ['/map#section-05', '/preview#distributed']) {
    await page.goto(bookmark)
    const hash = bookmark.slice(bookmark.indexOf('#'))
    await expect(page).toHaveURL('/curriculum' + hash)
    await expect(page.locator(hash)).toBeFocused()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Curriculum')
    await expect(page.locator('main a[href^="/curriculum/"]')).toHaveCount(48)
    await expect(page.locator('main a[href^="/lesson/"]')).toHaveCount(4)
    await expect(page.locator('a[href^="/preview"], a[href^="/map"]')).toHaveCount(0)
    await expect(page.getByRole('main')).not.toContainText(
      /previews|earlier essays|learning map|in development/i,
    )
  }
  await page.getByRole('link', { name: /Retry amplification/ }).click()
  await expect(page).toHaveURL('/lesson/05.11')
  await page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link').click()
  await expect(page).toHaveURL('/curriculum#section-05')
  await expect(page.locator('#section-05')).toBeFocused()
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
