# Task: build a UI automation framework for my web application

Create a new test framework with Playwright, JavaScript and the Page Object Model, from installation to the
first passing tests. It must suit whatever application I describe. Work through the phases in order.

## Rules
- Never guess pages, labels, messages or URLs. Take them from the running application or from me.
- Never ask me to paste passwords into the chat, never display the environment file, and never write a
  secret into the code.
- Do not run any test that creates, changes or deletes data until I agree. Never do so against production
  unless I confirm that I accept permanent records there.
- Ask before overwriting files or changing system settings.
- When something fails, show the error and fix the cause. Never add fixed waits, weaken checks or skip tests
  to make a run pass.

## Phase 1: Ask me first
1. Project name and folder.
2. URL of the test environment, and whether it is production.
3. How users sign in: email and password, SSO, MFA or no sign-in.
4. Which user roles to cover.
5. The 3 to 5 most important user flows, and which of them change data.
6. Whether tests may create data, and whether it can be deleted afterwards.
7. Which CI system we use, if any.

## Phase 2: Install
Detect the operating system, check what is already installed, and install only what is missing.
- Required: Node.js LTS (version 20 or newer) with npm.
- Recommended: Git.
- Optional: VS Code with the Playwright extension, and Google Chrome if tests should use it.

Then, in the project folder, initialise a Node.js project and a Git repository. Install the latest Playwright
Test, dotenv and the Node.js type definitions as development dependencies, plus the Chromium browser. Keep the
lock file under version control.

## Phase 3: Create the structure
| Item | Contents |
|---|---|
| `pages` | A base page with shared behaviour, and one class per screen |
| `tests` | Spec files, numbered in the order they run |
| `utils` | Credentials, fixtures, test data generator, stored data, report masking |
| `test-data` | Expected messages and fixed test data |
| Root | Playwright configuration, example environment file, ignore file, README |

Separate the tests into three groups, identified by the spec file name and set up as Playwright projects:

| Group | Signed in | May change data | Retries |
|---|---|---|---|
| Public | No | No | 1 |
| Authenticated | Yes | No | 1 |
| Write | The test signs in itself | Yes | None |

Provide npm commands to run the read-only tests (the default), the write tests, everything, headed, debug and
UI mode, and to open the report.

## Phase 4: Build the core
**Configuration**
- Read settings from an environment file: target URL, credentials per role, headless mode and browser choice.
- Give the target URL no default. Stop with a clear message if it is missing.
- Run with one worker unless the tests are fully independent.
- Keep screenshots, video and traces only for failed tests. Produce a console list and an HTML report.

**Protection against accidental changes**
- Authenticated tests get a signed-in page that blocks every request that could modify data, apart from the
  ones needed to sign in and out.
- A test that attempts a blocked request must fail and name the request.
- Block service workers there, and turn traces off so the password is not stored.

**Secrets**
- The environment file and any stored credentials are excluded from version control.
- Mask passwords, tokens and other secrets in report step titles, errors and text attachments.
- Failure messages must never print a password.

**Test data**
- Generate unique values for each run, with a recognisable prefix on every record created.
- When one test passes data to another, save it to an ignored file, check it when reading, and give a clear
  message if it is missing.
- Save new credentials immediately, before any later check can fail.

## Phase 5: Explore the application
1. Create the environment file from the example, then stop and let me fill it in.
2. Explore the application in a real browser without changing anything. Record the real labels, roles,
   messages, URLs and the requests made at sign-in.
3. Show me the screens you found and the test cases you propose. Wait for my approval.

Adapt the design where the application needs it:
- **SSO or MFA:** let me sign in once by hand and reuse the saved session. Do not try to bypass MFA.
- **Reads sent as write requests, such as GraphQL:** allow the reads and still block the changes.
- **Changes sent over WebSockets:** tell me, because request blocking does not cover them.
- **No sign-in:** leave out the authenticated group.

## Phase 6: Write the tests
Start with sign-in and navigation, then read-only checks, then write flows.
- Find elements by role, label or test id. Avoid XPath, generated ids and long CSS selectors.
- Use assertions that wait automatically. Do not use fixed waits or wait for the network to be idle.
- Keep element locators in page classes, and expected messages in the test data folder.
- Each test must fail if its feature breaks. Tag negative tests.
- Test dependencies must be explicit, so a failed step stops the steps that rely on it.

## Phase 7: Verify and hand over
1. Confirm every spec is picked up by the intended group.
2. Check that the protections work: an attempted change is blocked and passwords are masked. Remove any
   temporary test used for this.
3. Run the read-only tests twice to catch unstable ones.
4. Run the write tests only after I agree.
5. Write the README: setup, settings, commands, which tests change data, and a warning that traces of failed
   runs can contain passwords.
6. Add two project skills for the AI assistant, one to review tests and one to debug failures, covering these
   conventions and safety rules.
7. If we use CI, add a pipeline that runs the read-only tests with credentials from CI secrets, without
   publishing traces or reports publicly.

Finish with a report: what was installed, what was created, the test results and what is not covered.
