/**
 * 📦 #open-arsenal Export Script (npm run build:export-standalone-zips)
 *
 * DESCRIPTION:
 * Generates two zip files for release:
 * 1. Website-only: The 'dist' folder content (standalone build).
 * 2. Source-code: Substantive content (excluding git-ignored files).
 */

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');
const buildsDir = path.join(rootDir, 'builds');

// Create builds directory if it doesn't exist
if (!fs.existsSync(buildsDir)) {
    fs.mkdirSync(buildsDir);
}

// Get current timestamp for unique file names
const timestamp = new Date().toISOString().replace(/:/g, '-').replace('T', '_').split('.')[0];

// File names
const websiteZip = `${timestamp}-open-arsenal-website-standalone.zip`;
const sourceZip = `${timestamp}-open-arsenal-source-code.zip`;

const websitePath = path.join(buildsDir, websiteZip);
const sourcePath = path.join(buildsDir, sourceZip);

console.log(`🚀 Starting packaging process...`);

try {
    // 1. Generate Website Standalone Zip
    console.log(`📦 Creating website standalone zip: ${websiteZip}`);
    // PowerShell command to zip the contents of dist folder
    // Note: We zip the contents, not the 'dist' folder itself, for easier extraction
    execSync(`powershell.exe -Command "Compress-Archive -Path '${path.join(rootDir, 'dist')}/*' -DestinationPath '${websitePath}' -Force"`);
    console.log(`✅ Website zip created at: ${websitePath}`);

    // 2. Generate Source Code Zip (using git archive to obey .gitignore)
    console.log(`📦 Creating source code zip: ${sourceZip}`);
    // git archive handles .gitignore automatically
    execSync(`git archive --format=zip HEAD -o "${sourcePath}"`);
    console.log(`✅ Source zip created at: ${sourcePath}`);

    console.log(`\n🎉 Packaging complete! Check the 'builds/' directory.`);
} catch (error) {
    console.error(`\n❌ Error during packaging:`, error.message);
    process.exit(1);
}
