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
      '/map',
      '/lesson/01.01',
      '/lesson/01.03',
      '/lesson/05.08',
      '/lesson/05.11',
      '/recap/01',
      '/recap/05',
      ...(process.env.TEST_PREVIEW ? [] : ['/prototype?variant=B', '/prototype?variant=C']),
    ]) {
      await page.goto(path)
      if (path === '/lesson/01.01') await page.getByText('Skip for now').click()
      await expect(page.locator('h1').first()).toBeVisible()
      await page.evaluate(() => document.fonts.ready)
      const run = page
        .getByRole('button', { name: /^(Run payroll|Run 20 days|Wait for replica|Trace calls)$/ })
        .first()
      const name = (path.slice(1) || 'home').replace(/[^a-zA-Z0-9]/g, '-')
      if (path.startsWith('/lesson')) {
        if (process.env.CAPTURE)
          await page.locator('.lab').screenshot({ path: info.outputPath(name + '-scene.png') })
        await run.click()
        while (await page.getByText('Next step').count()) await page.getByText('Next step').click()
        await expect(page.getByText('Outcome seen')).toBeVisible()
        await page.evaluate(() => scrollTo(0, 0))
      }
      expect
        .soft(await page.evaluate(() => document.documentElement.scrollWidth), path)
        .toBeLessThanOrEqual(width)
      if (process.env.CAPTURE) {
        if (await page.locator('.lab').count())
          await page.locator('.lab').screenshot({ path: info.outputPath(name + '-lab.png') })
        await page.screenshot({
          path: info.outputPath(name + '.png'),
          fullPage: true,
        })
      }
    }
    expect(errors).toEqual([])
  })
}
