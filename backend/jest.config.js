module.exports = {
  preset: 'babel-jest',
  testEnvironment: 'node',
  setupFilesAfterEnv: ['./jest.setup.js'],
  moduleNameMapper: {
    '^\$/(.*)$': '<rootDir>/src/$1'
  }
};