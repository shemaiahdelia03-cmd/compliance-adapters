#!/usr/bin/env node
/**
 * Copyright (c) 2026 stellar-compliance-kit
 * SPDX-License-Identifier: MIT
 *
 * Checks that CHANGELOG.md contains a dated release entry for the current
 * package version. Run in CI on every pull request.
 *
 * The [Unreleased] section is intentionally NOT checked here — contributors
 * are expected to add notes there. See scripts/check-changelog-release.js
 * for the check that is run only during the release workflow.
 */

const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const changelogPath = path.join(root, 'CHANGELOG.md');
const packagePath = path.join(root, 'package.json');

const changelog = fs.readFileSync(changelogPath, 'utf8');
const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
const releaseHeading = new RegExp(
  '^## \\[' + packageJson.version.replaceAll('.', '\\.') + '\\] - \\d{4}-\\d{2}-\\d{2}$',
  'm',
);

if (!releaseHeading.test(changelog)) {
  console.error(
    `CHANGELOG.md must contain a dated ## [${packageJson.version}] release entry.`,
  );
  process.exit(1);
}

console.log(`CHANGELOG.md contains the ${packageJson.version} release entry. ✓`);
