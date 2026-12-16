import { expect, test } from '@playwright/test'
import { globSync, readFileSync } from 'node:fs'

test('preview examples keep their text, indentation and token colors on a narrow phone', async ({
  page,
}) => {
  test.setTimeout(60_000)
  await page.setViewportSize({ width: 320, height: 760 })
  const manuscripts = globSync(
    '{architecture,concurrency,data,performance,distributed,reliability}/**/{introduction,lesson}.mdx',
    {
      cwd: 'curriculum/journey',
    },
  )
  expect(manuscripts).toContain('architecture/module-boundaries/lesson.mdx')
  for (const path of manuscripts) {
    const source = readFileSync('curriculum/journey/' + path, 'utf8')
    const examples = Array.from(source.matchAll(/^```(?!text$)\w+\n([\s\S]*?)^```$/gm))
    if (!examples.length) continue

    await page.goto('/preview/' + path.replace(/\/(introduction|lesson)\.mdx$/, ''))
    const figures = page.locator('.journey-code')
    await expect(figures, path).toHaveCount(examples.length)
    await page.evaluate(() => document.fonts.ready)
    for (const [index, [, sourceCode]] of examples.entries()) {
      const figure = figures.nth(index)
      await expect(figure, path).toHaveAccessibleName(/\S+/)
      const block = figure.locator('pre')
      expect(await block.textContent(), path).toBe(sourceCode)
      const { lines, overflow, highlighted } = await block.evaluate((pre) => {
        const style = getComputedStyle(pre)
        const height =
          pre.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)
        return {
          lines: Math.round(height / parseFloat(style.lineHeight)),
          overflow: pre.scrollWidth - pre.clientWidth,
          highlighted: Array.from(pre.querySelectorAll('span')).some(
            (token) => getComputedStyle(token).color !== style.color,
          ),
        }
      })
      expect(lines, path).toBe(sourceCode!.trimEnd().split('\n').length)
      expect(overflow, path).toBe(0)
      expect(highlighted, path).toBe(true)
    }
  }
})
