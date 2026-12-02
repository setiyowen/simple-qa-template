# QA Template

Simple Playwright E2E with demo mode — CI stays green without real credentials.

## Demo Mode (default)

Set these secrets (or env vars):
```
ERZA_EMAIL=test@example.com
ERZA_PASSWORD=placeholder-password
```
→ auth step skips, e2e tests skip. CI green for portfolio.

## Real Mode

Replace secrets with a working account:
```
ERZA_EMAIL=your@email.com
ERZA_PASSWORD=your-password
ERZA_BASE_URL=https://dev.erza.ai   # optional, default is above
```
→ auto-login → .auth/user.json → authenticated E2E runs.

## Run locally

```bash
npm install
npx playwright install chromium
npm run test:all          # auth + e2e
npm run test:e2e          # chromium project only
```

## Structure

```
tests/
  auth.auto.spec.ts       # login form fill, saves .auth/user.json
  e2e.authenticated.spec.ts  # placeholder; add your tests here
playwright.config.ts      # projects: auth → chromium
.github/workflows/qa.yml  # CI on push PR main
.env.example              # copy to .env and fill secrets
```
