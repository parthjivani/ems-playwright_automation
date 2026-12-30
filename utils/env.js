/** Returns a setting from .env (or the environment) and fails clearly if it is missing. */
function requireEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing ${name}. Add it to the .env file in the project root.`);
  }
  return value;
}

module.exports = { requireEnv };
