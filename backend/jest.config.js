/**
 * Jest configuration for the bookstore backend.
 *
 * IMPORTANT: This file must only contain static, environment-independent
 * values. Jest evaluates this configuration file before the test environment
 * and before any setup files run, so reading process.env here (DATABASE_URL,
 * JWT_SECRET, Stripe keys, coverage thresholds derived from env, etc.) would
 * capture values that are not yet loaded and would break the test run.
 *
 * Environment variables are loaded by `jest.setup.js` (dotenv), which runs via
 * `setupFilesAfterEnv` before any test module - and therefore before the
 * Prisma client in `src/prisma.js` - is imported.
 */
module.exports = {
  rootDir: __dirname,
  testEnvironment: 'node',
  roots: ['<rootDir>/tests', '<rootDir>/src'],
  testMatch: ['**/tests/**/*.test.js'],
  moduleFileExtensions: ['js', 'json', 'node'],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  collectCoverageFrom: ['src/**/*.js'],
  coverageDirectory: '<rootDir>/coverage',
  coverageReporters: ['text', 'lcov'],
  testTimeout: 30000,
  verbose: true,
};
