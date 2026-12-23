/**
 * Jest configuration for the bookstore backend.
 *
 * IMPORTANT
 * ---------
 * This file MUST NOT read environment-dependent values at module load time.
 * Jest evaluates this configuration file before the test environment and any
 * setup file have run, so anything resolved here (DATABASE_URL, JWT_SECRET,
 * STRIPE_SECRET_KEY, a Prisma client instance, etc.) would either be
 * `undefined` or throw before the tests are even able to start.
 *
 * Environment variables are loaded by `jest.setup.js` (registered in
 * `setupFiles` below). `setupFiles` runs inside the test environment, before
 * any test module is imported - which means it runs before `src/prisma.js`
 * is required by the routes under test.
 *
 * Anything that genuinely needs configuration should be resolved lazily,
 * inside a function or inside a test/setup file, never at the top level here.
 */

const path = require('path');

module.exports = {
  // Resolve everything from this file's directory so Jest behaves the same
  // no matter where it is invoked from (repo root, backend/, CI, Docker).
  rootDir: path.resolve(__dirname),

  testEnvironment: 'node',

  // Load .env (and any CI-provided defaults) before test modules are imported.
  // This is the ONLY place environment variables should be initialised.
  setupFiles: ['<rootDir>/jest.setup.js'],

  testMatch: ['<rootDir>/tests/**/*.test.js'],

  testPathIgnorePatterns: [
    '/node_modules/',
    '<rootDir>/coverage/',
    '<rootDir>/dist/',
    '<rootDir>/build/',
  ],

  moduleFileExtensions: ['js', 'json', 'jsx', 'node'],

  // Babel (see babel.config.js) transpiles ESM/JSX syntax for the test run.
  transform: {
    '^.+\\.[jt]sx?$': [
      'babel-jest',
      {
        configFile: path.resolve(__dirname, 'babel.config.js'),
      },
    ],
  },

  transformIgnorePatterns: ['/node_modules/(?!(@prisma/client)/)'],

  // Keep test modules isolated so a leaked mock in one suite cannot affect
  // another. `clearMocks` only clears call data, never implementations.
  clearMocks: true,

  verbose: true,

  // Supertest + Prisma + Stripe stubs can be slow on cold CI runners.
  testTimeout: 30000,

  collectCoverageFrom: [
    'src/**/*.js',
    '!src/**/*.test.js',
    '!src/**/__tests__/**',
  ],

  coveragePathIgnorePatterns: ['/node_modules/', '<rootDir>/tests/'],

  coverageDirectory: '<rootDir>/coverage',

  coverageReporters: ['text-summary', 'lcov'],
};
