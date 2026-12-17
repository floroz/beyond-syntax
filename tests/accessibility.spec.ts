import { AxeBuilder } from '@axe-core/playwright'
import { test, expect, type Page } from '@playwright/test'

async function scan(page: Page, state: string) {
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  const problems = result.violations.flatMap((rule) =>
    rule.nodes.map((node) => [rule.id, node.target, node.failureSummary]),
  )
  expect.soft(problems, state).toEqual([])
}
test('accessibility of the entry points, essays, dialogs and credits', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('Explore the curriculum')).toBeVisible()
  await scan(page, 'Landing')
  await page.goto('/map')
  await scan(page, 'Map')
  await page.locator('#practice .curriculum-row').first().click()
  await scan(page, '01.01')
  await page.getByText('Report a bug').click()
  await scan(page, 'Bug draft')
  await page.keyboard.press('Escape')
  for (const path of [
    '/lesson/01.03',
    '/lesson/05.08',
    '/lesson/05.11',
    ...['situation', 'decision', 'trade-off', 'practice'].map(
      (step) => '/lesson/01.01?view=guided#' + step,
    ),
    '/discipline/01',
    '/curriculum/performance',
    '/recap/01',
    '/recap/05',
    '/curriculum',
    '/curriculum/performance/tail-latency-and-throughput',
    '/curriculum/performance/capacity-planning',
    '/curriculum/architecture',
    '/curriculum/architecture/api-contracts',
  ]) {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await scan(page, path)
  }
})

test('accessibility of a result, comparison and interactive timeline', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/lesson/05.08')
  await page.getByText('Report a bug').click()
  await scan(page, 'Structured report')
  await page.keyboard.press('Escape')
  for (const [i, label] of ['Wait for v42', 'Sleep 100 ms'].entries()) {
    await page.getByRole('button', { name: label, exact: true }).click()
    await page.getByText('Next step').click()
    await page.getByText('Next step').click()
    if (i === 0) await page.getByRole('button', { name: '360 ms' }).click()
  }
  await expect(page.getByText('Compare 2 runs')).toBeVisible()
  await scan(page, 'Result')
  await page.getByText('Compare 2 runs').click()
  await scan(page, 'Outcomes')
  await page.getByText('Step through').click()
  await scan(page, 'Interactive timeline')
})

test('the homepage example is accessible before and after the edit becomes visible', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#example')
  await scan(page, 'Before choosing a route')
  const lab = page.getByRole('group', { name: 'Route a profile read' })
  await lab.getByRole('button', { name: /^Primary/ }).click()
  for (let i = 0; i < 3; i++) await page.getByRole('button', { name: 'Next step' }).click()
  await expect(lab.getByRole('status')).toContainText('York in 120 ms')
  await scan(page, 'After reading from the primary')
  await lab.getByRole('button', { name: '360 ms', exact: true }).click()
  await lab.getByRole('button', { name: 'Visitor' }).click()
  await lab.getByRole('button', { name: /Replica now/ }).click()
  await expect(lab.getByRole('status')).toContainText('Visitor sees Leeds in 12 ms')
  await scan(page, 'Changed lag')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
})

test('the discipline table stays accessible with an expanded takeaway on mobile', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/recap/01')
  await page.getByRole('button', { name: /Requirements elicitation/ }).click()
  await expect(page.getByText('Key takeaway').filter({ visible: true })).toHaveCount(1)
  await scan(page, 'Mobile lesson recap')
})
