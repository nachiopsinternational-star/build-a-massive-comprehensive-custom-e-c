/**
 * Jest configuration for the backend test suite.
 *
 * IMPORTANT: nothing in this file may read environment-dependent values at
 * module load time. Values such as DATABASE_URL, JWT_SECRET and the Stripe
 * keys are loaded and normalised by `jest.setup.js`, which runs inside the
 * Jest test environment *before* any application module (including the lazy
 * Prisma client in `src/prisma.js`) is imported.
 *
 * Keeping this file static means `jest --showConfig`, CI caching and any tool
 * that imports the config outside of a test run all behave deterministically.
 */
module.exports = {
  // Run tests in a Node environment (no DOM needed for the API).
  testEnvironment: 'node',

  // Resolve every path relative to this config file so Jest works no matter
  // which directory it is invoked from.
  rootDir: __dirname,
  roots: ['<rootDir>/tests'],

  testMatch: ['**/*.test.js'],
  testPathIgnorePatterns: ['/node_modules/', '/dist/', '/coverage/'],

  moduleFileExtensions: ['js', 'json', 'jsx', 'node'],

  // Environment variables are prepared here, before the test framework and
  // application code are loaded.
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],

  // Transpile ESM/JSX syntax with the project's Babel configuration.
  transform: {
    '^.+\\.[jt]sx?$': ['babel-jest', { rootMode: 'root' }],
  },
  transformIgnorePatterns: ['/node_modules/(?!(@prisma/client)/)'],

  // Keep tests isolated and free of leaked state between cases.
  clearMocks: true,
  restoreMocks: true,
  resetModules: false,

  // Network/DB calls in integration tests can be slow on cold CI runners.
  testTimeout: 30000,

  verbose: true,

  collectCoverageFrom: [
    'src/**/*.js',
    'server.js',
    '!src/**/*.test.js',
    '!tests/**',
  ],
  coverageDirectory: '<rootDir>/coverage',
  coverageReporters: ['text-summary', 'lcov'],
  coveragePathIgnorePatterns: ['/node_modules/'],
};
