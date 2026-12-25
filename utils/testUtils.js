/**
 * System Administrator credentials from the environment (or a git-ignored .env file).
 * @returns {{ email: string, password: string } | null}
 */
function getCredentials() {
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  return ADMIN_EMAIL && ADMIN_PASSWORD ? { email: ADMIN_EMAIL, password: ADMIN_PASSWORD } : null;
}

/**
 * Records requests to a URL path, to prove whether the UI called the server.
 * @param {import('@playwright/test').Page} page
 * @param {string} path
 * @returns {string[]} Live list that fills as requests are made
 */
function trackRequests(page, path) {
  const seen = [];
  page.on('request', (request) => {
    if (new URL(request.url()).pathname === path) seen.push(request.method());
  });
  return seen;
}

module.exports = { getCredentials, trackRequests };
