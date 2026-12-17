import { expect, test } from '@playwright/test'

const pilot = '/curriculum/performance/'
test('the curriculum opens a continuous six-lesson path even when every exercise is skipped', async ({
  page,
}) => {
  await page.goto('/curriculum#performance')
  const group = page.getByRole('region', { name: 'Performance and Scalability' })
  await group.getByRole('link', { name: /Tail latency and throughput/ }).click()
  const nav = page.getByRole('navigation', { name: 'Lesson navigation' })
  for (const title of [
    'Worker and connection pools',
    'Backpressure and admission',
    'Vertical and horizontal scaling',
    'Load balancing',
    'Capacity planning',
  ]) {
    await nav.getByRole('link', { name: title }).click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)
  }
  await nav.getByRole('link', { name: 'Load balancing' }).click()
  await page
    .getByRole('navigation', { name: 'Breadcrumb' })
    .getByRole('link', { name: /Performance/ })
    .click()
  await expect(group).toBeInViewport()
  await page.getByRole('link', { name: /Resume Load balancing/ }).click()
  await expect(page).toHaveURL(pilot + 'load-balancing')
})
