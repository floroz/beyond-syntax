import { AxeBuilder } from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test.use({ viewport: { width: 320, height: 760 }, contextOptions: { reducedMotion: 'reduce' } })

test('the timecard gives the same short-break warning on both paths after sharing the check', async ({
  page,
}) => {
  await page.goto('/preview/architecture/module-boundaries')
  const scene = page.locator('#illustration-timecard-read')
  const next = scene.getByRole('button', { name: 'Next step' })
  await next.press('Enter')
  await next.press('Enter')
  await expect(scene.getByRole('status')).toContainText('overlap')
  const lab = page.locator('#exercise-break-window')
  const time = lab.getByRole('slider')
  const outcome = lab.getByRole('status')
  const design = lab.getByRole('combobox', { name: 'What the callers share' })
  const choices = page.getByRole('listbox')
  await expect(time).toHaveAttribute('aria-valuetext', '13:16–13:46')
  await expect(design).toHaveText('Hours and the number 15')
  await expect(outcome).toContainText('14 min break')
  await expect(outcome).toContainText('The importer adds rest only after 15:00')
  await expect(outcome.getByText('Short break', { exact: true })).toHaveCount(1)
  await lab.getByRole('button', { name: 'Move 1 min earlier' }).press('Enter')
  await expect(outcome.getByText('All clear', { exact: true })).toHaveCount(2)
  await time.press('ArrowRight')
  await expect(lab.getByRole('button', { name: 'Move 1 min later' })).toBeEnabled()

  await lab.focus()
  await page.keyboard.press('Tab')
  await expect(design).toBeFocused()
  await expect(design).toHaveCSS('outline-width', '2px')
  await page.keyboard.press('Enter')
  await expect(choices.getByRole('option', { selected: true })).toHaveText(
    'Hours and the number 15',
  )
  await page.keyboard.press('ArrowDown')
  const sharedCheck = choices.getByRole('option', { name: 'The checkBreaks result' })
  await expect(sharedCheck).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(choices).toBeHidden()
  await expect(design).toBeFocused()
  await expect(design).toHaveText('Hours and the number 15')

  await page.keyboard.press('Space')
  await expect(choices).toBeVisible()
  await page.keyboard.press('s')
  const savedHours = choices.getByRole('option', { name: 'Saved hours only' })
  await expect(savedHours).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(design).toHaveText('Saved hours only')
  await expect(outcome).toContainText('The importer looks only for overlapping work')
  await expect(outcome.getByText('Short break', { exact: true })).toHaveCount(1)

  await page.keyboard.press('Enter')
  await expect(savedHours).toBeFocused()
  await page.keyboard.press('End')
  await expect(sharedCheck).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(design).toHaveText('The checkBreaks result')
  await expect(design).toBeFocused()
  await expect(outcome.getByText('Short break', { exact: true })).toHaveCount(2)
  await expect(time).toHaveAttribute('aria-valuetext', '13:16–13:46')
  await page.keyboard.press('Tab')
  await expect(lab.getByRole('button', { name: 'Move 1 min earlier' })).toBeFocused()
})

test('reordering handlers avoids a second sale only when checkout gets a reply', async ({
  page,
}) => {
  await page.goto('/preview/architecture/library-compatibility')
  const lab = page.locator('#exercise-reopen-order')
  const ledger = lab.getByRole('status')
  await expect(ledger).toContainText('£50')
  await lab.getByRole('button', { name: 'Swap handlers' }).press('Enter')
  await expect(ledger).toContainText('1 request')
  await expect(ledger).toContainText('£25')
  await lab.getByRole('combobox', { name: 'First failure' }).click()
  await page.getByRole('option', { name: 'Reply lost after sale' }).click()
  await expect(ledger).toContainText('£50')
  await lab.getByRole('checkbox').press('Space')
  await expect(ledger).toContainText('2 requests')
  await expect(ledger).toContainText('Reuse A41')
  await expect(ledger).not.toContainText('£50')
  await lab.getByRole('combobox', { name: 'Requests recovery' }).click()
  await page.getByRole('option', { name: 'Retry with new R2' }).click()
  await expect(ledger).toContainText('£50')
})

