import { expect, test, type Locator } from '@playwright/test'

test.use({ viewport: { width: 320, height: 760 }, contextOptions: { reducedMotion: 'reduce' } })

async function choose(scope: Locator, name: string) {
  await scope.getByRole('button', { name, exact: true }).press('Enter')
}

test('the first query keeps Leeds while a later snapshot can return York', async ({ page }) => {
  await page.goto('/curriculum/distributed/replication-and-read-consistency')
  const diagram = page.locator('#illustration-east-snapshot')
  const next = () => choose(diagram, 'Next step')
  await expect(diagram).toContainText('No query yet')
  await next()
  await next()
  await expect(diagram.getByText('Leeds', { exact: true })).toHaveCount(2)
  await expect(diagram).toContainText('Applied 819')
  await next()
  await expect(diagram.locator('.east-view')).toContainText('Leeds')
  await expect(diagram.getByText('York', { exact: true })).toBeVisible()
  await next()
  await expect(diagram).toContainText('Page shows')
  await expect(diagram.getByRole('status')).toContainText('Leeds, revision 7')
  await choose(diagram, 'Start over')
  await expect(diagram).toContainText('No query yet')

  const start = page.locator('#exercise-query-start')
  await expect(start.getByRole('status')).toContainText('Leeds, 7')
  await expect(start.getByText('On disk only')).toHaveCount(2)
  await choose(start, '819')
  await expect(start.getByText('On disk only')).toHaveCount(1)
  await expect(start.getByText('In snapshot', { exact: true })).toHaveCount(1)
  await expect(start.getByRole('status')).toContainText('Leeds, 7')
  await choose(start, '820')
  await expect(start.getByText('In snapshot', { exact: true })).toHaveCount(2)
  await expect(start.getByRole('status')).toContainText('York, 8')
  await choose(start, '818')
  await expect(start.getByRole('status')).toContainText('Neither is in this snapshot')
})

test('fresh and timely are separate requirements when routing an editor', async ({ page }) => {
  await page.goto('/curriculum/distributed/replication-and-read-consistency')
  const routes = page.locator('#exercise-editor-deadlines')
  const long = routes.getByRole('group', { name: '60 ms request' })
  const short = routes.getByRole('group', { name: '25 ms request' })
  const summary = routes.locator('.ui-alert')
  await expect(summary).toContainText('2 of 2 fresh and on time · 2 primary reads')
  await choose(long, 'Wait for East')
  await expect(long).toContainText('35 + 10 = 45 ms')
  await expect(summary).toContainText('2 of 2 fresh and on time · 1 primary read')
  await choose(short, 'East now')
  await expect(short).toContainText('Page · Unavailable')
  await expect(short.getByRole('status')).toContainText('East returns Leeds · 7')
  await expect(short).toContainText('0 + 10 = 10 ms')
  await expect(summary).toContainText('1 of 2 fresh and on time · 0 primary reads')
  await choose(short, 'Wait for East')
  await expect(short).toContainText('20 ms late')
  await choose(short, 'Primary')
  await routes.getByRole('checkbox').press('Space')
  await expect(short).toContainText('Unavailable')
  await expect(short).toContainText('16 + 10 = 26 ms')
  const slider = await routes.getByRole('slider').boundingBox()
  const timing = await short.getByRole('status').boundingBox()
  expect(timing!.y + timing!.height - slider!.y).toBeLessThan(340)
  await routes.getByRole('slider').press('ArrowLeft')
  await expect(short).toContainText('Page · York · 8')
  await expect(short).toContainText('York arrives exactly on time.')
  await expect(summary).toContainText('2 of 2 fresh and on time · 0 primary reads')
  await routes.getByRole('slider').press('End')
  await expect(short).toContainText('25 ms late')
  await choose(long, 'Wait for West')
  await expect(long).toContainText('40 + 10 = 50 ms')
  await routes.getByRole('checkbox').press('Space')
  await expect(summary).toContainText('2 primary reads')
  for (const label of await long.locator('.editor-axis span').all()) {
    expect(
      await label.evaluate((el) => el.clientHeight / parseFloat(getComputedStyle(el).lineHeight)),
    ).toBe(1)
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})

test('a report can finish at offset 42 with three different totals', async ({ page }) => {
  await page.goto('/curriculum/distributed/broker-delivery')
  const scene = page.locator('#illustration-lunch-replay')
  const next = () => choose(scene, 'Next step')
  await next()
  await expect(scene.locator('.lunch-station')).toContainText('Next 42')
  await next()
  await next()
  await expect(scene).toContainText('Memory lost')
  await expect(scene).toContainText('Saved 41')
  await expect(scene.locator('.lunch-report')).toContainText('$20')
  await next()
  await next()
  await next()
  await expect(scene.getByText('Saved 42', { exact: true })).toBeVisible()
  await expect(scene.locator('.lunch-report')).toContainText('$40')
  await choose(scene, 'Start over')
  await expect(scene.locator('.lunch-report')).toContainText('$0')

  const lab = page.locator('#exercise-crash-window')
  const result = lab.getByRole('status')
  for (const [plan, gap] of [
    ['Add first', '$40'],
    ['Save 42 first', '$0'],
  ] as const) {
    await choose(lab, plan)
    await choose(lab, 'Between')
    await expect(result).toContainText(gap + ' for one lunch')
    await expect(lab.getByText('Next 42', { exact: true }).last()).toBeVisible()
    for (const where of ['Before both', 'After both']) {
      await choose(lab, where)
      await expect(result).toContainText('$20 for one lunch')
    }
  }
  await choose(lab, 'Store by ID')
  for (const where of ['Before both', 'Between', 'After both']) {
    await choose(lab, where)
    await expect(result).toContainText('$20 for one lunch')
    if (where === 'Between') {
      await expect(result).toContainText('starts at 41. It finds L7 already counted')
      await expect(lab.locator('.crash-books').first()).toContainText('Next 41')
    }
  }
  await choose(lab, 'Commit both')
  await expect(lab.getByRole('button', { name: 'Between' })).toHaveCount(0)
  for (const [where, offset] of [
    ['Before commit', 41],
    ['After commit', 42],
  ] as const) {
    await choose(lab, where)
    await expect(result).toContainText('$20 for one lunch')
    await expect(result).toContainText('starts at ' + offset)
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})
