import { expect, test } from '@playwright/test'

const sampleRoute = '/curriculum/distributed/replication-and-read-consistency'

test('the landing links open the current curriculum, six disciplines and closing incident', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Learn the software engineering principles that matter in the age of AI.',
  )
  await expect(page.getByRole('link', { name: /^Resume / })).toHaveCount(0)

  const main = page.getByRole('main')
  await expect(main).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(main.getByRole('link', { name: 'Explore the curriculum' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/curriculum')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Curriculum')
  await expect(main).toBeFocused()
  await page.goBack()

  for (const landmark of ['banner', 'contentinfo'] as const) {
    await expect(
      page.getByRole(landmark).getByRole('link', { name: 'Curriculum' }),
    ).toHaveAttribute('href', '/curriculum')
  }
  await expect(main.getByRole('link', { name: 'View all lessons' })).toHaveAttribute(
    'href',
    '/curriculum',
  )

  const disciplines = main.getByRole('region', { name: 'What you’ll learn' })
  await expect(disciplines.getByRole('listitem')).toHaveCount(6)
  await expect(disciplines.locator('.illustration')).toHaveCount(6)
  await expect(page.locator('.landing-intro img')).toHaveAttribute('src', '/handbook.svg')
  await expect(page.locator('.subjects a').first()).toBeInViewport()
  for (const [slug, title] of [
    ['architecture', 'Software Architecture and Design'],
    ['concurrency', 'Concurrency and Execution'],
    ['data', 'Data Systems'],
    ['performance', 'Performance and Scalability'],
    ['distributed', 'Distributed Systems'],
    ['reliability', 'Reliability and Production Engineering'],
  ]) {
    await disciplines
      .getByRole('link')
      .filter({ has: page.getByRole('heading', { name: title, exact: true }) })
      .click()
    await expect(page).toHaveURL('/curriculum#' + slug)
    const group = main.getByRole('region', { name: title, exact: true })
    await expect(group).toBeFocused()
    await expect(group.locator('.illustration')).toBeInViewport()
    await expect(group.getByRole('heading', { name: title })).toBeInViewport()
    await expect(group.getByRole('link', { name: 'Start with the introduction' })).toHaveAttribute(
      'href',
      '/curriculum/' + slug,
    )
    await page.goBack()
  }

  await disciplines.getByRole('link', { name: /Closing incident/ }).click()
  await expect(page).toHaveURL('/curriculum/reopening')
  await expect(main.getByRole('heading', { level: 1 })).toHaveText(
    'Closing incident · Recovery under a deadline',
  )
})

test('the sample supports narrow keyboard play and continues into the matching lesson', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const entry = page.getByRole('link', { name: 'Try an example' })
  await entry.focus()
  await page.keyboard.press('Enter')
  const sample = page.getByRole('region', { name: /You saved your changes/ })
  await expect(page).toHaveURL('/#example')
  await expect(sample).toBeFocused()
  const button = (name: string) => sample.getByRole('button', { name, exact: true })
  await page.keyboard.press('Tab')
  await expect(button('Next step')).toBeFocused()
  await page.keyboard.press('Space')
  const screen = sample.getByRole('img')
  await expect(screen).toHaveAccessibleName(/Saved.*Primary shows York.*Replica shows Leeds/)
  await expect(sample.locator('.profile-flight')).toHaveCSS('animation-name', 'none')
  await button('Next step').press('Enter')
  await expect(screen).toHaveAccessibleName(/Browser shows Leeds.*Replica shows Leeds/)
  await button('Next step').press('Enter')
  await expect(screen).toHaveAccessibleName(/Browser shows Leeds.*Replica shows York/)
  await expect(button('Start over')).toBeFocused()
  await button('Start over').press('Enter')
  await expect(screen).toHaveAccessibleName(/Primary shows Leeds/)
  const lab = sample.getByRole('group', { name: 'Route a profile read' })
  const result = lab.getByRole('status')
  const wait = lab.getByRole('button', { name: /Wait for replica/ })
  await expect(result).toContainText('Editor sees Leeds in 12 ms')
  await wait.press('Enter')
  await expect(result).toContainText('Editor sees York in 92 ms')
  await button('360 ms').press('Enter')
  await expect(result).toContainText('Editor sees York in 372 ms')
  await expect(result).toContainText('252 ms sooner')
  await expect(wait).toHaveAttribute('aria-pressed', 'true')
  await expect(lab.locator('.profile-reply')).toContainText('372 ms')
  await wait.focus()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  expect(await page.evaluate(() => localStorage.getItem('beyond-syntax.lastLesson'))).toBeNull()

  await page.keyboard.press('Tab')
  await expect(sample.getByRole('link', { name: 'Read the replication lesson' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(sampleRoute)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Replication and read consistency',
  )
  const recap = page.getByRole('complementary', { name: 'Your homepage example' })
  await expect(recap).toContainText('With 360 ms of lag, you waited for the replica.')
  await expect(recap).toContainText('York in 372 ms')
  await page.getByRole('banner').getByRole('link', { name: 'Curriculum' }).click()
  await page.getByRole('link', { name: 'Resume Replication and read consistency' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Replication and read consistency',
  )
  await expect(recap).toHaveCount(0)
})

test('the homepage and curriculum reopen the same lesson', async ({ page }) => {
  const path = '/curriculum/architecture/api-contracts'
  await page.goto(path)
  await expect(page.getByRole('button', { name: 'Next step' }).first()).toBeVisible()
  await page.getByRole('banner').getByRole('link', { name: 'Beyond Syntax' }).click()
  const resume = page.getByRole('link', { name: 'Resume API contracts' })
  await expect(resume).toHaveAttribute('href', path)
  await page.getByRole('link', { name: 'Explore the curriculum' }).click()
  await expect(page).toHaveURL('/curriculum')
  await resume.click()
  await expect(page).toHaveURL(path)
})

test('a returning mobile reader can resume the lesson or keep browsing', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 375, height: 812 },
    hasTouch: true,
    isMobile: true,
  })
  try {
    await page.goto(sampleRoute + '#exercise-query-start')
    await expect(page.locator('#exercise-query-start')).toBeFocused()
    await page.getByRole('banner').getByRole('link', { name: 'Beyond Syntax' }).tap()
    await page.reload()
    const resume = page.getByRole('link', { name: 'Resume Replication and read consistency' })
    await expect(resume).toBeInViewport()
    await expect(page.getByRole('link', { name: 'Explore the curriculum' })).toBeInViewport()
    await expect(page.getByRole('link', { name: 'Try an example' })).toBeInViewport()
    await resume.tap()
    await expect(page).toHaveURL(sampleRoute)
    await expect(page.getByRole('heading', { level: 1 })).toBeInViewport()
  } finally {
    await page.close()
  }
})

