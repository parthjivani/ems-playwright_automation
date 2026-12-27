---
name: create-test
description: Create a new Playwright test case in this EMS framework, following its Page Object Model and data-safety conventions. Use when the user asks to add, write or create a test, test case or scenario.
---

# Create a test case

The user describes a feature or scenario, for example `/create-test search employees by code`.

## Safety rules

- Ask before running anything that creates or changes data: `05`, `06`, a new writing spec,
  `npm run test:all`, `test:e2e`, `test:company`, `test:employee`, or a `playwright test` command
  with no `--project`.
- Never hard-code, print or commit a password. Do not open or quote `.env` or
  `test-data/companyData.json`.

## Steps

1. **Understand the request.** You need the feature, the steps, the expected result and whether it is
   signed out, signed in and read-only, or changes data. Ask only for what you cannot work out from
   the request and the code.
2. **Read** `README.md`, `playwright.config.js` and the related specs and page objects. If the
   scenario is already covered, say so.
3. **Propose** the test cases as a short list: name, spec file, project, expected result and whether
   it changes data. Include useful negative cases. Wait for the user's approval.
4. **Write** the tests, following the conventions below.
5. **Run** only the new read-only tests, for example
   `npx playwright test <file> --project=chromium-authenticated -g "<test name>"`. Do not guess that a
   locator works: if a test was not run, say so. For failures, follow the `debug-failure` skill.
6. **Update** the test table, the counts and the Tests badge in `README.md`.
7. **Report** the files changed, the test results and anything not run. Do not commit or push.

## Conventions

**Page objects**
- Locators and actions go in `pages/`, in classes that extend `BasePage`. Reuse existing classes and
  methods before adding new ones.
- Prefer role and label locators. No fixed waits, and no generated ids such as `_r_0_`.

**Specs**
- Add to the existing spec for the feature; otherwise create `tests/NN-name.spec.js` with the next
  number.
- Tag negative tests `@negative`.
- Put expected messages and negative scenarios in `test-data/testData.json`, and generate unique
  values with `utils/testDataGenerator.js`. Created records keep the `QA-Auto` or `qa.` prefix.

**Projects**
A spec that matches no `testMatch` never runs and raises no error.

| Kind | What it needs |
|---|---|
| Signed in as System Administrator, read-only | Name it `*.auth.spec.js` and use `signedInPage` from `utils/fixtures.js`, which aborts writes |
| Signed out | Add to `01-login.spec.js`, or widen the `chromium` project's `testMatch` |
| Creates or changes data | Its own project in `playwright.config.js` with `retries: 0` |
| Needs a company administrator (employee screens) | Credentials from `getCompanyCredentials()`, a project that depends on `company`, and no write blocking |

CI runs the `chromium` and `chromium-authenticated` projects on every push, so tests added there must be
safe to run against the live environment.
