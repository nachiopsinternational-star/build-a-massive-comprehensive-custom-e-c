/**
 * Jest configuration for the bookstore backend.
 *
 * IMPORTANT: This file must NOT read any environment-dependent values at
 * module load time. Jest evaluates this config before the test environment
 * (and therefore `jest.setup.js`) is initialised, so anything resolved here
 * would be locked in before `.env.test` / `.env` are loaded.
 *
 * All environment variable loading happens in `jest.setup.js`, which runs
 * before any test module (including `src/prisma.js`) is imported. The Prisma
 * client itself is lazily initialised behind a proxy for the same reason.
 */
module.exports = {
  testEnvironment: 'node',
  roots: ['<rootDir>/tests'],
  testMatch: ['**/*.test.js'],
  setupFilesAfterEach: undefined,
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  clearMocks: true,
  testPathIgnorePatterns: ['/node_modules/'],
  moduleFileExtensions: ['js', 'json', 'node'],
  coverageDirectory: '<rootDir>/coverage',
  collectCoverageFrom: ['src/**/*.js'],
  verbose: true,
  forceExit: true,
};
