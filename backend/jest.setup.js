/**
 * Jest setup file.
 *
 * This runs inside the Jest test environment BEFORE any application source file
 * is imported, so it is the correct place to load environment variables and to
 * provide deterministic test-only defaults. Doing it here (instead of in
 * jest.config.js) guarantees that modules such as `src/prisma.js`, which read
 * `process.env` at import time, always see a fully populated environment.
 */
const path = require('path');

// Load backend/.env when it exists. Missing file is fine: CI supplies env vars
// and the defaults below cover local runs.
try {
  // eslint-disable-next-line global-require
  require('dotenv').config({ path: path.resolve(__dirname, '.env') });
} catch (error) {
  // dotenv is optional for the test run; ignore if unavailable.
}

/**
 * Apply a test-only default without clobbering a value that is already set.
 * @param {string} key
 * @param {string} value
 */
function setDefault(key, value) {
  if (process.env[key] === undefined || process.env[key] === '') {
    process.env[key] = value;
  }
}

// --- Database -------------------------------------------------------------
// Tests never talk to a real database; the Prisma client is mocked per suite.
// These values only need to be well-formed so module-level validation passes.
setDefault('NODE_ENV', 'test');
setDefault('DATABASE_URL', 'postgresql://postgres:postgres@localhost:5432/bookstore_test');
setDefault('SHADOW_DATABASE_URL', 'postgresql://postgres:postgres@localhost:5432/bookstore_test_shadow');

// --- Auth -----------------------------------------------------------------
setDefault('JWT_SECRET', 'jest-test-jwt-secret');
setDefault('JWT_REFRESH_SECRET', 'jest-test-jwt-refresh-secret');
setDefault('JWT_EXPIRES_IN', '15m');
setDefault('JWT_REFRESH_EXPIRES_IN', '7d');
setDefault('BCRYPT_ROUNDS', '4');

// --- Stripe ---------------------------------------------------------------
setDefault('STRIPE_SECRET_KEY', 'sk_test_jest_placeholder');
setDefault('STRIPE_WEBHOOK_SECRET', 'whsec_jest_placeholder');
setDefault('STRIPE_PUBLISHABLE_KEY', 'pk_test_jest_placeholder');

// --- App ------------------------------------------------------------------
setDefault('PORT', '0');
setDefault('CORS_ORIGIN', 'http://localhost:3000');
setDefault('FRONTEND_URL', 'http://localhost:3000');

// Fail loudly if a suite forgets to mock Prisma, instead of hanging on a real
// connection attempt.
process.env.PRISMA_MOCK_REQUIRED = 'true';

module.exports = {};
