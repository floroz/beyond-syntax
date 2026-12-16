import { test, expect, type Page } from '@playwright/test'

const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
const map = (page: Page) =>
  page.getByRole('banner').getByRole('link', { name: 'Learning map' }).click()
const advance = async (page: Page, steps = 2) => {
  for (let i = 0; i < steps; i++) await button(page, 'Next step').click()
}
async function guest(page: Page, id: string) {
  await page.goto('/lesson/' + id)
  await expect(page.getByRole('dialog')).toHaveCount(0)
}

test('the homepage distinguishes published disciplines from the planned curriculum', async ({
  page,
}) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Learn the software engineering principles that matter in the age of AI.',
  )
  await page.getByRole('link', { name: 'Explore the curriculum' }).click()
  const curriculum = page.getByRole('region', { name: 'What you’ll learn' })
  await expect(curriculum).toBeFocused()
  await expect(curriculum.getByRole('listitem')).toHaveCount(2)
  await expect(curriculum.getByText('2 lessons · 9 min')).toBeVisible()
  await expect(curriculum.getByText('2 lessons · 12 min')).toBeVisible()
  const planned = curriculum.getByText('5 more disciplines in development')
  await planned.focus()
  await page.keyboard.press('Enter')
  await expect(curriculum.getByRole('listitem')).toHaveCount(7)
  await expect(curriculum.getByText('Software design')).toBeVisible()
  await expect(curriculum.getByRole('link')).toHaveCount(2)
  await planned.click()
  await expect(curriculum.getByText('Software design')).toBeHidden()
  for (const [section, title] of [
    ['01', 'Problem framing'],
    ['05', 'Architecture and distributed systems'],
  ] as const) {
    await curriculum.getByRole('link', { name: new RegExp(title) }).click()
    await expect(page).toHaveURL(new RegExp('/discipline/' + section + '$'))
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)
    await page.goBack()
    await expect(curriculum).toBeInViewport()
  }
})

test('returning to the homepage on a phone offers the last lesson without a step', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await guest(page, '01.01?view=guided')
  await page.getByText('Open experiment').click()
  await page.getByRole('banner').getByRole('link', { name: 'Beyond Syntax' }).click()
  const resume = page.getByRole('link', { name: 'Resume lesson 1 · Requirements elicitation' })
  await expect(resume).toBeInViewport()
  await expect(page.getByRole('link', { name: 'Try an example' })).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'Explore the curriculum' })).toHaveCount(0)
  await resume.click()
  await expect(page).toHaveURL('/lesson/01.01')
})

test('the sample carries over once and resets on re-entry', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Try an example' }).click()
  await expect(page.getByRole('region', { name: 'How the lessons work' })).toBeFocused()
  await expect(page.getByText('7 min', { exact: true })).toBeVisible()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await button(page, 'Ask the replica now').click()
  await expect(page.getByText('2 Pine St · v41 in 12 ms')).toBeVisible()
  await expect(page.getByText(/Your save worked/)).toBeInViewport()
  await expect(page.getByText(/Try asking the primary/)).toBeInViewport()
  await expect(page.getByRole('group', { name: 'Compare ways to see your save' })).toHaveCount(0)
  await page.getByText('Continue this lesson').click()
  await expect(page.getByText('2 Pine St · v41 in 12 ms')).toBeVisible()
  await map(page)
  await page.getByText('Resume lesson 8').click()
  await expect(page.getByText('2 Pine St · v41 in 12 ms')).toHaveCount(0)
  await page.goto('/')
  await expect(page.getByRole('link', { name: /Resume lesson 8/ })).toHaveAttribute(
    'href',
    '/lesson/05.08',
  )
})

