import type { Config } from "jest";

const config: Config = {
  testEnvironmentOptions: {
        customExportConditions: [''], // Ensures default export condition is used
      },
testEnvironment: 'jest-fixed-jsdom' ,       setupFilesAfterEnv: ['<rootDir>/jest.polyfills.js'],
  transform: {
    "^.+\\.(t|j)sx?$": "ts-jest",
  },
  moduleNameMapper: {
    "^msw/node$": "<rootDir>/node_modules/msw/lib/node/index.js",
    "\\.(css|less|scss|sass)$": "<rootDir>/src/testStyleMock.js",
  },
};

export default config;
