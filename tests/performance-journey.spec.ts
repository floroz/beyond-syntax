import { expect, test, type Locator, type Page } from '@playwright/test'

const pilot = '/preview/performance/'
const exercise = (page: Page, id: string) => page.locator('#exercise-' + id)

async function click(scope: Locator, ...buttons: (string | RegExp)[]) {
  for (const name of buttons) {
    await scope.getByRole('button', { name, exact: typeof name === 'string' }).click()
  }
}

test('the map opens a continuous six-lesson path even when every exercise is skipped', async ({
  page,
}) => {
  await page.goto('/map#performance')
  const group = page.getByRole('region', { name: 'Performance and Scalability' })
  await group.getByRole('link', { name: /Tail latency and throughput/ }).click()
  const nav = page.getByRole('navigation', { name: 'Lesson navigation' })
  for (const title of [
    'Worker and connection pools',
    'Backpressure and admission',
    'Vertical and horizontal scaling',
    'Load balancing',
    'Capacity planning',
  ]) {
    await nav.getByRole('link', { name: title }).click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)
  }
  await nav.getByRole('link', { name: 'Load balancing' }).click()
  await page
    .getByRole('navigation', { name: 'Breadcrumb' })
    .getByRole('link', { name: /Performance/ })
    .click()
  await expect(group).toBeInViewport()
  await page.getByRole('link', { name: /Resume Load balancing/ }).click()
  await expect(page).toHaveURL(pilot + 'load-balancing')
})

test('the tournament misses the target until the graphic gives players enough time', async ({
  page,
}) => {
  await page.goto(pilot + 'tail-latency-and-throughput?version=original')
  const race = exercise(page, 'tournament-latency')
  await click(
    race,
    /^New · 2 ms per rank/,
    'Run both clocks',
    'First reply',
    'Next send',
    'Player 3’s reply',
  )
  await expect(race.getByRole('status')).toContainText('86 ms, 26 ms late')
  await click(race, 'Sort both runs')
  await expect(race.getByRole('status')).toContainText('nine timely ranks short')
  await click(race, 'Replay clocks', /^Old · 4 ms per rank/)
  await race.getByLabel('Revisit event').selectOption({ label: 'Sort both runs' })
  await expect(race.getByRole('status')).toContainText('clears the 198-rank target')

  const passes = exercise(page, 'graphic-passes')
  await click(passes, '50 ms', 'Run to second pass', 'Follow player 6')
  await expect(passes.getByRole('status')).toContainText('Six players miss')
  await click(passes, '500 ms', 'Run to second pass', 'Follow player 101')
  await expect(passes.getByRole('status')).toContainText('All 200 make their deadlines')
})

test('an extra worker needs a free connection and a retry holds one longer', async ({ page }) => {
  await page.goto(pilot + 'worker-and-connection-pools?version=original')
  const chart = exercise(page, 'chart-wait')
  await click(chart, 'Pickup', 'First releases', 'Last save')
  await expect(chart.getByRole('status')).toContainText('saves at 8 s')
  await chart.getByRole('checkbox', { name: 'Finish the summary before refresh' }).check()
  await click(chart, 'Pickup', 'First releases', 'Last save')
  await expect(chart.getByRole('status')).toContainText('All three charts save at 4 s')

  const query = exercise(page, 'query-retry')
  await click(query, 'Queue a new T2', 'First releases', 'Panel result')
  await expect(query.getByRole('status')).toContainText('T2 appears at 8 s')
  await click(query, 'Reset', 'First releases', 'Panel result')
  await expect(query.getByRole('status')).toContainText('T1 appears at 4 s')
})

test('dispatching pins first works only if the planner knows both slots are free', async ({
  page,
}) => {
  await page.goto(pilot + 'backpressure-and-admission?version=original')
  const planner = exercise(page, 'job-admission')
  await click(
    planner,
    /^Pin A /,
    /^Pin B /,
    'Send Pin A + Pin B',
    'Finish at 5 s',
    'Send Batch 3 + Batch 4',
    'Finish at 9 s',
  )
  await expect(planner.getByRole('status')).toContainText('Both pins returned at 5 s')
  await click(
    planner,
    'Reset to 4 s',
    /^Batch 3 /,
    /^Batch 4 /,
    'Send Batch 3 + Batch 4',
    'Finish at 8 s',
  )
  await expect(planner.getByRole('status')).toContainText('past the last start for either pin')

  const notices = exercise(page, 'vacancy-notices')
  await click(notices, 'Wait for notices')
  await notices.getByLabel('Notice delay').selectOption({ label: '1 second' })
  await click(notices, 'Jump to 4 s', 'Run to 10 s')
  await expect(notices).toContainText('Only periodic attempts delivered the route')
  await notices.getByLabel('Check once').selectOption({ label: 'At 4 s' })
  await click(notices, 'Jump to 4 s', 'Run to 10 s')
  await expect(notices).toContainText('Both rules delivered the route at 5 s')
  await expect(notices).toContainText('6 submissions + 1 check versus 22 calls')
})

