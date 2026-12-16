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
  await page.getByText('Lesson 11 · Retry amplification').click()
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
const outlineItems = [
  ['1', 'How replication works', 'situation'],
  ['1.1', 'Following a write', 'replay'],
  ['1.2', 'Measuring lag', 'lag'],
  ['2', 'Reading after a write', 'decision'],
  ['3', 'Session guarantees', 'trade-off'],
  ['3.1', 'Commit markers', 'markers'],
  ['3.2', 'Testing a fixed pause', 'pause'],
  ['3.3', 'Limiting the wait', 'deadline'],
  ['4', 'A different reader', 'practice'],
  ['5', 'Choosing a read policy', 'end'],
] as const

for (const width of [320, 375, 1348]) {
  test(
    'numbered outline matches the article and tracks each destination at ' + width,
    async ({ page }) => {
      await page.setViewportSize({ width, height: width === 320 ? 640 : width === 375 ? 750 : 950 })
      await enter(page)
      const nav = page.getByRole('navigation', { name: 'In this lesson' })
      const mobile = width < 1071
      const menu = nav.getByRole('button')
      if (mobile) {
        await expect(page.locator('.article-duration time')).toHaveText('7 min')
        await menu.click()
      }
      await expect(nav.locator('time')).toHaveCount(1)
      await expect(nav.locator('.outline-title time')).toHaveText('7 min')
      await expect(nav.locator('ol ol a')).toHaveCount(5)
      await expect(nav.getByRole('link')).toHaveCount(outlineItems.length)
      await expect(page.locator('.essay-column :is(h2,h3)')).toHaveText(
        outlineItems.map(([number, name]) => number + ' ' + name),
      )
      for (const [number, name, id] of [...outlineItems, outlineItems[8]]) {
        if (mobile && (await menu.getAttribute('aria-expanded')) === 'false') await menu.click()
        const link = nav.getByRole('link', {
          name: number + ' ' + name,
          exact: true,
        })
        await link.click()
        await expect(nav.locator('a[aria-current]')).toHaveAttribute('href', '#' + id)
        await expect(page.locator('#' + id)).toBeFocused()
        if (mobile) await expect(menu).toHaveAttribute('aria-expanded', 'false')
        const heading = page.getByRole('heading', { name: number + ' ' + name, exact: true })
        await expect(heading).toBeInViewport()
        expect(
          await heading.evaluate((el) => el.getBoundingClientRect().top),
        ).toBeGreaterThanOrEqual(mobile ? 46 : 0)
      }
    },
  )
}
test('collapsing the desktop outline gives space to the article and keeps the current heading in view', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await enter(page)
  const nav = page.getByRole('navigation', { name: 'In this lesson' })
  const column = page.locator('.essay-column')
  const heading = page.locator('#pause')
  await nav.getByRole('link', { name: '3.2 Testing a fixed pause' }).click()
  // Wait for the SPA to focus the destination before measuring its position.
  await expect(heading).toBeFocused()
  const top = () => heading.evaluate((el) => el.getBoundingClientRect().top)
  const before = await top()
  const lesson = page.locator('.replication-essay')
  const bounds = await lesson.boundingBox()
  const width = await column.evaluate((el) => el.clientWidth)
  const hide = action(page, 'Hide lesson navigation')
  const show = action(page, 'Show lesson navigation')
  await hide.focus()
  await page.keyboard.press('Enter')
  await expect(show).toBeFocused()
  await expect(show).toHaveText('Show lesson navigation')
  await expect(show).toBeInViewport()
  await expect(show).toHaveAttribute('aria-expanded', 'false')
  expect(await column.boundingBox()).toMatchObject({ x: bounds!.x, width: bounds!.width })
  expect((await heading.boundingBox())!.y).toBeGreaterThan((await show.boundingBox())!.height)
  await expect(nav.getByRole('link')).toHaveCount(0)
  await expect(column.locator('time')).toBeVisible()
  expect(await column.evaluate((el) => el.clientWidth)).toBeGreaterThan(width)
  expect(Math.abs((await top()) - before)).toBeLessThan(2)
  await page.keyboard.press('Space')
  await expect(hide).toBeFocused()
  await expect(nav.locator('a[aria-current]')).toHaveAttribute('href', '#pause')
  expect(Math.abs((await top()) - before)).toBeLessThan(2)
  await hide.click()
  await page.reload()
  await expect(show).toBeVisible()
  await page.setViewportSize({ width: 375, height: 720 })
  await nav.getByRole('button').click()
  await expect(nav.getByRole('link')).toHaveCount(outlineItems.length)
  await page.keyboard.press('Escape')
  await expect(nav.getByRole('button')).toHaveAttribute('aria-expanded', 'false')
  await page.setViewportSize({ width: 1280, height: 800 })
  await show.click()
  await page.reload()
  await expect(hide).toBeVisible()
})

test('scrolling updates the subsection and the map resumes there after reload', async ({
  page,
}) => {
  await enter(page, '#markers')
  const current = page.locator('.essay-outline a[aria-current]')
  await expect(current).toHaveAttribute('href', '#markers')
  await page.locator('#pause').evaluate((el) => el.scrollIntoView())
  await expect(current).toHaveAttribute('href', '#pause')
  await page.goto('/map')
  await page.getByText('Resume lesson 8').click()
  await expect(page).toHaveURL(/05\.08#pause$/)
  await expect(current).toHaveAttribute('href', '#pause')
  await expect(page.locator('#pause')).toBeInViewport()
})
test('a resumed timing run restores the unfinished step and an earlier read', async ({ page }) => {
  await enter(page)
  await run(page, 'Read from the replica')
  await action(page, 'Wait for v42').click()
  await action(page, 'Next step').click()
  await page.getByRole('banner').getByText('Learning map').click()
  await page.getByText('Resume lesson 8').click()
  await expect(page).toHaveURL(/05\.08#timing$/)
  await expect(page.locator('#timing')).toBeInViewport()
  await expect(page.locator('.route-example')).toContainText('v41 in 12 ms')
  await expect(page.locator('.wait-example')).toContainText('releases the read')
  await action(page, 'Next step').click()
  await expect(action(page, 'Compare 2 runs')).toBeVisible()
})
test('Copy lesson link shares the entire essay even from a subsection', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 680 })
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', { value: undefined }),
  )
  await enter(page, '#markers')
  const copy = action(page, 'Copy lesson link')
  await expect(copy).toBeVisible()
  await copy.click()
  await expect(page.getByLabel('Lesson link')).toHaveValue(page.url().split('#')[0]!)
  await expect(action(page, 'Report a bug')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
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
