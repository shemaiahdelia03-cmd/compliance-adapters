/**
 * Root Jest config: runs every package suite as a Jest project so `npm test`
 * gives a single run with a combined coverage report. Per-package
 * `npm test --workspace=<pkg>` still uses each package's own jest.config.js.
 * e2e-tests is excluded (needs Docker); run it with `npm run test:e2e`.
 *
 * The package list is derived from the workspaces field in package.json so
 * new workspace packages are picked up automatically.
 */
const path = require('path');
const fs = require('fs');

const rootPkg = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8'));

// Exclude e2e-tests (needs Docker). All other workspaces are included.
const EXCLUDED = new Set(['e2e-tests']);
const packages = (rootPkg.workspaces || []).filter((p) => !EXCLUDED.has(p));

module.exports = {
  projects: [
    ...packages.map((p) => `<rootDir>/${p}`),
    {
      displayName: 'cli',
      rootDir: __dirname,
      preset: 'ts-jest',
      testEnvironment: 'node',
      testMatch: ['<rootDir>/test/cli.spec.ts', '<rootDir>/test/changelog-check.test.ts'],
      transform: {
        '^.+\\.tsx?$': ['ts-jest', { tsconfig: 'tsconfig.base.json' }],
      },
    },
  ],
  coverageDirectory: '<rootDir>/coverage',
  coverageReporters: ['text-summary', 'lcov', 'json-summary'],
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/test/*.test.ts', '**/test/*.spec.ts'],
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: 'tsconfig.base.json' }],
  },
};