test('scaling the bottleneck still leaves connection and burst limits', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(pilot + 'vertical-and-horizontal-scaling?version=original')
  const fleet = exercise(page, 'fleet-bottleneck')
  await click(fleet.getByRole('group', { name: 'Predicted queue in fleet A' }), 'Before writer')
  await click(fleet.getByRole('group', { name: 'Predicted queue in fleet B' }), 'Before checks')
  await click(
    fleet,
    'Send 100 per fleet',
    'Check signatures',
    'Save on writer',
    'Copy to standby',
    'Reply to vans',
  )
  await expect(fleet).toContainText('Both fleets send 60 replies')
  const quote = fleet.getByRole('group', { name: 'Quote for fleet A' })
  await click(quote, 'Four machines')
  await expect(fleet).toContainText('Maximum 60/s')
  await click(quote, 'Bigger writer')
  await expect(fleet).toContainText('Maximum 120/s')

  const budget = exercise(page, 'connection-budget')
  const cap = budget.getByRole('slider')
  await cap.press('ArrowLeft')
  await cap.press('ArrowLeft')
  await expect(budget).toContainText('4 × 6 = 24')
  await click(budget, 'Add fifth machine', '300 ms', 'Test 100 readings/s')
  await expect(budget).toContainText('5 × 6 = 30')
  await expect(budget).toContainText('Perfect sharing · 80/s maximum')

  const bursts = exercise(page, 'van-bursts')
  await click(bursts, 'Run all 1,000')
  await expect(bursts).toContainText('250 of 1,000 on time')
  await click(bursts, '1 every 10 ms', 'Run all 1,000')
  await expect(bursts).toContainText('1,000 of 1,000 on time')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
})

test('rerouting improves thumbnail deadlines until storage slows down', async ({ page }) => {
  await page.goto(pilot + 'load-balancing?version=original')
  const thumbnail = exercise(page, 'thumbnail-route')
  await click(thumbnail, 'Send to A', 'Resize starts', 'Save starts', 'Displayed')
  await expect(thumbnail.getByRole('status').filter({ hasText: 'Preview 4 → A' })).toContainText(
    'Displayed 19 s',
  )
  await click(
    thumbnail,
    'Back to click 4',
    'Send to B',
    'Resize starts',
    'Save starts',
    'Displayed',
  )
  await expect(thumbnail.getByRole('status').filter({ hasText: 'Preview 4 → B' })).toContainText(
    'Displayed 6 s',
  )

  const gallery = exercise(page, 'gallery-deadlines')
  await click(gallery, 'Go to click 4', 'B', 'Reveal dispatch')
  await expect(gallery.getByRole('status')).toContainText('Preview 4 switches from A to B')
  await click(gallery, 'Last save')
  await expect(gallery.getByRole('status')).toContainText('Counting delivers 11 of 12')
  await click(gallery, '3 s', 'Go to click 4', 'B', 'Reveal dispatch')
  await expect(gallery.getByRole('status')).toContainText('Both send 4 to A')
  await click(gallery, 'Last save')
  await expect(gallery.getByRole('status')).toContainText('the sheet slips from 20 to 23 s')
})

test('moving maintenance buys one evening while compounding savings change the forecast', async ({
  page,
}) => {
  await page.goto(pilot + 'capacity-planning?version=original')
  const expansion = exercise(page, 'expansion-start')
  await click(expansion, 'Today', '12,000 ops/s', 'Last evening →')
  await expect(expansion.getByRole('status')).toContainText('on the old system · month 4')
  await expect(expansion.getByRole('status')).toContainText(
    'The 12,000 test leaves out maintenance',
  )
  await click(expansion, 'First limit →', 'Latest start →')
  await expect(expansion.getByRole('status')).toContainText('latest start was about 13 days ago')

  const maintenance = exercise(page, 'maintenance-window')
  await click(maintenance, 'Check both evenings')
  await expect(maintenance.getByRole('status')).toContainText('Both event peaks exceed 9,600')
  await click(maintenance, 'Move one night', 'Check both evenings', 'Zoom out to six months')
  await expect(maintenance.getByRole('status')).toContainText('both next-day peaks fit 9,600')
  await expect(maintenance.getByRole('status')).toContainText('The expansion dates stay put')

  const savings = exercise(page, 'growth-savings')
  for (const [choice, demand] of [
    ['Trim scan', '9,770.52'],
    ['Remove lookup', '9,598.47'],
  ] as const) {
    await click(savings, choice)
    for (let month = 1; month <= 4; month++) await click(savings, 'Next month →')
    await expect(savings.getByRole('status')).toContainText(demand + ' ops/s')
  }
})
