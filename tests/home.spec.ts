import { expect, test } from '@playwright/test'

const sampleRoute = '/preview/distributed/replication-and-read-consistency'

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
  await expect(page).toHaveURL('/preview')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Lesson previews.')
  await expect(main).toBeFocused()
  await page.goBack()

  for (const landmark of ['banner', 'contentinfo'] as const) {
    await expect(
      page.getByRole(landmark).getByRole('link', { name: 'Curriculum' }),
    ).toHaveAttribute('href', '/preview')
  }
  await expect(main.getByRole('link', { name: 'View all lessons' })).toHaveAttribute(
    'href',
    '/preview',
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
    await expect(page).toHaveURL('/preview#' + slug)
    const group = main.getByRole('region', { name: title, exact: true })
    await expect(group).toBeFocused()
    await expect(group.locator('.illustration')).toBeInViewport()
    await expect(group.getByRole('heading', { name: title })).toBeInViewport()
    await expect(group.getByRole('link', { name: 'Start with the introduction' })).toHaveAttribute(
      'href',
      '/preview/' + slug,
    )
    await page.goBack()
  }

  await disciplines.getByRole('link', { name: /Closing incident/ }).click()
  await expect(page).toHaveURL('/preview/reopening')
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
  const sample = page.getByRole('region', { name: 'How the lessons work' })
  await expect(page).toHaveURL('/#example')
  await expect(sample).toBeFocused()
  const button = (name: string) => sample.getByRole('button', { name, exact: true })
  await page.keyboard.press('Tab')
  await expect(button('Ask the replica now')).toBeFocused()
  await page.keyboard.press('Space')
  await expect(sample.getByRole('img')).toHaveAccessibleName(/primary at version 42/)
  await expect(sample.locator('.route-trace')).toHaveCSS('animation-name', 'none')
  await button('Next step').press('Enter')
  await button('Next step').press('Enter')
  await expect(sample.getByRole('status')).toContainText('2 Pine St · v41 in 12 ms')
  await button('Wait for the replica').press('Enter')
  await button('Next step').press('Enter')
  await button('Next step').press('Enter')
  await expect(sample.getByText('8 Maple St · v42 in 92 ms')).toBeVisible()
  await button('What if the replica took 360 ms?').press('Enter')
  await expect(sample.getByText('The primary is 252 ms faster.')).toBeVisible()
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
  await expect(recap).toContainText('You waited for the replica.')
  await expect(recap).toContainText('8 Maple St in 92 ms')
  await page.getByRole('banner').getByRole('link', { name: 'Curriculum' }).click()
  await page.getByRole('link', { name: 'Resume Replication and read consistency' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Replication and read consistency',
  )
  await expect(recap).toHaveCount(0)
})

test('the curriculum can reopen an earlier essay saved on the homepage', async ({ page }) => {
  await page.goto('/lesson/01.01')
  await page.getByRole('banner').getByRole('link', { name: 'Beyond Syntax' }).click()
  const resume = page.getByRole('link', { name: 'Resume lesson 1 · Requirements elicitation' })
  await expect(resume).toHaveAttribute('href', '/lesson/01.01')
  await page.getByRole('link', { name: 'Explore the curriculum' }).click()
  await expect(page).toHaveURL('/preview')
  await resume.click()
  await expect(page).toHaveURL('/lesson/01.01')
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
  await page.getByRole('banner').getByRole('link', { name: 'Beyond Syntax' }).click()
  const resume = page.getByRole('link', { name: 'Resume Replication and read consistency' })
  await expect(resume).toHaveAttribute('href', sampleRoute)
  await page.reload()
  await expect(resume).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'Explore the curriculum' })).toBeVisible()
})