test('blocked storage keeps resume available until reload', async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('blocked')
      },
    }),
  )
  await page.goto('/')
  await page.getByRole('link', { name: 'Read the replication lesson' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Replication and read consistency',
  )
  await page.getByRole('banner').getByRole('link', { name: 'Beyond Syntax' }).click()
  const resume = page.getByRole('link', { name: 'Resume Replication and read consistency' })
  await expect(resume).toHaveAttribute('href', sampleRoute)
  await page.reload()
  await expect(resume).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'Explore the curriculum' })).toBeVisible()
})

test('one profile edit supports both readers and every delay and route', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#example')
  const lab = page.getByRole('group', { name: 'Route a profile read' })
  const result = lab.getByRole('status')
  const choose = (name: string | RegExp) =>
    lab.getByRole('button', { name, exact: typeof name === 'string' }).click()
  for (const reader of ['Editor', 'Visitor']) {
    await choose(reader)
    for (const lag of [80, 360]) {
      await choose(lag + ' ms')
      for (const [route, city, time] of [
        [/^Primary/, 'York', 120],
        [/^Wait for replica/, 'York', lag + 12],
        [/^Replica now/, 'Leeds', 12],
      ] as const) {
        await choose(route)
        await expect(result).toContainText(`${reader} sees ${city} in ${time} ms`)
        await expect(lab.getByRole('button', { name: route })).toHaveAttribute(
          'aria-pressed',
          'true',
        )
        await expect(lab.locator('.profile-reply')).toContainText(time + ' ms')
        if (city === 'Leeds')
          await expect(result).toContainText(
            reader === 'Editor' ? 'change disappear' : 'quickest reply',
          )
      }
    }
  }
  await page.getByRole('link', { name: 'Read the replication lesson' }).click()
  await expect(page.getByRole('complementary', { name: 'Your homepage example' })).toContainText(
    'The visitor saw Leeds in 12 ms',
  )
  await page.reload()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Replication and read consistency',
  )
  await expect(page.getByRole('complementary', { name: 'Your homepage example' })).toHaveCount(0)
})

test('the first animation leaves the old reply on screen even after replay catches up', async ({
  page,
}) => {
  await page.goto('/#example')
  const example = page.locator('#example')
  const scene = example.getByRole('img')
  await expect(scene).toHaveAccessibleName(/Primary shows Leeds/)
  await expect(scene).toHaveAccessibleName(/Browser shows Saved.*Primary shows York/, {
    timeout: 8500,
  })
  await expect(scene).toHaveAccessibleName(/Browser shows Leeds.*Replica shows Leeds/, {
    timeout: 6500,
  })
  await expect(scene).toHaveAccessibleName(/Browser shows Leeds.*Replica shows York/, {
    timeout: 6500,
  })
  await example.getByRole('button', { name: 'Replay', exact: true }).click()
  await expect(scene).toHaveAccessibleName(/Primary shows Leeds/)
  await example.getByRole('button', { name: 'Pause', exact: true }).click()
  await expect(example.locator('.profile-flight')).toHaveCSS('animation-play-state', 'paused')
})
