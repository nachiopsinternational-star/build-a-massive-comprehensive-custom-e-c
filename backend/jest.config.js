/**
 * Jest configuration for the bookstore backend.
 *
 * IMPORTANT: This file must stay completely free of environment-variable reads
 * and must never import the Prisma client (directly or transitively). Anything
 * that depends on `process.env` (DATABASE_URL, JWT_SECRET, STRIPE_SECRET_KEY,
 * ...) is loaded later by `jest.setup.js`, which runs `dotenv.config()` before
 * any application code is required. The Prisma client itself is lazy-loaded in
 * `src/prisma.js` so it is only instantiated after the environment is ready.
 */
const path = require('path');

module.exports = {
  rootDir: path.resolve(__dirname),
  testEnvironment: 'node',

  // Load .env / .env.test BEFORE any test file or app module is evaluated.
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],

  testMatch: ['<rootDir>/tests/**/*.test.js'],

  moduleFileExtensions: ['js', 'json', 'node'],

  transform: {
    '^.+\.jsx?$': ['babel-jest', { configFile: path.resolve(__dirname, 'babel.config.js') }],
  },

  transformIgnorePatterns: ['/node_modules/(?!(@prisma|\.prisma)/)'],

  moduleDirectories: ['node_modules', '<rootDir>'],

  collectCoverageFrom: [
    'src/**/*.js',
    '!src/prisma.js',
  ],

  coverageDirectory: '<rootDir>/coverage',
  coverageReporters: ['text-summary', 'lcov'],

  clearMocks: true,
  verbose: true,
  testTimeout: 30000,
};
