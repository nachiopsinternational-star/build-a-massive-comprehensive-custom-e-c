module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/*.test.js'],
  moduleFileExtensions: ['js', 'json', 'node'],
  transform: {
    '^.+\.js$': 'babel-jest'
  },
  setupFilesAfterEnv: ['./jest.setup.js']
};