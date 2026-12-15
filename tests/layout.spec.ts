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
      }
      const run = page
        .getByRole('button', {
          name: /^(Run payroll|Run 20 days|Read from the replica|Trace calls)$/,
        })
        .first()
      const name = (path.slice(1) || 'home').replace(/[^a-zA-Z0-9]/g, '-')
      if (path.startsWith('/lesson')) {
        if (process.env.CAPTURE)
          await page
            .locator('.lab')
            .first()
            .screenshot({ path: info.outputPath(name + '-scene.png') })
        await run.click()
        while (await page.getByText('Next step').count()) await page.getByText('Next step').click()
        if (path === '/lesson/05.08')
          await expect(page.getByText('2 Pine St · v41 in 12 ms')).toBeVisible()
        else await expect(page.getByText('Outcome seen')).toBeVisible()
        await page.evaluate(() => scrollTo(0, 0))
      }
      expect
        .soft(await page.evaluate(() => document.documentElement.scrollWidth), path)
        .toBeLessThanOrEqual(width)
      if (process.env.CAPTURE) {
        if (await page.locator('.lab').first().count())
          await page
            .locator('.lab')
            .first()
            .screenshot({ path: info.outputPath(name + '-lab.png') })
        await page.screenshot({
          path: info.outputPath(name + '.png'),
          fullPage: true,
        })
      }
    }
    expect(errors).toEqual([])
  })
}

for (const width of [320, 768, 1024, 1440]) {
  test('guided layouts at ' + width, async ({ page }, info) => {
    await page.setViewportSize({ width, height: width < 550 ? 640 : 900 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/lesson/01.03?view=guided')
    await page.getByText('Skip for now').click()
    for (const step of ['situation', 'decision', 'trade-off', 'practice']) {
      const link = page
        .getByRole('navigation', { name: 'Guided lesson' })
        .locator('[href="#' + step + '"]')
      await link.click()
      await expect(link).toHaveAttribute('aria-current', 'step')
      if (step === 'decision') {
        await page.getByText('Also prevent 20 returns a day').click()
        for (let i = 0; i < 4; i++) await page.getByText('Next step').click()
        await expect(page.getByText('Outcome seen')).toBeVisible()
      }
      await page.evaluate(() => document.fonts.ready)
      expect
        .soft(await page.evaluate(() => document.documentElement.scrollWidth), step)
        .toBeLessThanOrEqual(width)
      if (process.env.CAPTURE)
        await page.screenshot({ fullPage: true, path: info.outputPath(step + '.png') })
    }
  })
}
