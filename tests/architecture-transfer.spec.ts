import { expect, test } from '@playwright/test'

test.use({ viewport: { width: 320, height: 760 }, contextOptions: { reducedMotion: 'reduce' } })

test('changing only Requests changes the malformed recovery but leaves a lost reply unchanged', async ({
  page,
}) => {
  await page.goto('/curriculum/architecture/library-compatibility')
  const lab = page.locator('#exercise-reopen-order')
  const account = lab.getByRole('status')
  const version = (name: string) => lab.getByRole('button', { name }).press('Enter')
  await expect(account).toContainText('£50')
  await version('2.26.0')
  await expect(account).toContainText('Only JSON matches')
  await expect(account).toContainText('£25')
  await version('2.27.0')
  await expect(account).toContainText('£50')
  await lab.getByRole('combobox', { name: 'First failure' }).click()
  await page.getByRole('option', { name: 'Reply lost after sale' }).click()
  await version('2.26.0')
  await expect(account).toContainText('No reply reached the decoder')
  await expect(account).toContainText('£50')
  await lab.getByRole('checkbox').press('Space')
  await version('2.27.0')
  await expect(account).toContainText('Reuse A41')
})

test('the response can include proof of acceptance only after the direct call', async ({
  page,
}) => {
  await page.goto('/curriculum/architecture/asynchronous-handoffs')
  const lab = page.locator('#exercise-reply-clocks')
  const status = lab.getByRole('status')
  const choose = (name: string) => lab.getByRole('button', { name }).press('Enter')
  await choose('Stopped')
  await expect(status).toContainText('Saved · Receipt pending')
  await choose('After acceptance')
  await expect(status).toContainText('Receipt accepted #81')
  await expect(status).toContainText('missing the target by 60 ms')
  await choose('On commit')
  await expect(status).toContainText('M7 stays pending')
})
