/**
 * Jest setup file (loaded via `setupFiles` in jest.config.js).
 *
 * Provides sane defaults for the test environment so individual suites do not
 * have to stub configuration that is normally supplied by .env.
 */
process.env.NODE_ENV = process.env.NODE_ENV || 'test';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-jwt-secret';
process.env.JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';
process.env.STRIPE_SECRET_KEY =
  process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder';
process.env.DATABASE_URL =
  process.env.DATABASE_URL ||
  'postgresql://postgres:postgres@localhost:5432/bookstore_test';

// Silence noisy console output coming from the app under test.
if (process.env.JEST_SILENT === 'true') {
  // eslint-disable-next-line no-unused-vars
  const noop = () => {};
  global.console = Object.assign({}, global.console, {
    log: noop,
    info: noop,
    debug: noop,
  });
}
