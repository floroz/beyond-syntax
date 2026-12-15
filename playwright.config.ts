import { defineConfig } from '@playwright/test'

const built = process.env.TEST_PREVIEW === '1'
const baseURL = built ? 'http://127.0.0.1:4173' : 'http://127.0.0.1:5173'

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  workers: 2,
  use: {
    baseURL,
    channel: process.env.BROWSER_CHANNEL || 'chrome',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: built ? 'npm run preview -- --port 4173 --strictPort' : 'npm run dev',
    url: baseURL,
    reuseExistingServer: !built,
  },
})
