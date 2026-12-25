# EMS UI Automation

Playwright + JavaScript tests for the Employee Management System, built with the Page Object Model.

## Tests

All specs are in `tests/`, numbered in execution order. `npm run test:all` runs them all.

| File | Covers | Tests | Changes data |
|---|---|---|---|
| `01-login.spec.js` | Login page, validation, rejected logins, access control | 9 | No |
| `02-session.auth.spec.js` | Signed-in session, reload, sign out | 3 | No |
| `03-companies.auth.spec.js` | Companies list, search, filters, details, edit form | 5 | No |
| `04-forms.auth.spec.js` | Add company and change password forms | 4 | No |
| `05-create-company.spec.js` | Admin creates a company, stores its credentials, signs out | 1 | **Creates a company** |
| `06-create-employee.spec.js` | Company administrator replaces the temporary password, adds an employee, signs out | 1 | **Creates an employee** |

Negative tests are tagged `@negative` and run with the rest. Created records are not removed.
Below, Test 1 is `05-create-company` and Test 2 is `06-create-employee`.

## Setup

Requires Node.js (LTS).

```bash
npm install
npx playwright install chromium
```

Copy `.env.example` to `.env` and fill it in.

| Variable | Purpose | Default |
|---|---|---|
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | System Administrator account | none: signed-in read-only tests are skipped, Test 1 fails |
| `BASE_URL` | Target environment | `https://ems-production-2a7258b4.up.railway.app` |
| `HEADLESS` | `false` shows the browser | headless |
| `BROWSER_CHANNEL` | `chrome` uses the installed Google Chrome | bundled Chromium |

## Running

```bash
npm run test:all        # everything, 01 to 06, CREATES DATA
npm test                # read-only checks, 01 to 04
npm run test:e2e        # Test 1 then Test 2
npm run test:company    # Test 1 only
npm run test:employee   # Test 2 only, using the stored company
npm run test:headed     # read-only checks, visible browser
npm run test:debug      # read-only checks, step-through debugger
npm run test:ui         # Playwright UI mode
npm run report          # open the HTML report
```

`test:e2e` orders the tests with a Playwright project dependency: if Test 1 fails, Test 2 does not
run.

## Structure

```
pages/    LoginPage, DashboardPage, CompanyPage, EmployeePage, CommonPage
          plus the screen classes that hold their locators, and BasePage
tests/    01 to 06 specs
utils/    testDataGenerator, dataManager, testUtils, fixtures, redactReporter
archive/  earlier files, not run
```

There is no separate dashboard screen: the administrator lands on Companies, a company
administrator on Employees.

## Credentials and reports

- Test 1 writes `test-data/companyData.json` (git-ignored, plain text) and replaces it on each run.
  Test 2 stores the new password there after the first sign-in.
- `utils/redactReporter.js` masks passwords in report step titles, errors and text attachments.
- A failed run keeps a screenshot, video and trace. **The trace contains the typed passwords,
  including the admin password**, and is embedded in the HTML report. Do not share either.
