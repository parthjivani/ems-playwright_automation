---
name: debug-failure
description: Find the root cause of a failing or flaky Playwright test in this EMS framework. Use when a test fails, times out, passes only on retry, or the user shares an error or report from a run.
---

# Debug a failing test

## Safety rules

- `05-create-company` and `06-create-employee` create real records that are never removed. Ask before
  running either, including indirectly through `npm run test:all`, `test:e2e`, `test:company`,
  `test:employee`, or a `playwright test` command with no `--project`.
- The `employee` project depends on `company`, so running it also runs 05. Add `--no-deps` to run 06
  alone against the stored company.
- Traces, screenshots, `error-context.md`, `.env` and `test-data/companyData.json` can hold real
  passwords. Never copy a password into a reply, a file or a command.
- Do not pass `--reporter`: it replaces the configured reporters, including `redactReporter.js`.
- Do not pass `--trace` to the `chromium-authenticated` project: its traces are off because they
  would store the admin password.

## Steps

1. **Collect the evidence before rerunning.** A new run overwrites `test-results/`. Read the error,
   then `error-context.md` and the screenshot in the failed test's folder.
2. **Read the code path:** the spec, the page objects it calls, any fixture in `utils/fixtures.js`,
   and the project settings in `playwright.config.js`.
3. **Classify the failure:**

   | Sign | Likely cause |
   |---|---|
   | Signed-in tests skipped, or 05 fails at once | Admin credentials not set in `.env` |
   | Locator times out or matches several elements | The UI changed, or the locator is too loose |
   | "a test tried to modify data" | The write block in `signedInPage` aborted a request |
   | "Company credentials ..." or "Credentials file ..." | 05 has not run, or `companyData.json` is invalid |
   | 06 cannot sign in | Stored password or `passwordIsTemporary` is out of date, or `BASE_URL` changed |
   | Navigation or many tests fail together | The environment at `BASE_URL` is down or slow |
   | Passes on retry | Timing, or dependence on existing data |

4. **Reproduce with the narrowest command**, for read-only specs:

   ```bash
   npx playwright test tests/03-companies.auth.spec.js --project=chromium-authenticated --retries=0
   npx playwright test tests/01-login.spec.js --project=chromium -g "test title"
   ```

   For an intermittent failure, add `--repeat-each=5` (read-only specs only).
5. **State the root cause** and whether it is a test defect, an application defect, test data or the
   environment. Quote the evidence. If you could not confirm it, say so.
6. **Fix only when the cause is in the test code**, then rerun the same command to verify. Report an
   application defect instead of changing the test to hide it.

## Do not

- Add `waitForTimeout`, raise timeouts or add retries to make a failure go away.
- Weaken or delete an assertion, or skip the test.
- Remove the write block in `utils/fixtures.js`.
