# Playwright UI test framework

The user gives a list of test cases. The URL and credentials are already in `.env`. Build only the page
objects, utilities and specs those test cases need, then run them against the live app.

If this file conflicts with `README.md` or a skill in `.claude/skills/`, follow this file. The README
describes an older version of the app, so do not take locators, URLs or page flows from it.

## Inspect the live app first

- The app is newly built. Do not assume any locator, label, URL or page flow, and do not restore or copy
  files from git history.
- Before writing each page object, open the real page with a Playwright script and read its accessibility
  snapshot: headings, labels, buttons, links, required fields and validation rules. Log in to inspect the
  pages behind login. Delete the inspection scripts when finished.
- Prefer `getByRole` and `getByLabel`, then `getByPlaceholder` or `getByTestId`. Use a stable CSS selector
  only if none of those work. Do not use XPath or generated ids.

## Framework

- JavaScript (CommonJS), `@playwright/test`, `dotenv`, Page Object Model, Chromium only.
- `pages/`: a `BasePage` and one class per screen. Keep all locators here, not in the specs.
- `utils/`: a generator for unique, realistic test data. Company names read like real businesses with a
  short number to keep them unique, such as `Bluepeak Technologies 4821`, not timestamps or random
  hashes. Employees get ordinary person names. Emails are readable, match the name and use
  `@example.com`, such as `admin.bluepeak4821@example.com`.
- `tests/`: one numbered spec per test case. Use `test.step` for each stage and Playwright's auto-waiting
  assertions. Do not use fixed waits.
- `.env` (git-ignored): the user creates it with `BASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`,
  `COMPANY_NAME`, `COMPANY_EMAIL`, `COMPANY_PASSWORD` and `HEADLESS`. Do not create, edit, open or print it; load it
  with `dotenv` in scripts, including inspection scripts. Never put a password in code or commit it. Fail
  with a clear message if a value is missing, and ask the user to add it.
- `playwright.config.js` and `package.json` are left over from the older version. Update them before the
  first run:
  - Config: a single `chromium` project that runs every spec, 1 worker, 0 retries, 90s timeout, list and
    HTML reporters, screenshot on failure, trace off. Read `BASE_URL` and `HEADLESS` from `.env`, with no
    default URL. Remove the reference to `utils/redactReporter.js`, which no longer exists.
  - Scripts: keep only `test` (`playwright test`) and `report`.

## Run

- Install the dependencies and Chromium if they are missing.
- Run each spec as you finish it with `npx playwright test <file>`, then run `npm test` once for all.
- Tests that create data make real records that are not removed. Run them only when the user has approved
  it, and only as often as needed. Do not edit or delete existing records.
- If a test fails, inspect the live page again and fix the root cause. Do not weaken or skip an assertion
  to make it pass.
- If the app itself is broken or a feature is missing, stop and say exactly what is wrong. Do not work
  around it.
- Do not add tests that were not requested, change CI, or commit or push unless asked.
- Once `npm test` passes, replace `README.md` with a fresh one written from the current tests: what each
  spec covers and whether it creates data, setup and `.env` values, commands, project structure and what
  CI runs. Carry nothing over from the old README without checking it against the code, and include no
  passwords. Do not write it while any test is failing.
- Finish with the actual test results, the files created and a one-line explanation of each test.
