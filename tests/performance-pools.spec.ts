import { expect, test } from '@playwright/test'

test.use({ viewport: { width: 320, height: 760 }, contextOptions: { reducedMotion: 'reduce' } })

test('a worker moves the wait and a release at second one meets the deadline', async ({ page }) => {
  await page.goto('/preview/performance/worker-and-connection-pools')
  const handoff = page.locator('#illustration-chart-handoff')
  const next = handoff.getByRole('button', { name: 'Next step' })
  await next.press('Enter')
  await expect(handoff.getByRole('status')).toContainText('takes worker 1 and connection 1')
  await next.press('Enter')
  await expect(handoff.getByRole('status')).toContainText('8 s')
  await handoff.getByRole('button', { name: 'Start over' }).press('Space')
  await expect(handoff.getByRole('status')).toContainText('Light stays on the list')

  const lab = page.locator('#exercise-light-deadline')
  const status = lab.getByRole('status')
  const worker = lab.getByRole('button', { name: '+1 worker' })
  const db = lab.getByRole('button', { name: '+1 connection' })
  const release = lab.getByRole('slider')
  await expect(status).toContainText('8 s · 3 s late')
  await db.press('Space')
  await expect(status).toContainText('both workers are busy')
  await worker.press('Enter')
  await expect(status).toContainText('4 s · 1 s early')
  await db.press('Space')
  await expect(status).toContainText('waits 4 s')
  await expect(lab).toContainText('Holds worker · 0–8 s')
  await expect(lab).toContainText('Holds connection · 4–8 s')
  for (let second = 3; second >= 0; second--) {
    await release.press('ArrowLeft')
    await expect(status).toContainText('Light saves at ' + (second + 4) + ' s')
    if (second === 1) await expect(status).toContainText('right on time')
  }
  await expect(status).toContainText('three connections suffice')
  await worker.press('Space')
  await expect(status).toContainText('8 s · 3 s late')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})
