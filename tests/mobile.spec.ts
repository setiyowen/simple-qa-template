/**
 * Mobile smoke tests — public pages only (no login required).
 *
 * Runs on:
 *   - iphone (iPhone 13 viewport, iOS Safari user agent)
 *   - pixel  (Pixel 5 viewport, Android Chrome user agent)
 *
 * These always run in CI (including demo mode with placeholder creds),
 * so they keep the portfolio green without a real account.
 */
import { test, expect } from '@playwright/test';

const deviceName = test.info().project.name;

test.describe(`Mobile smoke (${deviceName})`, () => {
  test('landing page loads and has no horizontal overflow', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Page actually rendered something (not a blank error page)
    const bodyText = (await page.locator('body').innerText()).trim();
    expect(bodyText.length).toBeGreaterThan(20);

    // No horizontal scroll on mobile viewport = responsive layout
    const overflow = await page.evaluate(() => {
      const doc = document.documentElement;
      return doc.scrollWidth > window.innerWidth + 2; // 2px tolerance
    });
    expect(overflow, 'horizontal overflow detected').toBe(false);
  });

  test('sign-in form is tappable on mobile', async ({ page }) => {
    await page.goto('/en/signin');
    await page.waitForLoadState('networkidle');

    // Email + password inputs visible in the mobile viewport
    const email = page.locator('input[type="email"], input[autocomplete="email"]').first();
    const password = page.locator('input[type="password"]').first();
    await expect(email).toBeVisible();
    await expect(password).toBeVisible();

    // Inputs are actually tappable (not hidden behind a nav/overlay)
    await email.click();
    await email.fill('test@example.com');
    expect(await email.inputValue()).toBe('test@example.com');
  });

  test('sign-up page reachable on mobile', async ({ page }) => {
    await page.goto('/en/signup');
    await page.waitForLoadState('networkidle');
    expect(page.url()).toContain('/signup');
    const bodyText = (await page.locator('body').innerText()).trim();
    expect(bodyText.length).toBeGreaterThan(20);
  });

  test('viewport meta tag present (mobile scaling)', async ({ page }) => {
    await page.goto('/en/signin');
    const meta = page.locator('meta[name="viewport"]');
    await expect(meta).toBeVisible();
    const content = await meta.getAttribute('content');
    expect(content).toContain('width=device-width');
  });
});
