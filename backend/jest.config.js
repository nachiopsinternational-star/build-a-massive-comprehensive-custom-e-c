/**
 * Jest configuration for the bookstore backend.
 *
 * IMPORTANT: this file must stay completely static. It is evaluated by Jest
 * while the config is being loaded, which happens *before* any test file,
 * setup file, or application module runs. Therefore it must never read
 * `process.env`, load dotenv, resolve environment-dependent paths, or import
 * application code (e.g. the Prisma client). All environment-dependent values
 * (DATABASE_URL, JWT_SECRET, Stripe keys, NODE_ENV, timeouts) are handled in
 * `jest.setup.js`, which is executed inside the test environment.
 */
module.exports = {
  rootDir: __dirname,
  testEnvironment: 'node',

  // Test discovery
  testMatch: ['<rootDir>/tests/**/*.test.js'],
  testPathIgnorePatterns: ['/node_modules/'],

  // Environment setup (loads .env.test / .env and sets safe fallbacks)
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],

  // Transform JSX/ESM in tests and src via Babel
  transform: {
    '^.+\.[jt]sx?$': ['babel-jest', { configFile: '<rootDir>/babel.config.js' }],
  },
  transformIgnorePatterns: ['/node_modules/(?!(@prisma|\.prisma)/)'],
  moduleFileExtensions: ['js', 'jsx', 'json', 'node'],

  // Coverage (static thresholds only)
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/**/*.test.js',
  ],
  coverageDirectory: '<rootDir>/coverage',
  coverageReporters: ['text-summary', 'lcov'],

  // Misc
  verbose: true,
  clearMocks: true,
};
