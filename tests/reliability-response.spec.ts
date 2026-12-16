import { expect, test, type Page } from '@playwright/test'

test.use({ viewport: { width: 320, height: 780 }, contextOptions: { reducedMotion: 'reduce' } })

async function open(page: Page, slug: string, last: string) {
  await page.goto('/preview/reliability/' + slug)
  const figure = page.locator('.arch-sequence')
  const next = figure.getByRole('button', { name: 'Next step' })
  await next.waitFor()
  await page.evaluate(() => document.fonts.ready)
  const first = await figure.getByRole('status').innerText()
  const height = (await figure.boundingBox())!.height
  while (await next.isEnabled()) await next.press('Enter')
  await expect(figure.getByRole('status')).toContainText(last)
  expect((await figure.boundingBox())!.height).toBeCloseTo(height, 0)
  await figure.getByRole('button', { name: 'Start over' }).press('Space')
  await expect(figure.getByRole('status')).toHaveText(first, { useInnerText: true })
  const lab = page.locator('.journey-exercise')
  await expect(lab.getByRole('status')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  return lab
}

test('the optimistic accepted-only discount score still misses 99%', async ({ page }) => {
  const lab = await open(page, 'service-levels', 'two seconds late')
  const status = lab.getByRole('status')
  const assumed = lab.getByRole('checkbox', { name: /missing/ })
  await expect(status).toContainText('196/200 (98%)')
  await assumed.press('Space')
  await expect(status).toContainText('197/200 (98.5%)')
  await lab.getByRole('checkbox', { name: /accepted/ }).press('Space')
  await expect(status).toContainText('197/199 (98.995%)')
  await expect(status).toContainText('198 successes needed')
  await assumed.press('Space')
  await expect(status).toContainText('196/199')
})

test('the paging delay includes a full minute and persistence resets on no traffic', async ({
  page,
}) => {
  const lab = await open(page, 'paging', 'saved four offers')
  const status = lab.getByRole('status')
  await expect(status).toContainText('3 pages · 6 offers saved')
  await expect(lab.getByRole('img', { name: 'Minute 2, No offers, switching' })).toHaveCount(1)
  await lab.getByRole('button', { name: /Two minutes/ }).press('Enter')
  await expect(status).toContainText('1 page · 3 offers saved')
  await lab.getByRole('slider').press('End')
  await expect(status).toContainText('1 page · 0 offers saved')
  await lab.getByRole('button', { name: 'All computers busy' }).press('Enter')
  await expect(status).toContainText('2 pages · 1 offer saved')
  await lab.getByRole('slider').press('Home')
  await expect(status).toContainText('2 pages · 4 offers saved')
})

test('the cache minimum only changes the read when removal precedes P3', async ({ page }) => {
  const lab = await open(page, 'diagnosis', 'seven milliseconds too late')
  const status = lab.getByRole('status')
  const guard = lab.getByRole('checkbox')
  const removal = lab.getByRole('combobox')
  await expect(status).toContainText('Cache miss')
  await guard.press('Space')
  await expect(status).toContainText('Hiker gets Open · 66')
  for (const [position, outcome] of [
    ['1', 'Cache miss'],
    ['2', 'Hiker gets Open · 66'],
  ] as const) {
    await removal.selectOption(position)
    await expect(status).toContainText(outcome)
    await guard.press('Space')
    await expect(status).toContainText(outcome)
  }
})

test('holding a worker while waiting blocks lists at the same provider load', async ({ page }) => {
  const lab = await open(page, 'failure-isolation', 'charges are still uncertain')
  const status = lab.getByRole('status')
  await expect(status).toContainText('2 provider calls · 2 of 2 lists on time')
  await lab.getByRole('button', { name: /Wait inside/ }).press('Enter')
  await expect(status).toContainText('2 provider calls · 0 of 2 lists on time')
  await lab.getByRole('button', { name: /Refuse inside/ }).press('Enter')
  await expect(status).toContainText('2 provider calls · 2 of 2 lists on time')
  const slider = lab.getByRole('slider')
  await slider.press('ArrowRight')
  await expect(status).toContainText('3 provider calls · 1 of 2 lists on time')
  await slider.press('End')
  await expect(status).toContainText('4 provider calls · 0 of 2 lists on time')
  await slider.press('Home')
  await expect(status).toContainText('One stays idle')
})

test('skip each investigation and keep the selected edition through navigation', async ({
  page,
}) => {
  await page.goto('/preview/reliability/service-levels')
  for (const slug of ['paging', 'diagnosis', 'failure-isolation', 'staged-deployment']) {
    const next = page.locator(`a[rel=next][href='/preview/reliability/${slug}']`)
    await expect(next).toBeVisible()
    await expect(page.locator('.arch-scene')).toBeVisible()
    await next.press('Enter')
    await expect(page).toHaveURL('/preview/reliability/' + slug)
  }
  await page.locator('.version-switch a[href$="staged-deployment?version=original"]').click()
  await expect(page.locator('[data-version=original] .mdx-body h1')).toBeVisible()
  await page.locator('[data-version=original] a[rel=prev]').press('Enter')
  await expect(page).toHaveURL('/preview/reliability/failure-isolation?version=original')
  await expect(
    page.getByRole('heading', { name: 'Failure isolation and circuit breakers', exact: true }),
  ).toBeVisible()
  await expect(page.locator('.arch-sequence')).toHaveCount(0)
})
