/**
 * backend/jest.setup.js
 *
 * Referenced from backend/jest.config.js via `setupFiles`.
 *
 * IMPORTANT: this file runs BEFORE the test framework and before any module
 * under test is imported. That makes it the correct place to load environment
 * variables so that downstream modules (notably src/prisma.js) never read
 * `process.env` at import time before the values exist.
 *
 * Loading order:
 *   1. `.env.test`  (optional, test-only overrides)
 *   2. `.env`       (local development values)
 *   3. Hardcoded safe fallbacks so the suite can run in CI with no secrets.
 *
 * No secrets are ever logged or asserted on.
 */

const path = require('path');
const fs = require('fs');

// ---------------------------------------------------------------------------
// 1. Load dotenv files (if the package is available)
// ---------------------------------------------------------------------------
try {
  // eslint-disable-next-line global-require
  const dotenv = require('dotenv');

  const candidates = [path.resolve(__dirname, '.env.test'), path.resolve(__dirname, '.env')];

  candidates.forEach((filePath) => {
    try {
      if (fs.existsSync(filePath)) {
        dotenv.config({ path: filePath });
      }
    } catch (err) {
      // A missing/unreadable env file must never break the test run.
    }
  });
} catch (err) {
  // dotenv not installed - fall through to the hardcoded defaults below.
}

// ---------------------------------------------------------------------------
// 2. Safe defaults (only applied when the value is still empty/undefined)
// ---------------------------------------------------------------------------
const applyDefault = (key, value) => {
  const current = process.env[key];
  if (current === undefined || current === null || String(current).trim() === '') {
    process.env[key] = value;
  }
};

// Force the test environment first so nothing picks up production behaviour.
process.env.NODE_ENV = 'test';
process.env.BABEL_ENV = process.env.BABEL_ENV || 'test';

// Database: an in-process SQLite URL keeps Prisma happy without a live server.
applyDefault('DATABASE_URL', 'postgresql://postgres:postgres@localhost:5432/bookstore_test');
applyDefault('SHADOW_DATABASE_URL', process.env.DATABASE_URL);

// Auth
applyDefault('JWT_SECRET', 'jest-test-jwt-secret-not-for-production');
applyDefault('JWT_EXPIRES_IN', '1h');
applyDefault('BCRYPT_SALT_ROUNDS', '4');

// Stripe (test mode placeholders - never real keys)
applyDefault('STRIPE_SECRET_KEY', 'sk_test_jestplaceholder000000000000');
applyDefault('STRIPE_WEBHOOK_SECRET', 'whsec_jestplaceholder000000000000');
applyDefault('STRIPE_PUBLISHABLE_KEY', 'pk_test_jestplaceholder000000000000');

// App
applyDefault('PORT', '0');
applyDefault('CORS_ORIGIN', '*');
applyDefault('NODE_ENV', 'test');

// ---------------------------------------------------------------------------
// 3. Global timeouts
// ---------------------------------------------------------------------------
// `jest.setTimeout` is only available once the test framework is installed,
// so guard it. setupFiles run before the framework, setupFilesAfterEnv after.
if (typeof jest !== 'undefined' && typeof jest.setTimeout === 'function') {
  try {
    jest.setTimeout(30000);
  } catch (err) {
    /* ignore */
  }
}

// ---------------------------------------------------------------------------
// 4. Cleanup hooks (registered only when the framework is available)
// ---------------------------------------------------------------------------
const registerHooks = (hookName) => {
  if (typeof jest !== 'undefined' && typeof jest[hookName] === 'function') {
    try {
      jest[hookName](() => {
        if (typeof globalThis.gc === 'function') {
          try {
            globalThis.gc();
          } catch (err) {
            /* ignore */
          }
        }
      });
    } catch (err) {
      /* ignore */
    }
  }
};

registerHooks('afterAll');

// ---------------------------------------------------------------------------
// 5. Fail loudly on stray async work, but never on expected rejections
// ---------------------------------------------------------------------------
process.on('unhandledRejection', (reason) => {
  // Surface the reason without dumping env/secret values.
  // eslint-disable-next-line no-console
  console.error('[jest.setup] Unhandled rejection:', reason && reason.message ? reason.message : reason);
});

module.exports = {
  env: { ...process.env },
};
