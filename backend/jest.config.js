/**
 * Jest configuration for the bookstore backend.
 *
 * Referenced by the `test` / `test:ci` scripts in backend/package.json:
 *   "test": "jest --runInBand --coverage"
 *   "test:ci": "jest --runInBand --ci --coverage"
 *
 * Jest picks this file up automatically (it is the default config name),
 * but it can also be referenced explicitly with `jest --config jest.config.js`.
 */
module.exports = {
  rootDir: __dirname,
  testEnvironment: 'node',

  // Test discovery
  testMatch: ['<rootDir>/tests/**/*.test.js'],
  moduleFileExtensions: ['js', 'json', 'node'],

  // Never scan node_modules for tests
  testPathIgnorePatterns: ['/node_modules/', '/dist/', '/coverage/'],

  // Environment / setup
  setupFiles: ['<rootDir>/jest.setup.js'],

  // Coverage
  collectCoverageFrom: [
    'server.js',
    'src/**/*.js',
    '!src/**/*.test.js',
    '!node_modules/**',
  ],
  coverageDirectory: '<rootDir>/coverage',
  coverageReporters: ['text', 'text-summary', 'lcov'],

  // Keep runs deterministic
  clearMocks: true,
  verbose: true,
};
