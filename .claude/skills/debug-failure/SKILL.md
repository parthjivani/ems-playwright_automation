---
name: debug-failure
description: Find the root cause of a failing or flaky Playwright test in this framework. Use when a test fails, times out, fails only sometimes, or the user shares an error or report from a run.
---

# Debug a failing test

`CLAUDE.md` holds the rules for inspecting the app, data safety and running tests. Follow it.

## Safety rules

- Ask before rerunning a test that creates data, including through `npm test`, which runs every spec.
- Screenshots, `error-context.md` and reports can show credentials or data from the app. Never copy a
  password into a reply, a file or a command.

## Steps

1. **Collect the evidence before rerunning.** A new run overwrites `test-results/`. Read the error,
   then `error-context.md` and the screenshot in the failed test's folder.
2. **Read the code path:** the spec, the page objects and utilities it calls, and
   `playwright.config.js`.
3. **Inspect the live page again** where the test failed, and compare it with the locator or the
   expected result. Delete the inspection script afterwards.
4. **Classify the failure:**

   | Sign | Likely cause |
   |---|---|
   | Message about a missing setting | A value is not set in `.env`; ask the user to add it |
   | Locator times out or matches several elements | Wrong or loose locator, or the page changed |
   | Fails only after an earlier run | Test data is not unique, or depends on existing records |
   | Navigation or many tests fail together | The app at `BASE_URL` is down or slow |
   | Fails only sometimes | Timing: an assertion or action does not wait for the right state |

5. **Reproduce with the narrowest command**, when it is safe to rerun:

   ```bash
   npx playwright test <file> -g "test title"
   ```

   For an intermittent failure in a test that creates no data, add `--repeat-each=5`.
6. **State the root cause** and whether it is a test defect, an application defect, test data or the
   environment. Quote the evidence. If you could not confirm it, say so.
7. **Fix only when the cause is in the test code**, then rerun to verify. If the app is broken or a
   feature is missing, stop and say exactly what is wrong.

## Do not

- Add `waitForTimeout`, raise timeouts or add retries to make a failure go away.
- Weaken or delete an assertion, or skip the test.
- Work around an application defect.
