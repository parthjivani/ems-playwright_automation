---
name: review-tests
description: Review Playwright specs, page objects and utilities in this EMS framework against its conventions. Use when the user asks to review tests or page objects, or wants a check on newly added or changed test code.
---

# Review test code

Review the files the user names. If none are named, review `tests/`, `pages/`, `utils/` and
`playwright.config.js`. Read the code only: do not run tests, and do not edit unless asked.

## Checklist

**Is the test run at all**
- Each spec matches a `testMatch` in `playwright.config.js`. A file that matches none never runs and
  raises no error.
- No `test.only`, and no unexplained `test.skip` or `test.fixme`.

**Data safety**
- Signed-in read-only specs are named `*.auth.spec.js` and use `signedInPage`.
- Specs that write data are in their own project with `retries: 0`.
- Created records come from `utils/testDataGenerator.js` so they can be identified.
- Read-only specs never click controls that change data, such as "Disable company" or
  "Reset administrator password".

**Secrets**
- Credentials come from `.env` or `utils/dataManager.js`, never from literals.
- Assertions and error messages cannot print a password.
- `redactReporter.js` stays first in the reporter list and covers any new kind of secret.

**Reliability**
- No `waitForTimeout` or `networkidle`.
- Role and label locators; no generated ids, XPath or long CSS chains.
- Web-first assertions (`await expect(locator)...`), not a one-time read followed by a check.
- Every Playwright call that returns a promise is awaited.
- Response waits are registered before the action that triggers them.
- No dependence on list order or existing data without a check that fails clearly.

**Assertion strength**
- Each test would fail if the feature broke. Watch for assertions that pass on an empty list or an
  unchanged page.
- Negative tests are tagged `@negative`.

**Structure**
- Locators live in screen classes that extend `BasePage`; workflow classes combine them.
- Messages and fixed test data live in `test-data/testData.json`.
- `README.md` matches the specs, scripts and variables.

## Report

List findings from most to least severe. For each give the file and line, what goes wrong and in
which situation, and the suggested fix. Report only what you confirmed in the code, and keep style
preferences separate from defects. If there are no findings, say so.
