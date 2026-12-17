import { expect, test } from '@playwright/test'

test.use({ viewport: { width: 320, height: 740 }, contextOptions: { reducedMotion: 'reduce' } })

test('a vote leaves acorn invisible and queue priority changes who waits', async ({ page }) => {
  await page.goto('/curriculum/reliability/failover')
  const diagram = page.locator('#illustration-registry-copies')
  const next = diagram.getByRole('button', { name: 'Next step' })
  await next.press('Enter')
  await next.press('Enter')
  await expect(diagram.getByText('2 of 3 choose North')).toBeVisible()
  await expect(diagram.getByText('803 · null')).toBeVisible()
  await next.press('Enter')
  await expect(diagram.getByText('804 · null')).toHaveCount(2)
  await next.press('Enter')
  await expect(diagram.getByText('805 · Fern')).toBeVisible()
  await expect(diagram.getByText('804 · null').last()).toBeVisible()
  const queue = page.locator('#exercise-registry-queue')
  const minute = queue.getByRole('slider')
  await expect(queue.getByText('33 retries', { exact: true })).toBeVisible()
  await queue.getByRole('button', { name: 'Retries first' }).press('Enter')
  await expect(queue.getByText('33 new', { exact: true })).toBeVisible()
  await minute.press('End')
  await expect(queue.getByText('85 new', { exact: true })).toBeVisible()
  await expect(queue.getByText('0 waiting', { exact: true })).toBeVisible()
  await queue.getByRole('button', { name: 'New first' }).press('Space')
  await expect(queue.getByText('55 retries', { exact: true })).toBeVisible()
  await expect(queue.getByText('30 new', { exact: true })).toBeVisible()
  await expect(queue.getByText('0 waiting', { exact: true })).toBeVisible()
})

test('repairing design 71 keeps live permissions and rejects a conflicting save only with the guard', async ({
  page,
}) => {
  await page.goto('/curriculum/reliability/disaster-recovery')
  const diagram = page.locator('#illustration-studio-plans')
  for (let i = 0; i < 5; i++)
    await diagram.getByRole('button', { name: 'Next step' }).press('Enter')
  for (const word of ['Restored', 'Corrected', 'Denied'])
    await expect(diagram.getByText(word, { exact: true })).toBeVisible()
  const exercise = page.locator('#exercise-design-71')
  const result = exercise.getByRole('status')
  const saved = exercise.getByRole('checkbox')
  await expect(result).toContainText('No row returned')
  await exercise.getByRole('button', { name: 'ID only' }).press('Enter')
  await expect(result).toContainText('Returned revision 50')
  await expect(exercise.getByRole('img')).toHaveAccessibleName(/revision 50, recovered drawing/)
  await saved.press('Space')
  await expect(result).toContainText('Returned revision 49')
  await exercise.getByRole('button', { name: 'Check 48' }).press('Enter')
  await expect(result).toContainText('Returned revision 49')
  await saved.press('Space')
  await expect(exercise.getByRole('img')).toHaveAccessibleName(/revision 49, laptop save/)
})

