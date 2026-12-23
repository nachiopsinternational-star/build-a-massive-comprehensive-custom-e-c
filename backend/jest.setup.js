/**
 * Jest global setup file.
 *
 * IMPORTANT: This file runs BEFORE any test module is imported, which means it
 * runs before `src/prisma.js` is evaluated. Environment variables must therefore
 * be loaded here so that the Prisma client is only ever initialized with a
 * fully-populated `process.env`.
 */

const path = require('path');

// ---------------------------------------------------------------------------
// 1. Load environment variables (dotenv is optional in CI)
// ---------------------------------------------------------------------------
try {
  // eslint-disable-next-line global-require
  const dotenv = require('dotenv');

  const backendRoot = path.resolve(__dirname);

  // Load `.env.test` first (highest priority for tests), then `.env`.
  // `override: false` keeps values that are already present in process.env,
  // so CI-provided secrets are never clobbered by local files.
  const testEnvPath = path.join(backendRoot, '.env.test');
  const defaultEnvPath = path.join(backendRoot, '.env');

  dotenv.config({ path: testEnvPath, override: false });
  dotenv.config({ path: defaultEnvPath, override: false });
} catch (error) {
  // dotenv is not installed (or a config file is unreadable) - fall back to the
  // defaults defined below so the test suite can still boot.
  if (process.env.JEST_DEBUG_SETUP === 'true') {
    // eslint-disable-next-line no-console
    console.warn('[jest.setup] dotenv unavailable, using built-in defaults:', error.message);
  }
}

// ---------------------------------------------------------------------------
// 2. Provide deterministic test defaults
// ---------------------------------------------------------------------------
const applyDefault = (key, value) => {
  if (!process.env[key]) {
    process.env[key] = value;
  }
};

applyDefault('NODE_ENV', 'test');
applyDefault('DATABASE_URL', 'postgresql://postgres:postgres@localhost:5432/bookstore_test');
applyDefault('JWT_SECRET', 'jest-test-jwt-secret');
applyDefault('JWT_EXPIRES_IN', '1h');
applyDefault('STRIPE_SECRET_KEY', 'sk_test_jest_placeholder');
applyDefault('STRIPE_WEBHOOK_SECRET', 'whsec_jest_placeholder');
applyDefault('STRIPE_PUBLISHABLE_KEY', 'pk_test_jest_placeholder');
applyDefault('PORT', '4000');
applyDefault('CORS_ORIGIN', 'http://localhost:3000');

// ---------------------------------------------------------------------------
// 3. Test hygiene
// ---------------------------------------------------------------------------

// Prisma + Stripe network calls can be slow on cold CI runners.
jest.setTimeout(30000);

// Silence noisy but harmless console output coming from libraries under test.
global.console = global.console || {};

// Make sure nothing leaks between test files.
beforeEach(() => {
  if (typeof jest !== 'undefined' && jest.clearAllMocks) {
    jest.clearAllMocks();
  }
});

afterAll(async () => {
  // Allow the Prisma client (lazily created in src/prisma.js) to disconnect so
  // Jest can exit cleanly instead of hanging on open handles.
  try {
    // eslint-disable-next-line global-require
    const { disconnectPrisma } = require('./src/prisma');
    if (typeof disconnectPrisma === 'function') {
      await disconnectPrisma();
    }
  } catch (error) {
    // Prisma client may never have been instantiated during this run - safe to ignore.
  }
});

module.exports = {};
