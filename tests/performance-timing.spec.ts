import { expect, test } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'

const base = '/curriculum/performance/'
const leaderboard = base + 'tail-latency-and-throughput'
const planner = base + 'capacity-planning'

test('player 3 moves from the queue to the machine, then the script changes the same request', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 740 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(leaderboard)
  const scene = page.locator('#illustration-player-three')
  const next = scene.getByRole('button', { name: 'Next step' })
  await expect(scene.locator('.rank-ticket')).toHaveCount(3)
  await expect(scene.locator('.rank-now')).toContainText('Tournament clock 10 ms')
  await expect(scene.locator('.rank-duration')).toContainText('0 ms elapsed')
  await expect(scene.locator('.rank-duration')).toContainText('50 ms limit')
  for (const time of [60, 80, 82, 84, 86]) {
    await next.press('Enter')
    await expect(scene.getByRole('status')).toContainText(time + ' ms')
    await expect(scene.locator('.rank-duration')).toContainText(time - 10 + ' ms elapsed')
    if (time === 84) {
      await expect(scene.locator('.rank-ticket')).toHaveText('3')
      await expect(scene.getByRole('status')).toContainText('74 ms in the queue')
    }
  }
  await expect(scene.getByRole('status')).toContainText('26 ms late')
  await scene.getByRole('button', { name: 'Start over' }).press('Enter')
  await expect(next).toBeFocused()
  const lab = page.locator('#exercise-arrival-pattern')
  const result = lab.getByRole('status')
  const inspect = lab.getByRole('slider')
  await expect(result).toContainText('Request 3 · 76 ms')
  await expect(result).toContainText('First second · 200 ranks/s')
  await expect(result).toContainText('189 of 200 on time')
  await lab.getByRole('button', { name: /Script waits/ }).press('Enter')
  await expect(result).toContainText('Asked at 90 ms, answered at 92 ms')
  await expect(result).toContainText('First second · 184 ranks/s')
  await expect(result).toContainText('183 of 184 on time · p99 2 ms')
  await inspect.press('Home')
  await expect(result).toContainText('80 ms waiting + 2 ms lookup')
  await inspect.press('ArrowRight')
  await expect(result).toContainText('Asked at 85 ms')
  await lab.getByRole('button', { name: /Players every/ }).press('Enter')
  await lab.locator('.arrival-slot').nth(10).click()
  await expect(result).toContainText('Request 11 · 52 ms (2 ms late)')
  await inspect.press('ArrowRight')
  await expect(result).toContainText('Request 12 · 49 ms (on time)')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})

test('the last whole start day and the fast forecast put the retry on different sides of the limit', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(planner)
  const scene = page.locator('#illustration-retry-month')
  const next = scene.getByRole('button', { name: 'Next step' })
  await next.press('Enter')
  await expect(scene.getByRole('status')).toContainText('8,707')
  await next.press('Enter')
  await expect(scene.getByRole('status')).toContainText('9,404')
  const lab = page.locator('#exercise-start-date')
  const result = lab.getByRole('status')
  const delay = lab.getByRole('slider')
  await expect(result).toContainText('196 below')
  for (let n = 0; n < 8; n++) await delay.press('ArrowRight')
  await expect(delay).toHaveAttribute('aria-valuetext', 'Start in 38 days')
  await expect(result).toContainText('Last evening · day 158')
  await expect(result).toContainText('9,599 operations per second, about 1 below')
  await delay.press('ArrowRight')
  await expect(result).toContainText('23 above')
  await expect(result).toContainText('Move the start 1 day earlier')
  await lab.getByRole('button', { name: '12%' }).press('Enter')
  await expect(result).toContainText('52 days of relief')
  await delay.press('Home')
  await expect(result).toContainText('10,071 operations per second')
  await expect(result).toContainText('13 days of relief')
  await delay.press('End')
  await expect(result).toContainText('Last evening · month 6')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})

test('automatic leaderboard playback stops on the reply and can replay from the first request shown', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.clock.install()
  await page.goto(leaderboard)
  const scene = page.locator('#illustration-player-three')
  const controls = scene.getByRole('group', { name: 'Illustration playback' })
  await controls.waitFor()
  await page.evaluate(() => document.fonts.ready)
  await scene.evaluate((el) => el.scrollIntoView({ block: 'center' }))
  await expect(scene.locator('.arch-scene')).toHaveAttribute('data-mode', 'play')
  for (let step = 2; step <= 6; step++) {
    await page.clock.fastForward(5000)
    await expect(controls).toContainText(step + ' of 6')
  }
  await controls.getByRole('button', { name: 'Replay' }).click()
  await expect(controls).toContainText('1 of 6')
  await expect(scene.locator('.rank-ticket')).toHaveCount(3)
})

test('each revised performance lesson has an accessible illustration and working experiment', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const slug of [
    'tail-latency-and-throughput',
    'worker-and-connection-pools',
    'backpressure-and-admission',
    'vertical-and-horizontal-scaling',
    'load-balancing',
    'capacity-planning',
  ]) {
    await page.goto(base + slug)
    await expect(page.locator('.arch-transport').first()).toBeVisible()
    await expect(page.locator('.journey-exercise button').first()).toBeVisible()
    const scan = await new AxeBuilder({ page })
      .include('.mdx-body')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()
    expect
      .soft(
        scan.violations.flatMap((rule) =>
          rule.nodes.map((node) => [rule.id, node.target, node.failureSummary]),
        ),
        slug,
      )
      .toEqual([])
  }
})
