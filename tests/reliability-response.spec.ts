import { expect, test, type Page } from '@playwright/test'

test.use({ viewport: { width: 320, height: 780 }, contextOptions: { reducedMotion: 'reduce' } })

async function open(page: Page, slug: string, last: string) {
  await page.goto('/curriculum/reliability/' + slug)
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
  await lab.getByRole('button', { name: 'Server acceptance' }).press('Space')
  await expect(status).toContainText('199/199 (100%)')
  await expect(assumed).toHaveCount(0)
  await lab.getByRole('checkbox', { name: /accepted/ }).press('Space')
  await expect(status).toContainText('199/200 (99.5%)')
  await lab.getByRole('button', { name: 'Visible decision' }).press('Enter')
  await expect(status).toContainText('196/200 (98%)')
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

test('only the cache operation order distinguishes the two stale replies', async ({ page }) => {
  const lab = await open(page, 'diagnosis', 'seven milliseconds too late')
  const status = lab.getByRole('status')
  const logs = lab.locator('.rr-ridge-log')
  for (const sender of [false, true]) {
    for (const arrival of [false, true]) {
      for (const order of [false, true]) {
        for (const [name, value] of [
          ['Sender’s log', sender],
          ['Arrival at cache', arrival],
          ['Cache operation order', order],
        ] as const) {
          const field = lab.getByRole('checkbox', { name })
          if ((await field.isChecked()) !== value) await field.press('Space')
        }
        await expect(status).toContainText(
          order ? 'A removed too late' : 'Both histories still fit',
        )
        if (order)
          await expect(status).toContainText(arrival ? 'Investigate its queue' : 'still don’t know')
        const before = arrival ? ['Removal arrives'] : []
        const read = 'Hiker gets 66'
        const write = 'P3 stores 66'
        const remove = 'Remove below 67'
        await expect(logs.first().locator('li')).toHaveText([
          ...before,
          ...(order ? [write, read, remove] : [read]),
        ])
        await expect(logs.last().locator('li')).toHaveText([
          ...before,
          ...(order ? [remove, write, read] : [read]),
        ])
      }
    }
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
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

test('skip each investigation and return to the previous lesson', async ({ page }) => {
  await page.goto('/curriculum/reliability/service-levels')
  for (const slug of ['paging', 'diagnosis', 'failure-isolation', 'staged-deployment']) {
    const next = page.locator(`a[rel=next][href='/curriculum/reliability/${slug}']`)
    await expect(next).toBeVisible()
    await expect(page.locator('.arch-scene')).toBeVisible()
    await next.press('Enter')
    await expect(page).toHaveURL('/curriculum/reliability/' + slug)
  }
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Staged deployment')
  await page.locator('a[rel=prev]').press('Enter')
  await expect(page).toHaveURL('/curriculum/reliability/failure-isolation')
  await expect(
    page.getByRole('heading', { name: 'Failure isolation and circuit breakers', exact: true }),
  ).toBeVisible()
  await expect(page.locator('#exercise-permit-placement')).toBeVisible()
})
