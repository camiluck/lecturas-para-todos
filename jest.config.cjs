module.exports = {
  // jest-fixed-jsdom: jsdom con fetch/Request/Response nativos (necesario para MSW v2)
  testEnvironment: 'jest-fixed-jsdom',
  testEnvironmentOptions: { customExportConditions: [''] },
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  // Algunas dependencias de MSW se publican solo como ESM: hay que transformarlas
  transform: { '^.+\\.(m?js|jsx)$': 'babel-jest' },
  transformIgnorePatterns: ['/node_modules/(?!(rettime|until-async|@mswjs|@open-draft|msw|outvariant|strict-event-emitter|headers-polyfill|is-node-process|graphql|cookie|tough-cookie|statuses|path-to-regexp|picocolors|type-fest)/)'],
  moduleNameMapper: { '\\.(css)$': 'identity-obj-proxy' },
  testMatch: ['<rootDir>/src/**/*.test.{js,jsx}'],
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/main.jsx',
    '!src/mocks/browser.js',
    '!src/setupTests.js',
    '!src/__tests__/**',
  ],
  coverageThreshold: {
    global: { statements: 70, branches: 70, functions: 70, lines: 70 },
  },
  coverageReporters: ['text', 'text-summary', 'html'],
};
