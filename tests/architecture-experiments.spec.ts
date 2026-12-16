import { expect, test } from '@playwright/test'

test.use({ viewport: { width: 320, height: 760 }, reducedMotion: 'reduce' })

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
  await expect(time).toHaveAttribute('aria-valuetext', '13:16–13:46')
  await expect(outcome).toContainText('14 min break')
  await expect(outcome.getByText('Short break', { exact: true })).toHaveCount(1)
  await lab.getByRole('button', { name: 'Move 1 min earlier' }).press('Enter')
  await expect(outcome.getByText('All clear', { exact: true })).toHaveCount(2)
  await time.press('ArrowRight')
  await expect(lab.getByRole('button', { name: 'Move 1 min later' })).toBeEnabled()
  await lab.getByRole('combobox').selectOption('check')
  await expect(outcome.getByText('Short break', { exact: true })).toHaveCount(2)
  await expect(time).toHaveAttribute('aria-valuetext', '13:16–13:46')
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
  await lab.getByRole('combobox', { name: 'First failure' }).selectOption('lost-reply')
  await expect(ledger).toContainText('£50')
  await lab.getByRole('checkbox').press('Space')
  await expect(ledger).toContainText('2 requests')
  await expect(ledger).toContainText('Reuse A41')
  await expect(ledger).not.toContainText('£50')
  await lab.getByRole('combobox', { name: 'Requests recovery' }).selectOption('fresh')
  await expect(ledger).toContainText('£50')
})
