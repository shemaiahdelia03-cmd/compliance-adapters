#!/usr/bin/env node
/**
 * Copyright (c) 2026 stellar-compliance-kit
 * SPDX-License-Identifier: MIT
 *
 * Checks that the [Unreleased] section of CHANGELOG.md is empty before
 * publishing a release. Run only in the release workflow, not in CI.
 *
 * Contributors are expected to add notes under [Unreleased] during
 * development; this script enforces that those notes have been moved into
 * a dated release entry before the package is published.
 */

const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const changelogPath = path.join(root, 'CHANGELOG.md');
const packagePath = path.join(root, 'package.json');

const changelog = fs.readFileSync(changelogPath, 'utf8');
const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));

const unreleasedSection = changelog.match(/^## \[Unreleased\]([\s\S]*?)(?=^## \[)/m)?.[1] ?? '';
if (unreleasedSection.trim()) {
  console.error(
    'CHANGELOG.md [Unreleased] must be empty when preparing a release; move its notes into the dated release entry.',
  );
  process.exit(1);
}

console.log(`CHANGELOG.md [Unreleased] section is empty. Ready to release ${packageJson.version}. ✓`);
