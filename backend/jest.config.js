/**
 * Jest configuration for the bookstore backend test suite.
 *
 * IMPORTANT: This file must stay free of environment-dependent values.
 * Nothing here reads process.env (DATABASE_URL, JWT_SECRET, STRIPE_SECRET_KEY,
 * PORT, NODE_ENV, ...) at module load time, because Jest evaluates this config
 * before any test module — and therefore before the Prisma client — is set up.
 *
 * Environment variables are loaded by `jest.setup.js` (via dotenv) which is
 * registered in `setupFiles` below, so it runs before the test framework and
 * before any application module (including `src/prisma.js`) is imported.
 */
const path = require('path');

module.exports = {
  // Resolve everything relative to this file so the config works no matter
  // which directory `jest` is invoked from (CI, npm scripts, Docker, IDEs).
  rootDir: __dirname,

  testEnvironment: 'node',

  roots: ['<rootDir>/tests', '<rootDir>/src'],

  testMatch: ['**/__tests__/**/*.test.js', '**/?(*.)+(test|spec).js'],

  testPathIgnorePatterns: ['/node_modules/', '/dist/', '/build/'],

  // Runs before the test framework is installed: loads .env / .env.test and
  // installs safe defaults so lazy Prisma initialisation never sees undefined.
  setupFiles: ['<rootDir>/jest.setup.js'],

  // Babel transform (see babel.config.js) keeps CommonJS `require` working.
  transform: {
    '^.+\\.[jt]sx?$': ['babel-jest', { rootMode: 'root' }],
  },

  transformIgnorePatterns: ['/node_modules/(?!(@prisma/client|\.pnpm)/)'],

  moduleFileExtensions: ['js', 'json', 'jsx', 'node'],

  clearMocks: true,
  resetMocks: false,
  restoreMocks: true,

  // Tests mock the database/Stripe layers, so never open real handles.
  detectOpenHandles: false,
  forceExit: true,

  testTimeout: 30000,

  maxWorkers: 1,

  verbose: false,

  collectCoverageFrom: [
    'src/**/*.js',
    '!src/**/*.test.js',
    '!src/**/__tests__/**',
  ],

  coverageDirectory: path.join(__dirname, 'coverage'),
  coverageReporters: ['text-summary', 'lcov'],
};
