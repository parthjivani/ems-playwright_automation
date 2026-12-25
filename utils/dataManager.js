const fs = require('fs');
const path = require('path');

// Git-ignored: holds a real password. Error messages here must never include values.
const FILE = path.resolve(__dirname, '..', 'test-data', 'companyData.json');
const HINT = 'Run "npm run test:company" first.';

/**
 * @typedef {object} CompanyCredentials
 * @property {string} companyName
 * @property {string} companyEmail        Contact address of the company
 * @property {string} email               Company administrator's login email
 * @property {string} password
 * @property {boolean} passwordIsTemporary True until the forced first-sign-in change is done
 */

/**
 * @param {unknown} data
 * @returns {CompanyCredentials}
 */
function validateCompanyCredentials(data) {
  if (!data || typeof data !== 'object') {
    throw new Error(`Company credentials are not a JSON object. ${HINT}`);
  }
  const record = /** @type {Record<string, unknown>} */ (data);
  const invalid = ['companyName', 'companyEmail', 'email', 'password'].filter(
    (key) => typeof record[key] !== 'string' || !record[key].trim(),
  );
  if (typeof record.passwordIsTemporary !== 'boolean') invalid.push('passwordIsTemporary');
  if (invalid.length) {
    throw new Error(`Company credentials are missing or invalid: ${invalid.join(', ')}. ${HINT}`);
  }
  return /** @type {CompanyCredentials} */ (data);
}

/** @param {CompanyCredentials} credentials */
function saveCompanyCredentials(credentials) {
  validateCompanyCredentials(credentials);
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  // Written to a temporary file first so a reader never sees half a file.
  const temporary = `${FILE}.tmp`;
  fs.writeFileSync(temporary, `${JSON.stringify(credentials, null, 2)}\n`, { mode: 0o600 });
  fs.renameSync(temporary, FILE);
}

/** @returns {CompanyCredentials} */
function getCompanyCredentials() {
  if (!fs.existsSync(FILE)) {
    throw new Error(`Credentials file not found: ${FILE}. ${HINT}`);
  }
  let data;
  try {
    data = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  } catch {
    // The parser's message can quote file content, so it is not passed on.
    throw new Error(`Credentials file is not valid JSON: ${FILE}. ${HINT}`);
  }
  return validateCompanyCredentials(data);
}

module.exports = { saveCompanyCredentials, getCompanyCredentials, validateCompanyCredentials };
