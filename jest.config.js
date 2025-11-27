module.exports = {
  testEnvironment: 'node',
  coverageDirectory: 'coverage',
  collectCoverageFrom: [
    'app.js'
  ],
  coverageReporters: ['text', 'lcov', 'html']
};

