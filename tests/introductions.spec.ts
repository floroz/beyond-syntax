import { test, expect } from '@playwright/test'

test('every discipline introduces its lessons and keeps direct entry available on a phone', async ({
  page,
}, info) => {
  await page.setViewportSize({ width: 320, height: 720 })
  for (const [index, count] of [
    ['/map', 3],
    ['/preview', 6],
  ] as const) {
    await page.goto(index)
    const groups = page.locator('.discipline:has(.intro-link)')
    await expect(groups).toHaveCount(count)
    if (index === '/preview') {
      await expect(page.locator('.preview-index .illustration')).toHaveCount(count)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        320,
      )
    }
    for (let i = 0; i < count; i++) {
      const group = groups.nth(i)
      const title = await group.locator('h2').innerText()
      const entries = await group
        .locator('.lesson-row, .preview-row')
        .evaluateAll((rows) => rows.map((row) => row.getAttribute('href')))
      const intro = group.getByRole('link', { name: 'Start with the introduction' })
      const path = await intro.getAttribute('href')
      await intro.click()
      await expect(page).toHaveURL(path!)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)
      const illustration = page.locator('.discipline-intro .illustration')
      await expect(illustration).toBeInViewport()
      await expect(illustration).toHaveAttribute('aria-hidden', 'true')
      await expect(page.getByRole('heading', { name: 'Where to start' })).toBeVisible()
      const list = page.getByRole('navigation', { name: 'In this discipline' })
      expect(
        await list
          .getByRole('link')
          .evaluateAll((rows) => rows.map((row) => row.getAttribute('href'))),
      ).toEqual(entries)
      const body = page.locator('.intro-body')
      if (path === '/preview/concurrency') {
        await expect(body.locator('pre')).toContainText('if (mine === latest)')
        await expect(body.getByText('The hill stays on screen.')).toBeVisible()
      } else if (path === '/preview/data') {
        await expect(body.locator('pre')).toContainText("AND sticker = 'B'")
        await expect(body.getByText(/The screen can offer a €10 refund/)).toBeVisible()
      } else if (path === '/preview/reliability') {
        await expect(body.getByText('Two receipts for one message')).toBeVisible()
        await expect(
          body.getByText(/Ask each inbox to look up the original message ID/),
        ).toBeVisible()
      } else {
        const twist = body.locator('summary')
        await twist.focus()
        await page.keyboard.press('Enter')
        await expect(body.locator('details p')).toBeVisible()
      }
      await page.evaluate(() => document.fonts.ready)
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        title,
      ).toBeLessThanOrEqual(320)
      if (process.env.CAPTURE && path === '/preview/performance')
        await page.screenshot({ path: info.outputPath('intro-mobile.png'), fullPage: true })
      const start = page.locator('a[rel=next]')
      await expect(start).toHaveAttribute('href', entries[0]!)
      await start.click()
      await expect(page).toHaveURL(entries[0]!)
      await expect(page.getByRole('link', { name: 'Introduction to ' + title })).toHaveAttribute(
        'href',
        path!,
      )
      await page.goto(index)
    }
  }
  await expect(page.locator('#reopening .intro-link')).toHaveCount(0)
  await expect(page.locator('#reopening .preview-question')).toHaveText(
    'What can resume now, and what still needs an owner?',
  )
})

test('browsing an introduction preserves the last actual lesson', async ({ page }) => {
  const lesson = '/preview/performance/worker-and-connection-pools'
  await page.goto(lesson)
  await page.getByRole('link', { name: 'Introduction to Performance and Scalability' }).click()
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Where to start' })).toBeVisible()
  await page.locator('.intro-parent').click()
  await expect(page).toHaveURL('/preview#performance')
  await expect(page.locator('#performance')).toBeFocused()
  await expect(
    page.getByRole('link', { name: 'Resume Worker and connection pools' }),
  ).toHaveAttribute('href', lesson)
})
