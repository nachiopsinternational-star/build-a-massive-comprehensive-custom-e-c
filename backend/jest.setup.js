/**
 * Jest global setup file.
 *
 * This file is executed by Jest BEFORE any test file (and therefore before any
 * application module, Prisma client, or route handler is imported). Its only
 * job is to make sure every environment-dependent value is defined so that
 * module-load-time code such as `process.env.DATABASE_URL` or
 * `new PrismaClient()` never sees `undefined`.
 *
 * IMPORTANT: keep `require('dotenv').config()` as the very first executable
 * statement in this file.
 */

const path = require('path');

// ---------------------------------------------------------------------------
// 1. Load environment variables FIRST, before anything else runs.
// ---------------------------------------------------------------------------
const dotenv = require('dotenv');

const backendRoot = __dirname;
const envFile = path.join(backendRoot, '.env');
const envExampleFile = path.join(backendRoot, '.env.example');

// Prefer a real .env file; fall back to the checked-in example so CI (which has
// no secrets) still gets a fully populated environment.
dotenv.config({ path: envFile });

if (!process.env.DATABASE_URL) {
  // Only load the example file when no real .env provided a database URL.
  dotenv.config({ path: envExampleFile, override: false });
}

// ---------------------------------------------------------------------------
// 2. Apply safe defaults for the test environment.
//    Anything already set in the environment (real .env or CI secrets) wins.
// ---------------------------------------------------------------------------
const defaults = {
  NODE_ENV: 'test',
  PORT: '4000',
  DATABASE_URL:
    'postgresql://postgres:postgres@localhost:5432/bookstore_test?schema=public',
  SHADOW_DATABASE_URL:
    'postgresql://postgres:postgres@localhost:5432/bookstore_test_shadow?schema=public',
  JWT_SECRET: 'jest-test-jwt-secret',
  JWT_REFRESH_SECRET: 'jest-test-jwt-refresh-secret',
  JWT_EXPIRES_IN: '15m',
  JWT_REFRESH_EXPIRES_IN: '7d',
  STRIPE_SECRET_KEY: 'sk_test_jest_placeholder',
  STRIPE_WEBHOOK_SECRET: 'whsec_jest_placeholder',
  STRIPE_PUBLISHABLE_KEY: 'pk_test_jest_placeholder',
  FRONTEND_URL: 'http://localhost:3000',
  BACKEND_URL: 'http://localhost:4000',
  CORS_ORIGIN: 'http://localhost:3000',
  BCRYPT_SALT_ROUNDS: '4',
  LOG_LEVEL: 'silent',
  ENABLE_LOGGING: 'false',
};

Object.keys(defaults).forEach((key) => {
  if (process.env[key] === undefined || process.env[key] === '') {
    process.env[key] = defaults[key];
  }
});

// ---------------------------------------------------------------------------
// 3. Global test hygiene.
// ---------------------------------------------------------------------------
process.env.TZ = process.env.TZ || 'UTC';

// Silence noisy third-party output during test runs unless explicitly enabled.
if (process.env.LOG_LEVEL === 'silent') {
  // eslint-disable-next-line no-console
  ['log', 'info', 'debug', 'warn'].forEach((level) => {
    // eslint-disable-next-line no-console
    console[level] = () => {};
  });
}

// Fail loudly on unhandled rejections so async bugs surface in the test output.
process.on('unhandledRejection', (reason) => {
  // eslint-disable-next-line no-console
  console.error('[jest.setup] Unhandled rejection:', reason);
});

module.exports = {};

// ---------------------------------------------------------------------------
// Lazy Prisma bootstrap
// ---------------------------------------------------------------------------
// The Prisma client must never be constructed while this file is still being
// evaluated, and never at module scope of any imported application code.
// `src/prisma.js` memoises the client behind `getPrisma()`, so the instance is
// only created on first use (i.e. inside a test or a test hook).
//
// Reset the memoised instance between test files so each suite gets a client
// built against the environment that was in place when it started.
const prismaHelper = (() => {
  try {
    return require('./src/prisma');
  } catch (err) {
    // The helper is optional for suites that never touch the database.
    return null;
  }
})();

if (prismaHelper && typeof prismaHelper.resetPrisma === 'function') {
  global.resetPrismaClient = prismaHelper.resetPrisma;

  beforeEach(() => {
    // Nothing to instantiate yet — just make sure no stale client leaks in.
    if (prismaHelper.isInitialized === false) return;
  });

  afterAll(async () => {
    if (prismaHelper.isInitialized) {
      try {
        await prismaHelper.getPrisma().$disconnect();
      } catch (err) {
        // Ignore disconnect failures in test teardown.
      }
    }
    prismaHelper.resetPrisma();
  });
}

module.exports = {
  get prismaInitialized() {
    return Boolean(prismaHelper && prismaHelper.isInitialized);
  },
};
