# EMS Playwright framework

UI tests for the Employee Management System: JavaScript (CommonJS), Playwright, Page Object Model.

## Rules

- Before writing a test, read `playwright.config.js`, `package.json`, `pages/` and `utils/`. Reuse the
  existing page objects, data generator, data manager and credentials helper.
- Write specs from the current code. Do not restore or copy old specs from git history.
- Keep locators in `pages/`, not in specs. Prefer role and label locators.
- Use `test.step` for each stage of a flow. Do not use fixed waits.
- When adding tests, change existing framework files only if the live app proves them wrong, and
  report what changed.
- In tests that create data, fail with a clear message if the admin credentials are missing. Do not skip.
- `.env` is already configured. Do not open, change or print it, and never put a password in code.
- Do not add tests that were not requested. Do not commit or push unless asked.

## Run

- Login: `npx playwright test --project=chromium`
- Company, then employee: `npm run test:e2e`

The company and employee tests create real records that are not removed. Run them only when the user
has approved it, and only as often as needed.

If a test fails, fix the root cause and do not weaken the assertion. Finish by reporting the actual
results and briefly explaining each new test.
