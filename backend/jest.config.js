/**
 * Jest configuration for the backend test suite.
 *
 * IMPORTANT: This file must remain 100% static. It must never `require()` or
 * `import` application modules (in particular `src/prisma.js` or anything that
 * instantiates `PrismaClient`) and must never read `process.env` values that
 * are only populated later. Doing so causes the classic Prisma failure:
 *
 *   "error: Environment variable not found: DATABASE_URL.\n
 *    -->  call config.load() before reading values"
 *
 * Jest parses this config *before* any test environment exists, so any module
 * imported here would initialize Prisma with an empty environment. Instead we
 * point Jest at `jest.setup.js`, which loads `.env` via dotenv first and only
 * then allows the lazily-initialized Prisma client (see `src/prisma.js`) to be
 * constructed on first use inside the tests.
 */

'use strict';

// Only Node core / third-party test tooling is allowed here - never app code.
const path = require('path');

const rootDir = __dirname;

module.exports = {
  // --- Environment ---------------------------------------------------------
  testEnvironment: 'node',
  rootDir,

  // --- Test discovery ------------------------------------------------------
  testMatch: ['<rootDir>/tests/**/*.test.js'],
  testPathIgnorePatterns: ['/node_modules/', '/dist/', '/build/'],
  modulePathIgnorePatterns: ['<rootDir>/coverage/'],

  // --- Setup ---------------------------------------------------------------
  // `setupFiles` runs before the test framework is installed; it is used only
  // to make sure a couple of harmless defaults exist.
  setupFiles: [path.join(rootDir, 'jest.setup.js')],
  // `setupFilesAfterEach`/`setupFilesAfterEnv` runs after the framework is set
  // up. jest.setup.js loads dotenv and installs global mocks/teardown hooks.
  setupFilesAfterEnv: [path.join(rootDir, 'jest.setup.js')],

  // --- Transpilation -------------------------------------------------------
  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest',
  },
  transformIgnorePatterns: ['/node_modules/(?!(@prisma/client)/)'],

  // --- Module resolution ---------------------------------------------------
  moduleFileExtensions: ['js', 'json', 'jsx', 'node'],
  moduleNameMapper: {
    '^@src/(.*)$': '<rootDir>/src/$1',
    '^@tests/(.*)$': '<rootDir>/tests/$1',
  },

  // --- Coverage ------------------------------------------------------------
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/**/*.test.js',
    '!node_modules/**',
  ],
  coverageDirectory: path.join(rootDir, 'coverage'),
  coverageReporters: ['text-summary', 'lcov', 'json-summary'],
  coveragePathIgnorePatterns: ['/node_modules/'],

  // --- Runtime behaviour ---------------------------------------------------
  verbose: true,
  testTimeout: 30000,
  openHandlesTimeout: 5000,
  forceExit: false,
  clearMocks: true,
  resetMocks: false,
  restoreMocks: true,
  detectOpenHandles: false,
};
