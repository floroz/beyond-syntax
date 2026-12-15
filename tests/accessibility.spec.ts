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
  await page.getByText('Explore the curriculum').click()
  await expect(page.locator('.progress-meter')).toBeVisible()
  await scan(page, 'Map')
  await page.getByText('Start lesson 01.01').click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await scan(page, 'Name prompt')
  await page.getByText('Skip for now').click()
  await scan(page, '01.01')
  await page.getByText('Report a bug').click()
  await scan(page, 'Bug draft')
  await page.keyboard.press('Escape')
  for (const path of [
    '/lesson/01.03',
    '/lesson/05.08',
    '/lesson/05.11',
    ...['situation', 'decision', 'trade-off', 'practice'].map(
      (step) => '/lesson/05.08?view=guided#' + step,
    ),
    '/recap/01',
    '/recap/05',
  ]) {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await scan(page, path)
  }
})

test('accessibility of a result, comparison and interactive timeline', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/lesson/05.08?view=guided#decision')
  await page.getByText('Skip for now').click()
  for (const [i, label] of [
    'Sleep 100 ms with longer lag',
    'Wait for v42 with longer lag',
  ].entries()) {
    await page.getByText(label).click()
    await page.getByText('Next step').click()
    await page.getByText('Next step').click()
    if (i === 0) await expect(page.getByText('Outcome seen')).toBeVisible()
  }
  await expect(page.getByText('Compare 2 runs')).toBeVisible()
  await scan(page, 'Result')
  await page.getByText('Compare 2 runs').click()
  await scan(page, 'Outcomes')
  await page.getByText('Step through').click()
  await scan(page, 'Interactive timeline')
})
