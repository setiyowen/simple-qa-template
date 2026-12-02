/**
 * Auto-login (with auto-signup fallback)
 *
 * Demo mode (placeholder creds): skip auth, write empty storageState.
 */
import { test, type Page, type BrowserContext } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

mkdirSync(join(process.cwd(), '.auth'), { recursive: true });

const EMAIL = process.env.ERZA_EMAIL || '';
const PASSWORD = process.env.ERZA_PASSWORD || '';
const BASE = process.env.ERZA_BASE_URL || 'https://dev.erza.ai';
const DEMO = EMAIL === 'test@example.com' && PASSWORD === 'placeholder-password';

if (DEMO) {
  console.log('ℹ️ Demo mode — skipping auth');
  writeFileSync('.auth/user.json', JSON.stringify({ cookies: [], origins: [] }, null, 2));
}

async function isLoggedIn(page: Page): Promise<boolean> {
  await page.goto(`${BASE}/en/dashboard`, { waitUntil: 'domcontentloaded' }).catch(() => {});
  await page.waitForTimeout(1500);
  const bounced = page.url().includes('/signin') || page.url().includes('/signup');
  const hasForm = await page.locator('text=/Welcome back|Sign in/i').count();
  return !bounced && hasForm === 0;
}

async function doLogin(page: Page): Promise<boolean> {
  await page.goto(`${BASE}/en/signin`);
  await page.waitForSelector('input[type="email"], input[autocomplete="email"]', { timeout: 30000 });
  await page.locator('input[type="email"], input[autocomplete="email"]').first().fill(EMAIL);
  await page.locator('input[type="password"]').first().fill(PASSWORD);
  await page.locator('button[type="submit"]').first().click();
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(1500);
  return isLoggedIn(page);
}

async function saveSession(context: BrowserContext): Promise<void> {
  await context.storageState({ path: '.auth/user.json' });
  console.log('💾 Saved .auth/user.json');
}

test('auto login', async ({ page, context }) => {
  if (DEMO) return;
  if (!EMAIL || !PASSWORD) throw new Error('Set ERZA_EMAIL + ERZA_PASSWORD env vars');
  if (await doLogin(page)) { console.log('✅ Login OK'); await saveSession(context); return; }
  // Fallback signup omitted for simplicity — add as needed
  throw new Error(`Auth failed for ${EMAIL}`);
});
