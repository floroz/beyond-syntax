import { expect, test, type Page } from '@playwright/test'

test.use({ viewport: { width: 320, height: 760 }, contextOptions: { reducedMotion: 'reduce' } })

async function openLesson(page: Page, slug: string, lastFrame: string) {
  await page.goto('/preview/reliability/' + slug)
  const sequence = page.locator('.arch-sequence')
  const next = sequence.getByRole('button', { name: 'Next step' })
  await next.waitFor()
  const scene = sequence.locator('.arch-scene')
  await expect(scene).toHaveAttribute('data-mode', 'step')
  const bounds = await scene.boundingBox()
  while (await next.isEnabled()) {
    await next.press('Enter')
    expect((await scene.boundingBox())!.height).toBeCloseTo(bounds!.height, 0)
  }
  await expect(sequence.getByRole('status')).toContainText(lastFrame)
  await sequence.getByRole('button', { name: 'Start over' }).press('Space')
  await expect(next).toBeFocused()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  return page.locator('.journey-exercise')
}

test('the first alarm freezes expansion and the next full minute still sends messages', async ({
  page,
}) => {
  const lab = await openLesson(page, 'staged-deployment', 'writes the welcome in English')
  const result = lab.getByRole('status')
  const slider = lab.getByRole('slider')
  await expect(result).toContainText('Wrong language in minutes 4 and 5')
  await expect(lab.locator('.warning-row [data-kind=fault]')).toHaveCount(2)
  await slider.press('Home')
  await expect(result).toContainText('Wrong language in minute 1.')
  await lab.getByRole('button', { name: 'New sender always fails' }).press('Space')
  await expect(result).toContainText('20 affected')
  await slider.press('ArrowRight')
  await expect(result).toContainText('2 affected')
  await expect(lab.locator('.warning-row [data-kind=fault]')).toHaveCount(2)
  await slider.press('End')
  await lab.getByRole('button', { name: 'Wrong language' }).press('Enter')
  await expect(result).toContainText('Wrong language in minute 8.')
  await expect(result).toContainText('minute 10')
})

test('only the earlier snapshot fits and its last feasible pause has no margin', async ({
  page,
}) => {
  const lab = await openLesson(page, 'live-migration', 'Now B plays first')
  const result = lab.getByRole('status')
  const slider = lab.getByRole('slider')
  await expect(result).toContainText('17 seconds with the original start, 13 with the earlier one')
  await slider.press('End')
  await expect(result).toContainText('29 seconds with the original start, 25 with the earlier one')
  await lab.getByRole('button', { name: 'Find the last pause that fits' }).press('Enter')
  await expect(slider).toHaveAttribute('aria-valuetext', '08:04:10')
  await expect(slider).toHaveAccessibleName('Pause edits at 08:04:10')
  await expect(slider).toHaveValue('10')
  await expect(lab).toContainText('300 waiting')
  await expect(result).toContainText('uses all 15 seconds')
  await slider.press('ArrowRight')
  await expect(result).toContainText('Both queues now exceed')
})

test('a later cutover can still pass after its fallback deadline', async ({ page }) => {
  const lab = await openLesson(page, 'cutover', 'sends V8 to the issuer')
  const slider = lab.getByRole('slider')
  const result = lab.getByRole('status')
  await expect(lab).toContainText('07:52:50 · 70 s spare')
  await expect(lab).toContainText('07:54:05 · 5 s late')
  await expect(lab).toContainText('07:53:20 · 40 s spare')
  await lab.getByRole('button', { name: '35-second test' }).press('Enter')
  await expect(slider).toHaveAccessibleName('Test or abandon at 07:51:50')
  await expect(result).toContainText('Start by 07:51:55')
  await expect(lab).toContainText('07:53:55 · 5 s spare')
  for (let i = 0; i < 5; i++) await slider.press('ArrowRight')
  await expect(result).toContainText('exactly at 07:54')
  await slider.press('ArrowRight')
  await expect(lab).toContainText('07:54:01 · 1 s late')
})

test('a reservation protects against two successful coat refunds until C9 is settled', async ({
  page,
}) => {
  const lab = await openLesson(page, 'rollback', 'gets another €100')
  const cases = lab.locator('.till-case')
  await expect(cases.first()).toContainText('€170 paid')
  await expect(cases.last()).toContainText('€100 paid')
  await lab.getByRole('button', { name: 'Original checkout' }).press('Enter')
  await expect(cases.first()).toContainText('€200 paid')
  await expect(cases.last()).toContainText('€130 paid')
  await expect(lab.getByRole('status')).toContainText('even if C9 fails')
  await lab.getByRole('button', { name: 'Reserve €70 for C9' }).press('Space')
  await expect(lab).toContainText('€0 free')
  await expect(cases.first()).toContainText('€100 paid')
  await expect(cases.last()).toContainText('€70 still due')
  await lab.getByRole('button', { name: 'Count only paid refunds' }).press('Enter')
  await expect(cases.first()).toContainText('€70 too much')
})
