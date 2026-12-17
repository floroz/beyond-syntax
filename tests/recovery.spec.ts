import { expect, test } from '@playwright/test'

const previous = '/curriculum/architecture/module-boundaries'
const target = '/curriculum/architecture/api-contracts'

test('a failed lesson keeps the last working lesson and offers recovery without losing navigation', async ({
  page,
}) => {
  await page.goto(previous)
  await expect(page.getByRole('button', { name: 'Next step' }).first()).toBeVisible()
  await page.getByRole('banner').getByRole('link', { name: 'Curriculum' }).click()
  const resume = page.getByRole('link', { name: /^Resume / })
  await expect(resume).toHaveAttribute('href', previous)
  await page.route(/\/(lesson-[^/]+\.js|lesson\.mdx)(\?.*)?$/, (route) => route.abort(), {
    times: 1,
  })
  const open = page.locator('.curriculum-row[href="' + target + '"]')
  await open.click()
  await expect(page.getByRole('alert')).toContainText('couldn’t load')
  await page.goBack()
  await expect(resume).toHaveAttribute('href', previous)
  await page.goForward()
  await page.getByRole('link', { name: 'Return to curriculum' }).click()
  await expect(resume).toHaveAttribute('href', previous)
  await open.click()
  await page.getByRole('button', { name: 'Try again' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('API contracts')
  await expect(page.getByRole('button', { name: 'Next step' }).first()).toBeVisible()
  await page.getByRole('banner').getByRole('link', { name: 'Curriculum' }).click()
  await expect(resume).toHaveAttribute('href', target)
})

test('a shared lesson can recover from a temporary server error on first load', async ({
  page,
}) => {
  test.skip(process.env.TEST_PREVIEW !== '1', 'Requires prerendered module preloads')
  // Some engines retry a failed preload when the app imports the same module.
  const asset = /\/assets\/lesson-[^/]+\.js$/
  await page.route(asset, (route) =>
    route.fulfill({ status: 503, headers: { 'cache-control': 'no-store' }, body: 'Unavailable' }),
  )
  await page.goto(target)
  await expect(page.getByRole('alert')).toContainText('couldn’t load')
  await page.unroute(asset)
  await page.getByRole('button', { name: 'Try again' }).click()
  await expect(page.getByRole('button', { name: 'Next step' }).first()).toBeVisible()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('API contracts')
})

test('missing links return readers to the current curriculum', async ({ page }) => {
  const response = await page.goto('/curriculum/missing-lesson')
  if (process.env.TEST_PREVIEW) expect(response?.status()).toBe(404)
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
  await page.getByRole('main').getByRole('link').click()
  await expect(page).toHaveURL('/curriculum')
  await expect(page.getByRole('link', { name: /API contracts/ })).toBeVisible()
})

for (const [part, asset] of [
  ['app', /\/assets\/index-[^/]+\.js$/],
  ['exercise', /\/assets\/Exercise-[^/]+\.js$/],
] as const) {
  test(
    'a direct link keeps prose readable and waits for the ' + part + ' before accepting input',
    async ({ page }) => {
      test.skip(process.env.TEST_PREVIEW !== '1', 'Requires prerendered HTML')
      let resolve!: () => void
      const promise = new Promise<void>((done) => {
        resolve = done
      })
      await page.route(asset, async (route) => {
        await promise
        await route.continue()
      })
      const lab = page.locator('#exercise-reply-clocks')
      const accept = lab.getByRole('button', { name: 'After acceptance' })
      try {
        await page.goto('/curriculum/architecture/asynchronous-handoffs#exercise-reply-clocks', {
          waitUntil: 'commit',
        })
        await expect(page.getByRole('heading', { level: 1 })).toHaveText('Asynchronous handoffs')
        await expect(lab.locator('figcaption')).toBeVisible()
        await expect(lab.getByText('Loading exercise…')).toBeVisible()
        await expect(accept).toBeHidden()
      } finally {
        resolve()
      }
      await expect(accept).toBeVisible()
      if (part === 'app') await accept.press('Enter')
      else await accept.click()
      await expect(lab.getByRole('status')).toContainText('Receipt accepted #81')
      await lab.getByRole('button', { name: 'On commit' }).click()
      await expect(lab.getByRole('status')).toContainText('Receipt pending')
    },
  )
}
