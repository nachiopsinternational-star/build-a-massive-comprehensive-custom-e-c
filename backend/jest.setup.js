/**
 * Jest global setup file.
 *
 * Jest executes this file BEFORE any test module is imported. That ordering is
 * important: `src/prisma.js` lazily instantiates the Prisma client on first
 * access, so every environment variable it needs (DATABASE_URL, JWT_SECRET,
 * Stripe keys, ...) must already exist on `process.env` by the time a test
 * imports application code.
 *
 * Loading order (first value wins, existing process env is never overwritten):
 *   1. Real environment variables provided by CI / the shell
 *   2. backend/.env.test
 *   3. backend/.env
 *   4. Hard-coded, test-only fallbacks defined below
 */

const path = require('path');
const fs = require('fs');

const BACKEND_ROOT = __dirname;

/**
 * Load a single env file if it exists. Never throws: dotenv is optional at
 * test time and the fallbacks below keep the suite runnable without any file.
 */
function loadEnvFile(fileName) {
  const envPath = path.join(BACKEND_ROOT, fileName);

  if (!fs.existsSync(envPath)) {
    return false;
  }

  try {
    // eslint-disable-next-line global-require
    const dotenv = require('dotenv');
    dotenv.config({ path: envPath });
    return true;
  } catch (error) {
    return false;
  }
}

// Test-specific values first so they take precedence over a developer's local .env.
loadEnvFile('.env.test');
loadEnvFile('.env');

// Tests must always run in the test environment regardless of the host shell.
process.env.NODE_ENV = 'test';

/**
 * Safe, non-secret defaults used only when a variable is still missing.
 * These are placeholders for local/CI test runs and are never real credentials.
 */
const TEST_DEFAULTS = {
  NODE_ENV: 'test',
  PORT: '4000',
  DATABASE_URL: 'postgresql://postgres:postgres@localhost:5432/bookstore_test',
  JWT_SECRET: 'test-jwt-secret-not-for-production',
  JWT_EXPIRES_IN: '1h',
  BCRYPT_SALT_ROUNDS: '4',
  STRIPE_SECRET_KEY: 'sk_test_placeholder',
  STRIPE_PUBLISHABLE_KEY: 'pk_test_placeholder',
  STRIPE_WEBHOOK_SECRET: 'whsec_test_placeholder',
  CLIENT_URL: 'http://localhost:3000',
  ADMIN_EMAIL: 'admin@example.com',
  ADMIN_PASSWORD: 'Admin1234!',
};

Object.keys(TEST_DEFAULTS).forEach((key) => {
  if (!process.env[key]) {
    process.env[key] = TEST_DEFAULTS[key];
  }
});

// Keep test output readable: mute the noisy Prisma/Stripe loggers unless the
// developer explicitly asks for logs with DEBUG_TESTS=1.
if (process.env.DEBUG_TESTS !== '1') {
  // eslint-disable-next-line no-console
  const noop = () => {};
  if (global.console) {
    global.console.debug = noop;
    global.console.trace = noop;
  }
}

// Expose a tiny helper so tests can assert the environment was prepared.
global.__JEST_ENV_READY__ = true;

module.exports = {
  testEnvDefaults: TEST_DEFAULTS,
};
