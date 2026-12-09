import { defineConfig, devices } from '@playwright/test';

const DEMO_MODE =
  process.env.ERZA_EMAIL === 'test@example.com' &&
  process.env.ERZA_PASSWORD === 'placeholder-password';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: process.env.ERZA_BASE_URL || 'https://dev.erza.ai',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'auth',
      testMatch: /auth\.auto\.spec\.ts/,
    },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      dependencies: ['auth'],
      testMatch: /e2e\.authenticated\.spec\.ts/,
    },
    {
      name: 'iphone',
      use: { ...devices['iPhone 13'] },
      testMatch: /mobile\.spec\.ts/,
    },
    {
      name: 'pixel',
      use: { ...devices['Pixel 5'] },
      testMatch: /mobile\.spec\.ts/,
    },
  ],
});
