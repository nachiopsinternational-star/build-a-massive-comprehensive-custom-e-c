module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  setupFilesAfterEnv: ['./jest.setup.js'],
  testTimeout: 30000,
  globalSetup: './jest.global-setup.js',
  globalTeardown: './jest.global-teardown.js'
};