---
name: create-test
description: Create Playwright test cases in this framework from the user's list, with the page objects and utilities they need. Use when the user asks to add, write or create a test, test case or scenario.
---

# Create test cases

The user gives one or more test cases, for example `/create-test search for an employee by name`.

`CLAUDE.md` holds the rules for inspecting the app, the framework, data safety and running tests.
Follow it; this skill only gives the order of work.

## Steps

1. **Understand the request.** For each test case you need the steps, the expected result and whether
   it creates or changes data. Ask only for what you cannot work out from the request, the code and
   the live app.
2. **Read** `playwright.config.js` and any specs, page objects and utilities already there. If a case
   is already covered, say so. Do not take locators or flows from `README.md`.
3. **Set up** what is missing, as `CLAUDE.md` describes: dependencies, Chromium, the config and the
   `package.json` scripts.
4. **Get approval for data.** If a case creates real records, ask before running it.
5. **Inspect the live page** for each screen involved, before writing its page object.
6. **Write** only what these cases need: page objects in `pages/`, helpers in `utils/` and one
   numbered spec per case in `tests/`. Reuse existing classes and methods first.
7. **Run** each spec with `npx playwright test <file>`, then `npm test` once for all. `npm test` runs
   every spec, so it needs the same approval if any spec creates data. For failures, follow the
   `debug-failure` skill.
8. **Write `README.md`** as `CLAUDE.md` describes, only once `npm test` passes.
9. **Report** the actual results, the files created or changed, one line per test and anything not
   run. Do not commit or push.
