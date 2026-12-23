// Global setup for Jest
module.exports = async () => {
  // Add any global setup here
};
// ---------------------------------------------------------------------------
// Environment bootstrap
// ---------------------------------------------------------------------------
// Jest resolves its configuration and loads setup files before any test module
// runs. Any code that reads configuration values (Prisma, Stripe, JWT, etc.)
// must therefore have the environment already populated. Loading dotenv here
// guarantees `process.env` is filled in before those values are accessed.
try {
  const path = require('path');
  const dotenv = require('dotenv');

  // Load the standard .env file first (does not override existing vars).
  dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

  // Then allow a local .env.test to override values for the test run.
  // dotenv silently ignores files that do not exist, so this is safe in CI.
  dotenv.config({ path: path.resolve(__dirname, '..', '.env.test'), override: true });

  // Sensible defaults so suites never crash on missing configuration.
  const defaults = {
    NODE_ENV: 'test',
    JWT_SECRET: 'test-jwt-secret',
    JWT_EXPIRES_IN: '1h',
    PORT: '4000',
    DATABASE_URL:
      'postgresql://postgres:postgres@localhost:5432/bookstore_test?schema=public',
    STRIPE_SECRET_KEY: 'sk_test_placeholder',
    STRIPE_WEBHOOK_SECRET: 'whsec_test_placeholder',
    CLIENT_URL: 'http://localhost:3000',
  };

  Object.keys(defaults).forEach((key) => {
    if (!process.env[key]) {
      process.env[key] = defaults[key];
    }
  });
} catch (error) {
  // dotenv is optional: in CI the environment is usually injected directly.
  // Never fail the suite because of a missing optional dependency.
}
require('dotenv').config();