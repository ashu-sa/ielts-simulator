#!/usr/bin/env node
// Packages the web app for over-the-air updates inside the Android app.
//
// Output (inside dist/, which is what gets deployed to GitHub Pages):
//   dist/ota/<bundleId>.zip  — app shell (HTML, JS, CSS, fonts, icons, small images)
//   dist/ota/latest.json     — manifest the app polls on launch
//
// Heavy media (public/audio and public/papers, ~360 MB) is NOT included:
// the Android RouteProcessor (MainActivity.java) serves `/__bundled/...` from
// the APK's bundled assets unless the live-update bundle contains a newer file
// with the same path. That keeps every update a couple of megabytes while the
// app stays fully offline.

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import AdmZip from 'adm-zip';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const DIST = join(ROOT, 'dist');
const OTA_DIR = join(DIST, 'ota');

const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));

// Top-level directories that stay in the APK only.
const EXCLUDED_TOP_DIRS = new Set(['ota', 'audio', 'papers']);

function readNativeVersionCode() {
  try {
    const gradle = readFileSync(join(ROOT, 'android/app/build.gradle'), 'utf8');
    const match = gradle.match(/versionCode\s+(\d+)/);
    if (match) return Number(match[1]);
  } catch {
    // Ignore and fall back below.
  }
  return 3;
}

function walk(dir, files = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, files);
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
  return files;
}

function toZipPath(file) {
  return relative(DIST, file).split(sep).join('/');
}

if (!existsSync(join(DIST, 'index.html'))) {
  console.error('dist/index.html not found. Run `npm run build` first.');
  process.exit(1);
}

const bundleId = process.env.APP_BUILD_ID || `local-${pkg.version}-${Date.now().toString(36)}`;
if (!/^[A-Za-z0-9._-]+$/.test(bundleId) || bundleId === 'public') {
  console.error(`Invalid APP_BUILD_ID "${bundleId}" (use letters, numbers, dot, dash, underscore).`);
  process.exit(1);
}

rmSync(OTA_DIR, { recursive: true, force: true });
mkdirSync(OTA_DIR, { recursive: true });

const zip = new AdmZip();
const allFiles = walk(DIST);
const included = [];
let includedBytes = 0;

for (const file of allFiles) {
  const rel = toZipPath(file);
  const top = rel.split('/')[0];
  if (EXCLUDED_TOP_DIRS.has(top)) continue;
  zip.addLocalFile(file, dirname(rel) === '.' ? '' : dirname(rel));
  included.push(rel);
  includedBytes += statSync(file).size;
}

const zipName = `${bundleId}.zip`;
const zipPath = join(OTA_DIR, zipName);
zip.writeZip(zipPath);

const zipBuffer = readFileSync(zipPath);
const checksum = createHash('sha256').update(zipBuffer).digest('hex');
const publicBase = (process.env.OTA_PUBLIC_BASE || 'https://ashu-sa.github.io/ielts-simulator/').replace(/\/?$/, '/');
const nativeVersionCode = Number(process.env.OTA_NATIVE_VERSION_CODE || readNativeVersionCode());

const manifest = {
  schema: 1,
  bundleId,
  appVersion: pkg.version,
  url: `${publicBase}ota/${zipName}`,
  checksum,
  size: zipBuffer.length,
  nativeVersionCode,
  builtAt: new Date().toISOString(),
  files: included.length,
};

// Defensive: make sure the zip never accidentally carries heavy media.
const zipEntries = zip.getEntries().map((entry) => entry.entryName);
if (zipEntries.some((name) => name.startsWith('audio/') || name.startsWith('papers/') || name.startsWith('ota/'))) {
  console.error('OTA bundle unexpectedly contains heavy media or ota/ files.');
  process.exit(1);
}
if (!zipEntries.includes('index.html')) {
  console.error('OTA bundle is missing index.html.');
  process.exit(1);
}

writeFileSync(join(OTA_DIR, 'latest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
writeFileSync(join(OTA_DIR, 'README.txt'), 'Over-the-air web bundles for IELTS Simulator. latest.json points the app at the current bundle.\n');

console.log('OTA bundle ready');
console.log(`  bundleId:   ${manifest.bundleId}`);
console.log(`  zip:        ${relative(ROOT, zipPath)} (${(zipBuffer.length / 1024 / 1024).toFixed(2)} MB, ${included.length} files, ${(includedBytes / 1024 / 1024).toFixed(2)} MB unpacked)`);
console.log(`  checksum:   ${manifest.checksum}`);
console.log(`  manifest:   ${manifest.url.replace(/\/ota\/.*$/, '/ota/latest.json')}`);
console.log(`  min native: versionCode ${manifest.nativeVersionCode}`);
