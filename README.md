<div align="center">

# 🎭 EMS UI Automation

**End-to-end UI tests for the Employee Management System**

[![Playwright tests](https://github.com/parthjivani/ems-playwright_automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/parthjivani/ems-playwright_automation/actions/workflows/playwright.yml)

![Playwright](https://img.shields.io/badge/Playwright-1.66-2EAD33?logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-CommonJS-F7DF1E?logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-LTS-339933?logo=nodedotjs&logoColor=white)
![Pattern](https://img.shields.io/badge/Pattern-Page%20Object%20Model-6E40C9)
![Tests](https://img.shields.io/badge/Tests-27-0A7BBB)

[Quick start](#-quick-start) •
[Test suite](#-test-suite) •
[Commands](#-commands) •
[Structure](#-project-structure) •
[Security](#-credentials-and-reports)

</div>

---

## ✨ Highlights

| | |
|---|---|
| 🧱 **Page Object Model** | Screen classes hold the locators; workflow classes combine them |
| 🛡️ **Safe read-only checks** | Signed-in tests abort any request that would modify data |
| 🔗 **End-to-end flow** | Create a company, then sign in as its administrator and add an employee |
| 🎲 **Unique test data** | Generated per run, with random passwords; companies are prefixed `QA-Auto` |
| 🙈 **Password redaction** | A custom reporter masks passwords in the HTML report (not in traces) |
| 📸 **Failure evidence** | Screenshot, video and trace are kept for failed runs (no trace for signed-in read-only tests) |

## 🚀 Quick start

Requires [Node.js](https://nodejs.org) (LTS).

```bash
# 1. Install
git clone https://github.com/parthjivani/ems-playwright_automation.git
cd ems-playwright_automation
npm install
npx playwright install chromium

# 2. Configure
cp .env.example .env      # then fill in ADMIN_EMAIL and ADMIN_PASSWORD

# 3. Run the read-only checks
npm test
npm run report
```

### ⚙️ Configuration

Set these in `.env` (git-ignored). Use a dedicated test account.

| Variable | Purpose | Default |
|---|---|---|
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | System Administrator account | None: signed-in read-only tests are skipped and company creation fails |
| `BASE_URL` | Target environment | `https://ems-production-2a7258b4.up.railway.app` |
| `HEADLESS` | `false` shows the browser | Headless |
| `BROWSER_CHANNEL` | `chrome` uses the installed Google Chrome | Bundled Chromium |

## 🧪 Test suite

Specs live in [tests/](tests/) and are numbered in execution order. One worker keeps that order.

| Spec | Covers | Tests | Playwright project | Data |
|---|---|:-:|---|:-:|
| `01-login` | Login page, validation, rejected logins, access control | 9 | `chromium` | 🟢 Read-only |
| `02-session.auth` | Signed-in session, reload, sign out | 3 | `chromium-authenticated` | 🟢 Read-only |
| `03-companies.auth` | Companies list, search, filters, details, edit form | 5 | `chromium-authenticated` | 🟢 Read-only |
| `04-forms.auth` | Add company and change password forms | 4 | `chromium-authenticated` | 🟢 Read-only |
| `05-create-company` | Admin creates a company, stores its credentials, signs out | 1 | `company` | 🔴 Creates |
| `06-create-employee` | Company administrator signs in, adds an employee, signs out | 1 | `employee` | 🔴 Creates |
| `07-company-search.auth` | Company search by email: full, partial, letter case, no match | 4 | `chromium-authenticated` | 🟢 Read-only |

Negative tests are tagged `@negative`. Read-only projects retry once; data-creating projects never retry.

> [!WARNING]
> `05` and `06` create **real records** in the target environment, and they are **not removed**.

### 🔄 End-to-end flow

```mermaid
flowchart LR
    A([Admin signs in]) --> B[Create company]
    B --> C[(companyData.json)]
    C --> D([Company admin signs in])
    D --> E[Replace temporary password]
    E --> F[Add employee]
    F --> G([Verify and sign out])
```

The `employee` project depends on `company`, so if company creation fails, the employee test does
not run. The temporary password is replaced on the first sign-in only.

## 💻 Commands

| Command | What it runs | Data |
|---|---|:-:|
| `npm test` | Read-only checks, `01` to `04` and `07` | 🟢 |
| `npm run test:headed` | Read-only checks in a visible browser | 🟢 |
| `npm run test:debug` | Read-only checks in the step-through debugger | 🟢 |
| `npm run test:all` | Everything, `01` to `07` | 🔴 |
| `npm run test:e2e` | `05`, then `06` | 🔴 |
| `npm run test:company` | `05` only | 🔴 |
| `npm run test:employee` | `06` only, using the stored company | 🔴 |
| `npm run test:ui` | Playwright UI mode, all projects available | ⚠️ Depends on selection |
| `npm run report` | Opens the HTML report | 🟢 |

Run only the negative tests:

```bash
npm test -- --grep @negative
```

## ⚡ Continuous integration

[.github/workflows/playwright.yml](.github/workflows/playwright.yml) runs the tests on GitHub Actions.

| Trigger | Runs |
|---|---|
| Push or pull request to `main` | 🟢 Read-only checks |
| **Actions** → **Playwright tests** → **Run workflow** | 🟢 Read-only checks, or 🔴 all tests if you choose `all` |

Under **Settings** → **Secrets and variables** → **Actions**, add the secrets `ADMIN_EMAIL` and
`ADMIN_PASSWORD`. The variable `BASE_URL` is optional. Pull requests from forks get no secrets, so their
signed-in tests are skipped.

While the repository is public, the HTML report is uploaded only if you tick **Upload the HTML report**
on a manual run. It can show the admin email and data from the application.

## 📁 Project structure

```text
.
├── pages/                  # Page objects
│   ├── BasePage.js         # Shared actions and assertions
│   ├── *Page.js            # One class per screen (locators and actions)
│   ├── AppHeader.js        # Header and navigation
│   └── CommonPage.js, CompanyPage.js, DashboardPage.js, EmployeePage.js   # Workflows
├── tests/                  # Specs 01 to 07
├── utils/
│   ├── fixtures.js         # Signed-in page with writes blocked
│   ├── testDataGenerator.js
│   ├── dataManager.js      # Saves and reads company credentials
│   ├── redactReporter.js   # Masks passwords in reports
│   └── testUtils.js
├── test-data/testData.json # Expected messages and negative scenarios
├── .claude/skills/         # Claude Code skills
└── playwright.config.js    # Projects, timeouts, reporters
```

The application has no separate dashboard screen: a System Administrator lands on **Companies**, and a
company administrator lands on **Employees**.

## 🤖 Claude Code skills

| Skill | Use it to |
|---|---|
| `/create-test` | Add a new test case that follows the framework's conventions |
| `/debug-failure` | Find the root cause of a failing or flaky test |
| `/review-tests` | Review specs and page objects against the framework's conventions |
| `/commit-push` | Check for secrets, then commit and push |

## 🔐 Credentials and reports

- `05` writes `test-data/companyData.json` (git-ignored, **plain text**) and replaces it on each run.
  `06` stores the new password there after the first sign-in.
- [utils/redactReporter.js](utils/redactReporter.js) masks passwords in report step titles, errors and
  text attachments.

> [!CAUTION]
> A trace from a failed `05` or `06` run **contains the typed passwords, including the admin
> password**, and is embedded in the HTML report. Do not share traces or reports.
