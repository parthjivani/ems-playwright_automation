Build the Playwright framework for this app and create these two test cases, following CLAUDE.md. The URL, credentials and company name are in .env. Run the tests until both pass.

1. tests/01-verify-company.spec.js: log in as admin, verify that the company named in COMPANY_NAME is present in the company list (the test passes only if it is), then sign out and verify the login page is shown.

2. tests/02-create-employee.spec.js: log in with the company email and password, create a new employee with unique generated data, verify the employee was created, then sign out and verify the login page is shown.

I approve these test cases, changing any project files they need, and creating real employees. Do not wait for further approval.