test('the sample explains why the faster route changes without replacing the real read', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#example')
  const comparison = page.getByRole('group', { name: 'Compare ways to see your save' })
  await button(page, 'Ask the primary').click()
  await expect(comparison).toHaveCount(0)
  await advance(page)
  await expect(page.getByText('8 Maple St · v42 in 120 ms')).toBeVisible()
  await expect(page.getByText(/adds work to the database/)).toBeVisible()
  await expect(comparison.getByText('Waiting saves 28 ms.')).toBeInViewport()
  await button(page, 'What if the replica took 360 ms?').click()
  await expect(comparison.getByText('372 ms')).toBeVisible()
  await expect(comparison.getByText('The primary is 252 ms faster.')).toBeVisible()
  await button(page, 'Compare again at 80 ms').click()
  await expect(comparison.getByText('92 ms')).toBeVisible()
  await page.locator('.routes').evaluate((routes) => routes.scrollIntoView())
  await button(page, 'Ask the replica now').click()
  await expect(page.locator('.sample .dotted')).toBeInViewport({ ratio: 0.99 })
  await expect(button(page, 'Next step')).toBeInViewport()
  await expect(comparison).toHaveCount(0)
  await button(page, 'Reset experiment').click()
  await expect(comparison).toHaveCount(0)
  await button(page, 'Wait for the replica').click()
  await advance(page)
  await expect(page.getByText('8 Maple St · v42 in 92 ms')).toBeVisible()
  await expect(page.getByText(/keeps the read off the primary/)).toBeVisible()
  await button(page, 'What if the replica took 360 ms?').click()
  await page.getByText('Continue this lesson').click()
  await expect(page.locator('.wait-example')).toContainText('8 Maple St · v42 in 92 ms')
})
test('keyboard can inspect the editable report without sending', async ({ page }) => {
  await page.goto('/lesson/01.01')
  await page.keyboard.press('Escape')
  await button(page, 'Report a bug').focus()
  await page.keyboard.press('Enter')
  const field = page.getByRole('textbox', { name: 'Message' })
  await expect(field).toHaveValue(
    /Lesson 1 · Requirements elicitation.*\n.*lesson\/01.01[\s\S]+Steps to reproduce[\s\S]+Expected behavior[\s\S]+Actual behavior/,
  )
  await field.fill('A & B #100%')
  const link = await page.getByText('Open email app').getAttribute('href')
  expect(link).toMatch(/^mailto:danieletortora.contact@gmail.com\?/)
  expect(new URL(link!).searchParams.get('body')).toEqual('A & B #100%')
  await page.keyboard.press('Escape')
  await expect(button(page, 'Report a bug')).toBeFocused()
  await map(page)
})

