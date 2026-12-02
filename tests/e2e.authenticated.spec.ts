/**
 * Authenticated E2E tests
 *
 * Demo mode: all tests skip (empty storageState means no real session).
 */
import { test, expect } from '@playwright/test';

const EMAIL = process.env.ERZA_EMAIL || '';
const PASSWORD = process.env.ERZA_PASSWORD || '';
const DEMO = EMAIL === 'test@example.com' && PASSWORD === 'placeholder-password';

const suite = DEMO
  ? (title: string, fn: () => void) => test.describe.skip(title, fn)
  : (title: string, fn: () => void) => test.describe(title, fn);

suite('Dashboard', () => {
  test('navigates', async ({ page }) => {
    await page.goto('/en/dashboard');
    await page.waitForLoadState('networkidle');
    expect(page.url()).not.toContain('/signin');
  });
});

suite('Article List', () => {
  test('page exists', async ({ page }) => {
    await page.goto('/en/article');
    expect(page.url()).not.toContain('/signin');
  });
});
