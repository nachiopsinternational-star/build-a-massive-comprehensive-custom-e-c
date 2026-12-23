/**
 * Jest global setup file.
 *
 * IMPORTANT: environment variables MUST be loaded before any other module is
 * required. Prisma (and anything that reads `process.env` at import time) will
 * throw "call config.load() before reading values" if it is instantiated before
 * the environment is populated, so `dotenv` is the very first thing executed
 * here.
 */

/* eslint-disable global-require */

// 1. Load environment variables first - nothing else may run before this.
require('dotenv').config();

// Also load the test-specific env file if it exists (does not override real env).
try {
  // eslint-disable-next-line global-require
  require('dotenv').config({ path: '.env.test', override: false });
} catch (e) {
  // ignore - .env.test is optional
}

// 2. Sensible defaults so the suite can run in CI without a real database.
process.env.NODE_ENV = process.env.NODE_ENV || 'test';
process.env.DATABASE_URL =
  process.env.DATABASE_URL ||
  'postgresql://postgres:postgres@localhost:5432/bookstore_test';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'jest-test-secret';
process.env.JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';
process.env.STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY || 'sk_test_mock';
process.env.STRIPE_WEBHOOK_SECRET =
  process.env.STRIPE_WEBHOOK_SECRET || 'whsec_test_mock';
process.env.PORT = process.env.PORT || '5000';

// 3. Keep the Prisma client lazy: require it only now that env vars exist.
//    `src/prisma.js` exposes a lazy proxy so no connection is opened at import
//    time, which keeps unit tests fast and avoids engine errors.
try {
  require('../src/prisma');
} catch (e) {
  // Prisma client may not be generated in every environment - that is fine.
}

// 4. Silence noisy console output during tests but keep warnings/errors.
const noop = () => {};
if (process.env.JEST_SILENT === 'true') {
  global.console.log = noop;
  global.console.debug = noop;
  global.console.info = noop;
}

module.exports = {};
