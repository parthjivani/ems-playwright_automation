const { randomInt } = require('crypto');

const FIRST_NAMES = ['Aarav', 'Ananya', 'Daniel', 'Emma', 'Ishaan', 'Kavya', 'Lucas', 'Maya', 'Neha', 'Oliver', 'Priya', 'Rohan'];
const LAST_NAMES = ['Carter', 'Desai', 'Fernandes', 'Iyer', 'Mehta', 'Morgan', 'Nair', 'Patel', 'Reynolds', 'Shah', 'Sharma', 'Turner'];
const DESIGNATIONS = ['Software Engineer', 'QA Analyst', 'HR Executive', 'Accountant', 'Project Coordinator', 'Business Analyst'];
const STREETS = ['MG Road', 'Park Street', 'Station Road', 'Lake View Avenue', 'Garden Lane'];
const CITIES = ['Ahmedabad', 'Pune', 'Bengaluru', 'Mumbai', 'Surat'];

const pick = (list) => list[randomInt(list.length)];

/** A new, unique employee on every call. */
function generateEmployee() {
  const firstName = pick(FIRST_NAMES);
  const lastName = pick(LAST_NAMES);
  // The time keeps codes and emails unique between runs, the random digits within a millisecond.
  const unique = `${Date.now().toString().slice(-8)}${randomInt(10, 100)}`;

  return {
    name: `${firstName} ${lastName}`,
    code: `EMP-${unique}`,
    email: `${firstName}.${lastName}.${unique}@example.com`.toLowerCase(),
    designation: pick(DESIGNATIONS),
    address: `${randomInt(1, 200)} ${pick(STREETS)}, ${pick(CITIES)}`,
  };
}

module.exports = { generateEmployee };
