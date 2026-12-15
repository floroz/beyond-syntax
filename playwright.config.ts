import { defineConfig } from '@playwright/test'

const browser = process.env.BROWSER_CHANNEL || 'chrome'
const engine = browser === 'webkit' || browser === 'firefox' ? browser : 'chromium'

const built = process.env.TEST_PREVIEW === '1'
const baseURL = built ? 'http://127.0.0.1:4173' : 'http://127.0.0.1:5173'

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  workers: 2,
  use: {
    baseURL,
    browserName: engine,
    channel: engine === 'chromium' ? browser : undefined,
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: built ? 'npm run preview -- --port 4173 --strictPort' : 'npm run dev',
    url: baseURL,
    reuseExistingServer: !built,
  },
})