test.describe('manual playback', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } })
  test('skipping, returning, replaying and crossing a discipline boundary', async ({ page }) => {
    await guest(page, '01.01')
    await page.getByText('Lesson 3 · Stocks and flows').click()
    await button(page, 'Run 20 days').click()
    await advance(page, 4)
    await expect(page.locator('.timeline')).toContainText('600 pending')
    await page.getByText('Discipline recap').click()
    await expect(page.getByText('Sources and further reading')).toBeVisible()
    await page.getByText('Continue to Architecture and distributed systems').click()
    await expect(page).toHaveURL('/discipline/05')
    await page.getByText('Start with Replication lag').click()
    await expect(page).toHaveURL(/05.08$/)
    await map(page)
    await page.locator('[href="/lesson/01.01"]').first().click()
    await button(page, '60 min').click()
    await button(page, 'Run payroll').click()
    await advance(page)
    await expect(page.getByText('Both miss.', { exact: false })).toBeVisible()
    await button(page, '15 min').click()
    await button(page, 'Run payroll').click()
    await advance(page)
    await expect(page.getByText(/7 minutes to spare/)).toBeVisible()
    await map(page)
    await expect(page.getByText('Resume lesson 1')).toBeVisible()
  })
  test('retry and replication experiments can be replayed independently', async ({ page }) => {
    await guest(page, '05.11')
    await button(page, 'Trace calls').click()
    await advance(page, 1)
    await button(page, 'Next step').focus()
    await page.keyboard.press('Enter')
    await expect(page.getByText(/27 database calls at most/)).toBeVisible()
    await button(page, 'Retry only at gateway').click()
    await button(page, 'Trace calls').click()
    await advance(page)
    await expect(page.getByText(/3 database calls at most/)).toBeVisible()
    await page.goto('/lesson/05.08')
    await button(page, 'Wait for v42').click()
    await advance(page)
    await button(page, '360 ms').click()
    await button(page, 'Sleep 100 ms').click()
    await advance(page)
    await expect(page.getByText('2 Pine St · v41 in 112 ms')).toBeVisible()
    await button(page, 'Wait for v42').click()
    await advance(page)
    await expect(page.getByText('8 Maple St · v42 in 372 ms')).toBeVisible()
    await map(page)
  })
})
test('opening a lesson leaves only one resume link and no reading status', async ({ page }) => {
  await page.goto('/map')
  const resume = page.getByRole('link', { name: /^Resume / })
  await expect(resume).toHaveCount(0)
  await page.locator('.lesson-row').first().click()
  await map(page)
  await expect(resume).toHaveAttribute('href', '/lesson/01.01')
  await expect(page.getByText(/in progress|not started|complete/i)).toHaveCount(0)
  await expect(page.getByRole('progressbar')).toHaveCount(0)
  await page.goto('/lesson/01.03#practice')
  await page.locator('#note').fill('Temporary thought')
  await button(page, 'Compare reasoning').click()
  await page.locator('#end').scrollIntoViewIfNeeded()
  await map(page)
  await page.reload()
  await expect(resume).toHaveAttribute('href', '/lesson/01.03')
  expect(await page.evaluate(() => ({ ...localStorage }))).toEqual({
    'beyond-syntax.lastLesson': '/lesson/01.03',
  })
  await resume.click()
  await expect(page.locator('#note')).toHaveValue('')
  await expect(button(page, 'Compare reasoning')).toBeVisible()
})
test('unavailable storage keeps navigation usable', async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('blocked')
      },
    }),
  )
  await guest(page, '05.11')
  await map(page)
  await expect(page.getByText('Resume lesson 11')).toBeVisible()
  await page.reload()
  await expect(page.getByRole('link', { name: /^Resume / })).toHaveCount(0)
})
test('invalid bookmarks are ignored and clearing storage removes resume', async ({ page }) => {
  await page.goto('/map')
  const resume = page.getByRole('link', { name: /^Resume / })
  await page.evaluate(() => localStorage.setItem('beyond-syntax.lastLesson', 'https://example.org'))
  await page.reload()
  await expect(resume).toHaveCount(0)
  await guest(page, '01.03')
  await map(page)
  await expect(resume).toHaveCount(1)
  await page.evaluate(() => localStorage.clear())
  await page.reload()
  await expect(resume).toHaveCount(0)
})
test('the comparison keeps two different outcomes on a narrow phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await guest(page, '01.01')
  await button(page, '15 min').click()
  await button(page, 'Run payroll').click()
  await advance(page)
  await button(page, '15:48').click()
  await button(page, 'Run payroll').click()
  await advance(page)
  await button(page, 'Compare 2 runs').click()
  const dialog = page.getByRole('dialog')
  await expect(dialog.getByRole('row').nth(1)).toContainText('16:08 · late')
  await expect(dialog.getByRole('row').nth(2)).toContainText('15:53 · on time')
  expect(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
  await page.keyboard.press('Escape')
  await page.reload()
  await expect(button(page, 'Compare 2 runs')).toHaveCount(0)
})
test('review directions have stable URLs, arrow navigation and usable entry points', async ({
  page,
}) => {
  await page.goto('/prototype?variant=B')
  if (process.env.TEST_PREVIEW) {
    await expect(page.getByText('Page not found')).toBeVisible()
    await expect(button(page, 'Next variant')).toHaveCount(0)
    return
  }
  await expect(page.getByRole('heading', { name: /Which decision/ })).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(page).toHaveURL(/variant=C$/)
  await page.reload()
  await expect(page.getByText('C · Lab')).toBeVisible()
  await button(page, 'Next variant').click()
  await expect(page).toHaveURL(/variant=A$/)
  await page.getByText('Explore the curriculum').click()
  await expect(page).toHaveURL(/map$/)
})
test('the chapter links leave controls visible on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 720 })
  await guest(page, '01.03')
  const chapter = page.getByRole('navigation', { name: 'Essay sections' })
  for (const [name, id] of [
    ['Experiment', 'decision'],
    ['Trade-off', 'trade-off'],
    ['New case', 'practice'],
    ['Takeaway', 'end'],
  ]) {
    await chapter.getByRole('link', { name }).click()
    await expect(page).toHaveURL(new RegExp('#' + id + '$'))
    await expect(page.locator('#' + id)).toBeInViewport()
    const bar = await chapter.boundingBox()
    const block = await page.locator('#' + id).boundingBox()
    expect(block!.y).toBeGreaterThanOrEqual(bar!.y + bar!.height - 1)
    expect(block!.y).toBeLessThan(720)
  }
})
test('continuing midway through the sample preserves the route and waits for the reader', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await button(page, 'Ask the primary').click()
  await page.getByText('Continue this lesson').click()
  await expect(page.locator('.route-example')).toContainText('goes back to the primary')
  await advance(page, 1)
  await expect(page.getByText('At 0 ms, the primary reads v42.')).toBeVisible()
  await advance(page, 1)
  await expect(page.getByText('8 Maple St · v42 in 120 ms')).toBeVisible()
  await expect(button(page, 'Read from the replica')).toBeVisible()
})