test('every architecture lesson explains first, supports skipping and has accessible controls', async ({
  page,
}) => {
  test.setTimeout(60_000)
  await page.goto('/preview/architecture')
  const entries = page.locator('.intro-lessons a')
  await expect(entries).toHaveCount(5)
  const routes = await entries.evaluateAll((links) =>
    links.map((link) => link.getAttribute('href')!),
  )
  for (const path of routes) {
    await page.locator('a[rel=next]').click()
    await expect(page).toHaveURL(path)
    const body = page.locator('.mdx-body')
    const first = body.locator('.journey-illustration, .journey-exercise').first()
    await expect(first).toHaveClass('journey-illustration')
    await expect(first.getByRole('figure')).toBeVisible()
    await expect(first.getByRole('button', { name: 'Start over' })).toBeDisabled()
    await expect(first.getByRole('button', { name: 'Next step' })).toHaveText('Next')
    await expect(
      body.locator('.journey-exercise').first().getByRole('button').first(),
    ).toBeVisible()
    await expect(body).not.toContainText('available yet')
    await expect(body.getByRole('alert')).toHaveCount(0)
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
    const result = await new AxeBuilder({ page })
      .include('.mdx-body')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()
    expect
      .soft(
        result.violations.map(({ id, nodes }) => [id, nodes.map((node) => node.target)]),
        path,
      )
      .toEqual([])
  }
})

test('the mail expiry is measured from the first attempt, even if a retry arrives first', async ({
  page,
}) => {
  await page.goto('/preview/architecture/asynchronous-handoffs')
  const lab = page.locator('#exercise-late-original')
  await lab.getByRole('button', { name: /Explore a 24-hour/ }).press('Enter')
  const marker = lab.getByRole('slider')
  const status = lab.getByRole('status')
  const expiry = lab.getByRole('button', { name: /Enforce expiry/ })
  await expect(status).toContainText('2 copies accepted')
  await expiry.press('Enter')
  await expect(status).toContainText('Expired')
  await expect(status).toContainText('1 copy accepted')
  for (let n = 0; n < 7; n++) await marker.press('ArrowLeft')
  await expect(marker).toHaveValue('24')
  await expect(status).toContainText('Expired')
  await expiry.press('Enter')
  await expect(status).toContainText('Returns #81')
  await expect(status).toContainText('1 copy accepted')
})

test('separate deployment keeps the PDF queue empty even when the repair only matches demand', async ({
  page,
}) => {
  await page.goto('/preview/architecture/service-boundaries')
  const lab = page.locator('#exercise-pdf-backlog')
  const capacity = lab.getByRole('slider', { name: /Repaired renderer/ })
  const elapsed = lab.getByRole('slider', { name: /Hours since/ })
  await expect(lab.getByText('240 PDFs waiting', { exact: true })).toBeVisible()
  await elapsed.press('End')
  await expect(lab.getByText('0 PDFs waiting', { exact: true })).toBeVisible()
  await capacity.press('Home')
  await expect(lab.getByText('240 PDFs waiting', { exact: true })).toBeVisible()
  await lab.getByRole('button', { name: 'Renderer only' }).press('Enter')
  await expect(lab.getByText('0 PDFs waiting', { exact: true })).toBeVisible()
  await expect(elapsed).toHaveValue('48')
  await expect(capacity).toHaveValue('10')
})

test('worker delay moves receipt acceptance while Saved stays at commit', async ({ page }) => {
  await page.goto('/preview/architecture/asynchronous-handoffs')
  const lab = page.locator('#exercise-reply-clocks')
  const comparison = lab.getByRole('status')
  const readings = comparison.locator('.reply-clock strong')
  await expect(readings).toHaveText(['110 ms', '110 ms', '10 ms', '110 ms'])
  await lab.getByRole('button', { name: '400 ms later' }).press('Enter')
  await expect(readings).toHaveText(['110 ms', '110 ms', '10 ms', '510 ms'])
  await lab.getByRole('button', { name: 'Stopped' }).press('Enter')
  await expect(readings).toHaveText(['110 ms', '110 ms', '10 ms', 'Pending'])
  await expect(comparison).toContainText('M7 stays pending in the database')
  await lab.getByRole('button', { name: 'Immediate' }).press('Enter')
  await expect(readings).toHaveText(['110 ms', '110 ms', '10 ms', '110 ms'])
})
