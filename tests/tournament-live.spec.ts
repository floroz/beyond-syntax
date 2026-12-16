import { expect, test } from '@playwright/test'

const lesson = '/preview/performance/tail-latency-and-throughput'
const clocks = '#exercise-tournament-latency'
const passes = '#exercise-graphic-passes'

test('the archived tournament switches both experiments in place', async ({ page }) => {
  await page.goto(lesson + '?version=original')
  const first = page.locator(clocks)
  const second = page.locator(passes)
  await expect(first.getByRole('button', { name: 'Original' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await first.getByText('New · 2 ms per rank').click()
  await first.getByText('Run both clocks').click()
  await expect(first.getByRole('status')).toContainText('16 are waiting')
  const toggle = second.getByRole('button', { name: 'Live', exact: true })
  await toggle.scrollIntoViewIfNeeded()
  const y = await toggle.evaluate((button) => button.getBoundingClientRect().top)
  await toggle.press('Enter')
  await expect(page).toHaveURL(lesson + '?version=live')
  await expect(page.locator('.tl-live')).toHaveCount(2)
  await expect(toggle).toBeFocused()
  expect(
    Math.abs((await toggle.evaluate((button) => button.getBoundingClientRect().top)) - y),
  ).toBeLessThan(3)
  await second.getByRole('button', { name: 'Original' }).click()
  await expect(page).toHaveURL(lesson + '?version=original')
  await expect(page.locator('.tl-live')).toHaveCount(0)
  await second.getByText('50 ms', { exact: true }).click()
  await second.getByText('Run to second pass').click()
  await expect(second.getByRole('status')).toContainText('5 ranks returned, 6 waiting')
})

test('requests travel between events and the full race can be inspected and replayed', async ({
  page,
}) => {
  await page.goto(lesson + '?version=live')
  await expect(page.locator('.journey-reader')).toHaveAttribute('data-version', 'original')
  await expect(page.locator('a[rel=next]')).toHaveAttribute(
    'href',
    '/preview/performance/worker-and-connection-pools?version=original',
  )
  const race = page.locator(clocks)
  const lanes = race.locator('.tl-machine')
  await race.getByText('Pause preview').click()
  await race.getByText('Mark player 3’s deadline').click()
  await expect(race.locator('.tl-personal')).toContainText('Due 60 ms')
  await race.getByText('New · 2 ms per rank').click()
  await race.getByText('Run both clocks').click()
  const packet = lanes.last().locator('[data-request="3"]')
  await expect(packet).toBeVisible()
  const position = await packet.getAttribute('transform')
  await expect.poll(() => packet.getAttribute('transform')).not.toBe(position)
  await race.getByRole('button', { name: 'Pause', exact: true }).click()
  const scrub = race.getByRole('slider')
  const paused = await scrub.inputValue()
  await page.waitForTimeout(140)
  await expect(scrub).toHaveValue(paused)
  const inspect = race.getByLabel('Inspect event')
  await inspect.selectOption('79.999')
  await expect(lanes.first()).toContainText('1 waiting')
  await expect(lanes.last()).toContainText('16 waiting')
  await inspect.selectOption('82')
  await expect(lanes.first()).toContainText('3 ms prep')
  await inspect.selectOption('85')
  await expect(race.locator('.tl-personal')).toContainText('74 ms waiting · 1 ms service')
  await scrub.press('ArrowRight')
  await expect(race.locator('.tl-personal')).toContainText('26 ms late')
  await inspect.selectOption('1000')
  await expect(race.locator('.tl-p99')).toHaveText(['1832 msp99', '19876 msp99 · P3'])
  await race.getByText('Replay').click()
  await expect(scrub).not.toHaveValue('1000')
  await race.getByText('Reset').click()
  await expect(race.getByText('Run both clocks')).toBeDisabled()
})

test('split passes stop on the takeover and preserve the comparison on a narrow phone', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 760 })
  await page.goto(lesson + '?version=live')
  const split = page.locator(passes)
  for (const [cut, player, reply, latency] of [
    [50, 6, 92, 67],
    [500, 101, 542, 42],
  ] as const) {
    await split.getByRole('button', { name: cut + ' ms', exact: true }).click()
    await split.getByText('Run to second pass').click()
    const follow = split.getByText('Follow player ' + player, { exact: true })
    await expect(follow).toBeVisible({ timeout: 18000 })
    await expect(split.getByRole('slider')).toHaveValue(String(cut))
    await follow.click()
    const inspect = split.getByLabel('Inspect event')
    await inspect.selectOption(String(reply))
    await expect(split.getByRole('status')).toContainText('after ' + latency + ' ms')
    await inspect.selectOption('1000')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  }
  await expect(split.locator('tbody tr')).toHaveText([/50 ms19467 ms90 ms/, /500 ms20042 ms540 ms/])
})

test('reduced motion follows the same sequence with keyboard steps', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(lesson + '?version=live')
  const race = page.locator(clocks)
  await race.getByRole('button', { name: /Old · 4 ms per rank/ }).press('Enter')
  const primary = race.locator('button.button')
  await primary.press('Enter')
  await expect(race.getByRole('slider')).toHaveValue('0')
  await primary.press('Enter')
  await expect(race.getByRole('slider')).toHaveValue('60')
  await expect(race.getByRole('button', { name: /Pause/ })).toHaveCount(0)
  await race.getByLabel('Inspect event').selectOption('1000')
  await expect(race.getByRole('status')).toContainText('clears the 198-rank target')
  await expect(race.locator('.tl-sort i').first()).toHaveCSS('animation-name', 'none')
})