test('guided and full essay views share temporary notes', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await guest(page, '01.01?view=guided')
  await page.getByText('Open experiment').click()
  await button(page, 'Try every 15 minutes').click()
  await advance(page)
  await page.getByText('Explain the trade-off').click()
  await expect(page.locator('aside dl')).toContainText('15:53')
  await page.getByText('Try a new case').click()
  const note = 'Find out when key pickup starts.'
  await page.locator('#note').fill(note)
  await page.getByText('Full essay').click()
  await expect(page.locator('#note')).toHaveValue(note)
  await page.getByText('Guided view').click()
  await expect(page.locator('#note')).toHaveValue(note)
  await page.getByText('Lesson 3 · Stocks and flows').click()
  await expect(page).toHaveURL(/01.03\?view=guided$/)
})

for (const [id, steps, initial, previous] of [
  ['01.01', 2, '16:00', '15:59'],
  ['01.03', 4, 'Day 20', 'Day 19'],
  ['05.08', 2, '112 ms', '100 ms'],
  ['05.11', 2, 'Database', 'Worker'],
] as const) {
  test('inspect two runs of ' + id + ' with the keyboard', async ({ page }, info) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.setViewportSize({ width: 320, height: 680 })
    await guest(page, id + '?view=guided#decision')
    for (let i = 0; i < 2; i++) {
      if (id === '05.08')
        await button(page, i ? 'Read from the primary' : 'Read from the replica').click()
      else await page.locator('.presets button').nth(i).click()
      await advance(page, steps)
      if (!i && id === '05.08') await expect(button(page, 'Read from the primary')).toBeVisible()
    }
    await button(page, 'Compare 2 runs').click()
    const dialog = page.getByRole('dialog')
    await expect(dialog.getByRole('row')).toHaveCount(3)
    expect
      .soft(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth), 'table fits')
      .toBe(true)
    await button(page, 'Step through').click()
    const range = dialog.getByRole('slider')
    await expect(range).toHaveAttribute('aria-valuetext', initial)
    await range.press('ArrowLeft')
    await expect(range).toHaveAttribute('aria-valuetext', previous)
    await button(page, 'Next point').click()
    await expect(range).toHaveAttribute('aria-valuetext', initial)
    await expect(dialog.getByRole('listitem')).toHaveCount(2)
    expect
      .soft(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth), 'explorer fits')
      .toBe(true)
    if (process.env.CAPTURE) await dialog.screenshot({ path: info.outputPath(id + '.png') })
    await button(page, 'Outcomes').click()
    await expect(dialog.getByRole('row')).toHaveCount(3)
    await page.keyboard.press('Escape')
    await expect(button(page, 'Compare 2 runs')).toBeFocused()
  })
}

