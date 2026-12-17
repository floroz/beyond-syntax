import { expect, test } from '@playwright/test'

for (const width of [320, 375, 768, 1024, 1280, 1440]) {
  test('readable layouts at ' + width, async ({ page }, info) => {
    await page.setViewportSize({
      width,
      height: width === 1280 ? 720 : width === 375 ? 812 : width === 320 ? 640 : 920,
    })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const errors: string[] = []
    page.on('pageerror', (err) => errors.push(err.message))
    for (const path of [
      '/',
      '/curriculum',
      '/curriculum/architecture',
      '/curriculum/architecture/api-contracts',
      '/curriculum/distributed/replication-and-read-consistency',
      '/curriculum/reopening',
    ]) {
      await page.goto(path)
      await expect(page.locator('h1').first()).toBeVisible()
      await page.evaluate(() => document.fonts.ready)
      if (path === '/') {
        const lines = await page
          .locator('h1')
          .evaluate((heading) =>
            Math.round(
              heading.getBoundingClientRect().height /
                parseFloat(getComputedStyle(heading).lineHeight),
            ),
          )
        expect.soft(lines, 'Homepage headline at ' + width).toBe(3)
        await expect(page.locator('.landing-intro img')).toBeInViewport()
      }
      if (path.startsWith('/curriculum/') && !path.endsWith('/architecture')) {
        await expect(page.locator('.journey-exercise button').first()).toBeVisible()
      }
      expect
        .soft(await page.evaluate(() => document.documentElement.scrollWidth), path)
        .toBeLessThanOrEqual(width)
      if (process.env.CAPTURE) {
        const name = (path.slice(1) || 'home').replaceAll('/', '-')
        await page.screenshot({
          path: info.outputPath(name + '.png'),
          fullPage: true,
        })
      }
    }
    expect(errors).toEqual([])
  })
}
