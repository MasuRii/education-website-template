import { createHash } from 'crypto';
import { createReadStream, existsSync } from 'fs';
import { readFile } from 'fs/promises';
import { join } from 'path';

/**
 * scripts/verify-checksums.ts
 * 
 * Verifies the integrity of downloaded assets by comparing their current
 * checksums with the values stored in the manifest.
 * 
 * Refs: TASK-10.1
 */

interface ManifestEntry {
  url: string;
  path: string;
  sha256: string;
  md5: string;
  lastUpdated: string;
}

const ASSETS_BASE_DIR = join(process.cwd(), 'apps', 'astro-web', 'public', 'assets');
const MANIFEST_PATH = join(ASSETS_BASE_DIR, 'asset-manifest.json');

/**
 * Generates SHA-256 checksum for a file.
 */
async function generateSHA256(filePath: string): Promise<string> {
  const hash = createHash('sha256');
  const stream = createReadStream(filePath);

  return new Promise((resolve, reject) => {
    stream.on('data', (data) => hash.update(data));
    stream.on('end', () => resolve(hash.digest('hex')));
    stream.on('error', reject);
  });
}

async function verifyChecksums() {
  console.log('🔍 Starting asset checksum verification...');

  if (!existsSync(MANIFEST_PATH)) {
    console.error('❌ Manifest file not found at:', MANIFEST_PATH);
    console.error('Please run "bun run assets:download" first to generate the manifest.');
    process.exit(1);
  }

  let manifest: Record<string, ManifestEntry>;
  try {
    const content = await readFile(MANIFEST_PATH, 'utf-8');
    manifest = JSON.parse(content);
  } catch (error) {
    console.error('❌ Failed to parse manifest:', (error as Error).message);
    process.exit(1);
  }

  const entries = Object.values(manifest);
  let passed = 0;
  let failed = 0;
  let missing = 0;

  for (const entry of entries) {
    const fullPath = join(ASSETS_BASE_DIR, entry.path);

    if (!existsSync(fullPath)) {
      console.error(`❌ [MISSING] ${entry.path}`);
      missing++;
      continue;
    }

    try {
      const currentSHA256 = await generateSHA256(fullPath);
      if (currentSHA256 === entry.sha256) {
        console.log(`✅ [OK] ${entry.path}`);
        passed++;
      } else {
        console.error(`❌ [CORRUPT] ${entry.path}`);
        console.error(`   Expected: ${entry.sha256}`);
        console.error(`   Found:    ${currentSHA256}`);
        failed++;
      }
    } catch (error) {
      console.error(`❌ [ERROR] Could not verify ${entry.path}:`, (error as Error).message);
      failed++;
    }
  }

  console.log('\n--- Verification Summary ---');
  console.log(`✅ Passed:  ${passed}`);
  console.log(`❌ Failed:  ${failed}`);
  console.log(`⚠️ Missing: ${missing}`);
  console.log(`Total:     ${entries.length}`);

  if (failed > 0 || missing > 0) {
    console.error('\n❌ Integrity check failed. Please re-download assets.');
    process.exit(1);
  } else {
    console.log('\n✨ All assets verified successfully!');
  }
}

verifyChecksums().catch(err => {
  console.error('\nFatal error during verification:', err);
  process.exit(1);
});