test('sharing a guided step and drafting a report leave the learner’s note private', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 680 })
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', { value: undefined }),
  )
  await guest(page, '01.03?view=guided#practice')
  await page.locator('#note').fill('My private note about another shipment')
  await button(page, 'Copy lesson link').click()
  const link = page.getByLabel('Lesson link')
  await expect(link).toHaveValue(page.url())
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  await button(page, 'Report a bug').click()
  expect(await page.getByRole('dialog').evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
    true,
  )
  const body = page.getByRole('textbox', { name: 'Message' })
  await expect(body).toHaveValue(/Lesson 3 · Stocks and flows\n.*01\.03\?view=guided#practice/)
  await expect(body).not.toHaveValue(/private note/)
  await button(page, 'Copy draft').click()
  await expect(page.getByText('Select and copy the draft above.')).toBeVisible()
  await page.keyboard.press('Escape')
  await page.getByRole('navigation', { name: 'Guided lesson' }).getByText('Experiment').click()
  await expect(link).toHaveValue(page.url())
})

test('lesson numbers are local to the discipline while links keep their curriculum IDs', async ({
  page,
}) => {
  await guest(page, '05.08')
  const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' })
  for (const [id, label, section] of [
    ['01.01', 'Lesson 1 · Requirements elicitation', '01'],
    ['01.03', 'Lesson 3 · Stocks and flows', '01'],
    ['05.08', 'Lesson 8 · Replication lag', '05'],
    ['05.11', 'Lesson 11 · Retry amplification', '05'],
  ] as const) {
    await page.goto('/lesson/' + id)
    const current = breadcrumb.locator('[aria-current="page"]')
    await expect(current).toHaveText(label)
    await expect(breadcrumb.getByRole('link')).toHaveAttribute('href', '/map#section-' + section)
    for (const width of [1440, 1024, 375, 320]) {
      await page.setViewportSize({ width, height: 800 })
      await expect(current).toBeInViewport()
      expect(await breadcrumb.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
    }
  }
  await breadcrumb.getByRole('link').click()
  await expect(page).toHaveURL(/map#section-05$/)
  await expect(page.locator('.lesson-row > .mono')).toHaveText([
    'Lesson 1',
    'Lesson 3',
    'Lesson 8',
    'Lesson 11',
  ])
  for (const path of ['/', '/map', '/recap/01', '/recap/05']) {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible()
    expect(await page.locator('body').innerText()).not.toMatch(/\b0[15]\.\d{2}\b/)
  }
})

test('the discipline table offers takeaways and direct links', async ({ page }) => {
  await page.goto('/recap/01')
  const table = page.getByRole('table', { name: 'Lessons' })
  await expect(table.getByRole('columnheader')).toHaveText(['Lesson', 'Duration', 'Action'])
  await expect(page.getByText('9 min total')).toBeVisible()
  await expect(table.locator('time')).toHaveText(['5 min', '4 min'])
  await table.getByRole('button', { name: /Stocks and flows/ }).click()
  await expect(table.getByText('Key takeaway').filter({ visible: true })).toBeVisible()
  await table.getByRole('link', { name: 'Open Stocks and flows' }).click()
  await expect(page).toHaveURL('/lesson/01.03')
})
