/**
 * Jest configuration for the bookstore backend.
 *
 * IMPORTANT: This file must stay completely static. Nothing in here may read
 * `process.env`, resolve a database connection, or instantiate the Prisma
 * client at module load time, because Jest evaluates this config before any
 * environment variables are guaranteed to be available. All environment
 * loading (dotenv) and safe fallbacks live in `jest.setup.js`, which is wired
 * up through `setupFiles` below and runs before the test framework and before
 * any application module (including `src/prisma.js`) is imported.
 */
module.exports = {
  // Static, deterministic test environment.
  testEnvironment: 'node',

  // Only look for tests inside the backend tests directory.
  rootDir: __dirname,
  roots: ['<rootDir>/tests'],
  testMatch: ['<rootDir>/tests/**/*.test.js'],

  // Load environment variables (and safe fallbacks) before anything else runs.
  setupFiles: ['<rootDir>/jest.setup.js'],

  // Run after the test framework is installed (global teardown helpers).
  setupFilesAfterEnv: [],

  // Babel handles ESM/JSX-free modern syntax in src and tests.
  transform: {
    '^.+\\.[jt]sx?$': ['babel-jest', { configFile: './babel.config.js' }],
  },
  transformIgnorePatterns: ['/node_modules/(?!(@prisma/client)/)'],

  // Never treat the generated Prisma client or fixtures as tests.
  modulePathIgnorePatterns: ['<rootDir>/node_modules/.prisma', '<rootDir>/dist'],

  // Keep test runs isolated and reproducible.
  maxWorkers: 1,
  verbose: true,
  detectOpenHandles: false,
  forceExit: false,

  // Generous timeouts: the first test in a suite may need to warm up.
  testTimeout: 30000,

  coverageDirectory: '<rootDir>/coverage',
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/prisma.js',
  ],
  coverageReporters: ['text-summary', 'lcov'],

  clearMocks: true,
  restoreMocks: true,
};
