import { test, expect, type Page } from '@playwright/test'

const action = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
async function enter(page: Page, suffix = '') {
  await page.goto('/lesson/05.08' + suffix)
  await action(page, 'Skip for now').click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await page.evaluate(() => document.fonts.ready)
}
async function run(page: Page, name: string) {
  await action(page, name).click()
  await action(page, 'Next step').click()
  await action(page, 'Next step').click()
}
test.use({ contextOptions: { reducedMotion: 'reduce' } })
test('theory, replay, two routes, then a constrained timing comparison', async ({ page }) => {
  await enter(page, '?view=guided')
  await expect(page).toHaveURL(/lesson\/05\.08$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Replication lag')
  await expect(page.getByText(/Full essay|Guided view|Compare reasoning/)).toHaveCount(0)
  await expect(page.locator('.route-example')).not.toBeInViewport()
  await expect(action(page, 'Read from the primary')).toHaveCount(0)
  await expect(action(page, '360 ms')).toHaveCount(0)
  await expect(action(page, 'Sleep 100 ms')).toHaveCount(0)
  await action(page, 'Send the change').click()
  await expect(page.locator('.write-journey')).toContainText('queries still see v41')
  await action(page, 'Apply the change').click()
  await expect(page.locator('.write-journey')).toContainText('see v42 on either machine')
  await action(page, 'Start again').click()
  await expect(action(page, 'Send the change')).toBeVisible()
  await run(page, 'Read from the replica')
  await expect(page.locator('.route-example')).toContainText('v41 in 12 ms')
  await run(page, 'Read from the primary')
  await expect(action(page, 'Compare 2 runs')).toBeVisible()
  await run(page, 'Wait for v42')
  await expect(page.locator('.wait-example')).toContainText('v42 in 92 ms')
  await action(page, '360 ms').click()
  await run(page, 'Sleep 100 ms')
  await expect(action(page, 'Compare 4 runs')).toBeVisible()
  await run(page, 'Wait for v42')
  await action(page, 'Compare 5 runs').click()
  await expect(page.getByRole('dialog')).toContainText('372 ms')
  await expect(page.getByRole('dialog')).toContainText('112 ms')
  await page.keyboard.press('Escape')
  await expect(page.locator('.route-example')).toContainText('v42 in 120 ms')
  await expect(page.locator('#practice textarea')).toHaveCount(0)
  await action(page, 'Reveal explanation').click()
  await expect(page.getByText('linearizable read')).toBeVisible()
  await page.locator('#end footer').scrollIntoViewIfNeeded()
  await expect(page.getByText('Lesson complete')).toBeVisible()
  await expect(page.getByText('Recap & credits')).toHaveCount(0)
  await page.getByText('05.11 · Retry amplification').click()
  await expect(page).toHaveURL(/lesson\/05\.11$/)
})
test('scrolling to the conclusion stays open and skips neither participation rule', async ({
  page,
}) => {
  await enter(page, '?view=guided#end')
  await expect(page).toHaveURL(/05\.08#end$/)
  await expect(page.locator('#end')).toBeInViewport()
  await page.getByText('Run the experiment to finish').click()
  await expect(page.locator('#decision')).toBeInViewport()
  await run(page, 'Read from the replica')
  await expect(page.getByText('Lesson complete')).toBeAttached()
})
for (const width of [375, 1348]) {
  test('section navigation distinguishes the last two sections at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 375 ? 750 : 950 })
    await enter(page)
    const nav = page.getByRole('navigation', { name: 'In this lesson' })
    for (const [name, id] of [
      ['Reading after a write', 'decision'],
      ['Session guarantees', 'trade-off'],
      ['A different reader', 'practice'],
      ['Choosing a policy', 'end'],
      ['A different reader', 'practice'],
    ] as const) {
      if (width === 375) await nav.getByRole('button').click()
      await nav.getByRole('link', { name }).click()
      await expect(nav.locator('a[aria-current]')).toHaveText(name)
      await expect(page.locator('#' + id + ' h2').first()).toBeInViewport()
    }
  })
}
test('a resumed timing run restores the unfinished step and an earlier read', async ({ page }) => {
  await enter(page)
  await run(page, 'Read from the replica')
  await action(page, 'Wait for v42').click()
  await action(page, 'Next step').click()
  await page.getByRole('banner').getByText('Learning map').click()
  await page.getByText('Resume 05.08').click()
  await expect(page).toHaveURL(/05\.08#timing$/)
  await expect(page.locator('#timing')).toBeInViewport()
  await expect(page.locator('.route-example')).toContainText('v41 in 12 ms')
  await expect(page.locator('.wait-example')).toContainText('releases the read')
  await action(page, 'Next step').click()
  await expect(action(page, 'Compare 2 runs')).toBeVisible()
})
test('a fixed lesson identity and three fields form the reviewed mailto message', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 680 })
  await enter(page)
  await action(page, 'Report a bug').click()
  const dialog = page.getByRole('dialog')
  await expect(dialog.getByRole('textbox')).toHaveCount(3)
  await expect(dialog).not.toContainText('http')
  await expect(dialog).not.toContainText('Copy draft')
  for (const [label, text] of [
    ['Steps to reproduce', 'Click & scroll'],
    ['Expected behavior', 'See v42'],
    ['Actual behavior', 'Blank page'],
  ] as const)
    await dialog.getByLabel(label).fill(text)
  const link = new URL((await dialog.getByRole('link').getAttribute('href'))!)
  expect(link.protocol).toBe('mailto:')
  expect(link.searchParams.get('body')).toContain('05.08 · Replication lag')
  expect(link.searchParams.get('body')).toContain(page.url())
  expect(link.searchParams.get('body')).toContain(
    'Click & scroll\n\nExpected behavior\nSee v42\n\nActual behavior\nBlank page',
  )
  expect(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
})

test('revisiting starts quietly while preserving earlier participation and comparisons', async ({
  page,
}) => {
  await enter(page)
  await run(page, 'Read from the replica')
  await run(page, 'Wait for v42')
  await expect(action(page, 'Compare 2 runs')).toBeVisible()
  await action(page, 'Reveal explanation').click()
  await page.locator('#end footer').scrollIntoViewIfNeeded()
  await expect(page.getByText('Lesson complete')).toBeVisible()
  await page.goto('/lesson/05.08')
  await expect(page.getByText('Lesson complete')).toBeVisible()
  await expect(action(page, '360 ms')).toHaveCount(0)
  await expect(action(page, 'Read from the primary')).toHaveCount(0)
  await expect(action(page, 'Reveal explanation')).toBeVisible()
  await run(page, 'Read from the replica')
  await expect(action(page, 'Compare 2 runs')).toBeVisible()
  await expect(action(page, '360 ms')).toHaveCount(0)
  await run(page, 'Wait for v42')
  await expect(action(page, '360 ms')).toBeVisible()
})
test('automatic playback can be paused and a manual step resumes the same read', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await enter(page)
  await action(page, 'Read from the replica').click()
  await action(page, 'Pause').click()
  await expect(action(page, 'Play')).toBeVisible()
  await action(page, 'Next step').click()
  await expect(page.locator('.route-example')).toContainText('At 0 ms, the replica reads v41.')
  await action(page, 'Play').click()
  await expect(page.locator('.route-example')).toContainText('v41 in 12 ms')
})
