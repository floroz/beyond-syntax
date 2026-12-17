import { expect, test } from '@playwright/test'

const base = '/curriculum/distributed/'
const lessons = [
  'partial-failure-and-timeouts',
  'retries-and-idempotency',
  'webhook-acknowledgments',
]

test.use({ contextOptions: { reducedMotion: 'reduce' }, viewport: { width: 320, height: 740 } })

test('the 11:45 check stays empty across both histories and both till actions', async ({
  page,
}) => {
  await page.goto(base + lessons[0])
  const figure = page.locator('#illustration-market-till')
  const next = figure.getByRole('button', { name: 'Next step' })
  await next.press('Enter')
  await next.press('Enter')
  await expect(figure.locator('.market-till')).toContainText('Timed out')
  await expect(figure.locator('.market-charge')).toHaveText('91')
  await next.press('Enter')
  await expect(figure.locator('.market-charge')).toHaveText(['91', '92'])
  await next.press('Enter')
  await expect(figure.locator('.market-paper b')).toHaveText('€18')
  await next.press('Enter')
  await expect(figure.locator('.market-paper b')).toHaveText('€36')
  await expect(figure.locator('.market-till')).toContainText('€0')
  await figure.getByRole('button', { name: 'Start over' }).press('Enter')
  await expect(next).toBeFocused()
  await expect(figure.locator('.market-paper b')).toHaveText('€0')
  const lab = page.locator('#exercise-tap-again')
  for (const [action, total] of [
    ['Try again', 36],
    ['Never arrives', 18],
    ['Check this attempt', 0],
    ['Finishes late', 18],
  ] as const) {
    await lab.getByRole('button', { name: action }).press('Enter')
    await expect(lab.getByRole('status')).toContainText('Total paid €' + total)
    await expect(lab.locator('.tap-screen')).toContainText('Timed out · €0 completed')
  }
})

test('receipts follow the first use of each key, even when both charges belong to the shelter', async ({
  page,
}) => {
  await page.goto(base + lessons[1])
  const figure = page.locator('#illustration-donation-receipts')
  for (const [total, receipts] of [
    [12, 0],
    [12, 0],
    [12, 1],
    [24, 1],
    [24, 2],
  ] as const) {
    await figure.getByRole('button', { name: 'Next step' }).press('Enter')
    await expect(figure.locator('.gift-side').last()).toContainText('Charged £' + total)
    await expect(figure.locator('.gift-pocket b')).toHaveCount(receipts)
  }
  const lab = page.locator('#exercise-receipt-matching')
  const result = lab.getByRole('status')
  const select = (name: string) => lab.getByRole('button', { name, exact: true }).press('Enter')
  for (const [plan, keys, total, receipts] of [
    ['Card + amount', 'AAA', 12, 'C1 C1'],
    ['Per gift', 'AAB', 24, 'C1 C2'],
    ['Per attempt', 'ABC', 36, 'C2 C3'],
    ['Card + amount, fresh on retry', 'ABA', 24, 'C2 C1'],
  ] as const) {
    await select(plan)
    await expect(lab.locator('.gift-request span')).toHaveText([
      'A · reply lost',
      keys[1]!,
      keys[2]!,
    ])
    await expect(result).toContainText('Donor pays £' + total)
    await expect(result).toContainText('Retry gets ' + receipts.replace(' ', ' · Pantry gets '))
    await expect(lab.locator('.gift-bill').filter({ hasText: 'Shelter' })).toHaveCount(
      keys[1] === 'A' ? 1 : 2,
    )
  }
  await expect(result).toContainText('no separate charge')
  await expect(result).toContainText('receipt alone can’t tell you who created C1')
  await expect(lab).toContainText('Started by')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  // An SVG's intrinsic aspect ratio must not pull the connections away from the receipts.
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 800 })
    await select(width === 320 ? 'Per gift' : 'Card + amount, fresh on retry')
    await lab.locator('svg').evaluate(async (svg) => {
      await Promise.all(svg.getAnimations({ subtree: true }).map((animation) => animation.finished))
    })
    for (const path of await lab.locator('svg path').all()) {
      // Non-scaling strokes can leave a gap if the settled line still has a dash pattern.
      await expect(path).toHaveCSS('stroke-dasharray', 'none')
      await expect(path).toHaveCSS('clip-path', 'none')
    }
    const wire = await lab.locator('svg').boundingBox()
    const first = await lab.locator('.gift-request').first().boundingBox()
    expect(Math.abs(wire!.y + wire!.height / 6 - first!.y - first!.height / 2)).toBeLessThan(1)
  }
})

test('a 200 is safe only when the replacement can recover the promised revision', async ({
  page,
}) => {
  await page.goto(base + lessons[2])
  const figure = page.locator('#illustration-commit-before-reply')
  const next = figure.getByRole('button', { name: 'Next step' })
  await next.press('Enter')
  await expect(figure.locator('.build-store')).toContainText('No receipt or job')
  await next.press('Enter')
  await expect(figure.locator('.build-store')).toContainText('Job 17 · p8')
  await expect(figure.locator('.build-wait')).toContainText('Waiting')
  await next.press('Enter')
  await expect(figure.locator('.build-wait')).toContainText('200 received')
  await next.press('Enter')
  await expect(figure.locator('.build-worker')).toContainText('Offline')
  await expect(figure.locator('.build-store')).toContainText('Test B')
  await next.press('Enter')
  await expect(figure.locator('.build-branch [data-current=true]')).toHaveText('A')
  await expect(figure.locator('.build-worker')).toContainText('Building B')
  const lab = page.locator('#exercise-restart-build')
  const result = lab.getByRole('status')
  for (const [action, saved, checkout] of [
    ['Memory only', 'Nothing saved', 'No build for p8'],
    ['Receipt only', 'e51 seen', 'No build for p8'],
    ['Job with branch', 'p8 · release', 'Worker builds A'],
    ['Job with revision', 'p8 · B', 'Worker builds B'],
  ] as const) {
    await lab.getByRole('button', { name: action }).press('Enter')
    await expect(result).toContainText(saved)
    for (const branch of ['Still B', 'Back to A']) {
      await lab.getByRole('button', { name: branch }).press('Enter')
      await expect(result).toContainText(
        branch === 'Still B' && action === 'Job with branch' ? 'Worker builds B' : checkout,
      )
    }
  }
})
