# Employee Management System UI tests

Playwright tests for the Employee Management System, written in JavaScript with the Page Object Model.
They run in Chromium.

## Tests

| Spec | What it checks | Creates data |
|---|---|---|
| `tests/01-verify-company.spec.js` | The administrator signs in, finds `COMPANY_NAME` (exact name) in the company list, signs out and sees the login page. Fails if the company is not listed. | No |
| `tests/02-create-employee.spec.js` | The company signs in, adds an employee with generated data, checks the details page and the employee list, signs out and sees the login page. | **Yes** |

> **Warning:** every run of `02` creates a real employee, which is not removed.

## Setup

Requires [Node.js](https://nodejs.org) (LTS).

```bash
npm install
npx playwright install chromium
```

Copy `.env.example` to `.env` (git-ignored) and fill it in. The company must already exist.

| Variable | Value |
|---|---|
| `BASE_URL` | Address of the application |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | System administrator account |
| `COMPANY_NAME` | Company that `01` looks for, exactly as listed |
| `COMPANY_EMAIL`, `COMPANY_PASSWORD` | Sign-in of the company that `02` adds employees to |
| `HEADLESS` | `false` shows the browser; anything else runs headless |

A missing value stops the run with a message that names it.

## Commands

| Command | What it does |
|---|---|
| `npm test` | Runs both specs in order (creates one employee) |
| `npx playwright test tests/01-verify-company.spec.js` | Runs the company check only |
| `npx playwright test tests/02-create-employee.spec.js` | Runs the employee test only (creates one employee) |
| `npm run report` | Opens the HTML report of the last run |

Runs use one worker, no retries and a 90-second timeout per test. A screenshot is saved when a test
fails; traces are off. Reports and screenshots can show data from the application, so share them with care.

## Project structure

```text
pages/
  BasePage.js             Shared sign out
  LoginPage.js            Sign in
  CompaniesPage.js        Administrator's company list, search and pagination
  EmployeesPage.js        Company's employee list and search
  AddEmployeePage.js      Add employee form
  EmployeeDetailsPage.js  Details of one employee
utils/
  env.js                  Required settings
  employeeData.js         Unique employee data (emails end in @example.com)
tests/                    The two specs
playwright.config.js      Configuration
```

## Continuous integration

[.github/workflows/playwright.yml](.github/workflows/playwright.yml) runs on GitHub Actions.

| Trigger | Runs |
|---|---|
| Push to `main` or `demo`, pull request to `main` | `01` only, so no data is created |
| Manual run with suite `read-only` (default) | `01` only |
| Manual run with suite `all` | Both specs (creates one employee) |

Add these repository secrets: `BASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `COMPANY_NAME`,
`COMPANY_EMAIL` and `COMPANY_PASSWORD`. Pull requests from forks get no secrets, so the job is skipped.
The HTML report is uploaded for a private repository, or when **Upload the HTML report** is ticked on a
manual run.

A new spec is not run by the read-only step until it is added to the workflow.