test('only a permanent failure with no replacement permits a fresh voucher batch', async ({
  page,
}) => {
  await page.goto('/curriculum/reliability/reconciliation')
  const report = page.locator('#exercise-tern-report')
  const trace = report.getByRole('combobox')
  const wren = report.getByRole('checkbox')
  const result = report.getByRole('status')
  for (const [outcome, alone, replaced] of [
    ['No match yet', 'Keep those names open', 'could still issue 34 duplicates'],
    ['Failed permanently', '34 safe to issue', 'Wren covered all 34 exactly once'],
    ['Issued all 34', 'Tern covered all 34 exactly once', 'resolve the 34 duplicates'],
  ] as const) {
    await trace.click()
    await page.getByRole('option', { name: outcome }).click()
    await expect(result).toContainText(alone)
    await expect(report.locator('.tern-places i')).toHaveCount(outcome === 'Issued all 34' ? 34 : 0)
    await wren.press('Space')
    await expect(result).toContainText('0 safe to issue')
    await expect(result).toContainText(replaced)
    await expect(report.locator('.tern-places i')).toHaveCount(
      outcome === 'Issued all 34' ? 68 : 34,
    )
    await report.getByRole('button', { name: 'Issue under a fresh ID' }).press('Enter')
    await expect(report.locator('.tern-places i')).toHaveCount(
      outcome === 'Issued all 34' ? 102 : 68,
    )
    await expect(result).toContainText(
      outcome === 'Issued all 34'
        ? '68 extras'
        : outcome === 'No match yet'
          ? 'add a third'
          : 'Resolve the 34 duplicates',
    )
    await wren.press('Space')
    await expect(result).toContainText(
      outcome === 'Issued all 34'
        ? 'two vouchers'
        : outcome === 'No match yet'
          ? 'could still add 34 duplicates'
          : 'now has one voucher',
    )
    await report.getByRole('button', { name: 'Hold new sends' }).press('Space')
    await expect(result).toContainText(alone)
  }
})

test('two Gull sends issue once and a sixth minute of delay strands two passengers', async ({
  page,
}) => {
  await page.goto('/curriculum/reliability/reconciliation')
  const diagram = page.locator('#illustration-ferry-dispatch')
  const next = diagram.getByRole('button', { name: 'Next step' })
  for (let i = 0; i < 2; i++) await next.press('Enter')
  await expect(diagram.getByText('Sent twice')).toBeVisible()
  await expect(diagram.getByText('18 issued')).toBeVisible()
  await next.press('Enter')
  await expect(diagram.getByText('0 batches waiting')).toBeVisible()
  await next.press('Enter')
  await expect(diagram.getByText('18 confirmed · 34 unresolved')).toBeVisible()
  await diagram.getByRole('button', { name: 'Start over' }).press('Enter')
  await expect(diagram.getByText('2 batches waiting')).toBeVisible()
  const boarding = page.locator('#exercise-boarding-window')
  const result = boarding.getByRole('status')
  const delay = boarding.getByRole('slider')
  await expect(result).toContainText('All 40 urgent corrections in by 09:00')
  await delay.press('ArrowRight')
  await expect(result).toContainText('2 urgent passengers still waiting')
  await expect(boarding.locator('[data-seat=urgent]:not(i)')).toHaveCount(38)
  await delay.press('Home')
  await expect(result).toContainText('08:58')
  await expect(result).toContainText('09:08')
  await expect(boarding.locator('[data-seat=later]:not(i)')).toHaveCount(10)
  await boarding.getByRole('button', { name: 'Arrival order' }).press('Space')
  await expect(result).toContainText('40 urgent passengers still waiting')
  await expect(result).toContainText('09:08')
  await expect(boarding.locator('[data-seat=later]:not(i)')).toHaveCount(50)
  await boarding.getByRole('button', { name: 'Earliest deadline' }).press('Enter')
  await delay.press('End')
  await expect(result).toContainText('10 urgent passengers still waiting')
})

test('exclusive control stops late transfers but earlier transfers require catch-up', async ({
  page,
}) => {
  await page.goto('/curriculum/reliability/failover')
  const lab = page.locator('#exercise-promotion-checks')
  const result = lab.getByRole('status')
  const early = lab.getByRole('checkbox')
  for (const before of [true, false]) {
    if (!before) await early.press('Space')
    await lab.getByRole('button', { name: 'Vote alone' }).press('Enter')
    await expect(result).toContainText('Fern publishes after losing ownership')
    await lab.getByRole('button', { name: 'Block old writes' }).press('Enter')
    await expect(result).toContainText(
      before ? 'cannot recover an earlier transfer' : 'can’t rule out an earlier transfer',
    )
    await lab.getByRole('button', { name: 'Block and catch up' }).press('Enter')
    await expect(result).toContainText(before ? 'Oak owns the name' : 'Fern can publish')
    await expect(lab).toContainText(before ? 'North refuses' : 'Transfer refused')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  }
})
