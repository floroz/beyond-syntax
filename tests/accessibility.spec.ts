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
test('accessibility of the entry points, essays and dialogs', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('Explore the curriculum')).toBeVisible()
  await scan(page, 'Landing')
  await page.goto('/curriculum')
  await scan(page, 'Curriculum')
  await page.locator('#architecture .curriculum-row').first().click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('API contracts')
  await page.getByText('Report a bug').click()
  await scan(page, 'Bug draft')
  await page.keyboard.press('Escape')
  for (const path of [
    '/curriculum/performance',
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
