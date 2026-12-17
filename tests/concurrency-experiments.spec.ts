import { AxeBuilder } from '@axe-core/playwright'
import { expect, test, type Locator } from '@playwright/test'

const intro = '/curriculum/concurrency'
test.use({ viewport: { width: 320, height: 760 }, contextOptions: { reducedMotion: 'reduce' } })

function press(lab: Locator, name: string) {
  return lab.getByRole('button', { name, exact: true }).press('Enter')
}

test('each concurrency lesson can be read on a phone without operating the experiment', async ({
  page,
}) => {
  test.setTimeout(60_000)
  await page.goto(intro)
  const links = page.locator('.intro-lessons a')
  await expect(links).toHaveCount(5)
  const lessons = await links.evaluateAll((nodes) =>
    nodes.map((link) => ({
      path: link.getAttribute('href')!,
      title: link.querySelector('strong')!.textContent!,
    })),
  )
  for (const { path, title } of lessons) {
    await page.locator('a[rel=next]').click()
    await expect(page).toHaveURL(path)
    const body = page.locator('.mdx-body')
    await expect(body.getByRole('heading', { level: 1 })).toHaveText(title)
    const scene = body.locator('.journey-illustration, .journey-exercise').first()
    await expect(scene).toHaveClass('journey-illustration')
    await expect(scene.getByRole('button', { name: 'Start over' })).toBeDisabled()
    await expect(scene.getByRole('button', { name: 'Next step' })).toBeEnabled()
    await expect(body.locator('.journey-exercise').getByRole('button').first()).toBeVisible()
    await expect(body).not.toContainText('available yet')
    await expect(body.getByRole('alert')).toHaveCount(0)
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBe(320)
    const { violations } = await new AxeBuilder({ page })
      .include('.mdx-body')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()
    expect
      .soft(
        violations.map(({ id, nodes }) => [id, nodes.map((node) => node.target)]),
        path,
      )
      .toEqual([])
  }
})

test('the browser needs a free turn strictly before 80 ms to beat the font', async ({ page }) => {
  await page.goto(intro + '/execution-models')
  const scene = page.locator('#illustration-font-request')
  await press(scene, 'Next step')
  await press(scene, 'Next step')
  const replies = scene.getByText('Build 37 started', { exact: true })
  await expect(replies).toHaveCount(1)
  await press(scene, 'Next step')
  await press(scene, 'Next step')
  await expect(replies).toHaveCount(2)
  await press(scene, 'Start over')
  await expect(replies).toHaveCount(0)
  const lab = page.locator('#exercise-loop-budget')
  const reply = lab.getByRole('status')
  const job = lab.getByRole('slider', { name: 'Other job duration' })
  await expect(reply).toContainText('A tie misses')
  await job.press('ArrowLeft')
  await expect(reply).toContainText('79 to 119 ms')
  await press(lab, '90 ms')
  await expect(reply).toContainText('10 ms late')
  await expect(reply).toContainText('build has to wait')
  await job.press('Home')
  await expect(reply).toContainText('12 to 52 ms')
  await press(lab, '80 ms')
  await press(lab, 'On a worker')
  await expect(reply).toContainText('worker finishes at 100 ms')
  await expect(reply).toContainText('20 to 60 ms')
  await expect(reply).toContainText('60 ms earlier')
  await press(lab, '12 ms')
  await expect(reply).toContainText('8 ms later')
  await job.press('Home')
  await expect(reply).toContainText('no job to send')
  await press(lab, '12 ms')
  await press(lab, 'On the loop')
  await expect(reply).toContainText('12 to 52 ms')
  const table = page.locator('.mdx-body table')
  await page.evaluate(() => document.fonts.ready)
  expect(await table.evaluate((el) => el.scrollWidth <= el.parentElement!.clientWidth)).toBe(true)
})

test('one shared byte still needs a shared lock, while the photo can proceed', async ({ page }) => {
  await page.goto(intro + '/atomic-check-and-claim')
  const lab = page.locator('#exercise-lock-granularity')
  const result = lab.getByRole('status')
  await expect(result).toContainText('500 shared bytes')
  await press(lab, 'Whole server')
  await expect(result).toContainText('delays the photo')
  await press(lab, 'File + start')
  await press(lab, 'Start at 1000')
  await expect(result).toContainText('No overlap')
  await expect(lab.getByText('No overlap', { exact: true })).toBeVisible()
  await lab.getByRole('slider').press('ArrowLeft')
  await expect(lab.getByText('1 shared byte', { exact: true })).toBeVisible()
  await expect(result).toContainText('1 shared byte.')
  await expect(result).toContainText('both get permission')
  await press(lab, 'Per file')
  await expect(result).toContainText('Only the first')
  await expect(result).toContainText('photo can finish')
  await press(lab, 'Start at 1000')
  await expect(result).toContainText('still waits')
})

test('only the source-first run closes the cycle when East resumes', async ({ page }) => {
  await page.goto(intro + '/contention-and-deadlock')
  const lab = page.locator('#exercise-arcade-locks')
  const result = lab.getByRole('status')
  await expect(result).toContainText('hasn’t asked for 27')
  await press(lab, 'Resume East')
  await expect(result).toContainText('Deadlock')
  await press(lab, 'Whole arcade')
  await expect(result).toContainText('42 and 63 has to wait')
  await press(lab, 'Resume East')
  await expect(result).toContainText('East finished')
  await press(lab, 'Lower first')
  await expect(result).toContainText('leaving 27 free')
  await press(lab, 'Resume East')
  await expect(result).toContainText('locked 14 before 27')
  await press(lab, 'Finish West')
  await expect(result).toContainText('debited 27')
  await expect(result).toContainText('back at ten')
})

test('an entry copy preserves the first parcel’s destination after scanner reuse', async ({
  page,
}) => {
  await page.goto(intro + '/borrowed-memory')
  const lab = page.locator('#exercise-copy-boundary')
  const result = lab.getByRole('status')
  await expect(result).toContainText('both go to OSLO')
  await press(lab, 'Copy on entry')
  await expect(result).toContainText('381 goes to LIMA. 382 goes to OSLO.')
  await press(lab, 'Copy on exit')
  await expect(result).toContainText('both go to OSLO')
})

test('requesting cancellation cannot protect a rental that is returned early', async ({ page }) => {
  await page.goto(intro + '/cancellation-and-cleanup')
  const lab = page.locator('#exercise-rental-lifetime')
  const result = lab.getByRole('status')
  await expect(result).toContainText('Piano on the left')
  const cancel = lab.getByRole('checkbox')
  await cancel.press('Space')
  await expect(result).toContainText('request loses the race')
  await expect(result).toContainText('Piano on the left')
  await press(lab, 'Hold until the read finishes')
  await expect(result).toContainText('Drums on both channels')
  await expect(cancel).toBeChecked()
  await cancel.press('Space')
  await expect(result).toContainText('Drums on both channels')
})
