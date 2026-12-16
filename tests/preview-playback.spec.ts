import { expect, test } from '@playwright/test'

for (const path of ['concurrency/cancellation-and-cleanup', 'architecture/api-contracts']) {
  test(`playback waits for the caption and controls in ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 680 })
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await page.clock.install()
    await page.goto('/preview/' + path)
    const figure = page.locator('.arch-sequence').first()
    const scene = figure.locator('.arch-scene')
    const controls = figure.getByRole('group', { name: 'Illustration playback' })
    await controls.waitFor()
    await page.evaluate(() => document.fonts.ready)
    await figure.evaluate((el) => {
      const rect = el.getBoundingClientRect()
      window.scrollBy(0, rect.top + rect.height * 0.6 - innerHeight)
    })
    await expect(figure).toBeInViewport({ ratio: 0.55 })
    await expect(controls).not.toBeInViewport()
    await page.clock.fastForward(5000)
    await expect(controls).toContainText('1 of')
    await expect(scene).toHaveAttribute('data-mode', 'pause')

    // A tall diagram still plays on a viewport shorter than the illustration.
    await page.setViewportSize({ width: 320, height: 360 })
    await figure.evaluate((el) => el.scrollIntoView({ block: 'end' }))
    await expect(controls).toBeInViewport({ ratio: 1 })
    await expect(scene).toHaveAttribute('data-mode', 'play')
    await page.clock.fastForward(5000)
    await expect(controls).toContainText('2 of')

    await controls.getByRole('button', { name: 'Next step' }).press('Enter')
    await page.evaluate(() => scrollTo(0, 0))
    await expect(figure).not.toBeInViewport()
    await figure.evaluate((el) => el.scrollIntoView({ block: 'end' }))
    await page.clock.fastForward(5000)
    await expect(controls).toContainText('3 of')
    await expect(scene).toHaveAttribute('data-mode', 'step')
  })
}
