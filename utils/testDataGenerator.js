const { randomBytes, randomInt } = require('crypto');

// Records created by tests carry this prefix so they can be told apart from real ones.
const PREFIX = 'QA-Auto';

const FIRST_NAMES = ['Aarav', 'Diya', 'Elena', 'Liam', 'Maya', 'Noah', 'Priya', 'Sofia', 'Tomas', 'Zara'];
const LAST_NAMES = ['Becker', 'Costa', 'Iyer', 'Khan', 'Martin', 'Nair', 'Novak', 'Okafor', 'Silva', 'Walsh'];

const uniqueId = () => `${Date.now()}-${randomBytes(3).toString('hex')}`;
const pick = (list) => list[randomInt(list.length)];

/** Cryptographically random; its shape lets redactReporter mask it in reports. */
function generatePassword() {
  return `Qa!${randomBytes(12).toString('hex')}!`;
}

function generateCompanyEmail(id = uniqueId()) {
  return `qa.company.${id}@example.com`;
}

function generateFirstName() {
  return pick(FIRST_NAMES);
}

function generateLastName() {
  return pick(LAST_NAMES);
}

function generateEmployeeEmail(firstName, lastName) {
  return `qa.${firstName}.${lastName}.${uniqueId()}@example.com`.toLowerCase();
}

/** Every field on the "Add company" form. */
function generateCompany() {
  const id = uniqueId();
  return {
    name: `${PREFIX} Company ${id}`,
    email: generateCompanyEmail(id),
    address: `${randomInt(1, 999)} Test Street`,
    adminEmail: `qa.admin.${id}@example.com`,
    temporaryPassword: generatePassword(),
  };
}

/** Every field on the "Add employee" form, which takes the full name in one box. */
function generateEmployee() {
  const firstName = generateFirstName();
  const lastName = generateLastName();
  return {
    // Random so that repeated runs against one company do not collide.
    code: `QA-${randomInt(100_000, 1_000_000)}`,
    firstName,
    lastName,
    name: `${firstName} ${lastName}`,
    email: generateEmployeeEmail(firstName, lastName),
    address: `${randomInt(1, 999)} Test Avenue`,
  };
}

module.exports = {
  generatePassword,
  generateCompanyEmail,
  generateFirstName,
  generateLastName,
  generateEmployeeEmail,
  generateCompany,
  generateEmployee,
};
