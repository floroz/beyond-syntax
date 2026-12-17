import { AxeBuilder } from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const path = '/preview/reopening'

test('skip the closing incident controls, switch editions and return to the incident', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 740 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(path)
  await expect(page.locator('.mdx-body h2')).toHaveCount(6)
  await expect(page.locator('.arch-scene')).toHaveCount(2)
  await expect(page.locator('.journey-exercise [role=status]')).toHaveCount(2)
  await expect(page.locator('.mdx-body [role=alert], .exercise-missing')).toHaveCount(0)
  await page.evaluate(() => document.fonts.ready)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  const axe = await new AxeBuilder({ page })
    .include('.mdx-body')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(
    axe.violations.flatMap((rule) =>
      rule.nodes.map((node) => [rule.id, node.target, node.failureSummary]),
    ),
  ).toEqual([])
  await page.locator('.preview-end > a').click()
  await expect(page.locator('#reopening')).toBeFocused()
  await page.locator('#reopening .preview-row').click()
  await expect(page).toHaveURL(path)
  await page.getByRole('link', { name: 'Original', exact: true }).click()
  await expect(page.locator('.journey-exercise')).toHaveCount(6)
  await expect(page.locator('.journey-illustration')).toHaveCount(0)
  await page.getByRole('link', { name: 'Revised', exact: true }).click()
  await expect(page.locator('.mdx-body h2').last()).toContainText('Reopen for one run')
})

test('the first Ash crosses before the hold and only one desk reserves the last 20', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(path)
  for (const [id, middle, last] of [
    ['gateway-shift', 'hold can’t recall Ash', 'first 70 could still print'],
    ['order-lock', 'lock passes to B', 'B sees zero free'],
  ] as const) {
    const figure = page.locator('#illustration-' + id)
    const caption = figure.getByRole('status').locator('> :not([hidden])')
    const next = figure.getByRole('button', { name: 'Next step' })
    const start = figure.getByRole('button', { name: 'Start over' })
    await expect(start).toBeDisabled()
    for (let i = 0; i < 3; i++) await next.press('Enter')
    await expect(caption).toContainText(last)
    await expect(start).toBeFocused()
    await figure.getByRole('button', { name: 'Previous step' }).press('Enter')
    await expect(caption).toContainText(middle)
    await start.press('Space')
    await expect(next).toBeFocused()
    await expect(start).toBeDisabled()
  }
})

test('the last two rounds determine the launch list, even after a desk swap', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(path)
  const desk = page.locator('#exercise-river-desk')
  const result = desk.getByRole('status')
  const choose = (name: string) => desk.getByRole('button', { name, exact: true }).press('Enter')
  await expect(result).toContainText('24 of 24')
  await expect(result).toContainText('River 37')
  await choose('Round 1')
  await expect(result).toContainText('River 38')
  await choose('Round 2')
  await expect(result).toContainText('23 of 24')
  await expect(result).toContainText('Hold River 38')
  await choose('2')
  await expect(result).toContainText('22 of 24')
  await expect(result).toContainText('Hold River 38 and Park')
  await expect(desk.getByText('20 s left', { exact: true })).toBeVisible()
  await expect(desk.getByText('20 s late', { exact: true })).toBeVisible()
  await choose('Round 1')
  await expect(result).toContainText('Hold Hill and Park')
  await desk.getByRole('combobox').focus()
  await page.keyboard.press('Tab')
  await expect(desk.getByRole('button', { name: 'Swap Hill with Market' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(desk.getByRole('button', { name: 'Swap Park with Market' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(desk.getByRole('button', { name: 'Swap Market with Park' })).toBeFocused()
  await expect(result).toContainText('Hold Hill and Market')
  await choose('Defer')
  await expect(result).toContainText('24 of 24')
  await expect(result).toContainText('River 37')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})

test('only definitive failure of Ash frees the full 90 under a new ID', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 })
  await page.goto(path)
  const ledger = page.locator('#exercise-print-ledger')
  const result = ledger.getByRole('status')
  const evidence = ledger.getByRole('combobox')
  await expect(result).toContainText('Without a new run')
  await ledger.getByRole('button', { name: '90', exact: true }).press('Enter')
  await expect(result).toContainText('120 · exact')
  await expect(result).toContainText('190 · 70 over')
  await ledger.getByRole('button', { name: '20', exact: true }).press('Space')
  await expect(result).toContainText('50 · 70 short')
  await expect(result).toContainText('20 bundles free')
  await expect(result).toContainText('Reserving 20 would leave 0 free')
  await expect(result).toContainText('120 · exact')
  await evidence.selectOption('completed')
  await expect(result).toContainText('100 confirmed')
  await expect(result).not.toContainText('50 · 70 short')
  await ledger.getByRole('button', { name: '90', exact: true }).press('Enter')
  await expect(result).toContainText('190 · 70 over')
  await evidence.selectOption('closed')
  await expect(result).toContainText('120 · exact')
  await expect(result).not.toContainText('190 · 70 over')
  await expect(result).toContainText('90 bundles free')
  await expect(result).toContainText('Reserving 90 would leave 0 free')
  await evidence.selectOption('unresolved')
  await expect(result).toContainText('190 · 70 over')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})
