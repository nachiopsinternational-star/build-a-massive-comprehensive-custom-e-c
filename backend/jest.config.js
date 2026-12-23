/**
 * Jest configuration for the bookstore backend.
 *
 * IMPORTANT: this file must stay completely free of environment-dependent values.
 * It intentionally does NOT read `process.env` and does NOT import `dotenv`,
 * because Jest evaluates this config before the test environment (and therefore
 * before `jest.setup.js`) is initialised. Reading env vars here made the suite
 * fail whenever a variable such as DATABASE_URL or JWT_SECRET was missing.
 *
 * Environment variables are loaded and defaulted in `jest.setup.js`, which runs
 * inside the test environment before any application source (including the
 * Prisma client) is imported.
 */
module.exports = {
  // Run tests from the backend package root.
  rootDir: __dirname,

  testEnvironment: 'node',

  // Load test environment variables + defaults before any source module is imported.
  setupFiles: ['<rootDir>/jest.setup.js'],

  // Only look at our own tests.
  testMatch: ['<rootDir>/tests/**/*.test.js'],
  testPathIgnorePatterns: ['/node_modules/', '/dist/', '/coverage/'],

  // Never traverse into installed packages.
  modulePathIgnorePatterns: ['<rootDir>/node_modules/'],

  // Babel (babel.config.js) handles the transform so JSX/ESM syntax works.
  transform: {
    '\\.js$': 'babel-jest',
  },
  transformIgnorePatterns: ['/node_modules/(?!(@prisma/client)/)'],

  clearMocks: true,
  restoreMocks: true,
  verbose: true,

  // Keep the run fast and deterministic in CI.
  maxWorkers: 1,
  testTimeout: 30000,

  collectCoverageFrom: [
    'src/**/*.js',
    '!src/prisma.js',
  ],
  coverageDirectory: '<rootDir>/coverage',
  coverageReporters: ['text-summary', 'lcov'],
};
