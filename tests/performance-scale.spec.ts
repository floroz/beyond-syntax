import { expect, test } from '@playwright/test'

test.use({ viewport: { width: 320, height: 760 }, contextOptions: { reducedMotion: 'reduce' } })

test('trip slips stay at the writer and the same two quotes trade places across fleets', async ({
  page,
}) => {
  await page.goto('/curriculum/performance/vertical-and-horizontal-scaling')
  const slips = page.locator('#illustration-signed-trips')
  const next = slips.getByRole('button', { name: 'Next step' })
  await next.press('Enter')
  await expect(slips.getByRole('status')).toContainText('100 checked')
  await next.press('Enter')
  await expect(slips.getByText('40 waiting')).toBeVisible()
  await next.press('Enter')
  await expect(slips.getByRole('status')).toContainText('60 confirmed')
  await expect(slips.getByText('40 waiting')).toBeVisible()
  await slips.getByRole('button', { name: 'Start over' }).press('Enter')
  await expect(slips.getByRole('status')).toContainText('100 sent')

  const chart = page.locator('#exercise-fleet-backlogs')
  const result = chart.getByRole('status')
  const slider = chart.getByRole('slider')
  await expect(result).toContainText(
    '1,200 waiting with the bigger writer, 4,800 with extra app servers',
  )
  await slider.press('Home')
  await expect(result).toContainText(
    '2,400 waiting with the bigger writer, 2,400 with extra app servers',
  )
  await slider.press('ArrowRight')
  await expect(result).toContainText(
    '2,380 waiting with the bigger writer, 2,440 with extra app servers',
  )
  await slider.press('End')
  await expect(result).toContainText(
    '0 waiting with the bigger writer, 7,200 with extra app servers',
  )
  await chart.getByRole('button', { name: 'Fleet B' }).press('Space')
  await expect(result).toContainText(
    '7,200 waiting with the bigger writer, 0 with extra app servers',
  )
  await expect(slider).toHaveAttribute('aria-valuetext', '120 seconds')
  expect(
    await chart
      .locator('.fleet-rule span')
      .evaluateAll((labels) =>
        labels.every(
          (label) =>
            label.getBoundingClientRect().height <=
            parseFloat(getComputedStyle(label).lineHeight) + 1,
        ),
      ),
  ).toBe(true)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})

test('the fourth print changes stations and the shared save order changes both deadlines', async ({
  page,
}) => {
  await page.goto('/curriculum/performance/load-balancing')
  const photo = page.locator('#illustration-fourth-photo')
  const next = photo.getByRole('button', { name: 'Next step' })
  await next.press('Enter')
  await next.press('Enter')
  await expect(photo.getByRole('status')).toContainText('two seconds to spare')
  for (let i = 0; i < 3; i++) await next.press('Enter')
  await expect(photo.getByText('Visible at 19 s · late')).toBeVisible()
  await expect(photo.getByText('Visible at 6 s · on time')).toBeVisible()
  await photo.getByRole('button', { name: 'Start over' }).press('Enter')
  await expect(photo.getByRole('status')).toContainText('queues behind the sheet')

  const lab = page.locator('#exercise-save-order')
  const round = lab.getByRole('group', { name: 'Round robin' })
  const fewest = lab.getByRole('group', { name: 'Fewest outstanding' })
  await expect(round).toContainText('6/12 on time')
  await expect(fewest).toContainText('11/12 on time')
  await lab.getByRole('button', { name: '3 seconds' }).press('Enter')
  await expect(round).toContainText('Sheet at 20 s · on time')
  await expect(fewest).toContainText('Sheet at 23 s · late')
  const overall = lab.getByRole('status', { name: 'All pictures' })
  const picture = lab.getByRole('status', { name: 'Selected picture' })
  const cells = (stage: string) =>
    picture.getByRole('row').filter({ hasText: stage }).getByRole('cell')
  await expect(overall).toContainText('Counting moves preview 6 ahead of the sheet')
  await expect(cells('Save')).toHaveText(['29–32 s', '11–14 s'])
  await expect(cells('Result')).toHaveText(['22 s late', '4 s late'])
  await fewest.getByRole('button', { name: 'Preview 6, saved at 14 s' }).press('ArrowRight')
  await expect(fewest.getByRole('button', { name: /Preview 7,/ })).toBeFocused()
  await expect(round.getByRole('button', { name: /Preview 7,/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await round.getByRole('button', { name: /Sheet,/ }).click()
  await expect(picture).toContainText('Sheet · due at 20 s')
  await expect(cells('Result')).toHaveText(['On time', '3 s late'])
  await lab.getByRole('button', { name: '1 second', exact: true }).click()
  await expect(cells('Save')).toHaveText(['12–13 s', '12–13 s'])
  await expect(cells('Result')).toHaveText(['On time', 'On time'])
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})
