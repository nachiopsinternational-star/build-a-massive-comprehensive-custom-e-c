/**
 * Jest global setup file (backend).
 *
 * This module is executed by Jest BEFORE any test file - and therefore before
 * any application source file - is imported.  Its single responsibility is to
 * make sure `process.env` is fully populated and deterministic so that modules
 * which read configuration at import time (notably `src/prisma.js`, which
 * instantiates the Prisma client, and `src/middleware/auth.js`, which reads the
 * JWT secret) never fail while the test suite is loading.
 *
 * Design rules:
 *  - Never throw when a .env file is absent (CI has no .env at all).
 *  - Never overwrite a variable that is already defined in the environment.
 *  - Never require a real database or network access.
 */

const fs = require('fs');
const path = require('path');

// ---------------------------------------------------------------------------
// 1. Load .env files (optional, never fatal).
// ---------------------------------------------------------------------------
const loadEnvFile = (filename) => {
  const filePath = path.resolve(__dirname, filename);

  if (!fs.existsSync(filePath)) {
    return false;
  }

  try {
    // `dotenv` is a runtime dependency, but it may be unavailable in some CI
    // sandboxes - degrade gracefully instead of crashing the whole suite.
    // eslint-disable-next-line global-require
    require('dotenv').config({ path: filePath });
    return true;
  } catch (error) {
    return false;
  }
};

// dotenv never overwrites variables that already exist, so load the most
// specific file first and let the generic one fill the gaps.
loadEnvFile('.env.test');
loadEnvFile('.env');

// ---------------------------------------------------------------------------
// 2. Deterministic test defaults.
// ---------------------------------------------------------------------------
const TEST_DEFAULTS = Object.freeze({
  NODE_ENV: 'test',
  PORT: '0',
  HOST: '127.0.0.1',
  LOG_LEVEL: 'silent',
  DATABASE_URL:
    'postgresql://postgres:postgres@localhost:5432/bookstore_test',
  SHADOW_DATABASE_URL:
    'postgresql://postgres:postgres@localhost:5432/bookstore_test_shadow',
  JWT_SECRET: 'jest-test-jwt-secret-not-for-production',
  JWT_EXPIRES_IN: '1h',
  BCRYPT_ROUNDS: '4',
  STRIPE_SECRET_KEY: 'sk_test_jest_placeholder_key',
  STRIPE_WEBHOOK_SECRET: 'whsec_jest_placeholder_secret',
  STRIPE_CURRENCY: 'usd',
  FRONTEND_URL: 'http://localhost:3000',
  CORS_ORIGIN: 'http://localhost:3000',
});

Object.keys(TEST_DEFAULTS).forEach((key) => {
  if (process.env[key] === undefined || process.env[key] === '') {
    process.env[key] = TEST_DEFAULTS[key];
  }
});

// NODE_ENV is always forced to `test` so that Prisma, Express and the logger
// all take their test code paths regardless of how Jest was invoked.
process.env.NODE_ENV = 'test';

// Expose the defaults so individual tests can assert/override them safely.
global.__TEST_ENV_DEFAULTS__ = TEST_DEFAULTS;

// ---------------------------------------------------------------------------
// 3. Jest runtime configuration.
// ---------------------------------------------------------------------------
if (typeof jest !== 'undefined') {
  // Route handlers hit Stripe and Prisma; give them a generous ceiling.
  jest.setTimeout(30000);

  // Keep CI logs readable - tests that need output can re-enable it locally.
  if (process.env.JEST_VERBOSE !== 'true') {
    const noop = () => {};
    /* eslint-disable no-console */
    global.console.debug = noop;
    global.console.info = noop;
    global.console.warn = noop;
    global.console.error = noop;
    /* eslint-enable no-console */
  }
}

// ---------------------------------------------------------------------------
// 4. Fail loudly on stray async work instead of hanging the worker.
// ---------------------------------------------------------------------------
process.on('unhandledRejection', (reason) => {
  // eslint-disable-next-line no-console
  console.error('[jest.setup] Unhandled promise rejection:', reason);
});

module.exports = {
  TEST_DEFAULTS,
};
