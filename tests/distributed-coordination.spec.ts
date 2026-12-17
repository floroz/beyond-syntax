import { expect, test } from '@playwright/test'

const root = '/curriculum/distributed/'
const election = 'consensus-and-leader-election'
const fencing = 'fencing-stale-writers'
const shards = 'cross-shard-transactions'
test.use({ viewport: { width: 320, height: 780 }, contextOptions: { reducedMotion: 'reduce' } })

test('a saved request survives on B while its calendar lags and its last term decides the vote', async ({
  page,
}) => {
  await page.goto(root + election)
  const scene = page.locator('#illustration-sunday-airtime')
  const next = scene.getByRole('button', { name: 'Next step' })
  await next.press('Enter')
  await expect(scene.getByRole('img').getByText('41', { exact: true })).toHaveCount(2)
  await next.press('Enter')
  await expect(scene.getByRole('status')).toContainText('commits through 41')
  await next.press('Enter')
  await expect(scene.getByRole('status')).toContainText('B’s calendar stays free')
  await scene.getByRole('button', { name: 'Start over' }).press('Enter')
  await expect(scene.getByRole('img').getByText('41', { exact: true })).toHaveCount(1)
  const lab = page.locator('#exercise-last-log-entry')
  await expect(lab).toContainText('A can’t reach B or C')
  const result = lab.getByRole('status')
  const choose = (name: string) => lab.getByRole('button', { name, exact: true }).press('Enter')
  for (const [trial, longestWins] of [
    ['C runs', false],
    ['Longer C runs', true],
    ['B runs against longer C', false],
  ] as const) {
    await choose(trial)
    const bRuns = trial.startsWith('B')
    await choose('Applied index')
    await expect(result).toContainText('votes yes. Both calendars stop at 40.')
    await expect(result).toContainText(
      bRuns ? 'B wins with the concert' : 'C wins without the concert',
    )
    await choose('Log length')
    await expect(result).toContainText(longestWins ? 'C wins without the concert' : 'refuses')
    await choose('Raft log order')
    await expect(result).toContainText(
      bRuns ? 'C votes yes. Last term 7 beats 6' : 'B refuses. Last term 6 loses to 7',
    )
    await expect(result).toContainText(
      bRuns ? 'B wins with the concert' : 'must wait for another election',
    )
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})

test('the first stair choice persists and the installed grant controls a reordered handover', async ({
  page,
}) => {
  await page.goto(root + fencing)
  const scene = page.locator('#illustration-bath-departures')
  const next = scene.getByRole('button', { name: 'Next step' })
  await next.press('Enter')
  const picture = scene.getByRole('img')
  await expect(picture).toContainText('Highest 16')
  await next.press('Enter')
  await expect(picture.getByText('Highest 18')).toHaveCount(2)
  await expect(picture).toContainText('Took stairs 2')
  await expect(picture).toContainText('Took stairs 4')
  const lab = page.locator('#exercise-installed-grant')
  const result = lab.getByRole('status')
  const act = async (...steps: string[]) => {
    for (const name of steps) await lab.getByRole('button', { name, exact: true }).press('Enter')
  }
  await expect(result).toContainText('Handover broken')
  await act('Install 18', 'Deliver 18')
  await expect(result).toContainText('Plat. 4')
  await expect(result).toContainText('Handover broken')
  await act('Start again', 'Install 18', 'Announce', 'Deliver 16')
  await expect(result).toContainText('Blank')
  await expect(result).toContainText('16 ≠ 18. No rows changed.')
  await act('Deliver 18')
  await expect(result).toContainText('Plat. 4')
  await act('Undo')
  await expect(result).toContainText('Blank')
  await act('Start again', 'Deliver 18', 'Deliver 16', 'Install 18', 'Announce')
  await expect(result).toContainText('18 ≠ 16. No rows changed.')
  await expect(result).toContainText('Platform 2 stays')
  await expect(result).not.toContainText('Handover broken')
  await act('Start again', 'Announce', 'Install 18')
  await expect(result).toContainText('Between announcement and installation')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})

test('a shared commit protects the pair and a serializable check protects the actor', async ({
  page,
}) => {
  await page.goto(root + shards)
  const split = page.locator('#illustration-split-booking')
  await expect(split.getByRole('img')).toHaveAccessibleName(/both free/)
  const advance = split.getByRole('button', { name: 'Next step' })
  await advance.press('Enter')
  await expect(split.getByRole('img')).toHaveAccessibleName(/saves the actor/)
  await advance.press('Enter')
  await expect(split.getByRole('img')).toHaveAccessibleName(
    /Cedar’s shard is booked.*Dock’s shard is still free/,
  )
  const lab = page.locator('#exercise-friday-shoot')
  await expect(lab).toContainText('Actor 7’s diary · Cedar shard')
  const result = lab.getByRole('status')
  await split.getByRole('button', { name: 'Start over' }).press('Enter')
  await expect(split.getByRole('img')).toHaveAccessibleName(/both free/)
  const choose = (name: string) => lab.getByRole('button', { name, exact: true }).press('Enter')
  for (const plan of ['Separate commits', 'Check before transaction', 'Check inside transaction']) {
    await choose(plan)
    await choose('Crews race')
    const protectedCheck = plan === 'Check inside transaction'
    await expect(result).toContainText(
      protectedCheck ? 'Dock saves neither claim' : 'double booked from 17:20 to 17:30',
    )
    await expect(result.getByText('Booked', { exact: true })).toHaveCount(protectedCheck ? 0 : 2)
    await expect(lab.locator('.friday-conflict')).toHaveCount(protectedCheck ? 0 : 1)
    await choose('Link fails')
    await expect(result).toContainText(
      plan === 'Separate commits' ? 'actor without a stage' : 'releases the actor',
    )
    await expect(result.getByText('Booked', { exact: true })).toHaveCount(
      plan === 'Separate commits' ? 1 : 0,
    )
    await expect(result.getByText('Free', { exact: true })).toBeVisible()
    await expect(lab.locator('.friday-conflict')).toHaveCount(0)
  }
  const scene = page.locator('#illustration-silent-coordinator')
  const next = scene.getByRole('button', { name: 'Next step' })
  await next.press('Enter')
  await next.press('Enter')
  await expect(scene.getByRole('status')).toContainText('still on hold in both runs')
  await next.press('Enter')
  await expect(scene.getByRole('status')).toContainText('releases it on the right')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})
