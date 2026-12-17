import { AxeBuilder } from '@axe-core/playwright'
import { expect, test, type Locator } from '@playwright/test'

const intro = '/curriculum/data'
test.use({ viewport: { width: 320, height: 760 }, contextOptions: { reducedMotion: 'reduce' } })

function press(lab: Locator, name: string) {
  return lab.getByRole('button', { name, exact: true }).press('Enter')
}

test('the six revised data lessons are readable in sequence with every activity skipped', async ({
  page,
}) => {
  test.setTimeout(90_000)
  await page.goto(intro)
  await expect(page.locator('.intro-body .mdx-table tbody tr')).toHaveCount(3)
  const links = page.locator('.intro-lessons a')
  await expect(links).toHaveCount(6)
  const entries = await links.evaluateAll((nodes) =>
    nodes.map((n) => ({
      path: n.getAttribute('href')!,
      title: n.querySelector('strong')!.textContent!,
    })),
  )
  for (const { path, title } of entries) {
    await page.locator('a[rel=next]').click()
    await expect(page).toHaveURL(path)
    const body = page.locator('.mdx-body')
    await expect(body.getByRole('heading', { level: 1 })).toHaveText(title)
    await expect(body.locator('.journey-illustration').first().getByRole('figure')).toBeVisible()
    await expect(body.locator('.journey-exercise').getByRole('button').first()).toBeVisible()
    await expect(body).not.toContainText('available yet')
    await expect(body.getByRole('alert')).toHaveCount(0)
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBe(320)
    expect(
      await body
        .locator('.mdx-table')
        .evaluateAll((tables) =>
          tables.filter((t) => t.scrollWidth > t.clientWidth).map((t) => t.textContent),
        ),
      path,
    ).toEqual([])
    const { violations } = await new AxeBuilder({ page })
      .include('.mdx-body')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()
    expect
      .soft(
        violations.map(({ id, nodes }) => [
          id,
          nodes.map((node) => [node.target, node.failureSummary]),
        ]),
        path,
      )
      .toEqual([])
  }
})

test('only committed runs reach Friday and a waiting insert can still succeed', async ({
  page,
}) => {
  await page.goto(intro + '/transactions-and-isolation')
  const scene = page.locator('#illustration-friday-ledger')
  const lanes = scene.locator('.friday-lane b')
  await press(scene, 'Next step')
  await expect(lanes).toHaveCount(0)
  await press(scene, 'Next step')
  await expect(lanes).toHaveText(['81 · Door'])
  await expect(scene.getByRole('status')).toContainText('still excludes run 81')
  await press(scene, 'Next step')
  await expect(lanes).toHaveText(['81 · Door', '92 · Sink'])
  await press(scene, 'Start over')
  await expect(lanes).toHaveCount(0)
  const lab = page.locator('#exercise-competing-inserts')
  const result = lab.getByRole('status')
  const finish = lab.getByRole('button', { name: 'Commit 92' })
  await expect(result).toContainText('92 waits')
  await expect(finish).toBeDisabled()
  await press(lab, 'Commit 81')
  await expect(result).toContainText('Only 81')
  await expect(finish).toBeDisabled()
  await press(lab, 'Start over')
  await press(lab, 'Roll back 81')
  await expect(result).toContainText('waiting insert for 92 succeeds')
  await expect(lab.getByText('92 · Off')).toBeVisible()
  await press(lab, 'Commit 92')
  await expect(result).toContainText('Only 92')
  await press(lab, 'Bench only')
  await expect(result).toContainText('Both inserts succeed')
  await press(lab, 'Commit 92')
  await expect(result).toContainText('92 gets a green light first')
  await expect(lab.getByText('81 · Off')).toBeVisible()
  await press(lab, 'Commit 81')
  await expect(result).toContainText('double-booked for 30 minutes')
  await press(lab, 'Start over')
  await press(lab, 'Commit 81')
  await press(lab, 'Commit 92')
  await expect(result).toContainText('double-booked for 30 minutes')
  await expect(lab.locator('[data-lit=true]')).toHaveCount(2)
})

test('moving a fill, keeping a minimum and checking a hit protect different points', async ({
  page,
}) => {
  await page.goto(intro + '/snapshots-and-cache-fills')
  const scene = page.locator('#illustration-raincoat-reply')
  await press(scene, 'Next step')
  await expect(scene.locator('.coat-stop').first()).toContainText('£60')
  await expect(scene.locator('.coat-stop').last()).toContainText('empty')
  await expect(scene.locator('.coat-road').first()).toContainText('£80')
  await press(scene, 'Next step')
  await expect(scene.locator('.coat-stop').last()).toContainText('£80')
  await press(scene, 'Next step')
  await expect(scene.locator('.coat-browser')).toContainText('£80')
  await press(scene, 'Start over')
  await expect(scene.locator('.coat-browser')).toContainText('Not opened yet')
  const lab = page.locator('#exercise-editor-link')
  const guard = lab.getByRole('checkbox', { name: /minimum/ })
  const check = lab.getByRole('checkbox', { name: /link/ })
  await expect(lab.locator('.editor-page')).toContainText('Cache before the editor’s lookup')
  for (const early of [false, true]) {
    if (early) await press(lab, 'Move reply before clear')
    for (const protectCache of [false, true]) {
      if ((await guard.isChecked()) !== protectCache) await guard.press('Space')
      for (const checkPage of [false, true]) {
        if ((await check.isChecked()) !== checkPage) await check.press('Space')
        const miss = early || protectCache
        await expect(lab.locator('.editor-page b')).toHaveText(miss ? 'Empty' : '£80 · Rev 41')
        await expect(lab.locator('.editor-price')).toHaveText(
          miss || checkPage ? '£60 Rev 42' : '£80 Rev 41',
        )
        await expect(lab.getByRole('status')).toContainText(
          early
            ? 'removes the old price'
            : protectCache
              ? 'refuses 41'
              : checkPage
                ? 'retries'
                : 'refilled',
        )
      }
    }
  }
  await press(lab, 'Move reply after clear')
  await expect(lab.getByRole('status')).toContainText('refuses 41')
})
