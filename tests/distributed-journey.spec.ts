import { AxeBuilder } from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('all eight distributed systems lessons work without using the experiments', async ({
  page,
}) => {
  test.setTimeout(60_000)
  await page.setViewportSize({ width: 320, height: 740 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/curriculum/distributed')
  const links = page.locator('.intro-lessons a')
  await expect(links).toHaveCount(8)
  const lessons = await links.evaluateAll((nodes) =>
    nodes.map((n) => ({
      path: n.getAttribute('href')!,
      title: n.querySelector('strong')!.textContent!,
    })),
  )
  for (const { path, title } of lessons) {
    await page.locator('a[rel="next"]').click()
    await expect(page).toHaveURL(path)
    await expect(page.locator('.mdx-body > h1')).toHaveText(title)
    await expect(page.locator('.journey-illustration .arch-scene').first()).toBeVisible()
    await expect(page.locator('.journey-exercise :is(button,input,select)').first()).toBeVisible()
    await expect(page.locator('.exercise-missing, .mdx-body [role="alert"]')).toHaveCount(0)
    await expect(page.locator('.mdx-body')).not.toContainText('Loading exercise…')
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBe(320)
    const result = await new AxeBuilder({ page })
      .include('.mdx-body')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()
    expect
      .soft(
        result.violations.flatMap((rule) =>
          rule.nodes.map((node) => [rule.id, node.target, node.failureSummary]),
        ),
        path,
      )
      .toEqual([])
  }
})
