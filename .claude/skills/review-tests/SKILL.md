---
name: review-tests
description: Review Playwright specs, page objects and utilities in this framework against its conventions. Use when the user asks to review tests or page objects, or wants a check on newly added or changed test code.
---

# Review test code

Review the files the user names. If none are named, review `tests/`, `pages/`, `utils/` and
`playwright.config.js`. Read the code only: do not run tests, and do not edit unless asked.

The conventions are in `CLAUDE.md`. Check the code against it, and against the points below.

## Checklist

**Is the test run at all**
- The single `chromium` project picks up every spec.
- No `test.only`, and no unexplained `test.skip` or `test.fixme`.

**Data safety and secrets**
- Created data is unique and comes from the generator in `utils/`.
- No test edits or deletes existing records, or creates a company.
- Settings come from `.env` through `dotenv`, never from literals, and a missing value fails with a
  clear message.
- Assertions, step titles and error messages cannot print a password.

**Reliability**
- No `waitForTimeout` or `networkidle`.
- Locators are in `pages/`, preferably by role or label; no generated ids or XPath.
- Web-first assertions (`await expect(locator)...`), not a one-time read followed by a check.
- Every Playwright call that returns a promise is awaited.
- Response waits are registered before the action that triggers them.
- No dependence on list order or existing data without a check that fails clearly.

**Assertion strength**
- Each test would fail if the feature broke. Watch for assertions that pass on an empty list or an
  unchanged page.

**Consistency**
- If `README.md` has been rewritten for the current tests, it matches the specs, scripts and
  variables.

## Report

List findings from most to least severe. For each give the file and line, what goes wrong and in
which situation, and the suggested fix. Report only what you confirmed in the code, and keep style
preferences separate from defects. If there are no findings, say so.
