import { expect, test } from '@playwright/test'

test.use({ viewport: { width: 320, height: 760 }, contextOptions: { reducedMotion: 'reduce' } })

test('changing leaderboard design keeps the traffic rule and selected request', async ({
  page,
}) => {
  await page.goto('/curriculum/performance/tail-latency-and-throughput')
  const lab = page.locator('#exercise-arrival-pattern')
  const results = lab.getByRole('status')
  await lab.getByRole('button', { name: /Old · Separate/ }).press('Enter')
  await expect(results).toContainText('Request 3 · 4 ms')
  await expect(results).toContainText('200 of 200 on time')
  await lab.getByRole('button', { name: /Script waits/ }).press('Enter')
  await expect(results).toContainText('143 of 143 on time')
  await lab.getByRole('button', { name: /New · Shared/ }).press('Enter')
  await expect(results).toContainText('183 of 184 on time')
  await expect(results).toContainText('Request 3 · 2 ms')
})

test('sending policy changes refusals and late feedback can lose the route', async ({ page }) => {
  await page.goto('/curriculum/performance/backpressure-and-admission')
  const lab = page.locator('#exercise-sending-policy')
  const results = lab.getByRole('status')
  await expect(results).toContainText('6 submissions · 0 refused')
  await lab.getByRole('checkbox', { name: /arrive/ }).press('Space')
  await expect(results).toContainText('Route missed · Map ready at 9 s')
  await lab.getByRole('checkbox', { name: /Check for/ }).press('Space')
  await expect(results).toContainText('Route at 5 s · Map ready at 10 s')
  await expect(results).toContainText('1 extra check')
  await lab.getByRole('button', { name: 'Try every second' }).press('Enter')
  await expect(results).toContainText('22 submissions · 16 refused')
  await expect(results).toContainText('Route at 5 s · Map ready at 9 s')
  await lab.getByRole('button', { name: 'Wait for notices' }).press('Enter')
  await expect(results).toContainText('1 extra check')
  await lab.getByRole('checkbox', { name: /arrive/ }).press('Space')
  await expect(results).toContainText('buys no time')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})

test('the same upgrade exposes different stage limits', async ({ page }) => {
  await page.goto('/curriculum/performance/vertical-and-horizontal-scaling')
  const lab = page.locator('#exercise-fleet-backlogs')
  const results = lab.getByRole('status')
  await expect(results).toContainText('120 checks/s → 120 saves/s')
  await lab.getByRole('button', { name: 'Fleet B' }).press('Space')
  await expect(results).toContainText('60 checks/s → 240 saves/s')
  await lab.getByRole('button', { name: 'Two more app servers' }).press('Space')
  await expect(results).toContainText('120 checks/s → 120 saves/s')
  await lab.getByRole('button', { name: 'Fleet A' }).press('Space')
  await expect(results).toContainText('240 checks/s → 60 saves/s')
})

test('the dispatch explanation follows the chosen rule and the selected print', async ({
  page,
}) => {
  await page.goto('/curriculum/performance/load-balancing')
  const lab = page.locator('#exercise-save-order')
  const results = lab.getByRole('status', { name: 'All pictures' })
  await lab.getByRole('button', { name: '3 seconds' }).press('Space')
  await expect(results).toContainText('Preview 6 goes to B. A owes 3, B owes 2')
  await expect(results).toContainText('Visible at 14 s')
  await lab.getByRole('button', { name: 'Round robin' }).press('Enter')
  await expect(results).toContainText('Preview 6 goes to A')
  await expect(results).toContainText('Visible at 32 s')
  await lab
    .getByRole('group', { name: 'Round robin' })
    .getByRole('button', { name: /Preview 4,/ })
    .press('Enter')
  await lab.getByRole('button', { name: 'Fewest outstanding' }).press('Enter')
  await expect(results).toContainText('Both owe 2 replies. The tie goes to A.')
})
